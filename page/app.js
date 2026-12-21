function T(k,txt){return `<button class="term" data-k="${k}">${txt}</button>`}
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const C=[["le_pen","Le Pen","RN"],["melenchon","Mélenchon","LFI"],["glucksmann","Glucksmann","Place publique"],["philippe","Philippe","Horizons"],["attal","Attal","Renaissance"],["retailleau","Retailleau","LR"],["zemmour","Zemmour","Reconquête"],["roussel","Roussel","PCF"],["lisnard","Lisnard","Nouvelle Énergie"],["devillepin","Villepin","La France humaniste"]];
const NAME=Object.fromEntries(C.map(c=>[c[0],c[1]]));NAME.bardella="Bardella";
const PGSLUG={le_pen:"marine-le-pen",melenchon:"jean-luc-melenchon",glucksmann:"raphael-glucksmann",philippe:"edouard-philippe",attal:"gabriel-attal",retailleau:"bruno-retailleau",zemmour:"eric-zemmour",roussel:"fabien-roussel",lisnard:"david-lisnard",devillepin:"dominique-de-villepin",bardella:"jordan-bardella"};
const LAB=["−−","−","0","+","++"], POSCLS={"-2":"m2","-1":"m1","0":"p0","1":"p1","2":"p2"};
const PG="https://poligraph.fr/elections/presidentielle-2027/themes/";
const PGL=PG+"logement-urbanisme", PGA=PG+"agriculture-alimentation";
const FH="https://lafrancehumaniste.fr/programme/reussir-a-nouveau/", NE="https://nouvelle-energie-media-prod.s3.fr-par.scw.cloud/media/legacy/2026/";
const PL="https://www.place-publique.eu/document/6J8wjk3EW8dBCLwKxa7J96/projet-placepublique-acte1.pdf", AEC="https://melenchon2027.fr/programme/livre/", RN22="https://rassemblementnational.fr/22-mesures";

/* Thèmes : 9 choisis + 3 « autres ». look = grille d'analyse propre au thème ; ms = mesures sourcées (curées à la main). */
const THEMES=[
{id:"eco",name:"Économie & budget",look:[["Combien ?","Coût ou recette annoncé, et sur quelle durée."],["Estimation indépendante","Écart entre le chiffre du candidat et un "+T("chiffrage","chiffrage")+" extérieur."],["Qui paie, qui gagne ?","Ménages modestes, classes moyennes, entreprises, plus riches."],["Effets secondaires","Évitement fiscal, emploi, prix, "+T("dette","dette")+"."]],
 ms:[["le_pen","Baisser la TVA de 20 % à 5,5 % sur carburants, fioul, gaz et électricité.","RN, 22 mesures",RN22,"old"],
 ["melenchon","SMIC à 1 700 € nets immédiatement ; salaires indexés sur l'inflation.","L'Avenir en commun, éd. 2027 (nov. 2026)",AEC+"une-economie-au-service-des-besoins/chapitre2/"],
 ["melenchon","« Héritage maximal » de 12 M€ : rien ne serait transmis au-delà ; héritages de moins de 150 000 € exonérés de droits.","L'Avenir en commun, éd. 2027 (nov. 2026)",AEC+"une-economie-au-service-des-besoins/chapitre2/"],
 ["glucksmann","SMIC à 1 600 € nets dans les deux ans.","Place publique, Acte I (juin 2025)",PL],
 ["philippe","Pacte fiscal : 50 Md€ de baisse des "+T("prod","impôts de production")+" contre 50 Md€ d'aides publiques en moins. Pas de nouvel impôt sur le quinquennat.","edouardphilippe.fr (nov. 2026)","https://www.edouardphilippe.fr/programme/entreprises"],
 ["attal","Supprimer le plafond légal d'heures supplémentaires (220 h/an par défaut).","attalpresident.fr (2026)","https://attalpresident.fr/programme/travail-salaires"],
 ["retailleau","Seuil annuel de travail porté à 1 623 h (au lieu de 1 607 h), soit deux jours de plus, rémunérés.","LR, « Travail gagnant » (déc. 2025)","https://republicains.fr/wp-content/uploads/2026/01/51705_LesRepublicains_Brochures_A5-40P_DEF.pdf"],
 ["zemmour","Réduire de 20 % la contribution française au budget de l'UE.","Reconquête, européennes 2024","https://assets.ericzemmour.fr/document/Programme%20Reconqu%C3%AAte%20Europ%C3%A9ennes%202024.pdf","old"],
 ["roussel","Bloquer le prix des carburants à 1,60 €/L.","Tract PCF (2026)","https://assets.nationbuilder.com/pcf/pages/44150/attachments/original/1789976419/tract_carburant.pdf"]]},
{id:"logement",name:"Logement",look:[["Combien et où ?","Nombre de logements, zones tendues ou non, délai réaliste."],["Qui finance ?","État, bailleurs sociaux, communes, investisseurs privés."],["Effet sur les prix","Loyers, prix d'achat, coût du foncier."],["Qui y gagne ?","Locataires, primo-accédants, propriétaires, bailleurs."]],
 ms:[["le_pen","Priorité fondée sur la nationalité pour l'accès au logement social ; abroger les interdictions liées au DPE ; remplacer MaPrimeRénov' par un dispositif « 100 % Rénov ».","Poligraph, programmes RN (2024-2025)",PGL],
 ["melenchon","Construire 200 000 logements publics par an pendant 5 ans ; geler les loyers puis les encadrer partout, à la baisse dans les grandes villes ; relever la "+T("sru","loi SRU")+" à 30 % ; limiter à 5 les logements transmissibles par héritage.","Poligraph, L'Avenir en commun (nov. 2026) et plan BTP-logement de LFI",PGL],
 ["glucksmann","Fonds national pour aider les collectivités à acheter du foncier et y développer du logement abordable ; programme « Logement d'abord » ; abroger la loi Kasbarian.","Place publique, Acte I (juin 2025)",PL],
 ["philippe","4 millions de logements en dix ans (400 000 par an) ; un prêt à taux zéro à la naissance de chaque enfant ; plus de frais de notaire sur le premier achat des moins de 35 ans.","edouardphilippe.fr (nov. 2026)","https://www.edouardphilippe.fr/programme/logement"],
 ["attal","Jusqu'à 500 000 logements supplémentaires par surélévation ; priorité de logement social pour les métiers en tension.","Poligraph, programme Renaissance (2025)",PGL],
 ["retailleau","Revenir à 450 000 logements par an ; abroger le Zéro artificialisation nette (ZAN) ; supprimer les interdictions de louer fondées sur le DPE.","Poligraph, programme LR (mai 2026)",PGL],
 ["zemmour","Supprimer la loi SRU, les crédits de la politique de la ville et l'ANAH avec MaPrimeRénov'.","Poligraph, débat, interviews et discours (sept.-déc. 2026)",PGL],
 ["roussel","Abroger la loi ELAN et revenir à 100 % de logements neufs accessibles, avec ascenseur dès le premier étage.","Poligraph, programme PCF (déc. 2025)",PGL],
 ["lisnard","Remplacer l'interdiction de louer les passoires thermiques par un bonus-malus ; réformer le DPE pour ne plus pénaliser le chauffage électrique.","Poligraph, propositions de candidature (oct. 2026)",PGL],
 ["devillepin","Monter en charge jusqu'à 500 000 logements par an ; créer une Banque publique du logement et une Garantie locative universelle.","La France humaniste, « Réussir à nouveau » (nov. 2026)",FH+"chapitre-12.html#proposition-107"]],
 gap:"Les listes ci-dessus sont partielles : Poligraph recense beaucoup plus de mesures par candidat."},
{id:"sante",name:"Santé",look:[["Accès","Déserts médicaux, délais, distance aux urgences."],["Financement","Sécu, mutuelles, "+T("ondam","ONDAM")+", hôpital public vs privé."],["Soignants","Où les trouver, en combien de temps ? On ne forme pas un médecin en 5 ans."],["Prévention","Part du curatif vs prévention et santé-environnement."]],
 ms:[["le_pen","Plan d'urgence santé de 20 Md€ ; arrêter les fermetures de lits et de maternités.","RN, 22 mesures",RN22,"old"],
 ["melenchon",T("secu100","« 100 % Sécu »")+" ; urgences, maternité ou EHPAD public à moins de 30 minutes de chaque Français.","L'Avenir en commun, éd. 2027 (nov. 2026)",AEC+"le-gout-du-futur-aux-nouvelles-frontieres-de-l-humanite/chapitre4/"],
 ["glucksmann","Sortir de la "+T("t2a","tarification à l'acte")+" à l'hôpital, lutter contre la financiarisation ; plan de prévention hors ONDAM.","Place publique, Acte I (juin 2025)",PL],
 ["philippe","Ne pas réduire les dépenses de santé mais « mieux dépenser », grâce à la prévention et aux technologies.","edouardphilippe.fr (nov. 2026)","https://www.edouardphilippe.fr/programme/comptes-publics"],
 ["zemmour","Recruter sur 5 ans 1 000 médecins salariés par l'État dans les déserts médicaux.","Programme 2022","https://assets.nationbuilder.com/themes/61c071ce4764e8b1483d1a8c/attachments/original/1648220408/programme_eric_zemmour_presidentielle_2022.pdf?1648220408","old"],
 ["roussel","Aller vers le « 100 % Sécurité sociale ».","Lettre aux soignants (2026)","https://assets.nationbuilder.com/pcf/pages/44149/attachments/original/1789976358/lettre_aux_soignants.pdf"],
 ["lisnard","Doubler le nombre d'étudiants formés d'ici 2030 ; faciliter l'exercice supervisé dès la 5e année pour lutter contre les déserts médicaux.","Nouvelle Énergie, livret Santé (2026)",NE+"05/Livret-Sante-Nouvelle-Energie.pdf"],
 ["devillepin","Plafonner le reste à charge annuel des assurés selon leur revenu.","La France humaniste, « Réussir à nouveau » (nov. 2026)",FH+"chapitre-13.html#proposition-126"]],
 gap:"Attal et Retailleau : aucune mesure santé trouvée dans les sources lues."},
{id:"retraites",name:"Retraites",look:[["Âge et durée","Qui part quand, avec combien d'annuités ?"],["Équilibre financier","Comment le système reste payé : cotisations, impôts, déficit ?"],["Les jeunes","Effet sur la pension future des actifs d'aujourd'hui."],["Modèle",T("repart","Répartition")+" ou part de "+T("capi","capitalisation")+"."]],
 ms:[["le_pen","Retraite à 60 ans pour ceux qui ont commencé avant 20 ans, avec 40 annuités.","RN, 22 mesures",RN22,"old"],
 ["melenchon","Abroger les 64 ans ; retraite à 60 ans à taux plein avec 40 annuités.","L'Avenir en commun, éd. 2027 (nov. 2026)",AEC+"mettre-en-securite-sociale/chapitre1/"],
 ["glucksmann","Abroger la réforme de 2023.","Place publique, Acte I (juin 2025)",PL]]},
{id:"solidarite",name:"Solidarité & protection sociale",look:[["Montant et ciblage","Qui reçoit quoi, à partir de quel seuil ?"],["Conditions","Activité, nationalité, durée de résidence."],["Non-recours","Une part des ayants droit ne demande pas l'aide. La mesure le corrige-t-elle ?"],["Incitation au travail","Gagne-t-on toujours plus en reprenant un emploi ?"]],
 ms:[["retailleau","« RIA socle » de 300 € par mois pour un adulte de moins de 65 ans sans activité ni revenu, en situation régulière.","LR, « Travail gagnant » (déc. 2025)","https://republicains.fr/wp-content/uploads/2026/01/51705_LesRepublicains_Brochures_A5-40P_DEF.pdf"]]},
{id:"energie",name:"Énergie & environnement",look:[["Émissions","Combien de CO₂ évité, et d'ici quand ?"],["Coût et facture","Pour l'État et pour les ménages."],["Délai réel","Un "+T("epr2","EPR2")+" ou un réseau de transport ne se construit pas en 5 ans."],["Dépendances","Gaz importé, uranium, panneaux et batteries."]],
 ms:[["le_pen","Arrêter l'éolien et démanteler progressivement les parcs ; relancer nucléaire, hydroélectricité, hydrogène.","RN, 22 mesures",RN22,"old"],
 ["melenchon","Baisser de 65 % les émissions de gaz à effet de serre d'ici 2033 ; planification écologique.","L'Avenir en commun, éd. 2027 (nov. 2026)",AEC+"pour-une-bifurcation-ecologique-et-sociale/chapitre1/"],
 ["glucksmann","Grande loi Climat : -90 % en 2040, neutralité en 2050 ; loi anti fast-fashion, score carbone obligatoire.","Place publique, Acte I (juin 2025)",PL],
 ["philippe","8 EPR de plus que les 6 déjà prévus ; renouvelables là où elles sont efficaces ; électrifier massivement les usages ; renforcer le prix du carbone aux frontières de l'UE.","edouardphilippe.fr (nov. 2026)","https://www.edouardphilippe.fr/programme/energie"],
 ["attal","Tripler le rythme de baisse des émissions (de 1,8 % à 5 % par an) ; rénovation thermique massive.","attalpresident.fr (2026)","https://attalpresident.fr/programme/dette-ecologique"],
 ["retailleau","8 EPR2 supplémentaires si les 6 premiers avancent bien ; abroger le volet électricité de la "+T("ppe","PPE 3")+" et stopper les appels d'offres solaire et éolien en mer.","LR, livret « Électricité » (2026)","https://republicains.fr/wp-content/uploads/2026/05/LR_Electricite_vFF070626.pdf"],
 ["zemmour","Supprimer l'interdiction des "+T("thermique","thermiques en 2035")+" et tout financement de l'éolien.","Reconquête, européennes 2024","https://assets.ericzemmour.fr/document/Programme%20Reconqu%C3%AAte%20Europ%C3%A9ennes%202024.pdf","old"],
 ["roussel","Baisser de 30 % les tarifs de l'électricité et du gaz ; transports publics gratuits.","Discours 40e congrès PCF (2026)","https://www.pcf.fr/40e_congres_discours_de_cloture_de_fabien_roussel"],
 ["devillepin","Poursuivre le programme des six "+T("epr2","EPR2")+", en évaluant coûts et options avant d'aller plus loin.","La France humaniste, « Réussir à nouveau » (nov. 2026)",FH+"chapitre-1.html#proposition-6"],
 ["devillepin","Un million de véhicules électriques compacts en leasing social.","La France humaniste, « Réussir à nouveau » (nov. 2026)",FH+"chapitre-12.html#proposition-114"]]},
{id:"agri",name:"Agriculture",look:[["Revenu agricole","Les agriculteurs vivent-ils mieux de leur production ?"],["Prix consommateur","Qui absorbe la hausse : distributeurs, État ou ménages ?"],["Cadre européen","La PAC et les accords commerciaux se décident à Bruxelles."],["Ressources","Eau, sols, pesticides."]],
 ms:[["le_pen","« Exception agriculturelle » : exclure l'agriculture des accords de libre-échange ; 80 % de produits français dans les cantines.","Poligraph, programmes RN (2024)",PGA],
 ["melenchon","Créer 500 000 emplois agricoles par une agriculture relocalisée, diversifiée et écologique.","L'Avenir en commun, éd. 2027 (nov. 2026)",AEC+"pour-une-bifurcation-ecologique-et-sociale/chapitre3/"],
 ["melenchon","Cantines scolaires vers le 100 % bio et local.","Poligraph, L'Avenir en commun (nov. 2026)",PGA],
 ["glucksmann","Réformer la PAC pour soutenir la majorité des agriculteurs ; revenu de transition écologique pour ceux qui changent de pratiques.","Poligraph, Place publique (mars 2026)",PGA],
 ["philippe","100 territoires de souveraineté alimentaire ; supprimer toute surtransposition agricole ; plan de transmission des exploitations.","Poligraph, propositions de candidature (juillet 2026)",PGA],
 ["attal","Contrats de transition agricole tripartites (bien-être animal, réduction des pesticides) ; origine affichée pour les produits hors UE.","Poligraph, programme Renaissance (2025)",PGA],
 ["retailleau","Reconnaître le stockage d'eau agricole comme d'« intérêt général majeur ».","Poligraph, programme LR (février 2026)",PGA],
 ["lisnard","Viser 10 000 installations par an ; créer un compte épargne aléas climatiques plafonné à une année de chiffre d'affaires.","Nouvelle Énergie, carnet Agriculture (2026)",NE+"06/AGRICULTURE.pdf"],
 ["devillepin","Réduire de moitié l'usage des phytosanitaires d'ici 2030 ; un statut d'exploitation familiale pour en maintenir 400 000.","La France humaniste, « Réussir à nouveau » (nov. 2026)",FH+"chapitre-22.html#proposition-219"],
 ["zemmour","Maintenir le budget de la PAC à 400 Md€, contre 300 Md€ proposés par la Commission européenne.","Poligraph, débat télévisé (sept. 2026)",PGA]],
 gap:"Roussel n'a aucune mesure agriculture publiée sur Poligraph. Liste partielle pour les autres."},
{id:"immig",name:"Immigration",look:[["Faisabilité juridique","Constitution, "+T("cedh","CEDH")+", droit de l'UE : la mesure tient-elle ?"],["Chiffres réels","Flux par motif : travail, famille, asile, études."],["Exécution","Une loi ne suffit pas : voir le faible taux d'exécution des "+T("oqtf","OQTF")+"."],["Économie","Besoins des secteurs en tension (santé, BTP, agriculture)."]],ms:[]},
{id:"instit",name:"Institutions",look:[["Révision requise ?","Beaucoup de mesures exigent une "+T("rev","révision constitutionnelle")+"."],["Équilibre des pouvoirs","Président, Parlement, juges, citoyens."],["Garde-fous","Que se passe-t-il si la mesure est mal utilisée ?"],["Majorité nécessaire","Le président seul ne peut presque rien changer ici."]],ms:[]},
{id:"securite",name:"Sécurité & justice",extra:1,look:[["Effet mesuré","La mesure a-t-elle fait baisser la délinquance là où elle a été essayée ?"],["Capacité","Places de prison, juges, policiers : existent-ils ?"],["Libertés","Quels contrôles, quels recours ?"],["Constitution","Peines automatiques, mineurs : le juge constitutionnel veille."]],ms:[]},
{id:"monde",name:"Europe & international",extra:1,look:[["Cadre européen","Ce qui se décide à Paris, et ce qui se décide à Bruxelles."],["Alliances","OTAN, Ukraine, relations avec la Russie et les États-Unis."],["Coût","Budget de la défense, contribution à l'UE."],["Crédibilité","Une sortie ou un veto a des conséquences : lesquelles ?"]],ms:[]},
{id:"societe",name:"Société & éducation",extra:1,look:[["Droits","Qui gagne ou perd un droit ?"],["Consensus","Existe-t-il une majorité dans l'opinion et au Parlement ?"],["Mise en œuvre","Moyens, délais, acteurs concernés."],["Valeurs","Ici, les désaccords sont souvent de principe plus que de chiffres."]],ms:[]}
];

