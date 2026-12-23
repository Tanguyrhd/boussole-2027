# Boussole 2027

Comparateur personnel et sourcé de la présidentielle française de 2027.

**Site : https://boussolepresidentielle.fr/**

Page personnelle, non affiliée à un parti ni à un média. Elle est indexable par les moteurs de recherche.

L'aperçu affiché quand on partage le lien (titre, texte, image) se règle dans `page/build_page.py` (constantes `PARTAGE_*`) ; l'image est `page/apercu.png`.

## Ce que contient le site

Quatre onglets, certains avec des sous-onglets. Chaque vue garde son adresse (`#cartes`, `#themes`, `#duel`, `#votes`, `#justice`, `#factchecks`, `#controverses`, `#methode`, `#mentions`) ; les anciennes adresses `#programmes` et `#affinite` renvoient vers `#cartes` et `#themes`. La structure est dans `NAV` (`page/app.js`).

| Onglet | Sous-onglet | Contenu | Source principale |
|---|---|---|---|
| Candidats | — | Hémicycle des 10 candidats et état de leur programme. Un clic ouvre la fiche : la carte (jauges, ce qui changerait, votes du parti), puis tout le programme, thème par thème (`page/programmes.js`). | MonVote2027, programmes officiels, Poligraph, presse |
| Comparer | Me situer | 100 questions de MonVote2027 rangées en 12 thèmes, avec la position des 10 candidats et les sources. « Mon classement » (score de proximité, stocké dans le navigateur) est recalculé à chaque réponse : colonne de droite sur ordinateur, barre en bas de l'écran sur mobile. | MonVote2027 |
| Comparer | Face à face | Deux candidats comparés question par question, plus les votes de leurs partis à l'Assemblée et au Parlement européen. | MonVote2027, open data AN, HowTheyVote |
| Votes | — | Partis uniquement : « Proximité entre partis » (avec qui chaque parti vote, et où deux partis se séparent). | open data AN, HowTheyVote |
| Probité | Justice | Affaires où chaque candidat est mis en cause, par stade et par type, puis le détail. | Poligraph |
| Probité | Fact-checks | Déclarations vérifiées dont le candidat est l'auteur direct, filtrables. | Poligraph |
| Probité | Controverses | Polémiques classées par niveau de preuve. | curé à la main |
| (bas de page) | Méthode | Sources, calculs, limites. | — |
| (bas de page) | Mentions légales | Éditeur (anonyme, à titre non professionnel) et hébergeur. Texte statique dans `page/body.html`. | — |

## Pipeline de données

| Étape | Script | Entrée | Sortie |
|---|---|---|---|
| 1. Téléchargement | `fetch_sources.py` | Poligraph (API), MonVote2027, HowTheyVote, open data AN | `raw/` + `raw/manifest.json` |
| 2. Questions | `scripts/parse_monvote.py` | `raw/monvote/donnees.html` | `data/monvote_questions.json` |
| 3. Sources des positions | `scripts/parse_monvote_sources.py` | `raw/monvote/candidat/*.html` | `data/monvote_sources.json` |
| 4. Données web | `scripts/build_web_data.py` (+ `scripts/fc_sujets.py`) | étapes 2-3 + CSV Poligraph | `data/web/questions.json`, `affaires.json`, `factchecks.json`, `meta.json` |
| 5. Parlement européen | `scripts/build_europarl.py` | `raw/europarl/*.csv.gz` | `data/web/europarl.json` |
| 6. Assemblée nationale | `scripts/build_an.py` | `raw/an/scr16.zip`, `raw/an/scr17.zip` | `data/web/an.json` |
| 7. Page | `page/build_page.py` | `page/*` + `data/web/` | `docs/index.html` + `docs/data/*.json` |

