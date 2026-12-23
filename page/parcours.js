/* ---------- Accueil : le parcours de la boussole ----------
   Une page qui se lit en défilant : une boussole suit une route d'étape en étape (candidats, mesures,
   votes, probité, tes réponses) jusqu'à l'urne. Chaque étape mène à la rubrique complète.
   Les 10 questions de l'étape « Et toi ? » écrivent dans les mêmes réponses que « Me situer » (S.a).
   Choix des 10 questions (règle fixe, recalculable) : pour chaque thème, la question MonVote où les positions
   des dix candidats sont le plus dispersées (écart type sur l'échelle −2..+2) ; puis les 10 thèmes où cette
   dispersion est la plus forte. Une question par thème, pour ne pas surreprésenter un sujet. */
const PQ=["q3","q42","q38","q52","q49","q55","q5","q93","q4","q74"];
let PSEL=null;
function pSigns(){const N=CORD.length;
 return CORD.map((c,i)=>{const a=Math.PI*(1-(i+.5)/N),x=50+42*Math.cos(a),y=96-80*Math.sin(a);
  return `<button class="sign rv" type="button" data-psel="${c}" style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;transition-delay:${i*50}ms" aria-pressed="${PSEL===c}"><b>${NAME[c]}<small>${esc(PMETA[c].p)}</small></b></button>`}).join("")}
const pWho=()=>`<div class="pwho" role="group" aria-label="Choisir un candidat">${CORD.map(c=>`<button type="button" data-psel="${c}" aria-pressed="${PSEL===c}">${NAME[c]}</button>`).join("")}</div>`;
const pNone=()=>pWho()+`<p class="muted">Choisis un candidat, ici ou sur un panneau de l'étape 1.</p>`;
function pChanges(){
 const who=pWho();
 if(!PSEL)return pNone();
 return who+`<div class="ppanels">${topChanges(PSEL).map(([t,l],i)=>`<div class="ppan"><span class="pn">${i+1}</span><div><small>${t}</small>${esc(l)}</div></div>`).join("")}</div>
 <a class="go" href="#fiche-${PSEL}" data-fiche="${PSEL}">Voir la fiche complète de ${NAME[PSEL]} →</a>`}
/* Étape 3 : aperçu des votes du parti du candidat choisi (les 3 plus récents) */
function pVotesPrev(){if(!PSEL)return pNone();const c=PSEL;
 const ch=PARTY[c]&&PARTY[c].an?"an":PARTY[c]&&PARTY[c].ep?"ep":null;
 if(!ch)return pWho()+`<p class="muted">${esc(PMETA[c].p)} n'a ni groupe à l'Assemblée ni eurodéputé : pas de votes à montrer pour ${NAME[c]}.</p>`;
 const vs=(ch==="an"?AN.votes.filter(v=>v.type==="texte"):EP).filter(v=>pPos(v,c,ch)!=null).sort((a,b)=>b.date.localeCompare(a.date));
 const cnt=[1,-1,0].map(p=>vs.filter(v=>pPos(v,c,ch)===p).length);
 const t=v=>ch==="an"?v.titre.replace(/^l'ensemble (du |de la |de l')/,"").replace(/^./,x=>x.toUpperCase()):v.titre;
 return pWho()+`<p class="muted">${pName(c,ch)}, ${ch==="an"?"à l'Assemblée nationale":"au Parlement européen"} : ${vs.length} votes finaux, ${cnt[0]} pour, ${cnt[1]} contre, ${cnt[2]} abstentions. Les trois plus récents :</p>
 <div class="pvprev">${vs.slice(0,3).map(v=>`<div class="pvp"><span class="mono">${esc(v.date)}</span><span class="pvp-t">${esc(t(v))}</span>${pBadge(pPos(v,c,ch))}</div>`).join("")}</div>
 <button class="go" data-pvgo="${c}" data-ch="${ch}">Voir ses votes thème par thème, à côté de ses propositions →</button>`}
