const nz=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[?!.,]/g,"").trim();
const sh=a=>[...a].sort(()=>Math.random()-.5);
const ALL=()=>[...UNITS.flatMap(u=>u.lessons.flatMap(l=>l.items)),...GRAMMAR.flatMap(g=>g.ex)].map(i=>({id:i[0],cr:i[1],fr:i[2]}));
const nzA=s=>s.toLowerCase().replace(/[?!.,]/g,"").trim();
// d = difficulté de 0 (début du parcours) à 1 (fin) : plus de saisie, moins de reconnaissance, pièges plus proches, séances plus longues.
function opts(it,key,pool,d){d=d||0;const c=it[key],seen=new Set([c]),cand=[];pool.forEach(p=>{if(!seen.has(p[key])){seen.add(p[key]);cand.push(p[key])}});
 const sc=v=>Math.abs(v.length-c.length)*d*2+Math.random()*4;
 return sh([c,...cand.map(v=>[sc(v),v]).sort((x,y)=>x[0]-y[0]).slice(0,d>.6?4:3).map(x=>x[1])])}
const pick=c=>{let r=Math.random()*c.reduce((s,x)=>s+x[1],0);for(const x of c){r-=x[1];if(r<=0)return x}return c[c.length-1]};
function build(items,d){d=d||0;const pool=ALL(),per=[];
 items.forEach(it=>{const w=it.cr.split(" "),c=[];
  c.push([{t:"qcm",q:"Que signifie « "+it.cr+" » ?",o:opts(it,"fr",pool,d),a:it.fr,it},2.2-d*1.8]);
  c.push([{t:"qcm",q:"Comment dit-on « "+it.fr+" » en créole ?",o:opts(it,"cr",pool,d),a:it.cr,it},1]);
  if(w.length<=(d>.5?5:3))c.push([{t:"type",q:"Écris en créole : « "+it.fr+" »",a:it.cr,it},.2+d*2.5]);
  if(w.length>=3){c.push([{t:"order",q:"Remets dans l'ordre : « "+it.fr+" »",tok:sh(w),a:it.cr,it},1+d]);
   const bi=Math.max(1,w.findIndex(x=>["ka","té","ké","kay","pa"].includes(x))),miss=w[bi];
   c.push([{t:"qcm",q:"Complète : "+w.map((x,i)=>i===bi?"___":x).join(" ")+"  ("+it.fr+")",o:sh([miss,...sh([...new Set(pool.flatMap(p=>p.cr.split(" ")).filter(x=>x!==miss))]).slice(0,d>.6?4:3)]),a:miss,it},1])}
  per.push(c)});
 const first=per.map(c=>pick(c)),ex=first.map(x=>x[0]),rest=per.flat().filter(x=>!first.includes(x));
 if(items.length>=3){const pr=sh(items).slice(0,d>.5?5:4);ex.push({t:"match",q:"Associe chaque mot à sa traduction",pairs:pr,it:pr[0]})}
 const N=Math.min(14,Math.max(items.length+1,8+Math.round(d*4)));
 while(ex.length<N&&rest.length){const x=pick(rest);rest.splice(rest.indexOf(x),1);ex.push(x[0])}
 return sh(ex)}
function renderEx(ex,box,done,onAns){
 let h="<p><b>"+ex.q+"</b> "+""+"</p>";
 if(ex.t==="qcm")h+=ex.o.map(o=>"<button class=opt>"+o+"</button>").join("");
 if(ex.t==="type")h+='<input id=ti class=opt autocomplete=off autocapitalize=none placeholder="Ta réponse"><button class=btn id=chk>Vérifier</button>';
 if(ex.t==="order")h+='<div class=slot id=slot></div><div id=bank>'+ex.tok.map(t=>"<button class=tok>"+t+"</button>").join("")+'</div><button class=btn id=chk>Vérifier</button>';
 if(ex.t==="match"){const R=sh(ex.pairs);h+='<div id=mt>'+ex.pairs.map(p=>'<button class=opt data-k="'+p.id+'" data-s=l>'+p.cr+"</button>").join("")+"<hr>"+R.map(p=>'<button class=opt data-k="'+p.id+'" data-s=r>'+p.fr+"</button>").join("")+"</div>"}
 h+="<div id=fb></div>";box.innerHTML=h;
 
 const end=(ok,xp)=>{if(xp===undefined)xp=ok?2:0;if(onAns)onAns(ok,xp);sfx(xp>0?"ok":"ko");box.classList.add(ok?"pop":"shake");const fb=box.querySelector("#fb");
  fb.innerHTML='<div class="fb '+(ok?"ok":"ko")+'"><b>'+(xp===2?"Correct ! +2 XP":xp===1?"Presque ! +1 XP":"Pas tout à fait. +0 XP")+"</b><br>"+(ex.t==="match"?(ex.errs.length?ex.errs.map(e=>"« "+e.cr+" » = "+e.fr).join("<br>"):"Toutes les paires sont justes."):"« "+ex.it.cr+" » = "+ex.it.fr)+'</div><button class=btn id=nx>Continuer</button>';
  
  fb.querySelector("#nx").onclick=()=>done(ok)};
 if(ex.t==="qcm")box.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{box.querySelectorAll(".opt").forEach(x=>x.disabled=true);const ok=b.textContent===ex.a;b.classList.add(ok?"ok":"ko");end(ok)});
 if(ex.t==="order"){box.querySelectorAll(".tok").forEach(b=>b.onclick=()=>{box.querySelector(b.parentNode.id==="slot"?"#bank":"#slot").append(b)});
  box.querySelector("#chk").onclick=e=>{const ok=[...box.querySelector("#slot").children].map(x=>x.textContent).join(" ")===ex.a;e.target.remove();end(ok)}}
 if(ex.t==="type")box.querySelector("#chk").onclick=e=>{const v=box.querySelector("#ti").value;e.target.remove();box.querySelector("#ti").disabled=true;{const near=nz(v)===nz(ex.a);end(near,near?(nzA(v)===nzA(ex.a)?2:1):0)}};
 if(ex.t==="match"){ex.errs=[];let cur=null,bad=false,left=ex.pairs.length;box.querySelectorAll("#mt .opt").forEach(b=>b.onclick=()=>{
   if(b.dataset.s==="l"){box.querySelectorAll("[data-s=l]").forEach(x=>x.classList.remove("sel"));cur=b;b.classList.add("sel");return}
   if(!cur)return;if(cur.dataset.k===b.dataset.k){cur.classList.add("ok");b.classList.add("ok");cur.disabled=b.disabled=true;cur=null;if(!--left)end(!bad,ex.errs.length===0?2:ex.errs.length===1?1:0);else sfx("ok")}else{bad=true;sfx("ko");const w=ex.pairs.find(p=>p.id===cur.dataset.k);if(w&&!ex.errs.includes(w))ex.errs.push(w);b.classList.add("ko");setTimeout(()=>b.classList.remove("ko"),500)}})}}
