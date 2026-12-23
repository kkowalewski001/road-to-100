const C='rt100-v11';
const A=['./','index.html','back.js','back.css','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png',"fonts/inter-tight-latin-400-normal.woff2","fonts/inter-tight-latin-600-normal.woff2","fonts/inter-tight-latin-700-normal.woff2","fonts/inter-tight-latin-ext-400-normal.woff2","fonts/inter-tight-latin-ext-600-normal.woff2","fonts/inter-tight-latin-ext-700-normal.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));return res}).catch(()=>caches.match('index.html'))))});
