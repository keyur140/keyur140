/* KP26 Research Lab PWA v8 — offline shell, fresh pages/scripts/styles. */
const CACHE='kp26-v8';
const SHELL=['./','./index.html','./projects.html','./papers.html','./method.html','./about.html','./book.html','./kp26.css','./kp26.js','./manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(SHELL.map(u=>c.add(new Request(u,{cache:'no-cache'}))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const url=new URL(r.url);if(url.origin!==location.origin)return;
const fresh=r.mode==='navigate'||/\.(js|css|html)$/.test(url.pathname);
if(fresh){e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r).then(c=>c||caches.match('./index.html'))));return}
e.respondWith(caches.match(r).then(cached=>cached||fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c));return res})))});