const KEY="boussole2027_v2";
let S={a:{},w:{}};
try{const r=localStorage.getItem(KEY)||localStorage.getItem("boussole2027_v1");if(r){S=JSON.parse(r);
 /* migration v1 -> v2 : ancienne clé "eco0" vers id de question MonVote */
 const MAP={eco:["q3","q38","q18","q39","q41","q9"],sante:["q8","q19","q16"],retraites:["q4","q31"],solidarite:["q45","q24","q46","q11"],energie:["q10","q15","q44"],agri:["q37"],immig:["q1","q21","q42","q22"],instit:["q7","q13","q33","q12"]};
 for(const k of Object.keys(S.a)){const m=k.match(/^([a-z]+)(\d+)$/);if(m&&MAP[m[1]]){S.a[MAP[m[1]][+m[2]]]=S.a[k];delete S.a[k]}}}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}

let Q=[],AFF=[],FC=[],META={};
let curTheme="eco", openSrc=null; /* openSrc = qid|cand */

function srcHTML(q,c){
 const l=q.src[c]||[];
 if(!l.length)return `<div class="srcpanel"><h5>${NAME[c]}</h5><p class="src">Aucune source publiée par MonVote2027 pour cette position.</p></div>`;
 return `<div class="srcpanel"><h5>${NAME[c]} : ${q.pos[c]==null?"pas de position":LAB[q.pos[c]+2]}</h5>${l.map(s=>`<div class="srcitem"><div class="meta"><span class="badge-type${s.type.startsWith("Vote")?" vote":""}">${esc(s.type)}</span>${esc(s.date)}</div><div><b>${esc(s.titre)}</b></div>${s.citation?`<div class="cit">${esc(s.citation)}</div>`:""}${s.url?`<a class="src" href="${esc(s.url)}" target="_blank" rel="noopener">Voir la source</a>`:""}</div>`).join("")}<p class="src">Citations résumées par MonVote2027 : vérifie la source avant de citer.</p></div>`;
}
/* Les positions des candidats sont repliées par défaut, avant comme après la réponse,
   pour ne pas influencer. Un bouton les affiche ou les replie, question par question (non mémorisé). */
const peek=new Set(), openD=new Set(); /* openD : blocs dépliés, gardés ouverts quand la page se redessine */
function qHTML(q){
 const mine=S.a[q.qid], shown=peek.has(q.qid);
 const mineH=`<div class="mine"><span class="lbl">Ton avis</span><div class="vote">${[-2,-1,0,1,2].map(v=>`<button data-q="${q.qid}" data-v="${v}" aria-pressed="${mine===v}">${LAB[v+2]}</button>`).join("")}</div></div>`;
 const head=`<div class="q"><h4>${esc(q.text)}</h4>${q.context?`<details class="ctxd" data-dk="ctx-${q.qid}"${openD.has("ctx-"+q.qid)?" open":""}><summary>Comprendre la question</summary><p class="ctx">${esc(q.context)}</p></details>`:""}${mineH}`;
 const tog=`<p class="qhide"><button class="qtog" data-peek="${q.qid}" aria-expanded="${shown}">${shown?"Masquer les positions des candidats ▴":mine===undefined?"Voir les positions des candidats sans répondre ▾":"Voir les positions des candidats ▾"}</button></p>`;
 if(!shown)return head+tog+`</div>`;
 const cols=[-2,-1,0,1,2].map(v=>`<div class="col c${v}${mine===v?" me":""}"><div class="lab">${LAB[v+2]}</div>${mine===v?'<span class="meTag">Toi</span>':""}${C.filter(c=>q.pos[c[0]]===v).map(c=>{const voted=(q.src[c[0]]||[]).some(s=>s.type.startsWith("Vote"));return `<button class="cand${voted?" voted":""}" data-src="${q.qid}|${c[0]}" aria-pressed="${openSrc===q.qid+"|"+c[0]}" title="${voted?"Position appuyée sur un vote":"Voir les sources"}">${c[1]}${voted?'<span class="vmark">vote</span>':""}</button>`}).join("")}</div>`).join("");
 const missing=C.filter(c=>q.pos[c[0]]==null).map(c=>c[1]);
 const os=openSrc&&openSrc.startsWith(q.qid+"|")?srcHTML(q,openSrc.split("|")[1]):"";
 return head+tog+`<div class="scale">${cols}</div>${missing.length?`<p class="src">Sans position : ${missing.join(", ")}</p>`:""}${os}</div>`;
}
function renderThemes(){
 const th=THEMES.find(t=>t.id===curTheme), qs=Q.filter(q=>q.theme===th.id);
 const chip=t=>`<button class="chip" data-th="${t.id}" aria-pressed="${t.id===curTheme}">${t.name}</button>`;
 let h=`<p class="me-how">Choisis un thème, puis donne ton avis sur chaque question. Ton classement des candidats se met à jour <span class="me-where">à droite</span>.</p><div class="me-grid"><div class="me-main"><div class="themepick"><div class="chips" role="group" aria-label="Thèmes principaux">${THEMES.filter(t=>!t.extra).map(chip).join("")}</div><div class="chipgrp"><span class="grplab">Autres thèmes</span><div class="chips" role="group" aria-label="Autres thèmes">${THEMES.filter(t=>t.extra).map(chip).join("")}</div></div></div>
 <div class="block"><h2>${th.name}</h2></div>
 <details class="lookd" data-dk="look"${openD.has("look")?" open":""}><summary>Ce qu'il faut regarder sur ce thème</summary><div class="lookfor">${th.look.map(l=>`<div><b>${l[0]}</b><span>${l[1]}</span></div>`).join("")}</div></details>
 <div class="block"><h3>${qs.length} question${qs.length>1?"s":""} qui séparent les candidats</h3>
 <p class="src">Les positions des candidats (MonVote2027) restent repliées pour ne pas t'influencer : ouvre-les sous chaque question. La marque <span class="vmark">vote</span> signale une position appuyée sur un vote au Parlement.</p>
 ${qs.map(qHTML).join("")}</div>`;
 if(th.gap)h+=`<p class="note">${th.gap}</p>`;
 if(th.ms.length)h+=`<details class="block msd" data-dk="ms"${openD.has("ms")?" open":""}><summary><h3>Mesures phares sourcées (${th.ms.length})</h3></summary><div class="measures">${th.ms.map(m=>`<div class="m"><div class="who">${NAME[m[0]]}</div><div class="what">${m[1]}${m[4]==="old"?'<span class="tag old">source 2022-2024</span>':""}<div class="src"><a href="${m[3]}" target="_blank" rel="noopener">${m[2]}</a></div></div></div>`).join("")}</div>
 <p class="src">Absent de la liste = aucune mesure trouvée dans les sources lues, pas forcément absence de proposition.</p></details>`;
 h+=`</div><aside class="me-aside" id="aff-box"></aside></div>`;
 document.getElementById("v-themes").innerHTML=h;
 renderAff();
}

/* Mon affinité : bloc en tête de « Comparer > Thème par thème », recalculé à chaque réponse. */
let affOpen=false, affMob=false;
/* Score d'affinité : même calcul partout (Me situer, arrivée du parcours). Renvoie [[ligne de C, score 0-1 ou null], …] du plus proche au plus éloigné. */
function affinity(){const res=C.map(c=>{let num=0,den=0;Q.forEach(q=>{const u=S.a[q.qid],p=q.pos[c[0]];if(u===undefined||p==null)return;num+=4-Math.abs(u-p);den+=4});return [c,den?num/den:null]});
 return res.sort((a,b)=>(b[1]??-1)-(a[1]??-1))}
