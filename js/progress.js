// Stockage robuste : si localStorage est bloqué (navigation privée, fichier local...), on garde les données en mémoire.
const store=(()=>{try{localStorage.setItem("_t","1");localStorage.removeItem("_t");return localStorage}catch(e){const m={};return{getItem:k=>(k in m?m[k]:null),setItem:(k,v)=>{m[k]=String(v)},removeItem:k=>{delete m[k]}}}})();
const KEY="kreyol_v2";
let OLD={};try{const o=JSON.parse(store.getItem("kreyol_v1")||"{}");["xp","streak","last","goal","day","log"].forEach(k=>{if(o[k]!==undefined)OLD[k]=o[k]})}catch(e){}
const today=()=>new Date().toISOString().slice(0,10);
let P=Object.assign({xp:0,streak:0,last:null,done:{},errors:[],history:[],goal:30,day:{d:today(),xp:0},flags:[],lastLesson:null,srs:{},placed:0,log:{}},OLD,JSON.parse(store.getItem(KEY)||"{}"));
const save=()=>store.setItem(KEY,JSON.stringify(P));
const level=()=>Math.floor(P.xp/100)+1;
function addXP(n){if(P.day.d!==today())P.day={d:today(),xp:0};P.xp+=n;P.day.xp+=n;P.log[today()]=(P.log[today()]||0)+n;
 if(P.last!==today()){const y=new Date(Date.now()-864e5).toISOString().slice(0,10);P.streak=P.last===y?P.streak+1:1;P.last=today()}save()}
function addError(id){if(!P.errors.includes(id))P.errors.push(id);save()}
function clearError(id){P.errors=P.errors.filter(e=>e!==id);save()}
function flag(id,cr,fr){P.flags.push({id,cr,fr,date:today()});save()}

// Répétition espacée : boîtes 0..5, intervalles en jours. Une erreur renvoie le mot en boîte 0 (dû aujourd'hui).
const INTERVALS=[0,1,2,4,8,16];
const dateIn=d=>new Date(Date.now()+d*864e5).toISOString().slice(0,10);
function srsUpdate(id,ok){const s=P.srs[id]||{box:0,miss:0};s.box=ok?Math.min(5,s.box+1):0;if(!ok)s.miss++;s.due=dateIn(INTERVALS[s.box]);P.srs[id]=s;save()}
const dueIds=()=>Object.keys(P.srs).filter(k=>P.srs[k].due<=today());
P.errors.forEach(e=>{if(!P.srs[e])P.srs[e]={box:0,miss:1,due:today()}});

if(store.getItem("kreyol_v1")){save();store.removeItem("kreyol_v1")}
