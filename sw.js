const C='jbook3d-v6';
const A=['./','index.html','content.js','manifest.webmanifest','icon.svg','three.module.min.js','three.core.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(function(x){return new Request(x,{cache:"reload"})}))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(n=>{const x=n.clone();caches.open(C).then(c=>c.put(e.request,x));return n}).catch(()=>r)).then(res=>inj(res,e.request)))});

function inj(res,req){if(!res||!res.ok||req.mode!=="navigate")return Promise.resolve(res);var ct=res.headers.get("content-type")||"";if(ct.indexOf("text/html")<0)return Promise.resolve(res);return res.text().then(function(t){if(t.indexOf("hk-credit")<0){var c='<div id="hk-credit" style="position:fixed;bottom:3px;left:0;right:0;text-align:center;font-size:10px;font-family:system-ui,sans-serif;opacity:.45;pointer-events:none;z-index:99999;direction:ltr;line-height:1.4">Designed by R.t:Hassan kmal</div>',i=t.lastIndexOf("</body>");t=i<0?t+c:t.slice(0,i)+c+t.slice(i)}return new Response(t,{status:res.status,statusText:res.statusText,headers:{"content-type":ct}})})}