const nAnswered=()=>Object.keys(S.a).filter(k=>Q.some(q=>q.qid===k)).length;
function renderAff(){
 const box=document.getElementById("aff-box");if(!box)return;
 const res=affinity(), n=nAnswered();
 const pct=s=>s===null?"—":Math.round(s*100)+" %";
 /* barre résumée, visible seulement sur mobile (le panneau y est replié en bas de l'écran) */
 const mob=`<button class="aff-mob" id="aff-mob" aria-expanded="${affMob}"><span><b>Mon classement</b> · ${n} réponse${n>1?"s":""}</span><span>${n?`${res[0][0][1]} ${pct(res[0][1])}`:"réponds à une question"} ${affMob?"▾":"▴"}</span></button>`;
 let h=`<div class="aff-panel${affMob?" open":""}"><h3>Mon classement</h3><p class="src">${n} question${n>1?"s":""} répondue${n>1?"s":""} sur ${Q.length}</p>`;
 if(!n)h+=`<p class="aff-empty">Clique sur ton avis sous une question : les candidats se classeront ici, du plus proche au plus éloigné de toi.</p>`;
 else h+=`<div class="aff-bars">${res.map(([c,s],i)=>`<div class="abar"><span class="an">${c[1]}</span><span class="v">${pct(s)}</span><span class="track"><span class="fill" style="width:${s===null?0:Math.round(s*100)}%"></span></span></div>`).join("")}</div>
 ${n<10?`<p class="src">Avec ${n} réponse${n>1?"s":""}, ce classement change encore beaucoup : réponds à une dizaine de questions au moins.</p>`:""}`;
 h+=`<details id="aff-det"${affOpen?" open":""}><summary class="src">Comment c'est calculé · sauvegarder</summary>
 <p class="src">Pour chaque question, plus ton avis est proche de celui du candidat, plus il marque de points. Toutes les questions comptent autant.</p>
 <p class="src"><b>Ce score ne dit pas pour qui voter</b> : il ignore le réalisme, le financement, les votes passés et la probité.</p>
 <p class="src">Tes réponses restent dans ce navigateur. Pour les retrouver ailleurs, copie ce texte et colle-le sur l'autre appareil.</p>
 <textarea id="exp" aria-label="Export">${esc(JSON.stringify(S))}</textarea>
 <div class="aff-btns"><button class="btn" id="cp">Copier</button><button class="btn ghost" id="imp">Importer</button><button class="btn ghost" id="rst">Tout effacer</button></div><p class="src" id="msg"></p></details></div>`;
 box.innerHTML=mob+h;
}
document.addEventListener("click",e=>{if(e.target.closest("#aff-mob")){affMob=!affMob;renderAff()}});

const THNAME=Object.fromEntries(THEMES.map(t=>[t.id,t.name]));
const posKey=p=>p==null?"na":p>0?"pour":p<0?"contre":"neutre";
/* accord avec moi : écart d'au plus 1 cran = accord, d'au moins 3 crans = désaccord */
const meKey=(q,c)=>{const u=S.a[q.qid],p=q.pos[c];if(u===undefined||p==null)return "na";const d=Math.abs(u-p);return d<=1?"accord":d>=3?"desaccord":"entre"};
function sel(id,label,opts,cur){return `<div class="fctl"><label for="${id}" class="mono">${label}</label><select id="${id}">${opts.map(([v,t])=>`<option value="${v}"${cur===v?" selected":""}>${t}</option>`).join("")}</select></div>`}
function seg(name,opts,cur){return `<div class="fctl"><span class="mono">Affichage</span><div class="seg" role="group">${opts.map(([v,t])=>`<button data-seg="${name}" data-val="${v}" aria-pressed="${cur===v}">${t}</button>`).join("")}</div></div>`}
/* ---------- Votes des partis : Assemblée nationale (open data AN) et Parlement européen (HowTheyVote.eu, ODbL) ---------- */
let EP=[], AN={pairs:{},votes:[],n:{}};
const PORD=["melenchon","roussel","glucksmann","attal","philippe","retailleau","le_pen","zemmour"];
const PARTY={le_pen:{an:"RN",ep:"RN"},melenchon:{an:"LFI",ep:"LFI"},glucksmann:{an:"Socialistes",ep:"Place publique"},attal:{an:"Renaissance",ep:"Renaissance"},philippe:{an:"Horizons",ep:"Horizons"},retailleau:{an:"LR",ep:"LR"},roussel:{an:"PCF (GDR)",ep:null},zemmour:{an:null,ep:"Reconquête"},lisnard:{an:null,ep:null},devillepin:{an:null,ep:null}}; /* Lisnard, Villepin : ni groupe à l'Assemblée ni eurodéputés */
const EPLAB={"1":"Pour","-1":"Contre","0":"Abst."};
const THEP=x=>THNAME[x]||"Autre";
let PV={ch:"an",theme:"all",focus:"le_pen",a:"le_pen",b:"melenchon",mode:"desaccord",q:"",n:20};
const pAvail=ch=>PORD.filter(c=>PARTY[c][ch]);
const pName=(c,ch=PV.ch)=>PARTY[c][ch];
const pFull=(c,ch=PV.ch)=>`${PARTY[c][ch]} <span class="fam">${NAME[c]}</span>`;
function pPos(v,c,ch=PV.ch){const d=ch==="an"?v.grp[c]:v.deleg[c];return d?d[0]:null}
function pCoh(v,c,ch=PV.ch){const d=ch==="an"?v.grp[c]:v.deleg[c];return d?d[1]:null}
function pVotes(ch=PV.ch,th=PV.theme){const vs=ch==="an"?AN.votes:EP;return th==="all"?vs:vs.filter(v=>v.themes.includes(th))}
/* taux d'accord : à l'Assemblée, pré-calculé sur tous les scrutins (amendements compris) ; en Europe, calculé ici */
function pAgree(a,b,ch=PV.ch,th=PV.theme){
 if(ch==="an"){const m=AN.pairs[th]||{};const k=[a,b].sort().join("|");return m[k]||[null,0]}
 let n=0,s=0;for(const v of pVotes("ep",th)){const x=pPos(v,a,"ep"),y=pPos(v,b,"ep");if(x==null||y==null)continue;n++;if(x===y)s++}return [n?s/n:null,n]}