/* Étape 4 : aperçu des affaires et fact-checks du candidat choisi */
function pJusticePrev(){if(!PSEL)return pNone();const c=PSEL;
 const mine=AFF.filter(a=>a.cand===c&&MIS.includes(a.role_code)), fc=FC.filter(f=>f.cand===c).length;
 const parts=STORD.map(st=>[st,mine.filter(a=>a.stade===st).length]).filter(x=>x[1]);
 return pWho()+`<div class="pjprev"><div class="pjn"><b>${mine.length}</b><span>affaire${mine.length>1?"s":""} où ${NAME[c]} est mis${c==="le_pen"?"e":""} en cause</span></div><div class="pjn"><b>${fc}</b><span>déclaration${fc>1?"s":""} vérifiée${fc>1?"s":""} par des fact-checkeurs</span></div></div>
 ${parts.length?`<p class="muted">Dont ${parts.map(([st,n])=>`${n} ${STLAB[st]}`).join(", ")}.</p>`:`<p class="muted">Aucune affaire où il ou elle est mis en cause dans la base Poligraph.</p>`}
 <p class="muted">Une procédure en cours n'est pas une culpabilité : la présomption d'innocence s'applique.</p>
 <p class="pgo"><button class="go" data-cgo="justice" data-c="${c}">Voir ses affaires →</button><button class="go" data-cgo="factchecks" data-c="${c}">Voir ses fact-checks →</button></p>`}
function pQuestions(){return PQ.map(id=>Q.find(q=>q.qid===id)).filter(Boolean).map(q=>`<div class="pq rv"><small class="muted">${THNAME[q.theme]||""}</small><h3>${esc(q.text)}</h3>${q.context?`<details class="ctxd pctx"><summary>Comprendre la question</summary><p class="ctx">${esc(q.context)}</p><p class="src">Explication : MonVote2027.</p></details>`:""}
 <div class="pqa" role="group" aria-label="Ton avis">${[-2,-1,0,1,2].map(v=>`<button type="button" data-pq="${q.qid}" data-v="${v}" aria-pressed="${S.a[q.qid]===v}">${["Tout à fait contre","Plutôt contre","Neutre","Plutôt pour","Tout à fait pour"][v+2]}</button>`).join("")}</div></div>`).join("")}
function pResult(){const n=nAnswered();
 if(!n)return `<p class="muted">Réponds aux questions de l'étape 5 pour voir de qui tu es proche.</p>`;
 const pct=s=>s===null?"—":Math.round(s*100)+" %";
 return `<p class="muted">D'après tes ${n} réponse${n>1?"s":""}${n>PQ.length?" (parcours et Me situer)":""} :</p>
 <div class="pres">${affinity().map(([c,s])=>`<div class="prr"><span>${c[1]}</span><span class="t"><i style="width:${s===null?0:Math.round(s*100)}%"></i></span><span class="v">${pct(s)}</span></div>`).join("")}</div>
 <p class="muted">${ECARTS}</p>
 <p class="muted">${n<10?`Avec ${n} réponse${n>1?"s":""}, ce classement change encore beaucoup. `:""}<b>Ce classement ne dit pas pour qui voter</b>&nbsp;: il ignore le réalisme, le financement, les votes passés et la probité.</p>`}
