// Audio facultatif.
// 1) Enregistrements (si tu en ajoutes un jour) : assets/audio/<id>.mp3 + id dans AUDIO_FILES.
// 2) Voix de synthèse du navigateur (SpeechSynthesis), désactivée par défaut (réglage dans Stats).
//    ATTENTION : c'est une voix FRANÇAISE, elle ne prononce PAS correctement le créole guadeloupéen.
const AUDIO_FILES=[];
let curAudio=null;const TEXTS={};
const hasSound=id=>AUDIO_FILES.includes(id)||P.tts;
function texts(){if(TEXTS.__ok)return;TEXTS.__ok=1;UNITS.forEach(u=>u.lessons.forEach(l=>{l.items.forEach(i=>TEXTS[i[0]]=i[1]);(l.dialogue||[]).forEach((d,j)=>TEXTS[l.id+"_d"+j]=d[1])}))}
function speak(t,rate){if(!("speechSynthesis" in window)){alert("Synthèse vocale indisponible sur cet appareil.");return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="fr-FR";u.rate=rate||.8;speechSynthesis.speak(u)}
function playAudio(id,rate){texts();
 if(AUDIO_FILES.includes(id)){if(curAudio)curAudio.pause();curAudio=new Audio("assets/audio/"+id+".mp3");curAudio.playbackRate=rate||1;curAudio.play().catch(()=>{});return}
 if(P.tts)speak(TEXTS[id]||"",rate?rate*.8:.8)}