function pBadge(p){return p==null?'<span class="posb p0">absent</span>':`<span class="posb ${p>0?"p2":p<0?"m2":"p0"}">${EPLAB[p]}</span>`}
const anUrl=v=>`https://www.assemblee-nationale.fr/dyn/${v.leg}/scrutins/${v.n}`;
function renderEP(){
 const box=document.getElementById("votes-ep");if(!EP.length&&!AN.votes.length){box.innerHTML="";return}
 const ch=PV.ch, P=pAvail(ch); if(!P.includes(PV.focus))PV.focus=P[0];
 const sub=PV.sub||"prox";
 const subnav=`<div class="subnav" role="tablist">${[["prox","Proximité entre partis"],["dit","Dit / a voté"]].map(([v,t])=>`<button role="tab" data-psub="${v}" aria-selected="${sub===v}">${t}</button>`).join("")}</div>`;
 const head=`<div class="block"><h2>Votes</h2><p class="lede">Comment chaque parti vote réellement : pas des déclarations, des votes inscrits au procès-verbal. Choisis un parti pour voir avec qui il vote le plus, puis touche une barre pour voir les votes où les deux partis se séparent.</p></div>${subnav}`;
 if(sub==="dit"){
  box.innerHTML=head+`<div id="dit-vote">${ditVoteHTML()}</div>`;
  return}
 const themes=ch==="an"?Object.keys(AN.pairs).filter(t=>t!=="all"&&AN.n[t]>=40):[...new Set(EP.flatMap(v=>v.themes))];
 const nTot=ch==="an"?(AN.n[PV.theme]||0):pVotes().length;
 const others=P.filter(c=>c!==PV.focus).map(c=>[c,...pAgree(PV.focus,c)]).filter(x=>x[1]!=null).sort((x,y)=>y[1]-x[1]);
 const canDuel=c=>C.some(x=>x[0]===c);
 const bars=`<div class="pbars">${others.map(([c,r,n])=>`<button class="pbar" data-pcmp="${c}" aria-expanded="${PV.cmp===c}"><span class="pn">${pFull(c)}</span><span class="ptrack"><span class="pfill" style="width:${Math.round(r*100)}%"></span></span><span class="v">${Math.round(r*100)} %</span></button>`).join("")}</div>`;
 const cell=(a,b)=>{if(a===b)return '<td class="mx-self">—</td>';const [r,n]=pAgree(a,b);return r==null?'<td>·</td>':`<td style="background:color-mix(in srgb,var(--pos) ${Math.round(Math.max(0,Math.min(1,(r-0.2)/0.75))*100)}%,var(--surface))${r>0.7?";color:var(--bg)":""}" title="${pName(a)} / ${pName(b)} : ${Math.round(r*100)} % sur ${n} votes">${Math.round(r*100)}</td>`};
 const matrix=`<div class="tbl"><table class="mx"><thead><tr><th></th>${P.map(d=>`<th>${pName(d)}</th>`).join("")}</tr></thead><tbody>${P.map(a=>`<tr><th>${pName(a)}</th>${P.map(b=>cell(a,b)).join("")}</tr>`).join("")}</tbody></table></div>`;
 const missing=ch==="an"?"Reconquête, Nouvelle Énergie (Lisnard) et La France humaniste (Villepin) n'ont pas de groupe à l'Assemblée.":"Le PCF, Nouvelle Énergie (Lisnard) et La France humaniste (Villepin) n'ont pas d'eurodéputé.";
 box.innerHTML=head+`<div class="pswitch"><div class="seg" role="group" aria-label="Assemblée">${[["an","Assemblée nationale"],["ep","Parlement européen"]].map(([v,t])=>`<button data-pch="${v}" aria-pressed="${ch===v}">${t}</button>`).join("")}</div>
 ${sel("pv-theme","Thème",[["all","Tous les thèmes"],...THEMES.filter(t=>themes.includes(t.id)).map(t=>[t.id,t.name])],PV.theme)}</div>
 <div class="block" id="p-qui"><h3>Avec qui vote ce parti ?</h3>
 <div class="chips" role="group" aria-label="Choisir un parti">${P.map(c=>`<button class="chip" data-pfocus="${c}" aria-pressed="${PV.focus===c}">${pName(c)}</button>`).join("")}</div>
 <p class="agree">${pName(PV.focus)} vote comme…</p>${bars}
 <p class="src">Part des votes où les deux partis ont eu la même position (pour, contre ou abstention). Deux oppositions votent souvent « contre » ensemble, pour des raisons opposées : un fort accord ne veut pas dire mêmes idées. Touche une barre pour voir, juste en dessous, les votes où ces deux partis se séparent.</p>${PV.cmp&&PV.cmp!==PV.focus&&P.includes(PV.cmp)?cmpHTML(PV.focus,PV.cmp,ch):""}
 <details><summary class="src">Voir tous les partis d'un coup (tableau)</summary>${matrix}<p class="src">Partis rangés de la gauche vers la droite. Plus la case est foncée, plus ils votent pareil.</p></details></div>
 <p class="src">${ch==="an"?`Position de chaque groupe sur ${nTot.toLocaleString("fr-FR")} scrutins publics depuis juillet 2022, amendements compris (open data de l'Assemblée nationale). Glucksmann : Place publique siège dans le groupe socialiste.`:`Position majoritaire des eurodéputés français de chaque parti sur ${nTot.toLocaleString("fr-FR")} votes finaux depuis 2019 (HowTheyVote.eu, licence ODbL).`} ${missing}</p>`;
}
/* Dans Votes : les votes où deux partis se séparent, affichés sous les barres (on reste sur la page). */
function cmpHTML(a,b,ch){const d=partyDiff(a,b,ch);
 return `<div class="card pcmp" id="pcmp"><div class="pcmp-h"><h3>Où ${pName(a,ch)} et ${pName(b,ch)} votent différemment</h3><button class="btn ghost" data-pcmp="${b}">Fermer</button></div>
 <p class="src">${d.n} vote${d.n>1?"s":""} où l'un a voté pour, contre ou s'est abstenu, et l'autre autrement. Rangés par thème : ouvre un thème pour les voir.</p>${d.cards||'<p class="src">Aucun vote où ils se séparent.</p>'}</div>`}
/* votes de deux partis, rangés par thème (utilisé dans Votes et dans Face à face) */
function partyDiff(a,b,ch){
 const vs=pVotes(ch,"all").filter(v=>{const x=pPos(v,a,ch),y=pPos(v,b,ch);return x!=null&&y!=null&&x!==y});
 const ths=[...THEMES.map(t=>t.id),"autre"];
 const TYP={texte:"Vote sur le texte",motion:"Motion"};
 const row=v=>`<div class="pvrow"><div class="pvt"><span class="mono">${esc(v.date)}</span> ${ch==="an"?`<span class="fam">${TYP[v.type]||""}</span> `:""}${esc(ch==="an"?v.titre.replace(/^l'ensemble (du |de la |de l')/,"").replace(/^./,x=>x.toUpperCase()):v.titre)} <a class="src" href="${ch==="an"?anUrl(v):`https://howtheyvote.eu/votes/${v.id}`}" target="_blank" rel="noopener">source</a></div><div class="eppos"><span>${PARTY[a][ch]} ${pBadge(pPos(v,a,ch))}</span><span>${PARTY[b][ch]} ${pBadge(pPos(v,b,ch))}</span></div></div>`;
 const cards=ths.map(t=>{const l=vs.filter(v=>(v.themes[0]||"autre")===t);if(!l.length)return "";const shown=l.slice(0,10);
  return `<details class="dcard pdcard"><summary><span class="dname">${t==="autre"?"Autres sujets":THNAME[t]}</span><span class="dcount mono"><b class="t-opp">${l.length} vote${l.length>1?"s":""} où ils divergent</b></span></summary><div class="dgrp">${shown.map(row).join("")}${l.length>10?`<p class="src">… et ${l.length-10} autres.</p>`:""}</div></details>`}).join("");
 return {n:vs.length,cards}}

/* ---------- Dit / a voté : cas vérifiés un par un (24/10/2026) ----------
   Repérés par comparaison automatique des positions MonVote2027 et des votes, puis vérifiés à la main :
   vote contrôlé sur le registre officiel (Assemblée) ou HowTheyVote (Parlement européen), déclaration retrouvée à sa source. */
const DITVOTE=[
 {cand:"le_pen",parti:"RN",sujet:"RSA conditionné à des heures d'activité",verdict:"inc",niveau:"Déclaration du président du parti, votes de la candidate et de son groupe",
  dit:{date:"4 février 2024",qui:"Jordan Bardella, président du RN",txt:"Interrogé sur le RSA conditionné à 15 heures d'activité, il estime qu'« il faut des contreparties aux prestations sociales de ce type ».",src:[["France 3, Dimanche en politique (annonce de l'émission)","https://www.francetvpro.fr/contenu-de-presse/65104333"],["Fondation Jean-Jaurès, citant Libération du 5/02/2024","https://www.jean-jaures.org/publication/les-contradictions-du-programme-social-du-rassemblement-national/"]]},
  vote:{date:"10 octobre et 14 novembre 2023",qui:"Marine Le Pen et le groupe RN, Assemblée nationale",txt:"Contre la loi pour le plein emploi, qui instaure les 15 heures d'activité pour les allocataires du RSA : 88 députés RN contre en première lecture (dont Marine Le Pen), 49 contre sur le texte final.",src:[["Scrutin du 10/10/2023","https://www.assemblee-nationale.fr/dyn/16/scrutins/2717"],["Scrutin du 14/11/2023","https://www.assemblee-nationale.fr/dyn/16/scrutins/2965"]]},
  nuance:"La déclaration est postérieure aux votes : contradiction entre le président du parti et ses députés, ou changement de ligne."},
 {cand:"le_pen",parti:"RN",sujet:"Régulation des réseaux sociaux (DSA)",verdict:"evo",niveau:"Votes et déclarations de Jordan Bardella, eurodéputé et président du RN",
  vote:{date:"20 janvier puis 5 juillet 2022",qui:"Jordan Bardella, Parlement européen",txt:"Vote pour le règlement européen sur les services numériques (DSA) en première lecture, puis s'abstient lors de son adoption finale.",src:[["Vote du 20/01/2022","https://howtheyvote.eu/votes/139040"],["Vote du 05/07/2022","https://howtheyvote.eu/votes/146649"]]},
  dit:{date:"janvier 2025 et 2026",qui:"Patriotes pour l'Europe (groupe présidé par Bardella), puis Jordan Bardella",txt:"Le groupe lance une pétition accusant le DSA de censurer certaines opinions ; Bardella dénonce en 2026 une « mise au pas des réseaux sociaux » par les macronistes.",src:[["IREDIC, janvier 2025","https://iredic.fr/2025/01/27/manipulation-ou-regulation-entre-polemique-et-realite-dans-les-accusations-de-jordan-bardella-contre-lunion-europeenne/"],["Le JDD, 2026","https://www.lejdd.fr/politique/mise-au-pas-des-reseaux-sociaux-pour-bardella-les-macronistes-sont-prets-a-pietiner-la-democratie-167184"]]},
  nuance:"Pour, puis abstention, puis opposition déclarée : un changement de position progressif, pas une contradiction au même moment."},
 {cand:"melenchon",parti:"LFI",sujet:"Soutien militaire à l'Ukraine",verdict:"inc",niveau:"Déclarations du parti, vote de ses eurodéputés",
  dit:{date:"mars 2024 et mars 2025",qui:"La France insoumise, Jean-Luc Mélenchon",txt:"LFI s'oppose à « toute escalade militaire » et prône la négociation. Mélenchon : la France doit « choisir le camp de la paix, et non celui des tensions et des escalades militaires ».",src:[["L'insoumission, 12/03/2024","https://linsoumission.fr/2024/03/12/guerre-ukraine-lfi-paix/"],["Blog de Jean-Luc Mélenchon, 9/03/2025","https://melenchon.fr/2025/03/09/si-tu-veux-la-paix-organise-la/"]]},
  vote:{date:"17 juillet 2024",qui:"Les 9 eurodéputés LFI, Parlement européen",txt:"Votent pour la résolution sur le soutien continu à l'Ukraine, qui appelle à lui « fournir un soutien militaire aussi longtemps et sous quelque forme que ce soit nécessaire » (495 pour, 137 contre).",src:[["Vote du 17/07/2024","https://howtheyvote.eu/votes/169362"]]},
  nuance:"Mélenchon n'est pas eurodéputé : c'est le vote de son parti. La résolution contient aussi des volets financiers, humanitaires et des sanctions. Nous n'avons pas trouvé d'explication de vote de LFI."},
 {cand:"retailleau",parti:"LR",sujet:"Taxe carbone sur les carburants",verdict:"inc",niveau:"Déclaration du candidat, vote des eurodéputés de son parti",
  dit:{date:"4 décembre 2018",qui:"Bruno Retailleau, président du groupe LR au Sénat",txt:"Juge le moratoire sur la hausse de la taxe carbone « absolument insuffisant » et demande une annulation : « J'espère que ce moratoire est en réalité une annulation qui ne veut pas dire son nom. »",src:[["Public Sénat, 4/12/2018","https://www.publicsenat.fr/article/politique/moratoire-sur-la-hausse-des-taxes-sur-le-carburant-c-est-insuffisant-selon-bruno"]]},
  vote:{date:"18 avril 2023",qui:"Eurodéputés LR (7 sur 8, le 8e n'a pas voté), Parlement européen",txt:"Votent la réforme du marché carbone européen, qui crée un prix du carbone sur les carburants et le chauffage (« ETS2 »), prévu pour 2027 puis reporté à 2028 : environ 11 à 13 centimes de plus par litre selon les estimations.",src:[["Vote du 18/04/2023","https://howtheyvote.eu/votes/154173"],["Commission européenne : lancement de l'ETS2 en 2028","https://climate.ec.europa.eu/news-other-reads/news/commission-welcomes-agreement-key-safeguards-new-emissions-trading-system-buildings-and-road-2026-06-11_en"],["Institut Delors, l'ETS2 en infographie","https://institutdelors.eu/content/uploads/2025/10/Infographie_ETS2_gilet_jaune_transition_verte_Nguyen_FR.pdf"]]},
  nuance:"La déclaration date de 2018. La réforme s'accompagne d'un Fonds social pour le climat destiné aux ménages modestes."}
];
/* Pistes à vérifier : écart repéré et vote confirmé, mais déclaration introuvable, position nuancée ou lien indirect.
   Ce ne sont PAS des incohérences établies. */
const AVERIF=[
 {cand:"le_pen",parti:"RN",sujet:"Crime d'écocide",etabli:"Jordan Bardella et les eurodéputés RN votent pour la directive européenne sur la protection de l'environnement par le droit pénal (27/02/2024), qui vise des atteintes « comparables à un écocide ».",src:[["Vote du 27/02/2024","https://howtheyvote.eu/votes/164462"]],manque:"MonVote classe Marine Le Pen « tout à fait contre » le crime d'écocide, mais sa source ne parle pas d'écocide. Nous n'avons trouvé aucune déclaration du RN sur le sujet."},
 {cand:"philippe",parti:"Horizons",sujet:"Fin des voitures thermiques neuves en 2035",etabli:"Les eurodéputés Horizons (Gilles Boyer, Nathalie Loiseau) votent pour l'objectif de 2035 au Parlement européen (08/06/2022).",src:[["Vote du 08/06/2022","https://howtheyvote.eu/votes/144009"],["Loi d'orientation des mobilités, vie-publique.fr","https://vie-publique.fr/loi/20809-loi-du-24-decembre-2019-dorientation-des-mobilites-lom"]],manque:"MonVote place Édouard Philippe « plutôt contre » mais ne cite aucune source, et nous n'en avons pas trouvé. À l'inverse, son gouvernement a fait voter en 2019 la loi d'orientation des mobilités, qui prévoit la fin des ventes de voitures à énergies fossiles d'ici 2040."},
 {cand:"glucksmann",parti:"Place publique",sujet:"Nouveaux réacteurs nucléaires",etabli:"Raphaël Glucksmann vote pour l'objection à l'inclusion du nucléaire et du gaz dans la taxonomie verte européenne (06/07/2022), puis contre la résolution européenne sur les petits réacteurs nucléaires (12/12/2023). Il vote en revanche pour le règlement sur l'industrie « zéro net », qui inclut le nucléaire (25/04/2024).",src:[["Vote du 06/07/2022","https://howtheyvote.eu/votes/146888"],["Vote du 12/12/2023","https://howtheyvote.eu/votes/162205"],["Vote du 25/04/2024","https://howtheyvote.eu/votes/168485"],["Son plan énergie, 9/11/2026","https://www.les-energies-renouvelables.eu/article/actualites/energies/glucksmann-veut-plus-que-doubler-les-renouvelables-dici-2035-sans-lacher-le-nucleaire-2522/"]],manque:"Le 9/11/2026, il « juge nécessaire un programme de nouveaux réacteurs », dont l'ampleur dépendrait d'une expertise de la Cour des comptes. Ce serait une évolution, mais ses votes sont mêlés : l'objection de 2022 visait aussi le gaz, et la résolution de 2023 ne portait que sur les petits réacteurs."},
];
const DVLAB={inc:["Incohérence","def"],evo:["A changé de position","nondef"]};
function ditVoteHTML(){
 const side=(lab,x)=>`<div class="dv-side"><div class="dv-lab">${lab}</div><div class="mono dv-date">${esc(x.date)}</div><div class="dv-qui">${esc(x.qui)}</div><p>${esc(x.txt)}</p><div class="src">${x.src.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`).join(" · ")}</div></div>`;
 const issue=c=>`https://github.com/Tanguyrhd/boussole-2027/issues/new?title=${encodeURIComponent("Dit / a voté : "+NAME[c.cand]+" — "+c.sujet)}`;
 const cards=DITVOTE.map(c=>{const first=c.sujet==="Nouveaux réacteurs nucléaires"||c.sujet.startsWith("Régulation")?[["A voté",c.vote],["Puis a dit",c.dit]]:[["A dit",c.dit],["A voté",c.vote]];
  return `<article class="dvcard"><div class="dv-top"><span class="st ${DVLAB[c.verdict][1]}">${DVLAB[c.verdict][0]}</span><span class="fam">${esc(c.niveau)}</span></div>
  <h3>${NAME[c.cand]} <span class="fam">${esc(c.parti)}</span> · ${esc(c.sujet)}</h3>
  <div class="dv-grid">${first.map(([l,x])=>side(l,x)).join("")}</div>
  <p class="dv-nuance"><b>À savoir :</b> ${esc(c.nuance)}</p>
  <p class="src"><a href="${issue(c)}" target="_blank" rel="noopener">Signaler une erreur sur ce cas</a></p></article>`}).join("");
 const cnt=C.map(c=>[c[1],DITVOTE.filter(d=>d.cand===c[0]).length]);
 return `<div class="block"><h3>Dit / a voté</h3><p>Ce qu'un candidat ou son parti affirme, à côté de ce que lui ou son groupe a réellement voté sur le même sujet.</p>
 <p class="src">Comment ces cas ont été choisis : une comparaison automatique des 100 positions MonVote2027 avec les votes à l'Assemblée et au Parlement européen a produit 74 alertes. Chacune a été relue à la main : la plupart tombent à l'examen (vote tactique, texte plus large que la question, vote contre un texte jugé trop faible, désaccord sur le moyen). Restent ${DITVOTE.length} cas, retenus seulement si le vote est confirmé sur le registre officiel et la déclaration retrouvée à sa source, et ${AVERIF.length} <a href="#a-verifier">pistes à vérifier</a>. Les votes d'amendements ont aussi été examinés : sur l'économie, le budget et les retraites (2024-2026), et sur la réforme des retraites de 2023 (172 scrutins relus avec le texte de chaque amendement). Les partis y votent presque toujours selon leurs positions, et aucun nouveau cas n'en ressort. La loi immigration de 2023 n'a donné lieu à aucun vote d'amendement en séance, l'Assemblée ayant adopté une motion de rejet. Des pistes sont aussi tombées après recherche, par exemple : Glucksmann sur l'âge de départ (il demande l'abrogation de la réforme de 2023, que son groupe a votée en 2025), Place publique contre le règlement européen « retour » (texte jugé inefficace pour exécuter les OQTF), LR contre le code frontières Schengen (qui plafonne les contrôles aux frontières nationales que Retailleau veut permanents).</p></div>
 <div class="note">Aucun cas pour un candidat ne veut pas dire qu'il est cohérent. Plusieurs candidats n'ont jamais siégé au Parlement, et beaucoup de votes portent sur des textes plus larges que la question posée. Cas par candidat à ce jour : ${cnt.map(([n,k])=>`${n} ${k}`).join(" · ")}.</div>
 <div class="dvcards">${cards}</div>
 <div class="block" id="a-verifier"><h3>Pistes à vérifier</h3>
 <p class="src">Ici, le vote est confirmé, mais l'écart avec ce que dit le candidat n'est pas établi : déclaration introuvable, position nuancée ou lien indirect. <b>Ce ne sont pas des incohérences.</b> Ce sont des questions ouvertes, en attente de recherches. Si tu as une source, signale-la.</p></div>
 <div class="dvcards">${AVERIF.map(c=>`<article class="dvcard avcard"><div class="dv-top"><span class="st cours">À vérifier</span></div>
  <h3>${NAME[c.cand]} <span class="fam">${esc(c.parti)}</span> · ${esc(c.sujet)}</h3>
  <div class="dv-grid"><div class="dv-side"><div class="dv-lab">Ce qui est établi</div><p>${esc(c.etabli)}</p><div class="src">${c.src.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`).join(" · ")}</div></div>
  <div class="dv-side"><div class="dv-lab">Ce qui manque</div><p>${esc(c.manque)}</p></div></div>
  <p class="src"><a href="https://github.com/Tanguyrhd/boussole-2027/issues/new?title=${encodeURIComponent("À vérifier : "+NAME[c.cand]+" — "+c.sujet)}" target="_blank" rel="noopener">J'ai une source / signaler une erreur</a></p></article>`).join("")}</div>`;
}

/* ---------- Face à face ---------- */
let DU={a:"le_pen",b:"melenchon",f:"all",open:null};
/* catégorie d'une question selon l'écart entre les deux positions (échelle −2..+2) */
/* opposés = l'un pour, l'autre contre ; d'accord = du même côté (ou neutres tous les deux) ; nuancé = l'un des deux neutre */
const DCAT=(pa,pb)=>{const x=Math.sign(pa),y=Math.sign(pb);return x*y<0?"opp":x===y?"acc":"ecart"};
const DCL={opp:"Opposés",ecart:"Nuancés",acc:"D'accord"};
function dscale(q,a,b){/* mini-échelle : deux points sur 5 crans, reliés par un trait */
 const x=v=>(v+2)*25, pa=q.pos[a], pb=q.pos[b], lo=Math.min(pa,pb), hi=Math.max(pa,pb);
 return `<div class="dsc" role="img" aria-label="${NAME[a]} ${LAB[pa+2]}, ${NAME[b]} ${LAB[pb+2]}"><div class="dsc-line"></div>${[0,1,2,3,4].map(i=>`<span class="dsc-tick" style="left:${i*25}%"></span>`).join("")}
 ${hi>lo?`<span class="dsc-gap" style="left:${x(lo)}%;width:${x(hi)-x(lo)}%"></span>`:""}
 <span class="dsc-dot da${pa===pb?" same":""}" style="left:${x(pa)}%"></span><span class="dsc-dot db${pa===pb?" same":""}" style="left:${x(pb)}%"></span>
 <span class="dsc-l">contre</span><span class="dsc-r">pour</span></div>`}
function renderDuel(){
 const {a,b}=DU, both=Q.filter(q=>q.pos[a]!=null&&q.pos[b]!=null);
 const gap=q=>Math.abs(q.pos[a]-q.pos[b]);
 const score=l=>l.length?l.reduce((s,q)=>s+(4-gap(q)),0)/(l.length*4):null;
 const glob=score(both);
 const cat=q=>DCAT(q.pos[a],q.pos[b]);
 const cnt=l=>({opp:l.filter(q=>cat(q)==="opp").length,ecart:l.filter(q=>cat(q)==="ecart").length,acc:l.filter(q=>cat(q)==="acc").length});
 const stack=(c,n)=>`<span class="dstack">${["opp","ecart","acc"].map(k=>c[k]?`<span class="ds-${k}" style="flex:${c[k]}" title="${DCL[k]} : ${c[k]}"></span>`:"").join("")}</span>`;
 const G=cnt(both);
 const legend=`<div class="legend dleg"><span><span class="dsw ds-opp"></span> ${DCL.opp} (${G.opp})</span><span><span class="dsw ds-ecart"></span> ${DCL.ecart} (${G.ecart})</span><span><span class="dsw ds-acc"></span> ${DCL.acc} (${G.acc})</span></div>`;
 const keep=q=>DU.f==="all"||(DU.f==="opp"?cat(q)==="opp":cat(q)==="acc");
 const qrow=q=>`<div class="dq dq-${cat(q)}"><div class="dq-t"><span class="mono">Q${q.n}</span> ${esc(q.text)}</div>${dscale(q,a,b)}</div>`;
 const themes=THEMES.map(t=>{const l=both.filter(q=>q.theme===t.id);return [t,l]}).filter(x=>x[1].length).map(([t,l])=>[t,l,score(l),cnt(l)]);
 const cards=themes.map(([t,l,s,c])=>{const vis=l.filter(keep);if(!vis.length)return "";
  const groups=["opp","ecart","acc"].map(k=>{const g=vis.filter(q=>cat(q)===k).sort((x,y)=>gap(y)-gap(x)||x.n-y.n);return g.length?`<div class="dgrp"><div class="dgh dgh-${k}">${DCL[k]} · ${g.length}</div>${g.map(qrow).join("")}</div>`:""}).join("");
  return `<details class="dcard"${DU.open===t.id?" open":""} data-dth="${t.id}"><summary><span class="dname">${t.name}</span>${stack(c)}<span class="v" title="proximité">${Math.round(s*100)} %</span><span class="dcount mono">${c.opp?`<b class="t-opp">${c.opp} opposé${c.opp>1?"s":""}</b>`:"0 opposé"} · <b class="t-acc">${c.acc} d'accord</b> · sur ${l.length}</span></summary>${groups}</details>`}).join("");
 const parl=["an","ep"].map(ch=>{const lab=ch==="an"?"À l'Assemblée nationale":"Au Parlement européen";if(!PARTY[a][ch]||!PARTY[b][ch])return `<div class="block"><h4>${lab}</h4><p class="src">${[a,b].filter(x=>!PARTY[x][ch]).map(x=>NAME[x]).join(" et ")} sans groupe : pas de comparaison.</p></div>`;const [r,n]=pAgree(a,b,ch,"all");if(r==null)return "";const d=partyDiff(a,b,ch);
  return `<div class="block"><h4>${lab}</h4><p><b>${Math.round(r*100)} %</b> de votes identiques entre ${PARTY[a][ch]} et ${PARTY[b][ch]} <span class="src">(${n.toLocaleString("fr-FR")} votes${ch==="an"?", amendements compris":""})</span></p>${d.n?`<p class="src">${d.n} vote${d.n>1?"s":""} ${ch==="an"?"sur l'ensemble d'un texte ou une motion":"finaux"} où ils ont voté différemment, par thème :</p><div class="dcards">${d.cards}</div>`:""}</div>`}).join("");
 const ep=`<div class="card"><h3>Ce que leurs partis votent</h3><p class="src">Votes réels des groupes, pas des déclarations.</p>${parl}</div>`;
 const opts=C.map(c=>[c[0],c[1]]);
 document.getElementById("v-duel").innerHTML=`<div class="block"><h2>Face à face</h2><p class="lede">Deux candidats, leurs positions comparées question par question : où ils s'opposent, où ils se rejoignent.</p>
 <div class="filters">${sel("du-a","Candidat A",opts,a)}${sel("du-b","Candidat B",opts,b)}<button class="btn ghost" id="du-swap">Inverser</button></div></div>
 ${a===b?'<p class="note">Choisis deux candidats différents.</p>':`
 <div class="card dhead"><div class="dwho"><span><span class="dsc-dot da inl"></span> ${NAME[a]}</span><span><span class="dsc-dot db inl"></span> ${NAME[b]}</span></div>
 <p class="agree"><b>${glob==null?"—":Math.round(glob*100)+" %"}</b> de proximité sur ${both.length} questions</p>
 ${stack(G)}${legend}
 <p class="src">Proximité : 100 % = mêmes positions partout, 0 % = toujours aux deux extrêmes (même calcul que le score d'affinité). La barre compte les questions où ils sont opposés, nuancés ou d'accord.</p></div>
 <div class="block"><h3>Thème par thème</h3>
 <div class="filters"><div class="fctl"><span class="mono">Afficher</span><div class="seg" role="group">${[["all","Tout"],["opp","Désaccords"],["acc","Accords"]].map(([v,t])=>`<button data-duf="${v}" aria-pressed="${DU.f===v}">${t}</button>`).join("")}</div></div></div>
 <p class="src">Ouvre un thème pour voir ses questions. Sur chaque échelle, de « contre » à « pour » la phrase : <span class="dsc-dot da inl"></span> ${NAME[a]}, <span class="dsc-dot db inl"></span> ${NAME[b]}. Le pourcentage à droite de chaque thème est leur proximité. <b>Opposés</b> : l'un est pour, l'autre contre. <b>Nuancés</b> : l'un des deux est partagé. <b>D'accord</b> : du même côté, même avec une intensité différente.</p>
 <div class="dcards">${cards||'<p class="note">Aucune question ne correspond.</p>'}</div>
 <p class="src">Un thème avec peu de questions (2 pour l'agriculture) se lit avec prudence.</p></div>
 ${ep}`}`;
}

const STCLS={"définitive":"def","non définitive":"nondef","relaxe":"relaxe","en cours":"cours"};
const STLAB={"définitive":"condamnation définitive","non définitive":"condamnation non définitive","relaxe":"relaxe / non-lieu","en cours":"procédure en cours"};
function affHTML(a){return `<div class="aff"><div class="row"><span class="st ${STCLS[a.stade]}">${STLAB[a.stade]}</span><span class="fam">${esc(a.categorie)} · ${a.famille}</span></div><div><b>${esc(a.titre)}</b></div><div class="src">${esc(a.statut)}${a.date?" · "+esc(a.date):""}${a.juridiction?" · "+esc(a.juridiction):""}${a.peine?" · "+esc(a.peine):""}</div>${a.description?`<div style="font-size:.92rem">${esc(a.description)}</div>`:""}<div class="src"><a href="${esc(a.page)}" target="_blank" rel="noopener">Fiche Poligraph</a>${a.source?` · <a href="${esc(a.source)}" target="_blank" rel="noopener">première source</a>`:""}</div></div>`}
const MIS=["DIRECT","INDIRECT","MENTIONED_ONLY"], STORD=["définitive","non définitive","en cours","relaxe"];
const JFAM=[["all","Toutes"],["probité","Probité"],["expression","Expression"],["autre","Autres"]];
let JF={fam:"all"};
function renderJustice(){
 const order=[...C.map(c=>c[0]),"bardella"];
 const mis=AFF.filter(a=>MIS.includes(a.role_code));
 /* 1. Barres empilées : affaires où la personne est mise en cause, par stade */
 const fl=mis.filter(a=>JF.fam==="all"||a.famille===JF.fam);
 const rows=order.map(id=>[id,STORD.map(st=>fl.filter(a=>a.cand===id&&a.stade===st).length)]).map(([id,v])=>[id,v,v.reduce((x,y)=>x+y,0)]).sort((a,b)=>b[2]-a[2]||b[1][0]-a[1][0]);
 const max=Math.max(1,...rows.map(r=>r[2]));
 const bars=`<div class="jbars" role="list">${rows.map(([id,v,t])=>`<button class="jbar" role="listitem" data-jcand="${id}" aria-label="${NAME[id]} : ${t} affaire${t>1?"s":""}, ${STORD.map((st,i)=>v[i]+" "+STLAB[st]).join(", ")}"><span class="mono jn">${NAME[id]}</span><span class="jtrack">${t?STORD.map((st,i)=>v[i]?`<span class="js js-${STCLS[st]}" style="width:${v[i]/max*100}%">${v[i]}</span>`:"").join(""):'<span class="jzero">aucune</span>'}</span><span class="v">${t}</span></button>`).join("")}</div>`;
 /* 2. Carte de synthèse : candidat × type d'infraction, une pastille par affaire */
 const FORD=["probité","expression","autre"];
 const cats=[...new Set(mis.map(a=>a.categorie))].sort((x,y)=>{const fx=FORD.indexOf(mis.find(a=>a.categorie===x).famille),fy=FORD.indexOf(mis.find(a=>a.categorie===y).famille);return fx-fy||mis.filter(a=>a.categorie===y).length-mis.filter(a=>a.categorie===x).length});
 const famOf=c=>mis.find(a=>a.categorie===c).famille;
 const who=order.filter(id=>mis.some(a=>a.cand===id));
 const dot=a=>`<span class="jd js-${STCLS[a.stade]}" title="${esc(a.titre)} — ${STLAB[a.stade]}${a.date?" ("+esc(a.date.slice(0,4))+")":""}"></span>`;
 const grid=`<div class="tbl"><table class="jgrid"><thead><tr><th></th>${FORD.map(f=>{const n=cats.filter(c=>famOf(c)===f).length;return n?`<th colspan="${n}" class="jfam">${f}</th>`:""}).join("")}</tr><tr><th></th>${cats.map(c=>`<th class="jcat"><span>${esc(c)}</span></th>`).join("")}</tr></thead>
 <tbody>${who.map(id=>`<tr><th><button class="linkbtn" data-jcand="${id}">${NAME[id]}</button></th>${cats.map(c=>{const l=mis.filter(a=>a.cand===id&&a.categorie===c).sort((x,y)=>STORD.indexOf(x.stade)-STORD.indexOf(y.stade));return `<td>${l.map(dot).join("")}</td>`}).join("")}</tr>`).join("")}</tbody></table></div>`;
 const none=order.filter(id=>!mis.some(a=>a.cand===id)).map(id=>NAME[id]);
 const cards=order.map(id=>{
  const mine=AFF.filter(a=>a.cand===id&&MIS.includes(a.role_code));
  const other=AFF.filter(a=>a.cand===id&&["PLAINTIFF","VICTIM"].includes(a.role_code));
  const k=s=>mine.filter(a=>a.stade===s).length;
  const prob=mine.filter(a=>a.famille==="probité"&&(a.stade==="définitive"||a.stade==="non définitive")).length;
  return `<details class="ccard" id="jc-${id}"><summary><h3>${NAME[id]}${id==="bardella"?' <span class="fam">pressenti Premier ministre</span>':""}</h3><span class="counts">${mine.length} mis en cause · ${k("définitive")} déf. · ${k("non définitive")} non déf. · ${k("en cours")} en cours · ${k("relaxe")} relaxe · probité condamnée : ${prob}</span></summary>
  ${mine.length?mine.map(affHTML).join(""):'<p class="src" style="padding-top:10px">Aucune affaire où il ou elle est mis en cause dans la base Poligraph.</p>'}
  ${other.length?`<p class="mono" style="margin-top:12px">Comme plaignant ou victime</p>${other.map(affHTML).join("")}`:""}</details>`}).join("");
 const leg=`<div class="legend">${STORD.map(st=>`<span><span class="jd js-${STCLS[st]}"></span> ${STLAB[st]}</span>`).join("")}</div>`;
 const nOther=AFF.filter(a=>["PLAINTIFF","VICTIM"].includes(a.role_code)).length;
 document.getElementById("v-justice").innerHTML=`<div class="block"><h2>Justice</h2><p class="lede">Affaires recensées par Poligraph, classées par stade. Une condamnation non définitive peut encore être annulée ; une enquête n'est pas une culpabilité. La présomption d'innocence s'applique.</p></div>
 <div class="block"><h3>Qui est mis en cause, et où en est la justice</h3>
 <div class="filters"><div class="fctl"><span class="mono">Type d'affaire</span><div class="seg" role="group">${JFAM.map(([v,t])=>`<button data-jfam="${v}" aria-pressed="${JF.fam===v}">${t}</button>`).join("")}</div></div></div>
 ${leg}${bars}
 <p class="src">Seules les affaires où la personne est <b>mise en cause</b> sont comptées. Les ${nOther} affaires où un candidat est plaignant ou victime sont listées dans sa fiche, plus bas. Clique sur un nom pour ouvrir sa fiche.</p></div>
 <div class="block"><h3>Quel type d'affaire</h3>
 <p class="src">Une pastille = une affaire, colorée selon son stade. Survole-la (ou touche-la) pour voir son titre. Sur téléphone, fais défiler le tableau vers la droite.</p>${grid}
 ${none.length?`<p class="src">Aucune affaire où ils sont mis en cause : ${none.join(", ")}.</p>`:""}</div>
 <p class="note">Distingue deux familles : la <b>probité</b> (détournement, emploi fictif, favoritisme…) concerne l'usage de l'argent public ; l'<b>expression</b> (diffamation, injure, incitation à la haine) concerne des propos. Les mettre dans le même compteur fausse la comparaison.</p>
 <div class="block"><h3>Le détail, candidat par candidat</h3></div>
 ${cards}<p class="src">Source : <a href="https://poligraph.fr/affaires" target="_blank" rel="noopener">Poligraph, export des affaires</a> (base citoyenne : elle peut être incomplète). Le nombre d'affaires dépend aussi de la durée de carrière et de l'exposition médiatique.</p>`;
}

const VORD=["TRUE","MOSTLY_TRUE","HALF_TRUE","MISLEADING","OUT_OF_CONTEXT","MOSTLY_FALSE","FALSE","UNVERIFIABLE"];
const VLAB={TRUE:"Vrai",MOSTLY_TRUE:"Plutôt vrai",HALF_TRUE:"À moitié vrai",MISLEADING:"Trompeur",OUT_OF_CONTEXT:"Hors contexte",MOSTLY_FALSE:"Plutôt faux",FALSE:"Faux",UNVERIFIABLE:"Invérifiable"};
const FAM={TRUE:"vrai",MOSTLY_TRUE:"vrai",HALF_TRUE:"nuance",MISLEADING:"nuance",OUT_OF_CONTEXT:"nuance",MOSTLY_FALSE:"faux",FALSE:"faux",UNVERIFIABLE:"inv"};
const FORD=["vrai","nuance","faux","inv"], FLAB={vrai:"Vrai ou plutôt vrai",nuance:"Nuancé ou trompeur",faux:"Faux ou plutôt faux",inv:"Invérifiable"};
const FEW=5;
let FF={cand:"all",verdict:"all",fc:"all",year:"all",sujet:"all",mode:"fam",sort:"recent"};
const sujOK=f=>FF.sujet==="all"||(f.sujets||[]).includes(FF.sujet);
const fcYear=f=>(f.date||"").slice(0,4)||"?";
function fcVerdictOK(f){const v=FF.verdict;return v==="all"||(v.startsWith("fam:")?FAM[f.verdict]===v.slice(4):f.verdict===v)}
function renderFC(){
 const ids=[...C.map(c=>c[0]),"bardella"];
 const ctx=FC.filter(f=>(FF.fc==="all"||f.fc===FF.fc)&&(FF.year==="all"||fcYear(f)===FF.year)&&sujOK(f)); /* périmètre des barres */
 const keys=FF.mode==="fam"?FORD:VORD, kOf=f=>FF.mode==="fam"?FAM[f.verdict]:f.verdict, cls=k=>FF.mode==="fam"?"vf-"+k:"v-"+k, lab=k=>FF.mode==="fam"?FLAB[k]:VLAB[k];
 const rows=ids.map(id=>{const l=ctx.filter(f=>f.cand===id),n=l.length;
  return `<button class="fcrow rowbtn${n<FEW?" few":""}" data-fccand="${id}" aria-pressed="${FF.cand===id}"><span class="mono">${NAME[id]}</span><div class="stack" role="img" aria-label="${NAME[id]} : ${n} vérifications">${n?keys.map(k=>{const c=l.filter(f=>kOf(f)===k).length;return c?`<span class="${cls(k)}" style="width:${c/n*100}%" title="${lab(k)} : ${c}"></span>`:""}).join(""):""}</div><span class="v mono">${n}</span></button>`}).join("");
 const list=ctx.filter(f=>(FF.cand==="all"||f.cand===FF.cand)&&fcVerdictOK(f)).sort((a,b)=>FF.sort==="recent"?(b.date||"").localeCompare(a.date||""):(a.date||"").localeCompare(b.date||""));
 /* frise par année : vérifications de la sélection (candidat + verdict + fact-checker), par famille */
 const yl=FC.filter(f=>(FF.cand==="all"||f.cand===FF.cand)&&fcVerdictOK(f)&&(FF.fc==="all"||f.fc===FF.fc)&&sujOK(f));
 /* par sujet : vérifications de la sélection (candidat, verdict, fact-checker, année), un fact-check peut compter dans plusieurs sujets */
 const sl=FC.filter(f=>(FF.cand==="all"||f.cand===FF.cand)&&fcVerdictOK(f)&&(FF.fc==="all"||f.fc===FF.fc)&&(FF.year==="all"||fcYear(f)===FF.year));
 const SUJ=[...THEMES.map(t=>[t.id,t.name]),["autre","Autre"]].map(([id,nm])=>[id,nm,sl.filter(f=>(f.sujets||[]).includes(id))]).filter(x=>x[2].length).sort((x,y)=>y[2].length-x[2].length);
 const smax=Math.max(1,...SUJ.map(x=>x[2].length));
 const sujChart=`<div class="bars">${SUJ.map(([id,nm,l])=>`<button class="fcrow rowbtn sujrow" data-fcsujet="${id}" aria-pressed="${FF.sujet===id}"><span class="mono">${nm}</span><div class="stack" style="width:${l.length/smax*100}%">${FORD.map(k=>{const c=l.filter(f=>FAM[f.verdict]===k).length;return c?`<span class="vf-${k}" style="width:${c/l.length*100}%" title="${FLAB[k]} : ${c}"></span>`:""}).join("")}</div><span class="v mono">${l.length}</span></button>`).join("")}</div>`;
 const years=[...new Set(FC.map(fcYear))].filter(y=>y!=="?").sort(), ymax=Math.max(1,...years.map(y=>yl.filter(f=>fcYear(f)===y).length));
 const yearChart=`<div class="ychart" role="img" aria-label="Vérifications par année">${years.map(y=>{const l=yl.filter(f=>fcYear(f)===y);return `<button class="ycol" data-fcyear="${y}" aria-pressed="${FF.year===y}" title="${y} : ${l.length}"><span class="yn">${l.length||""}</span><span class="ybar" style="height:${l.length/ymax*85}%">${FORD.map(k=>{const c=l.filter(f=>FAM[f.verdict]===k).length;return c?`<span class="vf-${k}" style="flex:${c}"></span>`:""}).join("")}</span><span class="ylab">${y}</span></button>`}).join("")}</div>`;
 const fcs=[...new Set(FC.map(f=>f.fc))].sort((a,b)=>FC.filter(f=>f.fc===b).length-FC.filter(f=>f.fc===a).length);
 const verdictOpts=[["all","Tous"],...FORD.map(k=>["fam:"+k,FLAB[k]]),...VORD.map(v=>[v,"· "+VLAB[v]])];
 document.getElementById("v-factchecks").innerHTML=`<div class="block"><h2>Fact-checks</h2><p class="lede">Déclarations vérifiées par des fact-checkers (TF1 Info, AFP Factuel, Franceinfo, Le Monde…), quand le candidat en est l'auteur direct. Données Poligraph.</p></div>
 <p class="note">Ne lis pas ces barres comme un « taux de mensonge ». Les fact-checkers choisissent ce qu'ils vérifient : plus une personne parle dans les médias et plus une affirmation paraît douteuse, plus elle a de chances d'être vérifiée. Les lignes grisées comptent moins de ${FEW} vérifications : trop peu pour conclure. Ce qui compte, c'est le contenu de chaque vérification.</p>
 <div class="filters">${seg("fmode",[["fam","4 familles"],["detail","8 verdicts"]],FF.mode)}</div>
 <div class="bars">${rows}</div>
 <div class="legend">${keys.filter(k=>k!=="OUT_OF_CONTEXT").map(k=>`<button class="legbtn" data-fcverdict="${FF.mode==="fam"?"fam:"+k:k}" aria-pressed="${FF.verdict===(FF.mode==="fam"?"fam:"+k:k)}"><span class="sw ${cls(k)}"></span>${lab(k)}</button>`).join("")}</div>
 <p class="src">Clique sur une ligne pour filtrer par candidat, sur une couleur pour filtrer par verdict.</p>
 <div class="block"><h3>Par sujet</h3><p class="src">Sujets déduits automatiquement des titres (mots-clés), donc imparfaits ; un fact-check peut avoir plusieurs sujets. Clique sur un sujet pour filtrer.</p>${sujChart}</div>
 <div class="block"><h3>Au fil du temps</h3><p class="src">Nombre de vérifications par année pour la sélection en cours. Clique sur une année pour filtrer.</p>${yearChart}</div>
 <div class="block"><h3>Les vérifications</h3>
 <div class="filters">${sel("ff-cand","Candidat",[["all","Tous"],...ids.map(id=>[id,NAME[id]])],FF.cand)}${sel("ff-verdict","Verdict",verdictOpts,FF.verdict)}${sel("ff-sujet","Sujet",[["all","Tous"],...THEMES.map(t=>[t.id,t.name]),["autre","Autre"]],FF.sujet)}${sel("ff-fc","Fact-checker",[["all","Tous"],...fcs.map(x=>[x,x])],FF.fc)}${sel("ff-year","Année",[["all","Toutes"],...years.slice().reverse().map(y=>[y,y])],FF.year)}${sel("ff-sort","Ordre",[["recent","Plus récentes d'abord"],["old","Plus anciennes d'abord"]],FF.sort)}${FF.cand!=="all"||FF.verdict!=="all"||FF.fc!=="all"||FF.year!=="all"||FF.sujet!=="all"?'<button class="btn ghost" id="ff-reset">Effacer les filtres</button>':""}</div>
 <p class="mono">${list.length} vérification${list.length>1?"s":""}</p>
 <div class="fclist">${list.map(f=>`<div class="vrow"><div><span class="sw v-${f.verdict}"></span><b>${VLAB[f.verdict]||esc(f.verdict)}</b> · <span class="mono">${NAME[f.cand]}</span> · ${esc(f.date)}</div><div><a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.titre)}</a> <span class="src">(${esc(f.fc)})</span></div><div>${(f.sujets||[]).map(t=>`<span class="fam">${THNAME[t]||"Autre"}</span>`).join(" ")}</div></div>`).join("")||'<p class="note">Aucune vérification ne correspond à ces filtres.</p>'}</div></div>`;
}

