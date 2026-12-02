const IC={
 fire:'<img class=ico src="assets/images/icon-flame.png?v=11" alt="" width="22" height="22">',
 xp:'<img class=ico src="assets/images/icon-xp.png?v=11" alt="" width="22" height="22">',
 rate:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#FCDD09" stroke="#C9AE00" stroke-width="1" stroke-linejoin="round" d="M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18.8 5.5 22l1.7-7.4-5.7-5L9 8.9z"/></svg>',
 ok:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 ko:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'};
const $=s=>document.querySelector(s),app=$("#app");
let view="home";
const lessons=()=>UNITS.flatMap(u=>u.lessons);
const uidx=i=>{let c=0;for(let k=0;k<UNITS.length;k++){c+=UNITS[k].lessons.length;if(i<c)return k}};
const unlocked=i=>i===0||P.done[lessons()[i-1].id]!==undefined||uidx(i)<P.placed;
const applyTheme=t=>{document.documentElement.dataset.theme=t;const m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==="dark"?"#14110C":"#00892B";const ti=document.getElementById("themeico");if(ti){ti.src="assets/images/icon-"+(t==="dark"?"sun":"moon")+".png?v=11";ti.className=t==="dark"?"sun":"moon"}};
applyTheme(document.documentElement.dataset.theme||"light");
$("#theme").onclick=()=>{const t=document.documentElement.dataset.theme==="dark"?"light":"dark";applyTheme(t);try{localStorage.setItem("kreyol_theme",t)}catch(e){}};
const hud=()=>{$("#hud").innerHTML='<span class=hi>'+IC.fire+P.streak+'</span><span class=hi>'+IC.xp+P.xp+'</span>'};
function go(v,np){view=v;document.querySelectorAll(".toast").forEach(x=>x.remove());document.body.classList.remove("focus");if(!np&&location.hash!=="#"+v){try{history.pushState(null,"","#"+v)}catch(e){}}document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("on",b.dataset.v===v));hud();({home,path,cours,review,stats})[v]()}
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>go(b.dataset.v));
function home(){const n=Object.keys(P.done).length,t=lessons().length,g=Math.min(100,Math.round((P.day.d===today()?P.day.xp:0)/P.goal*100));
 const next=lessons().findIndex(l=>P.done[l.id]===undefined);
 app.innerHTML=`<div class=card style="text-align:center"><img class=hero src="assets/images/logo.png" alt="Mascotte Kréyòl Pa Pa"><h1>Bonjou !</h1><p>Niveau ${level()} · ${P.xp} XP · série de ${P.streak} jour(s)</p><div class=bar><i style="width:${n/t*100}%"></i></div><p class=note>${n}/${t} leçons terminées</p>
 <button class=btn id=go>${n?"Reprendre":"Commencer"}${next>=0?" : "+lessons()[next].title:""}</button></div>
 <div class=card><b>Objectif du jour : ${P.goal} XP</b><div class=bar><i style="width:${g}%"></i></div></div>
 <div class=card><b>Révision</b><p>${dueSet().size} mot(s) à réviser aujourd'hui.</p><button class="btn alt" id=rv>Réviser aujourd'hui</button></div>
 <div class=card><b>Test de niveau</b><p>10 questions pour te placer dans le parcours.</p><button class="btn alt" id=tl>Passer le test</button></div>
 `;
 $("#go").onclick=()=>next>=0?startLesson(next):go("path");$("#rv").onclick=()=>go("review");$("#tl").onclick=placement}
function path(){let i=0;app.innerHTML=UNITS.map(u=>"<h2>"+u.title+"</h2>"+u.lessons.map(l=>{const k=i++,ok=unlocked(k),d=P.done[l.id];
 return `<div class="card lesson ${ok?"":"lock"}"><div><b>${l.title}</b><br><span class=note>${d!==undefined?"Meilleur score : "+d+"%":ok?"Prête":"Verrouillée : termine la leçon précédente"}</span></div><button class=btn style="width:auto;margin:0;padding:10px 16px" ${ok?"":"disabled"} data-k=${k}>${d!==undefined?"Refaire":"Go"}</button></div>`}).join("")).join("");
 app.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>startLesson(+b.dataset.k))}
