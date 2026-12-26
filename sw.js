/* Iron Talon offline copy. Bump V with every release so players get the new files. */
const V='iron-talon-3.0.0',FILES=['./','index.html','vendor/three.r128.min.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/icon-180.png',
...['canyon_n','canyon_c','island_n','island_c','cloudsea_n','ocean','detail','noise','clouds','boom'].map(n=>'assets/'+n+'.jpg'),...['canyon','island','cloudsea'].map(n=>'assets/'+n+'_h.bin')];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
/* Only removes this game's old caches: other sites on the same github.io address share the storage. */
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('iron-talon-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
/* page: newest version when online, saved copy when not. everything else: saved copy first. */
if(q.mode==='navigate')e.respondWith(fetch(q).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(k=>k.put('index.html',c)))}return r}).catch(()=>caches.open(V).then(k=>k.match('index.html'))));
else e.respondWith(caches.open(V).then(k=>k.match(q)).then(r=>r||fetch(q)))});
