const CACHE='haloindo-v0.2.1';
const ASSETS=['./','./index.html','./styles.css','./icon.svg','./manifest.webmanifest','./src/app.js','./src/curriculum.js','./src/a1-more.js','./src/progress.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>(k.startsWith('katanusa-')||k.startsWith('haloindo-'))&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;e.respondWith((async()=>{if(e.request.mode==='navigate'){try{return await fetch(e.request)}catch{return await caches.match('./index.html')}}const cached=await caches.match(e.request);return cached||fetch(e.request)})())});
