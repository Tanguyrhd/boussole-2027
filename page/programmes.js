
/* ---------- Programmes ----------
   Un onglet par candidat : où en est son programme, où le lire, et ses mesures phares, rangées par thème.
   Source unique des mesures : THEMES[].ms (app.js). Ce fichier y ajoute les mesures des thèmes
   qui n'en avaient pas (immigration, institutions, sécurité, international, société) et celles des
   candidats arrivés plus tard. Une mesure n'est ajoutée que si son candidat est dans la liste C,
   pour qu'un candidat retiré n'apparaisse nulle part.
   Format d'une mesure : [candidat, texte, libellé de la source, url, "old" si source antérieure à 2025]. */
const PGI=PG+"immigration", PGINS=PG+"institutions", PGS=PG+"securite-justice", PGD=PG+"affaires-etrangeres-defense", PGE=PG+"education-recherche", PGSO=PG+"societe-droits-libertes";
const EPH="https://www.edouardphilippe.fr/programme/", ATP="https://attalpresident.fr/programme/";
const LCP_LIS="https://lcp.fr/actualites/presidentielle-2027-retraites-immigration-sante-que-propose-david-lisnard-446793";
const LCP_VIL="https://lcp.fr/actualites/presidentielle-2027-que-retenir-des-258-propositions-du-programme-de-dominique-de";
const LCP_VIL_FISC="https://lcp.fr/actualites/presidentielle-2027-dominique-villepin-veut-une-nouvelle-abolition-des-privileges-et-un";
const PS_RET="https://www.publicsenat.fr/actualites/politique/presidentielle-2027-bruno-retailleau-veut-renverser-la-table-avec-une-profonde-reforme-constitutionnelle";
const PS_LP="https://www.publicsenat.fr/actualites/politique/140-milliards-deuros-deconomies-dici-2032-leffort-radical-propose-par-marine-le-pen-pour-redresser-les-f";

