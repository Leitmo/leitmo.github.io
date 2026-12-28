/* Solo en la web propia: pide siempre la última versión y guarda una copia para abrirla sin conexión. Las fotos salen de la copia y se renuevan por detrás. */
const C='gymrakel',F=['./','index.html','art.js','guia.js','fotos.js','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const red=()=>fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}),copia=()=>caches.match(e.request,{ignoreSearch:true});
  if(!e.request.url.includes('/fotos/'))return e.respondWith(red().catch(()=>copia().then(r=>r||Response.error())));
  const n=red();e.waitUntil(n.catch(()=>{}));e.respondWith(copia().then(r=>r||n))});
