/* KP26 PWA v4 — offline shell, network-first pages/scripts so updates land instantly. */
const CACHE='kp26-v4-multiverse';
const SHELL=['./','./index.html','./projects.html','./papers.html','./method.html','./about.html','./book.html','./kp26-space.js','./manifest.webmanifest','./assets/kp26-logo.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(SHELL.map(u=>c.add(u)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const url=new URL(r.url);if(url.origin!==location.origin)return;
 const fresh=r.mode==='navigate'||url.pathname.endsWith('.js')||url.pathname.endsWith('.html');
 if(fresh){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));return}
 e.respondWith(caches.match(r).then(cached=>cached||fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c));return res})))});