function countUp(el,to){let n=0;const t=setInterval(()=>{n+=Math.ceil(to/20);if(n>=to){n=to;clearInterval(t)}el.textContent=n},30)}
const dueSet=()=>new Set([...dueIds(),...P.errors]);
function toast(t){document.querySelectorAll(".toast").forEach(x=>x.remove());const d=document.createElement("div");d.className="toast";d.innerHTML=t;document.body.append(d)}
function session(title,exs,onEnd){document.body.classList.add("focus");let i=0,good=0,combo=0,gain=0;const miss=[],add=it=>{if(!miss.some(m=>m.id===it.id))miss.push(it)};const step=()=>{
  document.querySelectorAll(".toast").forEach(x=>x.remove());
  if(i>=exs.length){addXP(gain);[...new Set(exs.flatMap(e=>e.pairs?e.pairs.map(p=>p.id):[e.it.id]))].forEach(id=>{const ok=!miss.some(m=>m.id===id);srsUpdate(id,ok);if(ok)clearError(id);else addError(id)});hud();return onEnd(good,exs.length,miss,gain)}
  app.innerHTML=`<div class=bar style="margin:0 0 12px"><i style="width:${i/exs.length*100}%"></i></div><h2>${title}</h2><div class=card id=box></div>`;
  const ex=exs[i];
  renderEx(ex,$("#box"),()=>{i++;step()},(ok,xp)=>{gain+=xp;if(ok){good++;combo++;if(combo>=3)toast(IC.fire+" "+combo+" d'affilée !")}else{combo=0;(ex.errs&&ex.errs.length?ex.errs:[ex.it]).forEach(add)}})};step()}
function askQuit(){if(document.querySelector(".modal"))return;const m=document.createElement("div");m.className="modal";
 m.innerHTML='<div class=card role=dialog aria-modal=true><h2>Quitter ?</h2><p><b>Attention :</b> si tu quittes maintenant, ta progression de cette séance ne sera pas sauvegardée.</p><button class=btn id=qc>Continuer</button><button class=btn id=qq style="background:var(--r);box-shadow:0 4px 0 #a00">Quitter</button></div>';
 document.body.append(m);$("#qc").onclick=()=>m.remove();$("#qq").onclick=()=>{m.remove();go(view)}}
$("#quit").onclick=askQuit;
function resultScreen(title,g,n,miss,gain,note,all){sfx("win");document.body.classList.remove("focus");const sc=Math.round(g/n*100),st=sc>=90?3:sc>=60?2:1;
 const list=(all&&all.length?all:miss).map(w=>{const ko=miss.some(m=>m.id===w.id);return `<p class="bl ${ko?"ko":"ok"}">${ko?IC.ko:IC.ok}<span>${w.cr} = ${w.fr}</span></p>`}).join("");
 app.innerHTML=`<div class=card style="text-align:center"><h1>${sc===100?"Parfait !":title}</h1><div class=stars>${[1,2,3].map(k=>`<span style="animation-delay:${k*.25}s;opacity:${k<=st?1:.25}">${IC.rate.replace('width="18" height="18"','width="52" height="52"')}</span>`).join("")}</div>
 <p>${g}/${n} bonnes réponses (${sc}%)</p><p><b>+<span id=xpc>0</span> XP</b> · ${IC.fire} série de ${P.streak} jour(s)</p>${note||""}
 ${list?`<div class=bilan><b>Bilan</b>${list}${miss.length?"<p class=note>Les mots en rouge reviendront en révision.</p>":""}</div>`:""}<button class=btn id=c>Continuer</button></div>`;countUp($("#xpc"),gain);return sc}
function startLesson(k){const l=lessons()[k];P.lastLesson=l.id;save();const its=l.items.map(i=>({id:i[0],cr:i[1],fr:i[2]})),d=k/(lessons().length-1);
 learn(l,()=>session(l.title,build(its,d),(g,n,miss,gain)=>{const prev=P.done[l.id],sc=Math.round(g/n*100);P.done[l.id]=Math.max(prev||0,sc);P.history.unshift({l:l.title,sc,d:today()});P.history=P.history.slice(0,50);save();hud();
  resultScreen("Leçon terminée !",g,n,miss,gain,prev===undefined?"<p><b>Nouvelle leçon validée</b></p>":sc>prev?"<p><b>Nouveau record</b></p>":"",its);$("#c").onclick=()=>go("path")}))}
