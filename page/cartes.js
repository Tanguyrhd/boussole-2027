/* ---------- Cartes candidats / partis ----------
   Tout est calculé à partir des 100 positions MonVote2027, avec la même règle pour chaque candidat.
   QM[qid] = [type, libellé si « pour », libellé si « contre »]
     type "change" : la phrase propose un changement par rapport à aujourd'hui (contexte MonVote de la question)
     type "keep"   : la phrase décrit ce qui existe déjà (nucléaire pilier, 2035, RSA conditionné, relations avec la Russie)
   Rupture = « tout à fait pour » un changement, ou « tout à fait contre » ce qui existe. */
const QM={
 q1:["change","Moins d'immigration légale","Immigration légale maintenue"],
 q2:["change","Peines alourdies pour les violences","Pas de hausse des peines"],
 q3:["change","Plus d'impôts sur les très grandes fortunes","Pas d'impôt supplémentaire sur les fortunes"],
 q4:["change","Retraite à un âge plus bas","Âge de départ maintenu"],
 q5:["change","Appliquer les mandats de la CPI, même contre des alliés","Pas d'application systématique des mandats de la CPI"],
 q6:["change","Sortie de l'Union européenne","Rester dans l'Union européenne"],
 q7:["change","Une part de proportionnelle aux législatives","Scrutin majoritaire maintenu"],
 q8:["change","Embauches massives à l'hôpital et à l'école","Pas d'embauches massives"],
 q9:["change","SMIC nettement augmenté","Pas de forte hausse du SMIC"],
 q10:["keep","Le nucléaire reste un pilier","Le nucléaire n'est plus un pilier"],
 q11:["change","Services publics ouverts à la gestion privée","Services publics gardés hors du privé"],
 q12:["change","Sortie de l'OTAN","Rester dans l'OTAN"],
 q13:["change","Référendum d'initiative citoyenne (RIC)","Pas de RIC"],
 q14:["change","Uniforme obligatoire à l'école","Pas d'uniforme obligatoire"],
 q15:["change","Fin des aides aux énergies fossiles","Aides aux énergies fossiles maintenues"],
 q16:["change","Cannabis récréatif légalisé","Cannabis toujours interdit"],
 q17:["change","Excuses officielles pour le passé colonial","Pas d'excuses officielles"],
 q18:["change","Grand plan d'investissement public, même avec plus de déficit","Pas de relance par le déficit"],
 q19:["change","Suppression de l'aide médicale d'État","Aide médicale d'État maintenue"],
 q20:["change","Plus d'aide au développement","Pas de hausse de l'aide au développement"],
 q21:["change","Fin du droit du sol","Droit du sol maintenu"],
 q22:["change","Expulsion systématique des étrangers en situation irrégulière","Pas d'expulsion systématique"],
 q23:["change","Droit de vote local des étrangers non européens","Pas de droit de vote des étrangers"],
 q24:["change","5 ans d'attente pour les aides sociales des étrangers","Pas de délai de 5 ans"],
 q25:["change","Double nationalité restreinte","Double nationalité maintenue"],
 q26:["change","Priorité à l'immigration de travail","Pas de priorité au travail"],
 q27:["change","Regroupement familial facilité","Regroupement familial durci ou maintenu"],
 q28:["change","Plus de demandeurs d'asile accueillis","Pas plus de demandeurs d'asile"],
 q29:["change","Retour des peines planchers","Pas de peines planchers"],
 q30:["change","Mineurs de 16 ans jugés comme des majeurs","Justice des mineurs spécifique maintenue"],
 q31:["change","Développer la retraite par capitalisation","Rester sur la répartition"],
 q32:["change","Priorité aux peines alternatives à la prison","Pas de priorité aux peines alternatives"],
 q33:["change","Autorité indépendante sur les violences policières","Contrôle par l'IGPN et l'IGGN maintenu"],
 q34:["change","Parlementaires sans autre activité rémunérée","Cumul d'activités maintenu"],
 q35:["change","Plus de places de prison","Pas de nouvelles places de prison"],
 q36:["change","Réseaux sociaux responsables des contenus","Pas de responsabilité des plateformes"],
 q37:["change","Prix planchers garantis pour les agriculteurs","Pas de prix planchers"],
 q38:["change","Contribution sur les très gros héritages","Pas de contribution sur les héritages"],
 q39:["change","Baisse des cotisations patronales","Pas de baisse des cotisations patronales"],
 q40:["change","Interdiction de délocaliser après des aides publiques","Pas d'interdiction de délocaliser"],
 q41:["change","Nationalisations dans l'énergie et les transports","Pas de nouvelles nationalisations"],
 q42:["change","Pouvoir déroger à la CEDH sur l'immigration","Respect intégral de la CEDH"],
 q43:["change","Engager le désarmement nucléaire","Garder la dissuasion nucléaire"],
 q44:["keep","Fin des voitures thermiques neuves en 2035","Revenir sur la fin des thermiques en 2035"],
 q45:["change","Revenu universel","Pas de revenu universel"],
 q46:["change","Plus de TVA sur les produits de première nécessité","TVA maintenue sur ces produits"],
 q47:["change","Travailler plus de 35 heures par semaine","35 heures maintenues"],
 q48:["change","Droit de grève limité dans les services publics","Droit de grève intact"],
 q49:["change","PMA remboursée et élargie","PMA inchangée"],
 q50:["change","GPA légalisée","GPA toujours interdite"],
 q51:["change","Aide à mourir légalisée","Pas d'aide active à mourir"],
 q52:["change","Accès à l'avortement élargi","Pas d'élargissement de l'avortement"],
 q53:["change","Taxe carbone sur les billets d'avion","Pas de taxe carbone sur l'avion"],
 q54:["change","Moitié des sièges aux salariés dans les grandes entreprises","Pas de cogestion à égalité"],
 q55:["change","Contrôle strict des loyers","Pas de contrôle strict des loyers"],
 q56:["change","Licenciements économiques simplifiés","Procédures de licenciement maintenues"],
 q57:["change","Taxe carbone augmentée","Pas de hausse de la taxe carbone"],
 q58:["change","Fin progressive de l'élevage intensif","Élevage intensif autorisé"],
 q59:["change","Fin progressive des pesticides","Pesticides autorisés"],
 q60:["change","Corrida interdite","Corrida maintenue"],
 q61:["change","100 % d'électricité renouvelable en 2050","Pas d'objectif 100 % renouvelable"],
 q62:["change","Plus de nouvelles autoroutes","Nouvelles autoroutes possibles"],
 q63:["change","Défense portée à 3 % du PIB","Pas de défense à 3 % du PIB"],
 q64:["change","Taxe sur les superprofits pétroliers","Pas de taxe sur les superprofits"],
 q65:["change","Plus de soutien militaire à l'Ukraine","Pas plus de soutien militaire à l'Ukraine"],
 q66:["change","Contrôles renforcés aux frontières de l'UE","Pas de renforcement des frontières de l'UE"],
 q67:["change","Armée européenne commune","Pas d'armée européenne"],
 q68:["keep","RSA conditionné à des heures d'activité","Fin des heures obligatoires pour le RSA"],
 q69:["keep","Relations diplomatiques maintenues avec la Russie","Rupture des relations avec la Russie"],
 q70:["change","Interdiction de la reconnaissance faciale","Reconnaissance faciale possible"],
 q71:["change","Moins de présence militaire en Afrique","Présence militaire en Afrique maintenue"],
 q72:["change","Fiscalité harmonisée dans l'UE","Pas d'harmonisation fiscale"],
 q73:["change","Passage à une VIe République","Garder la Ve République"],
 q74:["change","Suppression du 49.3","49.3 maintenu"],
 q75:["change","Plus de pouvoirs au Parlement","Équilibre des pouvoirs inchangé"],
 q76:["change","Réquisition des logements vides","Pas de réquisitions"],
 q77:["change","Aides agricoles conditionnées à l'environnement","Pas de conditions environnementales strictes"],
 q78:["change","Signes religieux interdits pour tous dans les services publics","Règles sur les signes religieux inchangées"],
 q79:["change","Congé menstruel remboursé","Pas de congé menstruel"],
 q80:["change","Plus de moyens pour l'audiovisuel public","Pas plus de moyens pour l'audiovisuel public"],
 q81:["change","Éducation à la sexualité renforcée et obligatoire","Éducation à la sexualité inchangée"],
 q82:["change","Revenu maximum légal","Pas de revenu maximum"],
 q83:["change","Limiter la concentration des médias","Pas de nouvelles règles sur les médias"],
 q84:["change","Fin de la carte scolaire","Carte scolaire maintenue"],
 q85:["change","Plus d'autonomie pour l'outre-mer","Statuts de l'outre-mer inchangés"],
 q86:["change","Droit de vote à 16 ans","Droit de vote à 18 ans"],
 q87:["change","Forte hausse du RSA et de l'AAH","Pas de forte hausse des minima sociaux"],
 q88:["change","Service national obligatoire","SNU volontaire"],
 q89:["change","Sécurité sociale à 100 %","Remboursements inchangés"],
 q90:["change","Centres de santé publics contre les déserts médicaux","Pas de réseau de centres publics"],
 q91:["change","Suppression de Parcoursup","Parcoursup maintenu"],
 q92:["change","Mention de genre neutre à l'état civil","Deux mentions de sexe maintenues"],
 q93:["change","Autoroutes renationalisées","Autoroutes concédées au privé"],
 q94:["change","Publicité alcool, tabac, malbouffe restreinte","Règles sur la publicité inchangées"],
 q95:["change","Plus de logements sociaux","Pas plus de logements sociaux"],
 q96:["change","Blocage des réseaux sociaux en cas d'émeutes","Pas de blocage des réseaux sociaux"],
 q97:["change","Expulsions de locataires facilitées","Protection des locataires maintenue"],
 q98:["change","Taxe sur la fast fashion","Pas de taxe sur la fast fashion"],
 q99:["change","Crime d'écocide","Pas de crime d'écocide"],
 q100:["change","Construire plus facilement en zone protégée","Zones protégées préservées"]
};
/* 6 jauges : chaque question compte +1 ou −1 selon qu'être « pour » pousse vers la droite de la jauge. */
const AXES=[
 {id:"eco",t:"Économie",g:"État",d:"Marché",q:{q3:-1,q8:-1,q9:-1,q11:1,q18:-1,q38:-1,q39:1,q41:-1,q45:-1,q47:1,q54:-1,q56:1,q64:-1,q82:-1,q87:-1,q89:-1,q93:-1,q31:1}},
 {id:"immig",t:"Immigration",g:"Ouverture",d:"Fermeture",q:{q1:1,q19:1,q21:1,q22:1,q23:-1,q24:1,q25:1,q27:-1,q28:-1,q42:1,q66:1}},
 {id:"europe",t:"Europe",g:"Plus d'UE",d:"Souveraineté",q:{q6:1,q67:-1,q72:-1,q12:1,q5:-1}},
 {id:"eco2",t:"Écologie",g:"Prioritaire",d:"Secondaire",q:{q15:-1,q44:-1,q53:-1,q57:-1,q58:-1,q59:-1,q61:-1,q62:-1,q77:-1,q99:-1,q98:-1,q100:1}},
 {id:"secu",t:"Sécurité",g:"Prévention",d:"Fermeté",q:{q2:1,q29:1,q30:1,q32:-1,q35:1,q33:-1,q70:-1,q96:1,q14:1,q48:1}},
 {id:"instit",t:"Institutions",g:"Changer",d:"Garder",q:{q7:-1,q13:-1,q73:-1,q74:-1,q75:-1,q86:-1,q34:-1}}
];
const PMETA={
 melenchon:{p:"La France insoumise",col:"#c9283e",fam:"Gauche radicale"},
 roussel:{p:"Parti communiste français",col:"#c4001a",fam:"Gauche communiste"},
 glucksmann:{p:"Place publique",col:"#d93a7c",fam:"Gauche sociale-démocrate"},
 devillepin:{p:"La France humaniste",col:"#7a5c99",fam:"Gaulliste, se dit transversal"},
 attal:{p:"Renaissance",col:"#d9a400",fam:"Centre"},
 philippe:{p:"Horizons",col:"#1b6fb5",fam:"Centre droit"},
 retailleau:{p:"Les Républicains",col:"#2a55a8",fam:"Droite"},
 lisnard:{p:"Nouvelle Énergie",col:"#3a8fb7",fam:"Droite libérale"},
 le_pen:{p:"Rassemblement national",col:"#0d378a",fam:"Extrême droite"},
 zemmour:{p:"Reconquête",col:"#1b2a4a",fam:"Extrême droite"}
};
const CORD=["melenchon","roussel","glucksmann","devillepin","attal","philippe","lisnard","retailleau","le_pen","zemmour"];

