"""Contrôle et résumé des données reconstruites, avant publication.

    python3 scripts/check_data.py [--base REF] [--summary FICHIER.md]

Compare docs/data/*.json (fraîchement reconstruits par run_all.sh) à la version de REF
(par défaut HEAD, c'est-à-dire ce qui est publié). Bibliothèque standard uniquement.

- Contrôles bloquants (code de sortie 1) : une source cassée ou modifiée ne doit pas partir
  en ligne sans qu'on le voie (ex. un candidat qui n'a plus de positions, un fichier qui fond).
- Résumé en Markdown des changements (nouvelles positions, votes, fact-checks, affaires),
  écrit dans --summary et affiché.
- Dans GitHub Actions, écrit changed=true|false dans $GITHUB_OUTPUT : false si seule la date
  de construction (meta.json) a bougé.
"""
import argparse, json, os, subprocess, sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = "docs/data"
FILES = ["questions.json", "an.json", "europarl.json", "factchecks.json", "affaires.json", "meta.json"]
MIN_POS_RATIO = 0.9   # un candidat suivi doit avoir une position sur au moins 90 % des questions
MAX_SHRINK = 0.10     # une liste ne doit pas perdre plus de 10 % de ses éléments


def load_old(ref, name):
    try:
        out = subprocess.run(["git", "show", f"{ref}:{DATA}/{name}"], cwd=ROOT,
                             capture_output=True, check=True)
        return json.loads(out.stdout)
    except subprocess.CalledProcessError:
        return None  # fichier absent de la référence : pas de comparaison


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", default="HEAD")
    ap.add_argument("--summary")
    a = ap.parse_args()

    errors, warnings, md = [], [], []
    new, old = {}, {}
    for f in FILES:
        p = ROOT / DATA / f
        try:
            new[f] = json.loads(p.read_text(encoding="utf-8"))
        except Exception as e:
            errors.append(f"{f} illisible ou absent : {e!r}")
        old[f] = load_old(a.base, f)
    page = ROOT / "docs/index.html"
    if not page.exists() or page.stat().st_size < 50_000:
        errors.append("docs/index.html absent ou anormalement petit")
    if errors:
        return finish(errors, warnings, md, a.summary, changed=False)

    meta = new["meta.json"]
    md.append(f"Données téléchargées le {meta.get('fetched_at', '?')[:10]}"
              + (f" (précédentes : {old['meta.json'].get('fetched_at', '?')[:10]})" if old["meta.json"] else "") + ".")

    # ---------- Questions MonVote ----------
    qn, qo = new["questions.json"], old["questions.json"] or []
    if len(qn) < max(100, len(qo)):
        errors.append(f"questions : {len(qn)} au lieu de {max(100, len(qo))} attendues")
    cands = sorted({c for q in qn for c in q["pos"]})
    for c in cands:
        filled = sum(q["pos"].get(c) is not None for q in qn)
        if filled < MIN_POS_RATIO * len(qn):
            errors.append(f"{c} n'a une position que sur {filled}/{len(qn)} questions "
                          "(retiré de MonVote2027 ? étiquette renommée ?)")
    old_cands = sorted({c for q in qo for c in q["pos"]})
    if qo and cands != old_cands:
        warnings.append(f"liste des candidats modifiée : {old_cands} -> {cands}")
    if qo:
        byid = {q["qid"]: q for q in qo}
        changed, texts = Counter(), []
        for q in qn:
            o = byid.get(q["qid"])
            if not o:
                texts.append(f"{q['qid']} (nouvelle)")
                continue
            for c in cands:
                if c in o["pos"] and o["pos"][c] != q["pos"].get(c):
                    changed[c] += 1
            if o["text"] != q["text"]:
                texts.append(q["qid"])
        md.append("\n### Positions MonVote2027")
        md.append("Positions modifiées : " + (", ".join(f"{c} {n}" for c, n in changed.most_common()) or "aucune") + ".")
        if texts:
            md.append("Questions nouvelles ou reformulées : " + ", ".join(texts) + ".")

    # ---------- Listes : votes, fact-checks, affaires ----------
    def shrink(name, n_old, n_new):
        if n_old and n_new < (1 - MAX_SHRINK) * n_old:
            errors.append(f"{name} : {n_new} éléments au lieu de {n_old} (baisse de plus de {MAX_SHRINK:.0%})")

    an_n, an_o = new["an.json"], old["an.json"]
    if an_o:
        shrink("an.json votes", len(an_o["votes"]), len(an_n["votes"]))
        ids = {v["id"] for v in an_o["votes"]}
        add = sorted((v for v in an_n["votes"] if v["id"] not in ids), key=lambda v: v["date"])
        md.append(f"\n### Assemblée nationale (jusqu'au {an_n['periode'][1]})")
        md.append(f"{an_n['n']['all'] - an_o['n']['all']:+d} scrutins publics ; {len(add)} nouveaux votes listés "
                  f"({', '.join(f'{k} {n}' for k, n in Counter(v['type'] for v in add).items()) or 'aucun'}).")
        md += [f"- {v['date']} · {v['res']} · {v['titre'][:140]}" for v in add[-40:]]

    pe_n, pe_o = new["europarl.json"], old["europarl.json"]
    if pe_o:
        shrink("europarl.json", len(pe_o), len(pe_n))
        ids = {v["id"] for v in pe_o}
        add = sorted((v for v in pe_n if v["id"] not in ids), key=lambda v: v["date"])
        md.append(f"\n### Parlement européen (jusqu'au {max((v['date'] for v in pe_n), default='?')})")
        md.append(f"{len(add)} nouveaux votes finaux.")
        md += [f"- {v['date']} · {v['res']} · {v['titre'][:140]}" for v in add[-40:]]

    for f, key, label in [("factchecks.json", "url", "Fact-checks"), ("affaires.json", "page", "Justice")]:
        n, o = new[f], old[f]
        if o is None:
            continue
        shrink(f, len(o), len(n))
        ko, kn = {x[key] for x in o}, {x[key] for x in n}
        add = [x for x in n if x[key] not in ko]
        gone = [x for x in o if x[key] not in kn]
        md.append(f"\n### {label} ({len(o)} -> {len(n)})")
        for x in add:
            extra = x.get("verdict") or f"{x.get('statut', '')}, {x.get('role', '')}"
            md.append(f"- ajout · {x['cand']} · {x.get('date', '')} · {extra} · {x['titre'][:140]}")
        for x in gone:
            md.append(f"- retrait · {x['cand']} · {x.get('date', '')} · {x['titre'][:140]}")
        if f == "affaires.json":
            byk = {x[key]: x for x in n}
            for x in o:
                y = byk.get(x[key])
                if y and x.get("statut") != y.get("statut"):
                    md.append(f"- statut · {x['cand']} · {x['titre'][:100]} : {x.get('statut')} -> {y.get('statut')}")

    changed = any(old[f] != new[f] for f in FILES if f != "meta.json")
    return finish(errors, warnings, md, a.summary, changed)


def finish(errors, warnings, md, summary_path, changed):
    head = []
    if errors:
        head.append("## Contrôles en échec\n" + "\n".join(f"- {e}" for e in errors))
    if warnings:
        head.append("## Points d'attention\n" + "\n".join(f"- {w}" for w in warnings))
    text = "\n\n".join(head + ["## Changements\n" + "\n".join(md)]) + "\n"
    print(text)
    if summary_path:
        Path(summary_path).write_text(text, encoding="utf-8")
    if os.environ.get("GITHUB_OUTPUT"):
        with open(os.environ["GITHUB_OUTPUT"], "a") as fh:
            fh.write(f"changed={'true' if changed and not errors else 'false'}\n")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
