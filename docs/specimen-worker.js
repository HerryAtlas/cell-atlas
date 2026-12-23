// Vite supplies only this viewer's two entry URLs and its ES modules.
// Keep classroom, experiment and voice requests on their normal network path.
const prefix = 'cell-atlas-specimens-';
const version = prefix + 'e118326daab82280';
const base = new URL('./', self.location.href);
const files = ["m.html","specimen.html","specimen-01.js","specimen-02.js","specimen-03.js","specimen-04.js","specimen-05.js","specimen-06.js","specimen-07.js","specimen-08.js","specimen-09.js","specimen-10.js","specimen-11.js","specimen-12.js","specimen-13.js","specimen-14.js","specimen-channel.js","specimen-instruments.js","specimen-primitives.js","specimen.js"];
const allowed = new Set(files.map(name=>new URL(name,base).href));
self.addEventListener('install', event=>event.waitUntil((async()=>{
  const cache = await caches.open(version);
  await cache.addAll(files.map(name=>new Request(new URL(name,base),{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  const names=await caches.keys();
  await Promise.all(names.filter(key=>key.startsWith(prefix) && key!==version).map(key=>caches.delete(key)));
  await self.clients.claim();
})()));
self.addEventListener('fetch', event=>{
  if(event.request.method!=='GET') return;
  const url=new URL(event.request.url);
  url.search='';
  url.hash='';
  if(!allowed.has(url.href)) return;
  event.respondWith((async()=>{
    const cache=await caches.open(version);
    return await cache.match(url) || fetch(event.request);
  })());
});