function axisScore(c,ax){let s=0,n=0;for(const [q,o] of Object.entries(ax.q)){const qq=Q.find(x=>x.qid===q);if(!qq)continue;const p=qq.pos[c];if(p==null)continue;s+=p*o;n++}return n?[s/(2*n),n]:[null,0]}
function cardData(c){
 const mean=q=>{const v=CORD.map(x=>q.pos[x]).filter(v=>v!=null);return v.reduce((a,b)=>a+b,0)/v.length};
 const rupt=[],keep=[],soft=[];
 for(const q of Q){const m=QM[q.qid],p=q.pos[c];if(!m||p==null)continue;
  const dist=Math.abs(p-mean(q));
  if(m[0]==="change"&&p===2)rupt.push([m[1],q,dist]);
  else if(m[0]==="keep"&&p===-2)rupt.push([m[2],q,dist]);
  else if(m[0]==="change"&&p===-2)keep.push([m[2],q,dist]);
  else if(m[0]==="keep"&&p===2)keep.push([m[1],q,dist]);
  else if(m[0]==="change"&&p===1)soft.push([m[1],q,dist]);}
 const by=l=>l.sort((a,b)=>b[2]-a[2]||a[1].n-b[1].n);
 return {rupt:by(rupt),keep:by(keep),soft:by(soft)};
}
function gauge(c,ax){const [v,n]=axisScore(c,ax);if(v==null)return "";const pct=Math.round((v+1)/2*100);
 return `<div class="cg"><span class="cg-t">${ax.t}</span><span class="cg-r"><span class="cg-bar" role="img" aria-label="${ax.t} : ${ax.g} ↔ ${ax.d}, ${pct} sur 100"><span class="cg-m"></span><span class="cg-d" style="left:${pct}%"></span></span><span class="cg-e"><span>${ax.g}</span><span>${ax.d}</span></span></span></div>`}
