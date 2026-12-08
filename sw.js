const C='lviv-v1',F=['./','index.html','three.min.js','manifest.json','icon-192.png','icon-512.png','splash.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>c.add(u).catch(()=>0))))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{const x=r.clone();caches.open(C).then(c=>c.put(e.request,x)).catch(()=>0);return r}).catch(()=>caches.match(e.request))));