const CONTRO=[
 {who:"Jordan Bardella (RN, pressenti Premier ministre)",title:"Écrits antisémites attribués par Mediapart",
  lv:[["fait","Contradiction reconnue","Il avait affirmé que Jean-Marie Le Pen n'était pas antisémite, a parlé ensuite de « remarque maladroite », puis a reconnu en mai 2024 des propos « éminemment antisémites » du fondateur du FN.","https://fr.euronews.com/2026/09/30/jordan-bardella-repond-a-emmanuel-macron-sur-lantisemitisme"],
  ["alleg","Allégation contestée","Mediapart lui attribue des propos antisémites et complotistes dans des conversations privées entre 2013 et 2015. Il parle de « faux grossiers » et a porté plainte en "+T("diff","diffamation")+" (plainte déposée, selon Poligraph).","https://poligraph.fr/affaires/plainte-en-diffamation-de-jordan-bardella-contre-mediapart"],
  ["alleg","Procédure en cours","Après sa plainte contre X du 10 novembre 2026, le parquet de Paris a ouvert une enquête pour « faux et usage de faux » (confirmée le 2 décembre). Cela ne tranche pas l'authenticité des messages : Mediapart dit disposer d'une extraction certifiée par Meta, et a publié de nouveaux éléments avec Le Monde le 26 novembre.","https://www.zinfos974.com/ecrits-antisemites-attribues-a-bardella-une-enquete-ouverte-apres-sa-plainte/"],
  ["q","Point à surveiller","Il dit qu'on lui prête des propos tenus « mineur ». Il a eu 18 ans le 13 septembre 2013 et les échanges cités vont jusqu'en 2015. Si les messages sont authentiques, cette défense ne tient pas sur les dates.","https://www.euronews.com/2026/09/28/national-rallys-bardella-denies-report-he-made-antisemitic-remarks"],
  ["fait","Fact-checks","Sur 25 déclarations vérifiées, une majorité est jugée fausse, plutôt fausse ou trompeuse (voir l'onglet Fact-checks). C'est un indice de rapport aux faits, pas une preuve de mensonge délibéré.",""]]},
 {who:"Marine Le Pen (RN)",title:"Assistants parlementaires européens",
  lv:[["fait","Décision de justice","Condamnée en appel le 7 juillet 2026 pour détournement de fonds du Parlement européen. La peine d'"+T("inelig","inéligibilité")+" a été réduite, ce qui lui permet d'être candidate. Selon Poligraph, un pourvoi en cassation est en cours : la condamnation n'est donc pas définitive.","https://poligraph.fr/affaires/marine-le-pen-condamnation-de-marine-le-pen-pour-detournement-de-fonds-publics-dans-l-affaire-des-assistants-parlementaires-europeens-du-fn"],
  ["q","Point à surveiller","La Cour de cassation examinera le pourvoi le 4 mars 2027, décision attendue début avril, quelques jours avant le premier tour. Le 16 décembre, elle a refusé de transmettre sa question prioritaire de constitutionnalité. Si l'arrêt d'appel était cassé, l'inéligibilité de première instance (cinq ans) pourrait retrouver ses effets jusqu'à un nouveau procès.","https://www.publicsenat.fr/actualites/politique/affaire-des-assistants-parlementaires-du-fn-la-cour-de-cassation-rejette-la-question-prioritaire-de-constitutionnalite"]]},
 {who:"Jean-Luc Mélenchon (LFI)",title:"Publications antisémites relayées sur ses comptes Facebook",
  lv:[["alleg","Allégation contestée","Mediapart a relevé (9 décembre 2026) au moins six publications antisémites, complotistes ou d'extrême droite partagées sur ses deux comptes Facebook entre juin et septembre. L'enquête n'établit pas qu'il les a écrites ou partagées sciemment ; LFI invoque des erreurs de modération.","https://fr.euronews.com/2026/12/10/des-posts-antisemites-relayes-sur-les-comptes-de-jean-luc-melechon-lfi-plaide-des-erreurs-"]]},
 {who:"Jean-Luc Mélenchon (LFI)",title:"Coût du programme contesté",
  lv:[["alleg","Estimation contestée","Selon L'Essentiel de l'Éco, l'Institut Montaigne chiffrait le programme 2022 (d'architecture fiscale proche) à 332 Md€ de dépenses annuelles en plus, contre 250 Md€ revendiqués par LFI. Source secondaire, à vérifier sur le chiffrage 2027.","https://lessentieldeleco.fr/7512-melenchon-promet-une-economie-collectiviste-ce-que-ca-signifie-vraiment/"]]},
 {who:"Édouard Philippe (Horizons)",title:"Cité numérique du Havre",
  lv:[["alleg","Procédure en cours","Poligraph recense une information judiciaire, ouverte en mai 2026, pour favoritisme et détournement de fonds publics autour de la Cité numérique du Havre. Instruction en cours : aucune culpabilité établie.","https://poligraph.fr/affaires/affaire-de-favoritisme-et-detournement-de-fonds-publics-au-havre"],
  ["fait","Statut dans la procédure","Le 29 octobre 2026, il a été placé sous le statut de "+T("temass","témoin assisté")+" : il n'est pas mis en examen.","https://fr.euronews.com/2026/10/30/le-candidat-a-la-presidentielle-edouard-philippe-place-sous-le-statut-de-temoin-assiste"]]},
 {who:"Éric Zemmour (Reconquête)",title:"Condamnations pour ses propos",
  lv:[["fait","Décisions de justice","Plusieurs condamnations définitives pour provocation à la haine ou injure, dont celle confirmée par la Cour de cassation en septembre 2025 (15 000 €) pour un discours de 2019. Détail dans l'onglet Justice.","https://poligraph.fr/affaires/eric-zemmour-diatribe-anti-immigration-de-2019"]]},
 {who:"Tous les grands candidats de 2022",title:"Des programmes mal financés",
  lv:[["fait","Analyse indépendante (2022)","L'Institut Montaigne concluait que les programmes de Macron et Pécresse n'amélioraient pas les finances publiques, et que ceux de Le Pen, Zemmour et Mélenchon menaçaient plus sérieusement la soutenabilité de la dette.","https://acteurspublics.fr/articles/victor-poirier-aucun-programme-ne-prevoit-des-financements-a-la-hauteur"]]}
];
function renderContro(){
 document.getElementById("v-controverses").innerHTML=`<div class="block"><h2>Controverses</h2><p class="lede">Chaque élément est classé par niveau de preuve. Ne mélange pas les niveaux dans un argument : c'est ce qui permet à l'autre de tout balayer.</p>
 <div class="legend"><span><span class="tag ok">fait établi</span> décision de justice, déclaration reconnue</span><span><span class="tag old">allégation</span> contestée ou non tranchée</span><span><span class="tag thin">à surveiller</span> incohérence à vérifier</span></div></div>
 ${CONTRO.map(c=>`<div class="card"><p class="mono">${c.who}</p><h3>${c.title}</h3><div class="levels">${c.lv.map(l=>`<div class="lvl"><span class="badge ${l[0]==="fait"?"b-fait":l[0]==="alleg"?"b-alleg":"b-q"}">${l[1]}</span><div>${l[2]}${l[3]?` <a class="src" href="${l[3]}" target="_blank" rel="noopener">source</a>`:""}</div></div>`).join("")}</div></div>`).join("")}
 <p class="note">Pour la liste complète et neutre des procédures de chaque candidat, voir l'onglet Justice. Cette page-ci ne retient que les sujets qui pèsent dans le débat public.</p>`;
}

