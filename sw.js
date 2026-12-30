self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin||r.url.includes('/__/'))return;
e.respondWith(fetch(r).then(res=>{if(res.ok){const copia=res.clone();caches.open('estudos-v1').then(c=>c.put(r,copia))}return res}).catch(()=>caches.match(r)))});
