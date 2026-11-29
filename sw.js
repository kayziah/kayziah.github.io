// Service worker : réseau d'abord (toujours la dernière version), cache en secours hors connexion.
const C="kreyol-v9",F=["./","index.html","css/style.css","js/lessons.js","js/grammar.js","js/progress.js","js/sounds.js","js/exercises.js","js/app.js","manifest.webmanifest","assets/fonts/poppins-400.woff","assets/fonts/poppins-600.woff","assets/fonts/poppins-700.woff","assets/images/logo.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
