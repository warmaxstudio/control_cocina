const C='cocina-v6';
self.oninstall=e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','diario.html','almacen.html','app.js','config.js','style.css','manifest-diario.webmanifest','manifest-almacen.webmanifest'])))};
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim()));
self.onfetch=e=>{const u=e.request.url;if(e.request.method!=='GET'||u.includes('script.google')||u.includes('onrender'))return;
 const net=()=>fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r});
 e.respondWith(u.includes('config.js')?net().catch(()=>caches.match(e.request)):caches.match(e.request).then(m=>m||net()).then(m=>{net().catch(()=>0);return m}))};
