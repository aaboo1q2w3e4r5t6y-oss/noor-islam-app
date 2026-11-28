const K='noor-v2';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);
 if(u.hostname==='api.alquran.cloud'&&!u.pathname.includes('quran-uthmani'))return;
 e.respondWith(caches.open(K).then(async c=>{const m=await c.match(e.request);const f=fetch(e.request).then(r=>{if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r}).catch(()=>m);return m||f}))});
