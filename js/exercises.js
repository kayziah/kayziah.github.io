const nz=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[?!.,]/g,"").trim();
const sh=a=>[...a].sort(()=>Math.random()-.5);
const ALL=()=>[...UNITS.flatMap(u=>u.lessons.flatMap(l=>l.items)),...GRAMMAR.flatMap(g=>g.ex)].map(i=>({id:i[0],cr:i[1],fr:i[2]}));
function opts(it,key,pool){const o=[...new Set(sh(pool).map(x=>x[key]).filter(v=>v!==it[key]))].slice(0,3);return sh([it[key],...o])}
function build(items){const pool=ALL(),ex=[];
 items.forEach(it=>{
  ex.push({t:"qcm",q:"Que signifie « "+it.cr+" » ?",o:opts(it,"fr",pool),a:it.fr,it});
  ex.push({t:"qcm",q:"Comment dit-on « "+it.fr+" » en créole ?",o:opts(it,"cr",pool),a:it.cr,it});
  const w=it.cr.split(" ");
  if(w.length<=3)ex.push({t:"type",q:"Écris en créole : « "+it.fr+" » (les accents sont facultatifs)",a:it.cr,it});
  if(w.length>=3){ex.push({t:"order",q:"Remets dans l'ordre : « "+it.fr+" »",tok:sh(w),a:it.cr,it});
   const bi=Math.max(1,w.findIndex(x=>["ka","té","ké","kay","pa"].includes(x))),miss=w[bi];ex.push({t:"qcm",q:"Complète : "+w.map((x,i)=>i===bi?"___":x).join(" ")+"  ("+it.fr+")",o:sh([miss,...sh([...new Set(pool.flatMap(p=>p.cr.split(" ")).filter(x=>x!==miss))]).slice(0,3)]),a:miss,it})}});
 if(items.length>=3)ex.push({t:"match",q:"Associe chaque mot à sa traduction",pairs:items.slice(0,4),it:items[0]});
 return sh(ex).slice(0,10)}
function renderEx(ex,box,done,onAns){
 let h="<p><b>"+ex.q+"</b> "+""+"</p>";
 if(ex.t==="qcm")h+=ex.o.map(o=>"<button class=opt>"+o+"</button>").join("");
 if(ex.t==="type")h+='<input id=ti class=opt autocomplete=off autocapitalize=none placeholder="Ta réponse"><button class=btn id=chk>Vérifier</button>';
 if(ex.t==="order")h+='<div class=slot id=slot></div><div id=bank>'+ex.tok.map(t=>"<button class=tok>"+t+"</button>").join("")+'</div><button class=btn id=chk>Vérifier</button>';
 if(ex.t==="match"){const R=sh(ex.pairs);h+='<div id=mt>'+ex.pairs.map(p=>'<button class=opt data-k="'+p.id+'" data-s=l>'+p.cr+"</button>").join("")+"<hr>"+R.map(p=>'<button class=opt data-k="'+p.id+'" data-s=r>'+p.fr+"</button>").join("")+"</div>"}
 h+="<div id=fb></div>";box.innerHTML=h;
 
 const end=ok=>{if(onAns)onAns(ok);sfx(ok?"ok":"ko");box.classList.add(ok?"pop":"shake");const fb=box.querySelector("#fb");
  fb.innerHTML='<div class="fb '+(ok?"ok":"ko")+'"><b>'+(ok?"Correct ! +10 XP":"Pas tout à fait.")+"</b><br>"+(ex.t==="match"?(ex.errs.length?ex.errs.map(e=>"« "+e.cr+" » = "+e.fr).join("<br>"):"Toutes les paires sont justes."):"« "+ex.it.cr+" » = "+ex.it.fr)+'</div><button class=btn id=nx>Continuer</button>';
  
  fb.querySelector("#nx").onclick=()=>done(ok)};
 if(ex.t==="qcm")box.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{box.querySelectorAll(".opt").forEach(x=>x.disabled=true);const ok=b.textContent===ex.a;b.classList.add(ok?"ok":"ko");end(ok)});
 if(ex.t==="order"){box.querySelectorAll(".tok").forEach(b=>b.onclick=()=>{box.querySelector(b.parentNode.id==="slot"?"#bank":"#slot").append(b)});
  box.querySelector("#chk").onclick=e=>{const ok=[...box.querySelector("#slot").children].map(x=>x.textContent).join(" ")===ex.a;e.target.remove();end(ok)}}
 if(ex.t==="type")box.querySelector("#chk").onclick=e=>{const v=box.querySelector("#ti").value;e.target.remove();box.querySelector("#ti").disabled=true;end(nz(v)===nz(ex.a))};
 if(ex.t==="match"){ex.errs=[];let cur=null,bad=false,left=ex.pairs.length;box.querySelectorAll("#mt .opt").forEach(b=>b.onclick=()=>{
   if(b.dataset.s==="l"){box.querySelectorAll("[data-s=l]").forEach(x=>x.classList.remove("sel"));cur=b;b.classList.add("sel");return}
   if(!cur)return;if(cur.dataset.k===b.dataset.k){cur.classList.add("ok");b.classList.add("ok");cur.disabled=b.disabled=true;cur=null;if(!--left)end(!bad);else sfx("ok")}else{bad=true;sfx("ko");const w=ex.pairs.find(p=>p.id===cur.dataset.k);if(w&&!ex.errs.includes(w))ex.errs.push(w);b.classList.add("ko");setTimeout(()=>b.classList.remove("ko"),500)}})}}
