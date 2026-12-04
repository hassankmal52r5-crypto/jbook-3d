const C='jbook3d-v4';
const A=['./','index.html','content.js','manifest.webmanifest','icon.svg','three.module.min.js','three.core.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(function(x){return new Request(x,{cache:"reload"})}))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(n=>{const x=n.clone();caches.open(C).then(c=>c.put(e.request,x));return n}).catch(()=>r)))});
