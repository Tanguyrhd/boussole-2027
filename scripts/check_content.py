"""Contrôle du contenu rédigé à la main (mesures, Dit / a voté, controverses, glossaire).

    python3 scripts/check_content.py [--summary FICHIER.md] [--offline]

Ce script ne dit PAS si une affirmation est vraie : seule une relecture humaine de la source
le peut. Il attrape ce qu'une machine voit sans se tromper :

Contrôles bloquants (code de sortie 1), sans réseau :
  1. Chaque mesure a un candidat en lice, un texte, un libellé de source et un lien https.
  2. Chaque vote cité dans « Dit / a voté » existe dans les données téléchargées, et la position
     attendue (page/verifs/votes.json) est bien celle des données.
  3. Pour chaque mesure qui a une preuve (page/verifs/preuves.json) : tous les nombres du texte
     affiché figurent dans l'extrait recopié de la source. C'est ce contrôle qui aurait attrapé
     « 1 600 € » quand la source dit « 1 700 euros ».

Avertissements (non bloquants), avec réseau :
  4. Chaque extrait de preuve figure encore dans la page ou le PDF source. S'il a disparu,
     le candidat a peut-être modifié son programme : à relire.
  5. Chaque lien du contenu répond. 401/403/429 = le site refuse les robots, pas forcément cassé.

Bibliothèque standard, plus Node (pour lire les fichiers .js) et pdftotext (pour les PDF, facultatif),
tous deux présents sur ubuntu-latest.
"""
import argparse, html, json, re, shutil, subprocess, sys, tempfile, unicodedata
import urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PAGE = ROOT / "page"
UA = "Mozilla/5.0 (compatible; boussole-2027-verif; +https://github.com/Tanguyrhd/boussole-2027)"

# Lit les constantes du site en exécutant uniquement les blocs de données (pas le code d'affichage).
EXTRACT_JS = r"""
const fs=require('fs'),vm=require('vm');
const rd=f=>fs.readFileSync(process.argv[1]+'/'+f,'utf8');
const cut=(s,a,b)=>{const i=s.indexOf(a),j=b?s.indexOf(b,i):s.length;if(i<0||j<0)throw new Error('repère introuvable : '+a+' / '+b);return s.slice(i,j)};
const app=rd('app.js'),prog=rd('programmes.js');
const code=[rd('glossaire.js'),cut(app,'function T(','const KEY='),cut(app,'const DITVOTE=','const DVLAB='),
 cut(app,'const CONTRO=','function renderContro'),cut(prog,'/* ----------','const PST='),
 'globalThis.OUT={C,THEMES,DITVOTE,AVERIF,CONTRO,GLO};'].join('\n;\n');
const ctx={};vm.createContext(ctx);vm.runInContext(code,ctx);
process.stdout.write(JSON.stringify(ctx.OUT));
"""

NUM = re.compile(r"\d+(?:[ \u00a0\u202f]\d{3})*(?:,\d+)?")


def strip_tags(s):
    return html.unescape(re.sub(r"<[^>]+>", " ", s))


def norm(s):
    """Texte comparable : sans accents typographiques, espaces et apostrophes unifiées, minuscules."""
    s = unicodedata.normalize("NFKC", strip_tags(s))
    s = s.replace("’", "'").replace("‘", "'").replace("«", '"').replace("»", '"').replace("“", '"').replace("”", '"')
    s = re.sub(r"[\u00a0\u202f\s]+", " ", s)
    return s.strip().lower()


WORDS = {"deux": "2", "trois": "3", "quatre": "4", "cinq": "5", "six": "6", "sept": "7", "huit": "8",
         "neuf": "9", "dix": "10", "vingt": "20"}


def numbers(s, words=False):
    """Nombres d'un texte (« 1 700 » -> « 1700 »). words=True : compte aussi « huit », « vingt »... (extraits)."""
    s = strip_tags(s)
    if words:
        s = re.sub(r"\b(" + "|".join(WORDS) + r")\b", lambda m: WORDS[m[1].lower()], s, flags=re.I)
    return {re.sub(r"[ \u00a0\u202f]", "", n) for n in NUM.findall(s)}