function learn(l,after){document.body.classList.add("focus");const it=l.items;let k=0;
 const dl=l.dialogue?"<div class=dlg>"+l.dialogue.map((d,j)=>`<p><b>${d[0]}</b> ${d[1]} <br><span class=note>${d[2]}</span></p>`).join("")+"</div>":"";
 const card=()=>{const w=it[k];app.innerHTML=`<div class=bar><i style="width:${(k+1)/it.length*100}%"></i></div><div class=card style="text-align:center"><p class=note>Nouveau mot ${k+1}/${it.length}</p><h1>${w[1]}</h1><h2>${w[2]}</h2>${w[3]?`<p><b>${w[3]}</b><br><span class=note>${w[4]}</span></p>`:""}</div><button class=btn id=nx>${k<it.length-1?"Mot suivant":(l.dialogue?"Voir le dialogue":"Passer aux exercices")}</button>${k?'<button class="btn alt" id=pv>Précédent</button>':""}`;
  $("#nx").onclick=()=>{if(k<it.length-1){k++;card()}else if(l.dialogue)dial();else after()};if(k)$("#pv").onclick=()=>{k--;card()}};
 const dial=()=>{app.innerHTML=`<div class=card><h2>Dialogue</h2>${dl}</div><button class=btn id=g2>Passer aux exercices</button>`;$("#g2").onclick=after};
 app.innerHTML=`<div class=card><h2>${l.title}</h2><p>${l.intro||"Dans cette leçon : "+it.length+" nouveaux mots ou expressions, puis des exercices."}</p>${l.rule?"<p><b>À retenir :</b> "+l.rule+"</p>":""}<button class=btn id=s>Découvrir les mots</button></div>`;$("#s").onclick=card}
function cours(){app.innerHTML="<h2>Cours de grammaire</h2>"+GRAMMAR.map((g,k)=>`<div class="card lesson"><b>${g.title}</b><button class=btn style="width:auto;margin:0;padding:10px 16px" data-g=${k}>Lire</button></div>`).join("")+"";
 app.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{const g=GRAMMAR[+b.dataset.g];
  app.innerHTML=`<div class=card><h2>${g.title}</h2>${g.text.map(t=>"<p>"+t+"</p>").join("")}${g.ex.map(e=>"<p><b>"+e[1]+"</b> = "+e[2]+"</p>").join("")}<button class=btn id=pr>S'entraîner</button><button class="btn alt" id=bk>Retour aux cours</button></div>`;
  $("#bk").onclick=()=>go("cours");$("#pr").onclick=()=>{const its=g.ex.map(e=>({id:e[0],cr:e[1],fr:e[2]}));session(g.title,build(its,.3),(a,n,miss,gain)=>{resultScreen("Bien joué !",a,n,miss,gain,"",its);$("#c").onclick=()=>go("cours")})}})}
function placement(){const pool=ALL(),qs=[],U=UNITS.length;
 UNITS.forEach((u,k)=>{const d=k/(U-1);sh(u.lessons.flatMap(l=>l.items).map(i=>({id:i[0],cr:i[1],fr:i[2]}))).slice(0,2).forEach(it=>{
  const easy={t:"qcm",q:"Que signifie « "+it.cr+" » ?",o:opts(it,"fr",pool,d),a:it.fr,it,unit:k},prod={t:"qcm",q:"Comment dit-on « "+it.fr+" » en créole ?",o:opts(it,"cr",pool,d),a:it.cr,it,unit:k},typ={t:"type",q:"Écris en créole : « "+it.fr+" »",a:it.cr,it,unit:k};
  qs.push(d<.3?easy:d<.7?prod:(it.cr.split(" ").length<=3?typ:prod))})});
 session("Test de niveau",qs,(g,n,miss,gain)=>{const failed=new Set(miss.map(m=>qs.find(q=>q.it.id===m.id).unit));let p=0;while(p<U&&!failed.has(p))p++;P.placed=Math.max(P.placed,p);save();
  resultScreen("Test terminé",g,n,miss,gain,"<p><b>"+(p>=U?"Toutes les unités sont débloquées.":p>0?"Unités 1 à "+p+" débloquées : commence à l'unité "+(p+1)+".":"Commence au début du parcours.")+"</b></p><p class=note>Les questions deviennent plus difficiles d'une unité à l'autre. Test très court : c'est une indication, pas un niveau officiel.</p>",qs.map(q=>q.it));$("#c").onclick=()=>go("path")})}