function renderParcours(){
 document.getElementById("v-accueil").innerHTML=`<svg id="route" aria-hidden="true"><path id="rbase" fill="none" stroke="#9aa0a7" stroke-width="6" stroke-dasharray="2 16" stroke-linecap="round"/><path id="rdone" fill="none" stroke="#ff6b35" stroke-width="6" stroke-linecap="round"/></svg>
 <svg id="trav" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="#fff" stroke="#141b24" stroke-width="4"/><g id="needle"><path d="M32 8 L40 32 L32 56 L24 32Z" fill="#141b24"/><path d="M32 8 L40 32 L24 32Z" fill="#ff6b35"/></g><circle cx="32" cy="32" r="3.5" fill="#fff"/></svg>
 <section class="pst" id="p-depart" data-l="Départ"><div class="box">
  <span class="etape">Présidentielle 2027</span><h1>Le chemin jusqu'à l'urne</h1>
  <p class="big muted">Premier tour le 18 avril 2027. Avant de voter, fais la route : qui se présente, ce qu'ils changeraient, ce que leurs partis votent, ce que dit la justice. Puis toi.</p>
  <div class="hint"><i></i>Fais défiler pour avancer</div>
  <p class="muted quick">Pressé ? <button class="linkbtn" data-goview="cartes">Voir les candidats</button> ou <button class="linkbtn" data-goview="themes">faire le test directement</button>.</p></div></section>
 <section class="pst dk r" id="p-qui" data-l="Les candidats"><div class="box wbox">
  <span class="etape">Étape 1</span><h2 class="rv">Qui se présente ?</h2>
  <p class="muted rv">Dix candidats déclarés, placés de la gauche vers la droite comme dans l'hémicycle. Touche un panneau pour découvrir qui il ou elle est.</p>
  <p class="muted rv">Ce ne sont pas tous les candidats déclarés : ces dix ont été choisis surtout d'après les sondages. <button class="linkbtn" data-goview="methode">Comment ils ont été choisis</button></p>
  <div class="phemi" id="phemi">${pSigns()}</div></div></section>
 <section class="pst" id="p-change" data-l="Leurs mesures"><div class="box">
  <span class="etape">Étape 2</span><h2 class="rv">Ce qu'ils changeraient</h2>
  <p class="muted rv">Les cinq changements où chaque candidat se distingue le plus des autres, d'après ses positions MonVote2027.</p>
  <div id="pchg">${pChanges()}</div></div></section>
 <section class="pst dk r" id="p-votes" data-l="Les votes"><div class="box">
  <span class="etape">Étape 3</span><h2 class="rv">Ce que leurs partis ont voté</h2>
  <p class="rv">Proposer, c'est une chose. Ici, les votes réels du parti de chaque candidat, à l'Assemblée nationale et au Parlement européen, rangés par thème à côté de ses propositions.</p>
  <div id="pvot">${pVotesPrev()}</div></div></section>
 <section class="pst" id="p-justice" data-l="La probité"><div class="box">
  <span class="etape">Étape 4</span><h2 class="rv">Ce que dit la justice</h2>
  <p class="rv">Les affaires judiciaires recensées par Poligraph, du stade de l'enquête à la condamnation définitive ou à la relaxe, et les déclarations vérifiées par des fact-checkeurs.</p>
  <div id="pjus">${pJusticePrev()}</div></div></section>
 <section class="pst dk r" id="p-vous" data-l="Et toi ?"><div class="box">
  <span class="etape">Étape 5</span><h2 class="rv">Et toi ?</h2>
  <p class="rv">Dix questions, une par thème : celles sur lesquelles les candidats sont le plus divisés. Les positions des candidats ne s'affichent pas : seul ton classement apparaît, à l'arrivée.</p>
  <div id="pqs">${pQuestions()}</div>
  <button class="go" data-goview="themes">Continuer avec les 100 questions →</button></div></section>
 <section class="pst dk c" id="p-arrivee" data-l="Arrivée"><div class="box">
  <svg class="urne" viewBox="0 0 260 200" aria-hidden="true"><rect x="30" y="60" width="200" height="130" rx="8" fill="none" stroke="#f3f3ef" stroke-width="5"/><rect x="90" y="56" width="80" height="8" rx="3" fill="#ff6b35"/><rect x="100" y="0" width="60" height="42" rx="3" fill="#fff" stroke="#141b24" stroke-width="3"/><path d="M100 2 L130 24 L160 2" fill="none" stroke="#141b24" stroke-width="3"/></svg>
  <h2>Arrivé.</h2><div id="pres">${pResult()}</div>
  <p class="muted">Il ne reste plus qu'à voter, le 18 avril 2027.</p>
  <p class="pgo center"><button class="btn" data-goview="themes">Affiner avec les 100 questions</button><button class="btn ghost" data-goview="cartes">Voir les fiches</button></p></div></section>`;
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("in")}),{threshold:.15});
 document.querySelectorAll("#v-accueil .rv").forEach(el=>io.observe(el));
 const secs=[...document.querySelectorAll("#v-accueil .pst")];
 document.getElementById("pmap").innerHTML=secs.map(s=>`<button type="button" data-pgo="${s.id}"><span>${esc(s.dataset.l)}</span><i></i></button>`).join("");
 if(typeof ResizeObserver!=="undefined"){const ro=new ResizeObserver(()=>parcoursBuild());ro.observe(document.getElementById("v-accueil"))}
 parcoursBuild();
}
/* La route : une courbe qui passe d'un côté à l'autre, d'étape en étape, et finit dans la fente de l'urne. */
let RTL=0,RTS=[];
function parcoursBuild(){
 const main=document.getElementById("v-accueil"),svg=document.getElementById("route"),base=document.getElementById("rbase"),done=document.getElementById("rdone");
 if(!svg||main.hidden||!main.offsetHeight)return;
 const W=main.clientWidth,H=main.scrollHeight,mob=W<760,secs=[...main.querySelectorAll(".pst")];
 svg.setAttribute("width",W);svg.setAttribute("height",H);svg.setAttribute("viewBox",`0 0 ${W} ${H}`);
 const pts=secs.map((s,i)=>[mob?30:(i===0?W*.78:s.classList.contains("r")?W*.16:W*.84),s.offsetTop+s.offsetHeight*(i?.5:.62)]);
 const u=main.querySelector(".urne").getBoundingClientRect(),mr=main.getBoundingClientRect();
 pts[pts.length-1]=[u.left-mr.left+u.width/2,u.top-mr.top+u.height*.3];
 let prev=[pts[0][0],secs[0].offsetTop+30],d=`M${prev[0]},${prev[1]}`;
 for(const p of pts){const my=(prev[1]+p[1])/2;d+=` C${prev[0]},${my} ${p[0]},${my} ${p[0]},${p[1]}`;prev=p}
 base.setAttribute("d",d);done.setAttribute("d",d);RTL=base.getTotalLength();done.style.strokeDasharray=RTL;
 RTS=[];for(let i=0;i<=600;i++){const l=RTL*i/600;RTS.push([l,base.getPointAtLength(l).y])}
 parcoursMove()}