function measuresOf(c){const out=[];for(const t of THEMES)for(const m of (t.ms||[]))if(m[0]===c&&out.length<4)out.push([t.name,m]);return out}
function partyVotes(c){const out=[];for(const ch of ["an","ep"]){if(!PARTY[c]||!PARTY[c][ch])continue;
  const l=pAvail(ch).filter(x=>x!==c).map(x=>[x,...pAgree(c,x,ch,"all")]).filter(x=>x[1]!=null).sort((a,b)=>b[1]-a[1]);
  if(l.length)out.push(`<li><b>${ch==="an"?"À l'Assemblée":"Au Parlement européen"}</b> : vote le plus souvent avec ${PARTY[l[0][0]][ch]} (${Math.round(l[0][1]*100)} %), le moins avec ${PARTY[l[l.length-1][0]][ch]} (${Math.round(l[l.length-1][1]*100)} %).</li>`)}
 return out.join("")}
/* Les 5 changements d'un candidat, au plus 2 par thème, rangés dans l'ordre des thèmes du site (même règle pour tous). */
function topChanges(c){const d=cardData(c);
 const pool=d.rupt.length>=3?d.rupt:d.rupt.concat(d.soft.map(x=>[x[0]+" (plutôt)",x[1],x[2]]));
 const per={},top=[];for(const r of pool){const t=r[1].theme;if((per[t]||0)>=2)continue;per[t]=(per[t]||0)+1;top.push(r);if(top.length===5)break}
 const TO=THEMES.map(t=>t.id);top.sort((a,b)=>TO.indexOf(a[1].theme)-TO.indexOf(b[1].theme)||a[1].n-b[1].n);
 return top.map(([l,q])=>[THNAME[q.theme],l])}