const MS_ADD={
 eco:[["le_pen","Contre-budget : 140 Md€ d'économies d'ici 2032, dont 15 Md€ sur l'immigration dès 2027 (29 Md€ en année pleine) et la fin de « la quasi-totalité des agences ».","Public Sénat, 06/10/2026",PS_LP],
  ["lisnard","Réduire les dépenses publiques de 80 Md€ en 2028 ; 450 000 postes d'agents publics en moins à la fin du quinquennat.","LCP, 14/12/2026",LCP_LIS],
  ["devillepin","Loi organique de baisse des déficits pour repasser sous 3 % du PIB en 2031.","Programme « Réussir à nouveau » (LCP, 20/11/2026)",LCP_VIL],
  ["devillepin","« Big bang » fiscal : neuf grands impôts, une CSG à taux unique (plus de 200 Md€ de cotisations basculés vers elle), suppression progressive de toutes les niches fiscales et sociales, un impôt unique sur le patrimoine.","LCP, 28/08/2026",LCP_VIL_FISC]],
 retraites:[["lisnard","Un étage de "+T("capi","capitalisation")+" obligatoire et individuel ; chacun choisit son âge de départ selon ce qu'il a cotisé.","LCP, 14/12/2026",LCP_LIS],
  ["devillepin","Référendum sur la réforme des retraites, après un débat parlementaire jusqu'en avril 2028.","Programme « Réussir à nouveau » (LCP, 20/11/2026)",LCP_VIL]],
 sante:[["lisnard","Supprimer les agences régionales de santé (ARS) ; accès direct aux médecins spécialistes.","LCP, 14/12/2026",LCP_LIS]],
 solidarite:[["devillepin","Plan de soutien aux « 11 millions d'aidants ».","Programme « Réussir à nouveau » (LCP, 20/11/2026)",LCP_VIL]],
 energie:[["lisnard","Supprimer la part de l'État dans l'accise (taxe) sur l'électricité.","LCP, 14/12/2026",LCP_LIS]],
 immig:[["le_pen","Supprimer toutes les dérogations qui empêchent les expulsions d'étrangers.","Poligraph, programme RN (juin 2024)",PGI,"old"],
  ["melenchon","Régulariser les sans-papiers qui travaillent, étudient ou ont des enfants scolarisés ; droit du sol intégral pour tout enfant né en France.","Poligraph, L'Avenir en commun (nov. 2026)",PGI],
  ["glucksmann","Force européenne de sauvetage en mer ; remplacer le système de Dublin par une répartition des demandeurs d'asile entre pays de l'UE, sans externaliser l'asile.","Poligraph, Place publique (mars 2026)",PGI],
  ["philippe","Diviser par deux l'immigration légale ; moratoire sur le regroupement familial pendant tout le quinquennat ; dénoncer l'accord franco-algérien de 1968.","edouardphilippe.fr (nov. 2026)",EPH+"immigration"],
  ["attal","Admission au travail par un système à points ; regroupement familial après 24 mois de présence au lieu de 18, avec maîtrise du français ; quotas revus tous les deux ans.","attalpresident.fr (2026)",ATP+"france-puissante/une-immigration-choisie-accueillir-moins"],
  ["retailleau","Supprimer le droit du sol par une révision de la Constitution soumise à référendum ; expulsion obligatoire de tout étranger condamné ou menaçant l'ordre public.","Poligraph, programme de candidature (sept. 2026)",PGI],
  ["zemmour","Renvoyer 2 millions de personnes en 5 ans, pour une « immigration négative » ; renvoyer tous les délinquants étrangers.","Poligraph, interviews et discours (nov.-déc. 2026)",PGI],
  ["lisnard","Immigration choisie par quotas, qui diviserait par huit le nombre de titres de séjour délivrés.","LCP, 14/12/2026",LCP_LIS],
  ["devillepin","Un « livre blanc de l'immigration », puis une loi de programmation sur plusieurs années.","Programme « Réussir à nouveau » (LCP, 20/11/2026)",LCP_VIL],
  ["tondelier","Régulariser travailleurs, étudiants et parents d'enfants scolarisés selon des critères de résidence, de famille et d'activité.","Les Écologistes, juillet 2026",ECO+"#page=179"]],
 instit:[["le_pen","Supprimer une large partie des agences et autorités administratives.","Poligraph, programme RN (sept. 2024)",PGINS,"old"],
  ["melenchon","Convoquer une Assemblée constituante pour passer à la 6e République, puis soumettre la nouvelle Constitution à référendum.","Poligraph, L'Avenir en commun (nov. 2026)",PGINS],
  ["glucksmann","Créer une « Assemblée citoyenne du futur » de citoyens tirés au sort.","Poligraph, Place publique (mars 2026)",PGINS],
  ["philippe","Inscrire une « règle d'or » budgétaire dans la Constitution, adoptée par référendum dès le début du quinquennat.","edouardphilippe.fr (nov. 2026)",EPH+"comptes-publics"],
  ["attal","Une journée référendaire par an ; ramener l'Assemblée à 350 députés et le Sénat à 200 sénateurs.","attalpresident.fr (2026)",ATP+"autre-presidence/partager-le-pouvoir"],
  ["retailleau",T("rev","Révision constitutionnelle")+" soumise à référendum à la rentrée 2027 : référendum ouvert à tout le champ de la loi, seuil du référendum d'initiative partagée abaissé à environ 2,5 millions de signatures, possibilité de passer outre une censure du "+T("conscons","Conseil constitutionnel")+" par référendum ou par le Congrès.","Public Sénat, 03/09/2026",PS_RET],
  ["zemmour","Référendum sur la politique migratoire ; gouvernement réduit à 10 ministres.","Poligraph, interview et discours (nov. 2026)",PGINS],
  ["roussel","Convention citoyenne des personnes handicapées, pour leur donner la parole et le pouvoir d'agir.","Poligraph, programme PCF (déc. 2025)",PGINS],
  ["lisnard","Référendums sur l'immigration, l'organisation territoriale ou la justice des mineurs, grâce à un article 11 élargi ; généraliser la règle « le silence de l'administration vaut accord ».","LCP, 14/12/2026",LCP_LIS],
  ["devillepin","Droit de vote à 16 ans ; référendums réguliers ; un Conseil des communes chaque mois.","Programme « Réussir à nouveau » (LCP, 20/11/2026)",LCP_VIL],
  ["tondelier","Proportionnelle intégrale aux législatives, sans prime majoritaire, dans des circonscriptions régionales.","Poligraph, Les Écologistes (juillet 2026)",PGINS],
  ["ruffin","Loi de « séparation de l'argent et de l'État » ; rendre publiques les rencontres des décideurs (qui a été reçu, sur quel sujet).","Poligraph, propositions de candidature (juillet 2026)",PGINS]],
 securite:[["le_pen","Peines planchers pour les récidivistes.","Poligraph, programme RN (juin 2024)",PGS,"old"],
  ["melenchon","Renforcer l'indépendance de la justice vis-à-vis de l'exécutif ; sortir de la logique du « tout carcéral ».","Poligraph, L'Avenir en commun (nov. 2026)",PGS],
  ["glucksmann","« Choc » de justice de proximité ; doubler le nombre de Maisons du droit et de la justice.","Poligraph, Place publique (mars 2026)",PGS],
  ["philippe","30 000 places de prison pour les peines courtes ; retour des peines planchers ; « état d'urgence narco » dans les zones les plus touchées par le trafic.","edouardphilippe.fr (nov. 2026)",EPH+"justice"],
  ["attal","3 000 magistrats et greffiers de plus ; supprimer le juge de l'application des peines ; enquêtes bouclées en trois mois pour les viols et agressions sexuelles sur mineurs.","attalpresident.fr (2026)",ATP+"france-puissante/en-finir-avec-l-impunite"],
  ["retailleau","« Plan Vauban numérique » de cybersécurité piloté par une ANSSI renforcée.","Poligraph, programme LR (juillet 2026)",PGS],
  ["zemmour","Amende de 5 000 € pour les consommateurs de drogue.","Poligraph, interview et discours (nov.-déc. 2026)",PGS],
  ["roussel","Plus de pompiers et plus de matériel d'intervention.","Poligraph, discours de campagne (août 2026)",PGS],
  ["lisnard","20 000 places de prison ; doubler les effectifs des tribunaux correctionnels.","LCP, 14/12/2026",LCP_LIS],
  ["tondelier","9 000 postes de magistrats en dix ans.","Poligraph, Les Écologistes (juillet 2026)",PGS],
  ["ruffin","Supprimer la Cour de justice de la République ; renforcer l'indépendance du parquet.","Poligraph, propositions de candidature (juillet 2026)",PGS]],
 monde:[["le_pen","Renforcer le contrôle des investissements étrangers dans les secteurs stratégiques ; faire de la lutte contre les ingérences étrangères une priorité.","Poligraph, programme RN (sept. 2024)",PGD,"old"],
  ["melenchon","Quitter immédiatement le commandement intégré de l'OTAN, puis l'organisation elle-même, par étapes.","Poligraph, L'Avenir en commun (nov. 2026)",PGD],
  ["glucksmann","Accélérer la production d'armement face au risque de guerre de haute intensité en Europe ; augmenter fortement la réserve opérationnelle.","Poligraph, Place publique (mars 2026)",PGD],
  ["philippe","Service national obligatoire et universel ; passer de 45 000 à 250 000 réservistes ; au moins 1 % du PIB des pays de l'UE consacré à des armements fabriqués en Europe.","edouardphilippe.fr (nov. 2026)",EPH+"defense"],
  ["attal","Budget de la défense à 3 % du PIB d'ici 2032, puis 3,5 % en 2035 ; une agence européenne de recherche de défense sur le modèle de la DARPA américaine.","Poligraph, programme de candidature (déc. 2026)",PGD],
  ["retailleau","« Bouclier constitutionnel » : faire primer, dans certains cas, le droit français sur le droit européen, surtout pour l'immigration et la sécurité.","Public Sénat, 03/09/2026",PS_RET],
  ["zemmour","Demander avec d'autres pays la division par deux du budget de la Commission européenne ; supprimer l'aide publique au développement.","Poligraph, débat télévisé (sept. 2026)",PGD],
  ["roussel","Sanctionner les Français qui s'installent dans les colonies israéliennes ; interdire les importations venant des territoires palestiniens occupés.","Poligraph, discours de campagne (août 2026)",PGD],
  ["lisnard","Réviser l'article 55 de la Constitution pour que la souveraineté populaire prime sur les arrêts de la "+T("cedh","CEDH")+".","LCP, 14/12/2026",LCP_LIS],
  ["tondelier","Un commandement militaire intégré européen, placé sous la tutelle du Conseil de l'UE.","Les Écologistes, juillet 2026",ECO+"#page=196"]],
 societe:[["le_pen","Priorité absolue au français, aux mathématiques et à l'histoire de France en primaire ; brevet transformé en examen d'orientation.","Poligraph, programme RN (sept. 2024)",PGE,"old"],
  ["melenchon","Scolarité obligatoire jusqu'à 18 ans.","Poligraph, L'Avenir en commun (nov. 2026)",PGE],
  ["glucksmann","Doubler le budget du programme européen de recherche Horizon Europe ; programme « France Libertés » pour faire de la France un refuge pour les scientifiques.","Poligraph, Place publique (mars 2026)",PGE],
  ["philippe","Salaire des enseignants augmenté de 20 % en moyenne sur le quinquennat ; statut d'école publique autonome pour les établissements volontaires.","edouardphilippe.fr (nov. 2026)",EPH+"ecole"],
  ["attal","200 € nets de plus par mois pour les enseignants dès 2027 ; moins de 20 élèves par classe en primaire d'ici cinq ans.","attalpresident.fr (2026)",ATP+"urgences/refonder-l-ecole"],
  ["attal","Interdire le port du voile aux enfants dans l'espace public.","Poligraph, programme Renaissance (2025)",PGSO],
  ["retailleau","Préciser dans la Constitution la portée du principe de laïcité.","Poligraph, programme de candidature (sept. 2026)",PGSO],
  ["zemmour","Méthode syllabique, par cœur et calcul mental en primaire ; examen d'entrée en 6e ; abroger la loi Gayssot.","Poligraph, interviews et discours (nov. 2026)",PGE],
  ["roussel","Loi-cadre contre les violences sexuelles et sexistes, dotée de 3 Md€.","Poligraph, discours de campagne (août 2026)",PGSO],
  ["lisnard","« Chèque éducation » : un crédit public qui suit l'école choisie par les parents.","LCP, 14/12/2026",LCP_LIS],
  ["tondelier","Classes de primaire ramenées à 19 élèves en 2032.","Les Écologistes, juillet 2026",ECO+"#page=90"]]
};
const GAP_ADD={
 immig:"Roussel n'a aucune mesure immigration publiée sur Poligraph.",
 monde:"Lisnard soutient l'indépendance de l'Ukraine, sans mesure chiffrée trouvée.",
};
(function(){const inC=new Set(C.map(c=>c[0]));
 for(const t of THEMES){(MS_ADD[t.id]||[]).forEach(m=>{if(inC.has(m[0]))t.ms.push(m)});
  if(GAP_ADD[t.id]&&!t.gap)t.gap=GAP_ADD[t.id];}})();

