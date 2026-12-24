const M='verbena-musica-6e4bcb82',C='verbena-e4b8905b',F=['./','./manifest.webmanifest','./qrcode.js','./peerjs.min.js','./icon-192.png','./icon-512.png','./chango-latin-400-normal.woff2','./chango-latin-ext-400-normal.woff2','./fredoka-latin-600-normal.woff2','./fredoka-latin-ext-600-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C&&x!=M).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;
 if(e.request.url.includes('/musica/')){e.respondWith(caches.open(M).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(q=>{if(q.status==200)c.put(e.request,q.clone());return q}))));return}
 if(e.request.mode=='navigate')e.respondWith(fetch(e.request).then(r=>{const k=r.clone();if(r.ok)caches.open(C).then(c=>c.put('./',k));return r}).catch(()=>caches.match('./')));
 else e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