Tout lancer : `bash run_all.sh` (incrémental) ou `bash run_all.sh --fresh` (re-télécharge tout ; l'ancien `raw/` est archivé).
Python 3, bibliothèque standard uniquement.

Hors pipeline : `scripts/fetch_votes.py` télécharge les votes individuels des candidats députés (API Poligraph, `raw/poligraph/votes/`). Il servait au prototype « Dit / a voté », retiré du site le 21/12/2026 faute de cas assez nombreux et assez sûrs (les cas publiés restent dans l’historique git).

### Structure de la page

`page/head.html`, `base.css`, `extra.css`, `body.html`, `glossaire.js`, `app.js` sont assemblés par `page/build_page.py` en un seul `docs/index.html` ; les JSON de `data/web/` sont copiés dans `docs/data/`. Ne pas modifier `docs/` à la main.

## Mettre à jour le site

```bash
bash run_all.sh
git add docs && git commit -m "Mise à jour des données" && git push
```

GitHub Pages sert le dossier `docs/` de la branche `main` (Settings > Pages). La mise en ligne prend une à deux minutes.

### Mise à jour automatique

Le workflow `.github/workflows/refresh.yml` relance `run_all.sh` chaque lundi à 5 h UTC (ou à la main : onglet Actions > « Rafraîchir les données » > Run workflow), puis `scripts/check_data.py` :

- **contrôle** les données reconstruites et fait échouer l'exécution si une source a cassé (un candidat suivi avec moins de 90 % de positions, moins de 100 questions, une liste qui perd plus de 10 % de ses éléments) ;
- **résume** les changements par rapport à `main` (positions MonVote, nouveaux votes AN et PE, fact-checks, affaires).

S'il y a du nouveau, il ouvre (ou met à jour) une PR depuis la branche `auto/donnees`, avec ce résumé. Rien n'est publié tant que la PR n'est pas fusionnée.

Réglage nécessaire une fois : Settings > Actions > General > Workflow permissions > cocher « Allow GitHub Actions to create and approve pull requests ».
On peut lancer le contrôle en local après `run_all.sh` : `python3 scripts/check_data.py`.

## Choix de méthode et limites connues

- **Positions** : celles de MonVote2027 (5 niveaux, −2 à +2). Une position peut mélanger des sources de dates différentes, et parfois les déclarations d'un proche (Bardella pour Le Pen). Les citations sont des résumés, à vérifier à la source.
- **Mesures des programmes** : les pages de Poligraph sont protégées par un défi anti-robot ; elles ne sont pas téléchargées, par choix. Les mesures clés sont curées à la main dans `page/app.js` (constante `THEMES`).
- **Votes à l'Assemblée** : la position d'un groupe est recalculée depuis le décompte des voix, car le champ officiel `positionMajoritaire` est incohérent dans environ 2 % des cas. Les taux d'accord comptent tous les scrutins publics, amendements compris. Seuls les votes sur l'ensemble d'un texte et les motions sont listés, car le titre d'un amendement ne dit pas son contenu.
- **Rattachements** : Glucksmann est rattaché au groupe socialiste, où siège Place publique. Reconquête n'a pas de groupe à l'Assemblée, le PCF n'a pas d'eurodéputé, et Nouvelle Énergie (Lisnard) comme La France humaniste (Villepin) n'ont ni groupe à l'Assemblée ni eurodéputé.
- **Votes européens** : seuls les votes finaux sur un texte sont gardés. Les propositions de rejet et les votes de procédure sont écartés, car leur sens est inversé.
- **Thèmes des votes et sujets des fact-checks** : attribués par mots-clés, donc approximatifs.
- **Taux d'accord entre partis** : deux oppositions votent souvent « contre » ensemble pour des raisons opposées. Un fort accord ne veut pas dire les mêmes idées.
- **Justice** : la base Poligraph est citoyenne et peut être incomplète. Le nombre d'affaires dépend aussi de la durée de carrière et de l'exposition médiatique.

## Licences des données

- **Votes à l'Assemblée nationale** : [open data de l'Assemblée nationale](https://data.assemblee-nationale.fr), sous Licence Ouverte (Etalab).
- **Votes au Parlement européen** : [HowTheyVote.eu](https://howtheyvote.eu), sous [Open Database License (ODbL) 1.0](https://opendatacommons.org/licenses/odbl/1-0/). `docs/data/europarl.json` est une base dérivée, publiée sous la même licence.
- **Positions des candidats** : MonVote2027 (données ouvertes, monvote2027.fr/donnees).
- **Affaires et fact-checks** : Poligraph (API publique). Les contenus restent la propriété de leurs auteurs.

Une erreur ? [Ouvrir une issue](https://github.com/Tanguyrhd/boussole-2027/issues).
