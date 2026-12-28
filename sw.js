// Shell revision 3 includes the learning trail and daily goals.
const CACHE='haloindo-v1.2.1';
const AUDIO_CACHE='haloindo-audio-v1';
// Every runtime module shares a release URL, so even a legacy cache-first
// worker cannot supply older curriculum modules to the new HTML.
const ASSETS=['./journal.css?v=1.2.1','./src/journal.js?v=1.2.1','./assets/journal/Caveat_700Bold.woff','./assets/journal/audio.webp','./assets/journal/book.webp','./assets/journal/caveat-license.txt','./assets/journal/ride.webp','./assets/journal/scene0.webp','./assets/journal/scene1.webp','./assets/journal/scene2.webp','./assets/journal/scene3.webp','./assets/journal/stupa.svg','./assets/journal/talk.webp','./','./index.html','./styles.css?v=1.2.1','./icon.svg','./icon-192.png','./icon-512.png','./icon-maskable.png','./manifest.webmanifest','./assets/brand/conversation-atelier.webp','./assets/brand/archipelago-atelier.webp','./assets/brand/kawung-atelier.webp','./assets/brand/borobudur-dawn.webp','./assets/brand/batik-studio.webp','./assets/fonts/dm-sans-regular.woff','./assets/fonts/dm-sans-bold.woff','./assets/fonts/fraunces-regular.woff','./assets/fonts/fraunces-italic.woff','./assets/fonts/dm-sans-OFL.txt','./assets/fonts/fraunces-OFL.txt','./src/app.js?v=1.2.1','./src/content.js?v=1.2.1','./localization/runtime/ar.json?v=1.2.1','./localization/runtime/de.json?v=1.2.1','./localization/runtime/es.json?v=1.2.1','./localization/runtime/fr.json?v=1.2.1','./localization/runtime/ja.json?v=1.2.1','./localization/runtime/ko.json?v=1.2.1','./localization/runtime/nl.json?v=1.2.1','./localization/runtime/ru.json?v=1.2.1','./localization/runtime/zh-Hans.json?v=1.2.1','./src/ui.js?v=1.2.1','./src/ui-messages.js?v=1.2.1','./src/study-state.js?v=1.2.1','./src/curriculum.js?v=1.2.1','./src/bipa-skl.js?v=1.2.1','./src/active-i18n.js?v=1.2.1','./src/srs.js?v=1.2.1','./src/active-practice.js?v=1.2.1','./src/shadowing.js?v=1.2.1','./src/a1-more.js?v=1.2.1','./src/a2.js?v=1.2.1','./src/progress.js?v=1.2.1','./src/audio.js?v=1.2.1','./src/audio-manifest.js?v=1.2.1','./src/audio-manifest-a2.js?v=1.2.1','./src/b1.js?v=1.2.1','./src/audio-manifest-b1.js?v=1.2.1','./src/b2.js?v=1.2.1','./src/audio-manifest-b2.js?v=1.2.1','./src/c1.js?v=1.2.1','./src/audio-manifest-c1.js?v=1.2.1','./src/c2.js?v=1.2.1','./src/audio-manifest-c2.js?v=1.2.1','./src/bipa7.js?v=1.2.1','./src/audio-manifest-bipa7.js?v=1.2.1','./src/bipa-supplements.js?v=1.2.1','./src/audio-manifest-bipasup.js?v=1.2.1','./src/more.js?v=1.2.1','./src/indonesia.js?v=1.2.1','./src/more-state.js?v=1.2.1','./src/exam-bank.js?v=1.2.1','./src/exam-state.js?v=1.2.1','./src/exams.js?v=1.2.1','./src/locales.js?v=1.2.1','./src/culture-photos.js?v=1.2.1','./assets/culture/arts.webp','./assets/culture/basics.webp','./assets/culture/culture.webp','./assets/culture/etiquette.webp','./assets/culture/facts.webp','./assets/culture/food.webp','./assets/culture/geography.webp','./assets/culture/history.webp','./assets/culture/kebaya.webp','./assets/culture/language.webp','./assets/culture/tempe.webp','./assets/culture/travel.webp'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));
  // Activate only after the complete new shell is safely available offline.
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const keys=await caches.keys();
  // Keep downloaded audio and all user data; remove only obsolete app shells.
  await Promise.all(keys.filter(k=>(k.startsWith('katanusa-')||k.startsWith('haloindo-'))&&k!==CACHE&&k!==AUDIO_CACHE).map(k=>caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('message',event=>{
  if(event.data==='shell-version')event.ports[0]?.postMessage(CACHE);
});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
  // Audio is lazily cached in audio.js as full blobs; never precache hundreds of MP3s.
  if(new URL(e.request.url).pathname.includes('/assets/audio/'))return;
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    if(e.request.mode==='navigate'){try{return await fetch(e.request,{cache:'no-store'})}catch{return await cache.match('./index.html')}}
    return await cache.match(e.request)||fetch(e.request);
  })());
});
// Illustrated journal v2