const REPO="https://github.com/Tanguyrhd/boussole-2027";
function renderMethode(){
 const fetched=(META.fetched_at||"").slice(0,10);
 document.getElementById("v-methode").innerHTML=`<div class="block"><h2>Méthode</h2>
 <p class="lede">D'où viennent les données, comment elles sont traitées, et ce que cette page ne sait pas faire.</p></div>
 <div class="card"><h3>Les sources</h3>
 <p><b>Candidats retenus</b> : au départ, les 10 premiers du sondage Ifop du 17-19 octobre 2026. Mise à jour du 21 décembre 2026 : seuls les candidats encore en lice sont gardés, et David Lisnard et Dominique de Villepin, candidats déclarés, complètent la liste (Ipsos, 26 novembre-3 décembre 2026 : Lisnard 13,5 à 17 % selon les hypothèses, Villepin 2,5 à 4 %). Bardella apparaît dans Justice et Fact-checks comme Premier ministre pressenti.</p>
 <p><b>Positions</b> : <a href="https://monvote2027.fr/donnees" target="_blank" rel="noopener">MonVote2027</a>, 100 questions sur 5 niveaux, chacune avec ses sources (programmes, déclarations, articles, votes).</p>
 <p><b>Affaires judiciaires et fact-checks</b> : exports de l'API publique de <a href="https://poligraph.fr" target="_blank" rel="noopener">Poligraph</a>.</p>
 <p><b>Votes au Parlement européen</b> : <a href="https://howtheyvote.eu" target="_blank" rel="noopener">HowTheyVote.eu</a>, sous <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noopener">Open Database License (ODbL)</a>. Seuls les votes finaux sur un texte sont retenus (pas les amendements). La position d'une délégation est celle de la majorité de ses eurodéputés présents ; elle est signalée « divisés » quand moins de 75 % ont voté pareil. Les propositions de rejet et votes de procédure sont écartés (leur sens est inversé). Les données dérivées publiées ici restent sous ODbL.</p>
 <p><b>Votes à l'Assemblée nationale</b> : <a href="https://data.assemblee-nationale.fr" target="_blank" rel="noopener">open data de l'Assemblée nationale</a> (Licence Ouverte), tous les scrutins publics depuis juillet 2022. La position d'un groupe est celle qu'ont votée le plus de ses députés, recalculée depuis le décompte des voix (le champ officiel « position majoritaire » est parfois incohérent). Les taux d'accord entre partis comptent tous les scrutins, amendements compris ; seuls les votes sur l'ensemble d'un texte et les motions sont listés un par un. Glucksmann est rattaché au groupe socialiste, où siège Place publique. Les thèmes sont attribués par mots-clés sur l'intitulé du dossier : un classement approximatif.</p>
 <p><b>Mesures phares, controverses, glossaire</b> : rédigés à la main à partir des programmes et sites des candidats, de Poligraph et de la presse. Chaque mesure et chaque controverse renvoie à sa source. Tout a été relu source par source le 21 décembre 2026 : quand une source n'a pas pu être relue ou ne confirmait pas l'affirmation, celle-ci a été corrigée ou retirée.</p>
 <p><b>Contrôles automatiques</b> : chaque lundi et à chaque modification, un script vérifie que chaque mesure a une source, que les votes cités correspondent aux données officielles, et que les chiffres d'une mesure figurent bien dans l'extrait recopié de sa source. Il signale aussi les liens morts et les sources dont le texte a changé. Il ne peut pas juger si une affirmation est vraie : seule la relecture le peut.</p></div>
 <div class="card"><h3>Ce qui est automatique, ce qui ne l'est pas</h3>
 <div class="tbl"><table><thead><tr><th>Contenu</th><th>Mise à jour</th></tr></thead><tbody>
 <tr><td>Positions des candidats et leurs sources</td><td>Automatique (script)</td></tr>
 <tr><td>Affaires judiciaires</td><td>Automatique (script)</td></tr>
 <tr><td>Fact-checks</td><td>Automatique (script)</td></tr>
 <tr><td>Sujets des fact-checks</td><td>Automatique, par mots-clés dans le titre (imparfait)</td></tr>
 <tr><td>Votes au Parlement européen et thèmes de ces votes</td><td>Automatique, thèmes déduits de la classification officielle du Parlement</td></tr>
 <tr><td>Rangement des questions par thème</td><td>Automatique, par une règle fixe sur les étiquettes de MonVote2027</td></tr>
 <tr><td>Liste des 10 candidats</td><td>À la main</td></tr>
 <tr><td>Mesures phares, controverses, glossaire</td><td>À la main, avec contrôles automatiques des sources et des chiffres</td></tr>
 </tbody></table></div>
 <p class="src">Données téléchargées le ${esc(fetched||"?")}, page construite le ${esc(META.built_at||"?")}.</p></div>
 <div class="card"><h3>Comment le score d'affinité est calculé</h3>
 <p>Pour chaque question où tu as répondu et où le candidat a une position, l'écart entre vous va de 0 (même position) à 4 (de −− à ++). La question rapporte <span class="mono">4 − écart</span> points sur 4 ; toutes les questions comptent autant.</p>
 <p class="mono">score = Σ (4 − |toi − candidat|) ÷ (4 × nombre de questions)</p>
 <p>Un score de 100 % veut dire que vous avez la même position partout ; 50 %, un écart moyen de deux crans. Un candidat sans position sur une question n'est ni récompensé ni pénalisé : la question est simplement ignorée pour lui.</p></div>
 <div class="card"><h3>Limites connues</h3>
 <ul class="lim">
 <li><b>Les questions ne sont pas neutres par nature.</b> Leur choix et leur formulation viennent de MonVote2027 ; ton score dépend d'eux.</li>
 <li><b>Certaines positions MonVote2027 sont contredites par les votes.</b> Exemple : MonVote classe Marine Le Pen « plutôt contre » une taxe sur les superprofits pétroliers, d'après un porte-parole du RN. Or elle a voté pour une contribution de 25 % sur ces bénéfices (<a href="https://www.assemblee-nationale.fr/dyn/16/scrutins/103" target="_blank" rel="noopener">scrutin du 23/07/2022</a>) et défendu une taxe sur les surprofits en avril 2026 (<a href="https://www.sudradio.fr/societe/surtaxe-des-surprofits-de-totalenergies-normale-pour-le-pen-pas-la-priorite-pour-bardella" target="_blank" rel="noopener">Sud Radio</a>).</li>
 <li><b>Les citations sont des résumés</b> rédigés par MonVote2027 : vérifie la source avant de citer un candidat.</li>
 <li><b>Les votes européens ne couvrent pas tout le monde</b> : Roussel, Lisnard et Villepin n'ont pas d'eurodéputés, et seuls Glucksmann et Bardella y votent en personne. Les autres sont représentés par leur parti.</li>
 <li><b>Les mesures phares sont partielles</b> : les pages de mesures de Poligraph sont protégées contre les accès automatisés.</li>
 <li><b>Les bases citoyennes peuvent être incomplètes</b> : l'absence d'une affaire ou d'un fact-check ne prouve rien.</li>
 <li><b>Certaines mesures datent de 2022 ou 2024</b> (étiquette jaune) et n'ont pas forcément été reprises pour 2027.</li></ul></div>
 <div class="card"><h3>Une erreur, une source manquante ?</h3>
 <p>Le code et les données sont publics. Signale une erreur en ouvrant une <a href="${REPO}/issues" target="_blank" rel="noopener">issue sur GitHub</a>, ou préviens-moi directement. Pour une erreur de position d'un candidat, le plus efficace est de la signaler aussi à <a href="https://monvote2027.fr/contact" target="_blank" rel="noopener">MonVote2027</a>.</p>
 <p class="src">Code source : <a href="${REPO}" target="_blank" rel="noopener">${REPO.replace("https://","")}</a></p></div>`;
}

