const C="painel-v4";
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(["./","index.html","manifest.json","icon.svg","lucide.min.js"]))));
self.addEventListener("fetch",e=>{ if(e.request.url.includes("acessos.json")) return; e.respondWith(fetch(e.request).then(r=>{const k=r.clone(); caches.open(C).then(c=>c.put(e.request,k)); return r;}).catch(()=>caches.match(e.request))); });