def load_content():
    if not shutil.which("node"):
        sys.exit("node est nécessaire pour lire page/*.js")
    out = subprocess.run(["node", "-e", EXTRACT_JS, str(PAGE)], capture_output=True, text=True)
    if out.returncode:
        sys.exit("lecture du contenu impossible :\n" + out.stderr)
    return json.loads(out.stdout)


def fetch_text(url, timeout=25):
    """(statut, texte) ; statut = code HTTP, ou message d'erreur."""
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "fr"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            raw = r.read(40_000_000)
            ctype = r.headers.get("Content-Type", "")
            code = r.status
    except urllib.error.HTTPError as e:
        return e.code, ""
    except Exception as e:  # DNS, délai, TLS...
        return type(e).__name__, ""
    if "pdf" in ctype or url.lower().split("?")[0].endswith(".pdf"):
        if not shutil.which("pdftotext"):
            return code, None  # PDF illisible ici : on ne conclut rien
        with tempfile.NamedTemporaryFile(suffix=".pdf") as f:
            f.write(raw); f.flush()
            txt = subprocess.run(["pdftotext", f.name, "-"], capture_output=True, text=True).stdout
        return code, txt
    return code, raw.decode("utf-8", "replace")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--summary")
    ap.add_argument("--offline", action="store_true", help="sauter les contrôles réseau (4 et 5)")
    a = ap.parse_args()
    errors, warnings, md = [], [], []

    data = load_content()
    cands = {c[0] for c in data["C"]}
    measures = [(t["id"], m) for t in data["THEMES"] for m in t["ms"]]

    # 1. Structure des mesures
    for th, m in measures:
        cand, txt, lab, url = (m + [None] * 4)[:4]
        where = f"mesure {th}/{cand} « {strip_tags(txt or '')[:50]} »"
        if cand not in cands:
            errors.append(f"{where} : candidat absent de la liste C")
        if not (txt or "").strip() or not (lab or "").strip():
            errors.append(f"{where} : texte ou libellé de source vide")
        if not (url or "").startswith("https://"):
            errors.append(f"{where} : lien de source manquant ou non https")
    for d in data["DITVOTE"] + data["AVERIF"]:
        for part in (d.get("dit"), d.get("vote"), d):
            for lab, url in (part or {}).get("src", []):
                if not url.startswith("https://"):
                    errors.append(f"Dit/a voté {d['cand']} « {d['sujet']} » : lien non https ({lab})")

    # 2. Votes cités
    ep = {v["id"]: v for v in json.loads((ROOT / "docs/data/europarl.json").read_text(encoding="utf-8"))}
    an = {(v["leg"], v["n"]): v for v in json.loads((ROOT / "docs/data/an.json").read_text(encoding="utf-8"))["votes"]}
    cited = set()
    for d in data["DITVOTE"] + data["AVERIF"]:
        for part in (d.get("dit"), d.get("vote"), d):
            for _, url in (part or {}).get("src", []):
                if m := re.search(r"howtheyvote\.eu/votes/(\d+)", url):
                    cited.add(("ep", int(m[1])))
                if m := re.search(r"assemblee-nationale\.fr/dyn/(\d+)/scrutins/(\d+)", url):
                    cited.add(("an", (int(m[1]), int(m[2]))))
    for src, key in sorted(cited, key=str):
        if src == "ep" and key not in ep:
            errors.append(f"vote européen {key} cité mais absent de europarl.json")
        if src == "an" and key not in an:
            warnings.append(f"scrutin AN {key} cité mais absent de an.json (seuls les votes sur l'ensemble d'un texte y sont)")
    expected = json.loads((PAGE / "verifs/votes.json").read_text(encoding="utf-8"))
    for e in expected:
        v = ep.get(e["id"]) if e["src"] == "ep" else an.get((e.get("leg", 16), e["id"]))
        if not v:
            errors.append(f"vote attendu introuvable : {e}")
            continue
        got = v.get(e["niveau"], {}).get(e["qui"])
        got = got[0] if isinstance(got, list) else got
        if got != e["pos"]:
            errors.append(f"{e['src']} {e['id']} : {e['qui']} ({e['niveau']}) vote {got} dans les données, "
                          f"le site dit {e['pos']} ({e['note']})")
    md.append(f"Votes : {len(cited)} votes cités, {len(expected)} positions contrôlées.")

    # 3. Nombres des mesures contre les extraits de preuve
    preuves = json.loads((PAGE / "verifs/preuves.json").read_text(encoding="utf-8"))
    used, online = set(), []
    for th, m in measures:
        cand, txt, _, url = m[:4]
        hits = [i for i, p in enumerate(preuves) if p["cand"] == cand and norm(txt).startswith(norm(p["debut"]))]
        if not hits:
            continue
        used.update(hits)
        p = preuves[hits[0]]
        missing = numbers(txt) - set().union(*(numbers(x, words=True) for x in p["extraits"]))
        if missing:
            errors.append(f"{cand} « {strip_tags(txt)[:60]} » : nombre(s) {', '.join(sorted(missing))} "
                          f"absent(s) de l'extrait de la source")
        online.append((cand, strip_tags(txt)[:60], p.get("url") or url, p["extraits"]))
    for i, p in enumerate(preuves):
        if i not in used:
            warnings.append(f"preuve sans mesure correspondante : {p['cand']} « {p['debut'][:50]} » (texte modifié ?)")
    md.append(f"Preuves : {len(used)} mesures sur {len(measures)} ont un extrait de source contrôlé "
              f"({len(measures) - len(used)} reposent sur la relecture seule).")

    # 4 et 5. Réseau
    if not a.offline:
        urls = sorted(set(re.findall(r'https://[^\s"\'`<>]+', "".join(
            (PAGE / f).read_text(encoding="utf-8") for f in ("app.js", "programmes.js", "glossaire.js")))))
        urls = [u.rstrip(").,;") for u in urls if "${" not in u]
        need = {u.split("#")[0] for *_, u, _ in online}
        with ThreadPoolExecutor(8) as ex:
            res = dict(zip(urls, ex.map(lambda u: fetch_text(u.split("#")[0]) if u.split("#")[0] in need
                                        else (fetch_text(u.split("#")[0], 15)[0], None), urls)))
        pages = {u.split("#")[0]: r for u, r in res.items()}
        for cand, short, url, extraits in online:
            code, txt = pages.get(url.split("#")[0]) or fetch_text(url.split("#")[0])
            if not txt:
                warnings.append(f"preuve non relue ({code}) : {cand} « {short} » — {url}")
                continue
            t = norm(txt)
            for x in extraits:
                if norm(x) not in t:
                    # Aide à la relecture : ce que la source dit autour du premier nombre de l'extrait.
                    n = next(iter(NUM.findall(x)), None)
                    i = t.find(norm(n)) if n else -1
                    ctx = f" ; la source dit : « …{t[max(0, i - 60):i + 80]}… »" if i >= 0 else ""
                    warnings.append(f"extrait introuvable dans la source, programme modifié ? {cand} « {short} » : "
                                    f"« {x[:80]} » — {url}{ctx}")
        broken = [(u, r[0]) for u, r in res.items() if not (isinstance(r[0], int) and r[0] < 400)]
        blocked = [x for x in broken if x[1] in (401, 403, 429)]
        for u, c in broken:
            if (u, c) not in blocked:
                warnings.append(f"lien en erreur ({c}) : {u}")
        md.append(f"Liens : {len(urls)} contrôlés, {len(broken) - len(blocked)} en erreur, "
                  f"{len(blocked)} refusés aux robots (à ouvrir à la main).")
        md += [f"- refusé ({c}) : {u}" for u, c in blocked]

    head = []
    if errors:
        head.append("## Contenu : contrôles en échec\n" + "\n".join(f"- {e}" for e in errors))
    if warnings:
        head.append("## Contenu : points à relire\n" + "\n".join(f"- {w}" for w in warnings))
    text = "\n\n".join(head + ["## Contenu : bilan\n" + "\n".join(md)]) + "\n"
    print(text)
    if a.summary:
        with open(a.summary, "a", encoding="utf-8") as fh:
            fh.write("\n" + text)
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
