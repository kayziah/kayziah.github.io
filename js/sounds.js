// Petits effets sonores générés par le navigateur (aucun fichier audio). Désactivables dans Stats.
let _ac=null;
function sfx(type){
 if(P.sound===false)return;
 try{
  _ac=_ac||new(window.AudioContext||window.webkitAudioContext)();if(_ac.state==="suspended")_ac.resume();
  const seq={tap:[[520,0,.05,"sine"]],ok:[[660,0,.12,"sine"],[880,.1,.16,"sine"]],ko:[[220,0,.16,"triangle"],[165,.14,.24,"triangle"]],win:[[523,0,.14,"sine"],[659,.13,.14,"sine"],[784,.26,.14,"sine"],[1047,.39,.34,"sine"]]}[type]||[];
  const t0=_ac.currentTime;
  seq.forEach(([f,d,l,w])=>{const o=_ac.createOscillator(),g=_ac.createGain();o.type=w;o.frequency.value=f;
   g.gain.setValueAtTime(0,t0+d);g.gain.linearRampToValueAtTime(type==="tap"?.06:.18,t0+d+.02);g.gain.exponentialRampToValueAtTime(.001,t0+d+l);
   o.connect(g);g.connect(_ac.destination);o.start(t0+d);o.stop(t0+d+l+.05)});
 }catch(e){}
}