/* État du programme de chaque candidat. st : complet | partiel | aucun | retire (gardé au cas où le candidat reste dans C).
   docs : où le lire [libellé, url]. note : ce qu'il faut savoir, daté. */
const PST={complet:["Programme 2027 publié","ok"],partiel:["Programme partiel","old"],aucun:["Pas de programme 2027 écrit","thin"],retire:["Candidature retirée","thin"]};
const PROG={
 le_pen:{st:"partiel",note:"Pas encore de programme 2027 complet. Elle a présenté un contre-budget le 6 octobre 2026 (140 Md€ d'économies d'ici 2032). Les autres mesures viennent des programmes RN de 2022 à 2024 (étiquette jaune).",docs:[["Contre-budget (Public Sénat, 06/10/2026)",PS_LP],["RN, 22 mesures",RN22]]},
 melenchon:{st:"complet",note:"« L'Avenir en commun », programme de La France insoumise, mis à jour le 6 novembre 2026. Les Écologistes ont rallié sa candidature le 13 décembre 2026.",docs:[["L'Avenir en commun (version 2025 archivée)",AEC],["Ses mesures sur Poligraph","https://poligraph.fr/elections/presidentielle-2027"]]},
 glucksmann:{st:"partiel",note:"Le projet « Acte I » de Place publique (mars 2026) sert de base. Il n'a pas encore publié de programme présidentiel complet à son nom.",docs:[["Place publique, Acte I (PDF)",PL]]},
 philippe:{st:"complet",note:"Programme complet en ligne, thème par thème, mis à jour le 18 novembre 2026.",docs:[["Le programme sur edouardphilippe.fr",EPH]]},
 attal:{st:"complet",note:"Programme en quatre priorités en ligne : les urgences, une France puissante, des vies meilleures, une autre présidence.",docs:[["Le programme sur attalpresident.fr",ATP+"urgences"]]},
 retailleau:{st:"partiel",note:"Pas de document unique : des mesures de candidature (septembre 2026), un plan d'environ 197 Md€ d'économies sur cinq ans (octobre 2026) et des livrets thématiques LR.",docs:[["Réforme constitutionnelle (Public Sénat, 03/09/2026)",PS_RET],["Plan d'économies (Public Sénat, 12/10/2026)","https://www.publicsenat.fr/actualites/politique/presidentielle-2027-bruno-retailleau-sengage-sur-un-plan-deconomies-de-pres-de-200-milliards-deuros-sil-est-elu"]]},
 zemmour:{st:"aucun",note:"Aucun programme 2027 écrit trouvé. Ses mesures viennent d'interviews et de discours (septembre à décembre 2026), et pour le reste de ses programmes de 2022 et 2024 (étiquette jaune).",docs:[["Ses mesures sur Poligraph",PGI]]},
 roussel:{st:"partiel",note:"Pas de programme complet : un texte du PCF (décembre 2025), son discours de campagne du 26 août 2026 et des tracts.",docs:[["Discours du 40e congrès du PCF","https://www.pcf.fr/40e_congres_discours_de_cloture_de_fabien_roussel"]]},
 lisnard:{st:"partiel",note:"Pas encore de programme présidentiel complet : des livrets thématiques de son parti Nouvelle Énergie (santé, agriculture…) et les mesures détaillées à son meeting de Lyon le 13 décembre 2026.",docs:[["Résumé de LCP (14/12/2026)",LCP_LIS],["Livret Santé, Nouvelle Énergie","https://nouvelle-energie-media-prod.s3.fr-par.scw.cloud/media/legacy/2026/05/Livret-Sante-Nouvelle-Energie.pdf"]]},
 devillepin:{st:"complet",note:"« Réussir à nouveau » : 258 propositions en quatre parties, publiées le 20 novembre 2026 avec sa déclaration de candidature.",docs:[["Le programme sur lafrancehumaniste.fr","https://lafrancehumaniste.fr/programme/reussir-a-nouveau/"],["Résumé de LCP (20/11/2026)",LCP_VIL]]},
 tondelier:{st:"retire",note:"Retirée le 13 décembre 2026 au profit de Jean-Luc Mélenchon.",docs:[["Programme des Écologistes (juillet 2026)",ECO]]},
 ruffin:{st:"retire",note:"Retiré le 21 novembre 2026, sans consigne de vote.",docs:[["nouspresident.fr","https://nouspresident.fr/statut-travailleurs-essentiels/"]]}
};