/* Navigation : 4 onglets, certains avec des sous-onglets. Chaque vue garde son id (cartes, themes, duel…),
   si bien que show("duel") ou show("justice") marchent depuis n'importe où. Les anciennes adresses
   (#programmes, #affinite) renvoient vers la vue qui les a remplacées. */
const NAV=[
 {g:"candidats",v:[["cartes","Candidats"]]},
 {g:"comparer",v:[["themes","Me situer","Je réponds aux questions et je vois de quels candidats je suis proche"],["duel","Face à face","Je choisis deux candidats et je vois où ils s'opposent"]]},
 {g:"votes",v:[["votes","Votes"]]},
 {g:"probite",v:[["justice","Justice"],["factchecks","Fact-checks"],["controverses","Controverses"]]}];
const VALIAS={programmes:"cartes",affinite:"themes"};
const VIEWS=[...NAV.flatMap(n=>n.v.map(x=>x[0])),"methode","accueil","fiche"];
const lastSub={};
/* Accueil = parcours (adresse sans #). Une fiche candidat a sa propre adresse : #fiche-<id>.
   Chaque changement de vue entre dans l'historique, pour que le bouton Retour du navigateur marche. */
function show(v,push=true){
 v=VALIAS[v]||v||"accueil";
 const fc=v.startsWith("fiche-")?v.slice(6):null;if(fc&&!CORD.includes(fc))return;
 const base=fc?"fiche":v;if(!VIEWS.includes(base))return;
 if(fc)renderFiche(fc);
 const grp=fc?NAV[0]:NAV.find(n=>n.v.some(x=>x[0]===v));if(grp&&!fc)lastSub[grp.g]=v;
 document.querySelectorAll("nav.tabs button[data-g]").forEach(b=>b.setAttribute("aria-selected",!!grp&&b.dataset.g===grp.g));
 document.querySelectorAll("nav.tabs [data-goview=methode]").forEach(b=>b.setAttribute("aria-selected",v==="methode"));
 document.querySelector("header.top").classList.remove("open");
 const sub=document.getElementById("gsub");
 if(grp&&grp.v.length>1){sub.hidden=false;sub.classList.toggle("described",grp.v.some(x=>x[2]));sub.innerHTML=grp.v.map(([id,t,d])=>`<button role="tab" data-v="${id}" aria-selected="${id===v}"><b>${t}</b>${d?`<span>${d}</span>`:""}</button>`).join("")}
 else{sub.hidden=true;sub.innerHTML=""}
 document.querySelectorAll("section.view").forEach(s=>s.hidden=s.id!=="v-"+base);
 const url=v==="accueil"?location.pathname+location.search:"#"+v;
 if(push&&history.pushState&&(location.hash||"#accueil")!=="#"+v)history.pushState(null,"",url);
 document.body.classList.toggle("home",v==="accueil");if(v==="accueil"&&typeof parcoursBuild==="function"){parcoursRefresh();requestAnimationFrame(parcoursBuild)}
 if(v==="votes")renderEP();if(v==="duel")renderDuel()}