const ALPHA=()=>CORD.slice().sort((a,b)=>NAME[a].localeCompare(NAME[b],"fr"));
const METHODE_FICHE=`<details class="block"><summary class="src">Comment les fiches sont calculées</summary>
 <p class="src"><b>Ce qui changerait</b> : parmi les 100 questions MonVote2027, celles où le candidat est « tout à fait pour » un changement par rapport à la situation actuelle (telle que décrite par MonVote), ou « tout à fait contre » ce qui existe déjà. On affiche les 5 où il se distingue le plus des autres candidats, avec au plus 2 par thème, puis rangées dans le même ordre de thèmes sur toutes les fiches. S'il en a moins de 3, on complète avec ses positions « plutôt pour » (marquées). Les libellés reprennent les phrases MonVote en version courte.</p>
 <p class="src"><b>Positions</b> : moyenne de ses positions sur un groupe de questions (liste dans le code source), de la même façon pour tous. Le trait du milieu = position neutre. Une jauge résume une tendance, pas un programme.</p>
 <p class="src"><b>Famille politique</b> : classification courante en science politique et dans la presse. Le classement du RN à l'extrême droite par le ministère de l'Intérieur a été validé par le Conseil d'État en 2024. Villepin, qui se dit transversal, est placé au centre d'après ses positions.</p>
 <p class="src"><b>Ordre gauche-droite</b> (page d'accueil) : ordre habituel de la science politique. Pour Lisnard et Villepin, candidats sans place établie, l'ordre suit leurs positions moyennes sur les six axes : Villepin entre Glucksmann et Attal, Lisnard entre Philippe et Retailleau. Ce n'est pas un classement des candidats.</p></details>`;
