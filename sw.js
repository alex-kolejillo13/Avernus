const C='avernus',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
/* responde desde la caché y actualiza en segundo plano */
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||!e.request.url.startsWith(self.registration.scope))return;
const net=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok)await(await caches.open(C)).put(e.request,r.clone());return r});
e.waitUntil(net.catch(()=>{}));
e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(h=>h||net))});