document.querySelector("nav.tabs").addEventListener("click",e=>{const b=e.target.closest("button[data-g]");if(!b)return;const grp=NAV.find(n=>n.g===b.dataset.g);show(lastSub[grp.g]||grp.v[0][0]);window.scrollTo&&window.scrollTo(0,0)});
document.getElementById("burger").addEventListener("click",()=>{const h=document.querySelector("header.top");h.classList.toggle("open");document.getElementById("burger").setAttribute("aria-expanded",h.classList.contains("open"))});
document.addEventListener("click",e=>{const a=e.target.closest("[data-home]");if(a){e.preventDefault();show("accueil");window.scrollTo&&window.scrollTo(0,0)}});
addEventListener("popstate",()=>show((location.hash||"").slice(1)||"accueil",false));
document.getElementById("gsub").addEventListener("click",e=>{const b=e.target.closest("button[data-v]");if(b)show(b.dataset.v)});
document.addEventListener("click",e=>{const b=e.target.closest("[data-goview]");if(b){show(b.dataset.goview);window.scrollTo&&window.scrollTo(0,0)}});

const pop=document.getElementById("pop");
document.addEventListener("click",e=>{
 const t=e.target.closest(".term");
 if(t){const g=GLO[t.dataset.k];if(g){pop.querySelector("h4").textContent=g[0];pop.querySelector(".def").textContent=g[1];pop.querySelector(".why").textContent="Pourquoi ça compte : "+g[2];pop.hidden=false}return}
 if(e.target.closest("#pop .x")){pop.hidden=true;return}
 const th=e.target.closest("[data-th]");if(th){curTheme=th.dataset.th;openSrc=null;renderThemes();return}
 const pk=e.target.closest("[data-peek]");if(pk){const k=pk.dataset.peek;peek.has(k)?peek.delete(k):peek.add(k);renderThemes();return}
 const sb=e.target.closest("[data-src]");if(sb){openSrc=openSrc===sb.dataset.src?null:sb.dataset.src;renderThemes();return}
 const q=e.target.closest("button[data-q]");if(q){const v=+q.dataset.v;if(S.a[q.dataset.q]===v)delete S.a[q.dataset.q];else S.a[q.dataset.q]=v;save();renderThemes();return}
 if(e.target.id==="cp"){const ta=document.getElementById("exp"),m=document.getElementById("msg");navigator.clipboard.writeText(ta.value).then(()=>m.textContent="Copié.").catch(()=>{ta.select();m.textContent="Sélectionné : copie-le manuellement."});return}
 if(e.target.id==="imp"){try{const o=JSON.parse(document.getElementById("exp").value);if(o&&o.a&&o.w){S=o;save();renderThemes();document.getElementById("msg").textContent="Réponses importées."}}catch(err){document.getElementById("msg").textContent="Texte invalide : colle exactement le texte copié depuis l'autre appareil."}return}
 if(e.target.id==="rst"){S={a:{},w:{}};save();renderThemes();return}
});
document.addEventListener("keydown",e=>{if(e.key==="Escape")pop.hidden=true});
document.addEventListener("toggle",e=>{const d=e.target;if(d.dataset&&d.dataset.dk){d.open?openD.add(d.dataset.dk):openD.delete(d.dataset.dk);return}if(d.id==="aff-det"){affOpen=d.open;return}if(d.classList&&d.classList.contains("dcard")){if(d.open){DU.open=d.dataset.dth;document.querySelectorAll(".dcard[open]").forEach(o=>{if(o!==d)o.open=false})}else if(DU.open===d.dataset.dth)DU.open=null}},true);
document.addEventListener("change",e=>{const id=e.target.id,v=e.target.value;
 if(id.startsWith("ff-")){FF[id.slice(3)]=v;renderFC()}
 if(id.startsWith("pv-")&&id!=="pv-q"){PV[id.slice(3)]=v;PV.n=20;renderEP()}
 if(id.startsWith("du-")){DU[id.slice(3)]=v;renderDuel()}
 });
let epT;document.addEventListener("input",e=>{if(e.target.id==="pv-q"){clearTimeout(epT);const v=e.target.value;epT=setTimeout(()=>{PV.q=v;PV.n=20;renderEP();const i=document.getElementById("pv-q");if(i){i.focus();i.setSelectionRange(v.length,v.length)}},250)}});
document.addEventListener("click",e=>{
 const cg=e.target.closest("[data-cgo]");if(cg){const c=cg.dataset.c,v=cg.dataset.cgo;
  if(v==="duel"){DU={...DU,a:c,b:DU.b===c?DU.a:DU.b,open:null};renderDuel();show("duel")}
  else if(v==="justice"){show("justice");const d=document.getElementById("jc-"+c);if(d){d.open=true;d.scrollIntoView()}}
  else if(v==="factchecks"){FF={...FF,cand:c};renderFC();show("factchecks")}
  window.scrollTo&&window.scrollTo(0,0);return}
 const jf=e.target.closest("[data-jfam]");if(jf){JF.fam=jf.dataset.jfam;renderJustice();return}
 const jc=e.target.closest("[data-jcand]");if(jc){const d=document.getElementById("jc-"+jc.dataset.jcand);if(d){d.open=true;d.scrollIntoView({behavior:"smooth",block:"start"})}return}
 const s=e.target.closest("[data-seg]");if(s){FF.mode=s.dataset.val;FF.verdict="all";renderFC();return}
 const fc=e.target.closest("[data-fccand]");if(fc){FF.cand=FF.cand===fc.dataset.fccand?"all":fc.dataset.fccand;renderFC();return}
 const fv=e.target.closest("[data-fcverdict]");if(fv){FF.verdict=FF.verdict===fv.dataset.fcverdict?"all":fv.dataset.fcverdict;renderFC();return}
 const fy=e.target.closest("[data-fcyear]");if(fy){FF.year=FF.year===fy.dataset.fcyear?"all":fy.dataset.fcyear;renderFC();return}
 if(e.target.id==="ff-reset"){FF={...FF,cand:"all",verdict:"all",fc:"all",year:"all",sujet:"all"};renderFC();return}
 const fs=e.target.closest("[data-fcsujet]");if(fs){FF.sujet=FF.sujet===fs.dataset.fcsujet?"all":fs.dataset.fcsujet;renderFC();return}
 const pch=e.target.closest("[data-pch]");if(pch){PV.ch=pch.dataset.pch;PV.theme="all";PV.n=20;PV.cmp=null;renderEP();return}
 const pf=e.target.closest("[data-pfocus]");if(pf){PV.focus=pf.dataset.pfocus;PV.cmp=null;renderEP();return}
 const pcm=e.target.closest("[data-pcmp]");if(pcm){const c=pcm.dataset.pcmp;PV.cmp=PV.cmp===c?null:c;renderEP();if(PV.cmp){const k=document.getElementById("pcmp");if(k)k.scrollIntoView({behavior:"smooth",block:"start"})}return}
 const psub=e.target.closest("[data-psub]");if(psub){PV.sub=psub.dataset.psub;renderEP();return}
 const pdu=e.target.closest("[data-pduel]");if(pdu){DU={...DU,a:PV.focus,b:pdu.dataset.pduel,f:"all",open:null};renderDuel();show("duel");const k=document.querySelector("#v-duel .card:last-of-type");if(k)k.scrollIntoView();return}
 if(e.target.closest("[data-goduel]")){show("duel");return}
 if(e.target.id==="du-swap"){DU={...DU,a:DU.b,b:DU.a};renderDuel();return}
 const duf=e.target.closest("[data-duf]");if(duf){DU.f=duf.dataset.duf;renderDuel();return}
});

Promise.all(["questions","affaires","factchecks","meta","europarl","an"].map(n=>fetch(`data/${n}.json`).then(r=>{if(!r.ok)throw new Error(n);return r.json()})))
.then(([q,a,f,m,ep,an])=>{Q=q;AFF=a;FC=f;META=m;EP=ep;AN=an;
 document.getElementById("stamp").textContent=`Données du ${m.built_at}.`;
 renderCartes();renderThemes();renderEP();renderJustice();renderFC();renderContro();renderMethode();renderParcours();
 show((location.hash||"").slice(1)||"accueil",false);})
.catch(err=>{document.getElementById("v-accueil").hidden=true;document.getElementById("v-themes").hidden=false;document.getElementById("v-themes").innerHTML=`<p class="note">Les données n'ont pas pu être chargées (${esc(err.message)}). Recharge la page ; si le problème persiste, les fichiers de données manquent dans la publication.</p>`});
