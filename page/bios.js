/* ---------- Accueil, étape 1 : qui est chaque candidat (21/12/2026) ----------
   Même format pour les dix : naissance, formation, métier avant la politique, parcours,
   parti, candidature 2027, présidentielles passées. Seulement des faits publics et datés, chacun sourcé :
   - naissance, profession déclarée, mandats : open data de l'Assemblée nationale (AMO30) quand la personne
     a été député, sinon Poligraph (mandats) et Wikipédia ;
   - formation et métier : Wikipédia (article de la personne) ;
   - candidature 2027 : article de presse daté (LCP, Public Sénat, Euronews, La Libre) ;
   - présidentielles passées : résultats officiels du 1er tour (et du 2nd quand il y en a eu un).
   Seule l'année de naissance est donnée : les sources ne s'accordent pas toujours sur le jour. */
const WK=s=>"https://fr.wikipedia.org/wiki/"+s, PGB=s=>"https://poligraph.fr/politiques/"+s, ANF=id=>"https://www.assemblee-nationale.fr/dyn/deputes/"+id;
const FULLN={melenchon:"Jean-Luc Mélenchon",roussel:"Fabien Roussel",glucksmann:"Raphaël Glucksmann",devillepin:"Dominique de Villepin",attal:"Gabriel Attal",philippe:"Édouard Philippe",lisnard:"David Lisnard",retailleau:"Bruno Retailleau",le_pen:"Marine Le Pen",zemmour:"Éric Zemmour"};
const BIO={
 melenchon:{ne:"Né en 1951 à Tanger (Maroc)",
  form:"Licences de lettres modernes et de philosophie (Besançon, 1972), CAPES de lettres.",
  metier:"Correcteur d'imprimerie, puis professeur de français dans un lycée technique du Jura (à partir de 1976).",
  parc:["Sénateur de l'Essonne (1986-2000, puis 2004-2010)","Ministre délégué à l'Enseignement professionnel (2000-2002)","Député européen (2009-2017)","Député (2017-2022)"],
  parti:"Quitte le Parti socialiste en 2008, fonde le Parti de gauche puis La France insoumise (2016).",
  cand:"Annoncée le 3 mai 2026, au 20 h de TF1.",
  past:"2012 : 11,10 % · 2017 : 19,58 % · 2022 : 21,95 % (1er tour).",
  src:[["Assemblée nationale (fiche)",ANF("PA2150")],["Poligraph",PGB("jean-luc-melenchon")],["Wikipédia",WK("Jean-Luc_Mélenchon")],["LCP, 3 mai 2026","https://lcp.fr/actualites/presidentielle-jean-luc-melenchon-officialise-sa-candidature-pour-2027-435851"]]},
 roussel:{ne:"Né en 1969 à Béthune (Pas-de-Calais)",
  form:"Journaliste reporter d'images (CFPJ).",
  metier:"Reporter (L'Humanité, France Télévisions), puis conseiller en cabinet ministériel (1997) et collaborateur de députés communistes.",
  parc:["Député du Nord (2017-2024)","Secrétaire national du Parti communiste depuis 2018","Maire de Saint-Amand-les-Eaux depuis 2025, réélu en 2026"],
  parti:"Parti communiste français, qu'il dirige depuis 2018.",
  cand:"Désigné par les adhérents du PCF le 6 septembre 2026 (72 %).",
  past:"2022 : 2,28 % (1er tour).",
  src:[["Assemblée nationale (fiche)",ANF("PA720692")],["Poligraph",PGB("fabien-roussel")],["Wikipédia",WK("Fabien_Roussel")],["LCP, 6 septembre 2026","https://lcp.fr/actualites/fabien-roussel-officiellement-candidat-du-pcf-a-l-election-presidentielle-de-2027-441389"]]},
 glucksmann:{ne:"Né en 1979 à Boulogne-Billancourt (Hauts-de-Seine)",
  form:"Sciences Po Paris (1999-2003).",
  metier:"Documentariste et essayiste, conseiller du président géorgien Mikheïl Saakachvili (2009-2012), directeur de la rédaction du Nouveau Magazine littéraire (2017-2018).",
  parc:["Cofondateur de Place publique (2018)","Député européen depuis 2019","Tête de liste PS-Place publique aux européennes de 2024 (13,8 %)"],
  parti:"Place publique, soutenu par le Parti socialiste.",
  cand:"Désigné le 11 octobre 2026 par la primaire de la gauche sociale-démocrate, dès le 1er tour (66,17 %).",
  past:"Première candidature.",
  src:[["Poligraph",PGB("raphael-glucksmann")],["Wikipédia",WK("Raphaël_Glucksmann")],["LCP, 11 octobre 2026","https://lcp.fr/actualites/primaire-socialiste-raphael-glucksmann-qui-l-emporte-des-le-1er-tour-designe-candidat-de"]]},
 devillepin:{ne:"Né en 1953 à Rabat (Maroc)",
  form:"Sciences Po Paris, ENA (promotion Voltaire, 1980).",
  metier:"Diplomate (1980-1995 : Washington, New Delhi, Paris), puis avocat après son passage au gouvernement (jusqu'en 2015).",
  parc:["Secrétaire général de l'Élysée (1995-2002)","Ministre des Affaires étrangères (2002-2004), discours à l'ONU contre la guerre en Irak (2003)","Ministre de l'Intérieur (2004-2005)","Premier ministre (2005-2007)"],
  parti:"Fonde La France humaniste en 2025.",
  cand:"Officialisée le 20 novembre 2026.",
  past:"Première candidature.",
  src:[["Poligraph",PGB("dominique-de-villepin")],["Wikipédia",WK("Dominique_de_Villepin")],["LCP, 20 novembre 2026","https://lcp.fr/actualites/presidentielle-2027-dominique-de-villepin-officiellement-candidat-a-l-elysee-445372"]]},
 attal:{ne:"Né en 1989 à Clamart (Hauts-de-Seine)",
  form:"Sciences Po Paris (master d'affaires publiques, 2013).",
  metier:"Conseiller au cabinet de la ministre de la Santé Marisol Touraine (2012-2017).",
  parc:["Député des Hauts-de-Seine (élu en 2017, réélu en 2024)","Porte-parole du gouvernement (2020-2022), ministre des Comptes publics (2022-2023), de l'Éducation nationale (2023-2024)","Premier ministre (janvier-juillet 2024), le plus jeune de la Ve République","Président du groupe Ensemble pour la République à l'Assemblée (2024)"],
  parti:"Secrétaire général de Renaissance.",
  cand:"Officialisée le 22 mai 2026 à Mur-de-Barrez (Aveyron).",
  past:"Première candidature.",
  src:[["Assemblée nationale (fiche)",ANF("PA722190")],["Poligraph",PGB("gabriel-attal")],["Wikipédia",WK("Gabriel_Attal")],["LCP, 22 mai 2026","https://lcp.fr/actualites/presidentielle-2027-gabriel-attal-officialise-sa-candidature-436721"]]},
 philippe:{ne:"Né en 1970 à Rouen (Seine-Maritime)",
  form:"Sciences Po Paris, ENA (promotion Marc-Bloch, 1997).",
  metier:"Membre du Conseil d'État (1997), avocat, directeur des affaires publiques d'Areva (2007-2010).",
  parc:["Maire du Havre (2010-2017, puis depuis 2020, réélu en 2026)","Député de Seine-Maritime (2012-2017)","Premier ministre (2017-2020)"],
  parti:"Fonde Horizons en 2021 et le préside.",
  cand:"Annoncée le 3 septembre 2024, dans un entretien au Point.",
  past:"Première candidature.",
  src:[["Assemblée nationale (fiche)",ANF("PA345619")],["Poligraph",PGB("edouard-philippe")],["Wikipédia",WK("Édouard_Philippe")],["La Libre, 3 septembre 2024","https://www.lalibre.be/international/europe/elections-france/2024/09/03/france-edouard-philippe-sera-candidat-a-la-prochaine-election-presidentielle-M3REBQQWAVDUJBOSZ24LO2R5EI/"]]},
 lisnard:{ne:"Né en 1969 à Limoges (Haute-Vienne)",
  form:"Sciences Po Bordeaux (1992).",
  metier:"Commerçant (magasins de vêtements pour enfants), collaborateur parlementaire (1996-1999), puis conseil aux collectivités.",
  parc:["Maire de Cannes depuis 2014, réélu en 2026","Élu président de l'Association des maires de France en 2021"],
  parti:"Préside Nouvelle Énergie. Quitte Les Républicains en annonçant sa candidature.",
  cand:"Annoncée le 31 mars 2026, au 20 h de France 2.",
  past:"Première candidature.",
  src:[["Poligraph",PGB("david-lisnard")],["Wikipédia",WK("David_Lisnard")],["LCP, 1er avril 2026","https://lcp.fr/actualites/je-suis-candidat-david-lisnard-quitte-lr-et-relance-le-debat-sur-une-primaire-a-droite"]]},
 retailleau:{ne:"Né en 1960 à Cholet (Maine-et-Loire)",
  form:"Maîtrise d'économie (Nantes), Sciences Po Paris (1985).",
  metier:"Au Puy du Fou aux côtés de Philippe de Villiers, puis à la tête d'une radio locale et d'une école de communication.",
  parc:["Député de Vendée (1994-1997)","Président de la Vendée (2010-2015), puis de la région Pays de la Loire (2015-2017)","Sénateur de Vendée depuis 2004, président du groupe LR au Sénat (2014-2024)","Ministre de l'Intérieur (2024-2025)"],
  parti:"Président des Républicains depuis mai 2025.",
  cand:"Annoncée le 12 février 2026, puis choisi par les adhérents LR le 19 avril 2026 (73,8 %).",
  past:"Première candidature.",
  src:[["Assemblée nationale (fiche)",ANF("PA2538")],["Poligraph",PGB("bruno-retailleau")],["Wikipédia",WK("Bruno_Retailleau")],["Public Sénat, 12 février 2026","https://www.publicsenat.fr/actualites/politique/je-suis-pret-bruno-retailleau-se-declare-candidat-a-lelection-presidentielle-2027"],["LCP, 19 avril 2026","https://lcp.fr/actualites/presidentielle-bruno-retailleau-choisi-comme-candidat-officiel-des-republicains-435440"]]},
 le_pen:{ne:"Née en 1968 à Neuilly-sur-Seine (Hauts-de-Seine)",
  form:"Maîtrise de droit, DEA de droit pénal, certificat d'aptitude à la profession d'avocat (1992).",
  metier:"Avocate au barreau de Paris (à partir de 1992).",
  parc:["Députée européenne (2004-2017)","Présidente du Front national, devenu Rassemblement national (2011-2022)","Députée du Pas-de-Calais depuis 2017, présidente du groupe RN à l'Assemblée depuis 2022"],
  parti:"Rassemblement national.",
  cand:"Annoncée le 7 juillet 2026 au 20 h de TF1, le jour de la décision de la cour d'appel dans l'affaire des assistants parlementaires européens (détail dans Probité).",
  past:"2012 : 17,90 % · 2017 : 21,30 %, puis 33,90 % au 2nd tour · 2022 : 23,15 %, puis 41,45 % au 2nd tour.",
  src:[["Assemblée nationale (fiche)",ANF("PA720614")],["Poligraph",PGB("marine-le-pen")],["Wikipédia",WK("Marine_Le_Pen")],["LCP, 7 juillet 2026","https://lcp.fr/actualites/ce-soir-je-suis-candidate-a-l-election-presidentielle-annonce-marine-le-pen-438886"]]},
 zemmour:{ne:"Né en 1958 à Montreuil (Seine-Saint-Denis)",
  form:"Sciences Po Paris (1979).",
  metier:"Journaliste politique (Le Quotidien de Paris, 1986-1994 ; Le Figaro, 1996-2009, puis à partir de 2013), essayiste et chroniqueur de télévision.",
  parc:["Fonde Reconquête à l'occasion de sa première candidature (2021)"],
  parti:"Reconquête, qu'il préside.",
  cand:"Annoncée le 10 novembre 2026 sur TF1.",
  past:"2022 : 7,07 % (1er tour).",
  src:[["Poligraph",PGB("eric-zemmour")],["Wikipédia",WK("Éric_Zemmour")],["Euronews, 10 novembre 2026","https://fr.euronews.com/2026/11/10/eric-zemmour-annonce-sa-candidature-a-la-presidentielle"]]}
};
function bioHTML(c){const b=BIO[c],pm=PMETA[c];if(!b)return "";
 const row=(t,v)=>`<div class="bio-r"><dt>${t}</dt><dd>${v}</dd></div>`;
 return `<article class="bio" aria-label="Présentation de ${NAME[c]}"><div class="bio-h" style="--pc:${pm.col}"><span class="bio-dot" aria-hidden="true"></span><div><h2>${FULLN[c]||NAME[c]}</h2><p>${esc(pm.p)}</p></div></div>
 <dl>${row("Naissance",esc(b.ne)+".")}${row("Formation",esc(b.form))}${row("Avant la politique",esc(b.metier))}
 ${row("Parcours",`<ul>${b.parc.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`)}${row("Parti",esc(b.parti))}${row("Candidature 2027",esc(b.cand))}${row("Présidentielles passées",esc(b.past))}</dl>
 <p class="src bio-s">Sources : ${b.src.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`).join(" · ")}</p></article>`}
let BM=null;
function openBio(c){BM=c;let m=document.getElementById("bmodal");
 if(!m){m=document.createElement("div");m.id="bmodal";m.className="cmodal-like";m.setAttribute("role","dialog");m.setAttribute("aria-modal","true");document.body.appendChild(m)}
 const i=CORD.indexOf(c),prev=CORD[(i+CORD.length-1)%CORD.length],next=CORD[(i+1)%CORD.length];
 m.innerHTML=`<div class="cm-back" data-bclose="1"></div><div class="cm-box bm-box"><button class="cm-x" data-bclose="1" aria-label="Fermer">×</button>${bioHTML(c)}
 <div class="bm-act"><button class="btn" data-bnext="${c}">Ce qu'il ou elle changerait →</button><a class="btn ghost" href="#fiche-${c}" data-fiche="${c}">Fiche complète</a></div>
 <div class="cm-nav"><button class="cm-arrow" data-bopen="${prev}" aria-label="Candidat précédent">‹ ${NAME[prev]}</button><button class="cm-arrow" data-bopen="${next}" aria-label="Candidat suivant">${NAME[next]} ›</button></div></div>`;
 m.hidden=false;document.body.classList.add("cm-on");const x=m.querySelector(".cm-x");if(x)x.focus()}
function closeBio(){const m=document.getElementById("bmodal");if(m)m.hidden=true;document.body.classList.remove("cm-on");
 const s=BM&&document.querySelector(`#phemi [data-psel="${BM}"]`);BM=null;if(s)s.focus()}
document.addEventListener("keydown",e=>{if(!BM)return;if(e.key==="Escape")closeBio();
 if(e.key==="ArrowRight"||e.key==="ArrowLeft"){const i=CORD.indexOf(BM);openBio(CORD[(i+(e.key==="ArrowRight"?1:CORD.length-1))%CORD.length])}});
