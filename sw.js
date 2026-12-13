const CACHE='haloindo-v0.4.0';
const AUDIO_CACHE='haloindo-audio-v1';
const ASSETS=['./','./index.html','./styles.css','./icon.svg','./manifest.webmanifest','./src/app.js','./src/curriculum.js','./src/a1-more.js','./src/a2.js','./src/progress.js','./src/audio.js','./src/audio-manifest.js','./src/audio-manifest-a2.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>(k.startsWith('katanusa-')||k.startsWith('haloindo-'))&&k!==CACHE&&k!==AUDIO_CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
  // Audio is lazily cached in audio.js as full blobs; never precache hundreds of MP3s.
  if(new URL(e.request.url).pathname.includes('/assets/audio/'))return;
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    if(e.request.mode==='navigate'){try{return await fetch(e.request)}catch{return await cache.match('./index.html')}}
    return await cache.match(e.request)||fetch(e.request);
  })());
});
