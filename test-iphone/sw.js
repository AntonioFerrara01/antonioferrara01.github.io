// Tiene una copia della pagina sul telefono, per aprirla anche senza connessione.
const C='test-iphone-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html'])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method!='GET'||u.origin!=location.origin||/velocita|ping/.test(u.pathname))return;
 // prima internet, così le correzioni arrivano subito; senza rete usa la copia
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request.mode=='navigate'?'./':e.request,k))}return r}).catch(()=>caches.match(e.request.mode=='navigate'?'./':e.request,{ignoreSearch:true})))});