let PR={c:null};
function progMeasures(c){return THEMES.map(t=>[t,t.ms.filter(m=>m[0]===c)])}
function renderProg(){
 const ids=C.map(c=>c[0]); if(!PR.c||!ids.includes(PR.c))PR.c=ids[0];
 const pill=c=>{const p=PROG[c];return p?`<span class="tag ${PST[p.st][1]}">${PST[p.st][0]}</span>`:""};
 const pick=`<div class="pgpick" role="group" aria-label="Candidats">${C.map(([id,n,party])=>{const k=progMeasures(id).reduce((s,[,l])=>s+l.length,0);return `<button class="pgc" data-prog="${id}" aria-pressed="${id===PR.c}"><b>${n}</b><span class="fam">${esc(party)}</span>${pill(id)}<span class="mono pgn">${k} mesure${k>1?"s":""}</span></button>`}).join("")}</div>`;
 const c=PR.c, p=PROG[c]||{docs:[],note:""}, party=C.find(x=>x[0]===c)[2];
 const by=progMeasures(c), have=by.filter(([,l])=>l.length), none=by.filter(([,l])=>!l.length);
 const detail=`<div class="card pgcard"><h3>${NAME[c]} <span class="fam">${esc(party)}</span>${pill(c)}</h3>
 <p>${p.note}</p>${p.docs.length?`<p class="src">Où le lire : ${p.docs.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`).join(" · ")}</p>`:""}
 ${have.map(([t,l])=>`<div class="pgth"><h4>${t.name}</h4><ul>${l.map(m=>`<li>${m[1]}${m[4]==="old"?'<span class="tag old">source 2022-2024</span>':""} <span class="src"><a href="${m[3]}" target="_blank" rel="noopener">${m[2]}</a></span></li>`).join("")}</ul></div>`).join("")}
 ${none.length?`<p class="src">Aucune mesure trouvée dans les sources lues sur : ${none.map(([t])=>t.name).join(", ")}. Cela ne veut pas dire qu'il n'a rien proposé.</p>`:""}
 <p><button class="linkbtn" data-progcmp="1">Comparer avec les autres candidats dans l'onglet Thèmes</button></p></div>`;
 document.getElementById("v-programmes").innerHTML=`<div class="block"><h2>Programmes</h2><p class="lede">Où en est le programme de chaque candidat, et ses mesures phares, thème par thème. Chaque mesure renvoie à sa source : programme officiel quand il existe, sinon Poligraph ou la presse.</p>
 <div class="legend"><span><span class="tag ok">${PST.complet[0]}</span> document complet</span><span><span class="tag old">${PST.partiel[0]}</span> mesures publiées par morceaux</span><span><span class="tag thin">${PST.aucun[0]}</span> déclarations seulement</span></div></div>${pick}${detail}
 <p class="note">Les mesures sont résumées à partir des sources citées, au 21 décembre 2026. Les programmes évoluent jusqu'à l'élection : vérifie la source avant de citer un candidat.</p>`;
}
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-prog]");if(b){PR.c=b.dataset.prog;renderProg();return}
 if(e.target.closest("[data-progcmp]")){show("themes");window.scrollTo&&window.scrollTo(0,0)}
});