function parcoursMove(){
 if(!document.body.classList.contains("home")||!RTS.length)return;
 const main=document.getElementById("v-accueil"),base=document.getElementById("rbase");if(!base)return;
 const y=scrollY+innerHeight*.55-main.offsetTop;let lo=0,hi=RTS.length-1;while(lo<hi){const m=(lo+hi)>>1;if(RTS[m][1]<y)lo=m+1;else hi=m}
 const l=RTS[lo][0],p=base.getPointAtLength(l),a=base.getPointAtLength(Math.max(0,Math.min(RTL,l+4)-4)),b=base.getPointAtLength(Math.min(RTL,Math.max(l,4)+4));
 document.getElementById("trav").style.transform=`translate(${p.x}px,${p.y}px)`;
 document.getElementById("needle").setAttribute("transform",`rotate(${(Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI+90).toFixed(1)} 32 32)`);
 document.getElementById("rdone").style.strokeDashoffset=RTL-l;
 const secs=[...main.querySelectorAll(".pst")];let cur=0;secs.forEach((s,i)=>{if(main.offsetTop+s.offsetTop<=scrollY+innerHeight*.5)cur=i});
 document.querySelectorAll("#pmap button").forEach((x,i)=>x.classList.toggle("on",i===cur))}
addEventListener("scroll",()=>requestAnimationFrame(parcoursMove),{passive:true});
addEventListener("resize",()=>requestAnimationFrame(parcoursBuild));
document.addEventListener("click",e=>{
 const s=e.target.closest("[data-psel]");if(s){pSelect(s.dataset.psel);if(s.classList.contains("sign"))openBio(PSEL);return}
 const bo=e.target.closest("[data-bopen]");if(bo){pSelect(bo.dataset.bopen);openBio(PSEL);return}
 if(e.target.closest("[data-bclose]")){closeBio();return}
 const pv=e.target.closest("[data-pvgo]");if(pv){PV.cand=pv.dataset.pvgo;PV.ch=pv.dataset.ch;PV.cmp=null;PV.more={};renderEP();show("votes");scrollTo(0,0);return}
 const q=e.target.closest("[data-pq]");if(q){const id=q.dataset.pq,v=+q.dataset.v;if(S.a[id]===v)delete S.a[id];else S.a[id]=v;save();
  q.parentNode.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",S.a[id]===+b.dataset.v));
  document.getElementById("pres").innerHTML=pResult();renderThemes();parcoursBuild();return}
 const g=e.target.closest("[data-pgo]");if(g){const el=document.getElementById(g.dataset.pgo);if(el)el.scrollIntoView({behavior:"smooth"})}});
function pSelect(c){PSEL=c;
 for(const [id,f] of [["pchg",pChanges],["pvot",pVotesPrev],["pjus",pJusticePrev]]){const el=document.getElementById(id);if(el)el.innerHTML=f()}
 document.querySelectorAll("#phemi [data-psel]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.psel===PSEL));parcoursBuild()}
/* En revenant sur l'accueil : reprendre les réponses données entre-temps dans « Me situer ». */
function parcoursRefresh(){if(!document.getElementById("pres"))return;
 document.querySelectorAll("#pqs [data-pq]").forEach(b=>b.setAttribute("aria-pressed",S.a[b.dataset.pq]===+b.dataset.v));
 document.getElementById("pres").innerHTML=pResult()}
