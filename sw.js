/* keeps the app on the phone, so it opens with no signal. A new version is fetched quietly and used the next time it opens */
const V='mornings-913f022e6eb1',F=['./','index.html','app.webmanifest','icon-180.png','icon-192.png','icon-512.png','icon-mask.png'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mornings-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true}).then(h=>h||fetch(e.request))))});