/* Page « Candidats » : la liste, par ordre alphabétique ; chaque nom ouvre la fiche. */
function renderCartes(){
 document.getElementById("v-cartes").innerHTML=`<div class="block"><h1 class="ptitle">Les candidats</h1>
 <p class="lede">Dix candidats déclarés, retenus d'après les sondages, par ordre alphabétique. Chaque fiche réunit ses positions, ce qu'il ou elle changerait, son programme, les votes de son parti et les affaires le concernant.</p></div>
 <div class="clist2">${ALPHA().map(c=>{const p=PROG[c],k=progMeasures(c).reduce((s,[,l])=>s+l.length,0);return `<a class="crow" href="#fiche-${c}" data-copen="${c}"><b>${NAME[c]}</b><span class="cp">${esc(PMETA[c].p)}</span><span class="cf">${esc(PMETA[c].fam)}</span><span class="cs">${p?PST[p.st][0]:""} · ${k} mesure${k>1?"s":""}</span></a>`}).join("")}</div>
 ${METHODE_FICHE}`;
}
/* Fiche candidat : une page à elle, avec un sommaire. */
function ficheHTML(c){
 const pm=PMETA[c], d=cardData(c), ms=measuresOf(c), dv=(typeof DITVOTE!=="undefined"?DITVOTE.filter(x=>x.cand===c).length:0);
 const al=ALPHA(), i=al.indexOf(c), prev=al[(i+al.length-1)%al.length], next=al[(i+1)%al.length];
 const toc=[["f-pos","Positions"],["f-chg","Ce qui changerait"],["f-prog","Programme"],["f-vote","Votes de son parti"],["f-prob","Probité"]];
 return `<p class="crumb"><a href="#cartes" data-goview="cartes">Candidats</a> › ${NAME[c]}</p>
 <div class="fhead"><div><h1 class="ptitle">${NAME[c]}</h1><p class="lede">${esc(pm.p)} · ${esc(pm.fam)}</p></div>
 <div class="fbtns"><button class="btn ghost" data-cgo="duel" data-c="${c}">Comparer à un autre candidat</button></div></div>
 <div class="fgrid"><nav class="ftoc" aria-label="Sommaire de la fiche">${toc.map(([id,t])=>`<a href="#${id}" data-fto="${id}">${t}</a>`).join("")}</nav>
 <div class="fmain">
 <section id="f-pos"><h2>Positions sur six grandes questions</h2><div class="cgauges">${AXES.map(ax=>gauge(c,ax)).join("")}</div>
  <p class="src">${d.rupt.length} question${d.rupt.length>1?"s":""} sur 100 où il ou elle veut un changement fort par rapport à aujourd'hui.</p></section>
 <section id="f-chg"><h2>Ce qui changerait</h2><ul class="flist">${topChanges(c).map(([t,l])=>`<li><span class="cth">${t}</span>${esc(l)}</li>`).join("")}</ul>
  ${d.keep.length?`<h3>Ce qu'il ou elle garderait</h3><ul class="flist">${d.keep.slice(0,3).map(([l,q])=>`<li><span class="cth">${THNAME[q.theme]}</span>${esc(l)}</li>`).join("")}</ul>`:""}</section>
 <section id="f-prog">${progHTML(c)}</section>
 <section id="f-vote"><h2>Votes de son parti</h2><ul class="flist">${partyVotes(c)||"<li>Pas de groupe au Parlement.</li>"}${dv?`<li>${dv} cas « Dit / a voté » publié${dv>1?"s":""} dans la rubrique Votes.</li>`:""}</ul>
  <p><button class="linkbtn" data-goview="votes">Voir tous les votes</button></p></section>
 <section id="f-prob"><h2>Probité</h2><p>Les affaires judiciaires qui le ou la concernent, recensées par Poligraph, et ses déclarations vérifiées par des fact-checkeurs.</p>
  <p class="fbtns"><button class="linkbtn" data-cgo="justice" data-c="${c}">Voir ses affaires</button><button class="linkbtn" data-cgo="factchecks" data-c="${c}">Voir ses fact-checks</button></p></section>
 ${METHODE_FICHE}
 <div class="fnav"><a class="btn ghost" href="#fiche-${prev}" data-copen="${prev}">← ${NAME[prev]}</a><a class="btn ghost" href="#fiche-${next}" data-copen="${next}">${NAME[next]} →</a></div>
 </div></div>`;
}
let FICHE=null;
function renderFiche(c){FICHE=c;document.getElementById("v-fiche").innerHTML=ficheHTML(c)}
document.addEventListener("click",e=>{
 const o=e.target.closest("[data-copen]");if(o){e.preventDefault();show("fiche-"+o.dataset.copen);window.scrollTo&&window.scrollTo(0,0);return}
 const t=e.target.closest("[data-fto]");if(t){e.preventDefault();const el=document.getElementById(t.dataset.fto);if(el)el.scrollIntoView({behavior:"smooth",block:"start"})}});
