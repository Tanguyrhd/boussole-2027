"""Construit deux versions de la page à partir des mêmes morceaux.

- page/index.html + page/data/ : version artifact Claude (la plateforme ajoute elle-même
  doctype, <head>, charset, viewport et un petit reset CSS).
- docs/index.html + docs/data/ : version autonome pour GitHub Pages, avec ce squelette
  ajouté explicitement. Sans lui, la règle [hidden] n'existe pas (tous les onglets
  s'affichent) et la page n'est pas adaptée au mobile.
"""
import shutil
from pathlib import Path
P = Path(__file__).resolve().parent
SITE = P.parent / "docs"  # dossier servi par GitHub Pages
# Domaine personnalisé : écrit dans docs/CNAME, que GitHub Pages lit pour servir le site sur ce nom.
# Mettre None pour revenir à l'adresse tanguyrhd.github.io/boussole-2027.
DOMAIN = "boussolepresidentielle.fr"
# Mesure d'audience GoatCounter (sans cookie) : code du compte, soit <code>.goatcounter.com.
# Ajoutée seulement au site public (docs/), pas à la version artifact. Mettre None pour la retirer.
GOATCOUNTER = "boussolepresidentielle"
# Aperçu du lien partagé (LinkedIn, WhatsApp, Slack...) : balises Open Graph lues par ces services.
# L'image est une capture de l'accueil sans nom de candidat : elle reste juste si la liste change.
# Les adresses doivent être absolues, donc pas de balises d'adresse ni d'image si DOMAIN vaut None.
PARTAGE_TITRE = "Boussole 2027 : s'y retrouver avant la présidentielle"
PARTAGE_TEXTE = "Les positions des candidats, les votes de leurs partis et un test pour te situer. Site indépendant : il ne dit pas pour qui voter."
PARTAGE_IMAGE = "apercu.png"  # 1200 x 630, dans page/, copiée dans docs/
OPEN_GRAPH = f"""<meta property="og:type" content="website">
<meta property="og:locale" content="fr_FR">
<meta property="og:site_name" content="Boussole 2027">
<meta property="og:title" content="{PARTAGE_TITRE}">
<meta property="og:description" content="{PARTAGE_TEXTE}">
""" + (f"""<meta property="og:url" content="https://{DOMAIN}/">
<meta property="og:image" content="https://{DOMAIN}/{PARTAGE_IMAGE}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Accueil de Boussole 2027 : une boussole suit une route jusqu'à l'urne">
<meta name="twitter:card" content="summary_large_image">
""" if DOMAIN else "")
r = lambda n: (P / n).read_text(encoding="utf-8")
inner_head = r("head.html") + r("base.css") + "\n" + r("extra.css") + "\n" + r("design.css")
inner_body = r("body.html") + "\n<script>\n" + r("glossaire.js") + r("app.js") + r("cartes.js") + r("programmes.js") + r("bios.js") + r("parcours.js") + "\n</script>\n"

STATIC_HEAD = """<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="Comparateur personnel de la présidentielle 2027 : positions sourcées, votes, affaires et fact-checks.">
<style>
:root{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
body{margin:0;font:14px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
img{max-width:100%}
[hidden]{display:none!important}
</style>
"""
FOOTER = """<footer class="wrap src" style="padding-block:0 40px">
Page personnelle, non affiliée à un parti ni à un média. Données : MonVote2027 et Poligraph,
dont les contenus restent la propriété de leurs auteurs.
<a href="https://github.com/Tanguyrhd/boussole-2027/issues">Signaler une erreur</a> · <a href="https://github.com/Tanguyrhd/boussole-2027">Code source</a>
{compteur}</footer>
"""

# Le chemin compté au chargement suit l'adresse : / pour l'accueil, /votes pour #votes, etc.
# Les changements de vue suivants sont comptés par compterVue() dans app.js.
ANALYTICS = f"""<script>window.goatcounter={{path:function(){{return "/"+location.hash.slice(1)}}}};</script>
<script data-goatcounter="https://{GOATCOUNTER}.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
""" if GOATCOUNTER else ""
# Compteur public affiché dans le pied de page. Il faut cocher dans GoatCounter, Settings :
# « Allow adding visitor counts on your website », sinon l'appel échoue et la ligne reste masquée.
# /counter/TOTAL.json renvoie {"count": "1 234", ...} : nombre de visiteurs, mis en forme par GoatCounter.
COMPTEUR = f"""<p id="visites" hidden></p>
<script>fetch("https://{GOATCOUNTER}.goatcounter.com/counter/TOTAL.json").then(r=>r.ok?r.json():null).then(d=>{{
 const n=d&&parseInt(String(d.count).replace(/\\D/g,""),10);if(!n)return;
 const e=document.getElementById("visites");e.textContent=n.toLocaleString("fr-FR")+(n>1?" visites":" visite")+" depuis le 21 décembre 2026.";e.hidden=false}}).catch(()=>{{}})</script>
""" if GOATCOUNTER else ""

def copy_data(dest):
    (dest / "data").mkdir(parents=True, exist_ok=True)
    for f in (P.parent / "data/web").glob("*.json"):
        shutil.copy(f, dest / "data" / f.name)

# 1. version artifact (inchangée)
(P / "index.html").write_text(inner_head + inner_body, encoding="utf-8")
copy_data(P)
# 2. version GitHub Pages
SITE.mkdir(exist_ok=True)
# Balises de partage placées avant le CSS : certains robots ne lisent que le début de la page.
static = STATIC_HEAD.replace("<style>", OPEN_GRAPH + "<style>", 1) + inner_head.replace('<meta name="claude:viewport-fit-sides" content="cover">\n', "") \
         + ANALYTICS + "</head>\n<body>\n" + inner_body.replace("\n<script>", FOOTER.replace("{compteur}", COMPTEUR) + "<script>", 1) + "</body>\n</html>\n"
(SITE / "index.html").write_text(static, encoding="utf-8")
shutil.copy(P / PARTAGE_IMAGE, SITE / PARTAGE_IMAGE)
(SITE / ".nojekyll").write_text("", encoding="utf-8")  # GitHub Pages sert les fichiers tels quels
if DOMAIN:
    (SITE / "CNAME").write_text(DOMAIN + "\n", encoding="utf-8")
else:
    (SITE / "CNAME").unlink(missing_ok=True)
copy_data(SITE)
print("page/index.html et docs/index.html construits ; données :", sorted(p.name for p in (SITE / "data").glob("*.json")))