const diffOf=id=>{const L=lessons();for(let k=0;k<L.length;k++)if(L[k].items.some(i=>i[0]===id))return k/(L.length-1);return .3};
function review(){const ids=dueSet();
 const items=ALL().filter(a=>ids.has(a.id)).sort((a,b)=>(P.srs[a.id]?P.srs[a.id].box:0)-(P.srs[b.id]?P.srs[b.id].box:0)).slice(0,8);
 if(!items.length){app.innerHTML="<div class=card><h2>Rien à réviser aujourd'hui</h2><p>Les mots reviennent selon un calendrier espacé : plus tu les réussis, plus ils reviennent tard. Les mots ratés reviennent vite.</p></div>";return}
 app.innerHTML=`<div class=card><h2>Révision du jour</h2><p>${ids.size} mot(s) à réviser. Les mots ratés reviennent plus vite, les mots réussis plus tard.</p><button class=btn id=rs2>Commencer la révision</button></div>`;
 $("#rs2").onclick=()=>{const d=items.reduce((t,a)=>t+diffOf(a.id),0)/items.length;session("Révision",build(items.flatMap(a=>P.srs[a.id]&&P.srs[a.id].miss>=2?[a,a]:[a]),d),(g,n,miss,gain)=>{resultScreen("Révision terminée",g,n,miss,gain,"",items);$("#c").onclick=()=>go("home")})}}
function stats(){const h=P.history,avg=h.length?Math.round(h.reduce((a,x)=>a+x.sc,0)/h.length):0,words=new Set();
 UNITS.forEach(u=>u.lessons.forEach(l=>l.items.forEach(i=>words.add(i[1].toLowerCase()+"|"+i[2].toLowerCase()))));
 const lid=new Set(UNITS.flatMap(u=>u.lessons.flatMap(l=>l.items.map(i=>i[0])))),S=Object.keys(P.srs).filter(k=>lid.has(k)).map(k=>P.srs[k]),mast=S.filter(s=>s.box>=4).length,all=ALL();
 const bars=UNITS.map(u=>{const its=u.lessons.flatMap(l=>l.items.map(i=>i[0])),m=its.filter(i=>P.srs[i]&&P.srs[i].box>=3).length;return `<div>${u.title}<div class=bar><i style="width:${m/its.length*100}%"></i></div></div>`}).join("");
 const hard=Object.keys(P.srs).filter(k=>P.srs[k].miss>=2).sort((a,b)=>P.srs[b].miss-P.srs[a].miss).slice(0,5).map(k=>all.find(x=>x.id===k)).filter(Boolean);
 const days=[...Array(7)].map((_,d)=>dateIn(d-6)),mx=Math.max(30,...days.map(d=>P.log[d]||0));
 app.innerHTML=`<div class=card><h2>Progression</h2><p>Niveau ${level()} · ${P.xp} XP · série ${P.streak} j<br>Leçons : ${Object.keys(P.done).length}/${lessons().length} · réussite moyenne ${avg}%<br>Mots rencontrés : ${S.length}/${lid.size} · bien maîtrisés : ${mast}</p>
 <b>XP des 7 derniers jours</b><div style="display:flex;align-items:flex-end;gap:6px;height:80px">${days.map(d=>`<div title="${d}" style="flex:1;background:var(--g);border-radius:6px 6px 0 0;height:${Math.max(3,(P.log[d]||0)/mx*100)}%"></div>`).join("")}</div></div>
 <div class=card><h2>Maîtrise par unité</h2>${bars}</div>
 <div class=card><h2>Mots difficiles</h2>${hard.map(x=>"<p>"+x.cr+" = "+x.fr+"</p>").join("")||"<p class=note>Aucun pour l'instant.</p>"}</div>
 <div class=card><h2>Historique</h2>${h.slice(0,10).map(x=>"<p>"+x.d+" · "+x.l+" : "+x.sc+"%</p>").join("")||"<p class=note>Aucune leçon terminée.</p>"}</div>
 <div class=card><h2>Réglages</h2><label><input type=checkbox id=snd ${P.sound!==false?"checked":""}> Petits sons (bonne / mauvaise réponse, fin d'exercice)</label>
 <button class=btn id=rs style="background:var(--red);box-shadow:0 4px 0 #a22">Effacer ma progression</button></div>
 <p class="note foot" style="text-align:center">Source pédagogique : « Astuces et règles de base pour apprendre à lire et à écrire le créole », BENZO.</p>`;
 
 $("#snd").onchange=e=>{P.sound=e.target.checked;save();if(P.sound)sfx("ok")};
 
 $("#rs").onclick=()=>{if(confirm("Tout effacer ?")){store.removeItem(KEY);location.reload()}}}
const VIEWS=["home","path","cours","review","stats"];
window.addEventListener("hashchange",()=>{const v=location.hash.slice(1);if(VIEWS.includes(v))go(v,1)});
go(VIEWS.includes(location.hash.slice(1))?location.hash.slice(1):"home",1);
