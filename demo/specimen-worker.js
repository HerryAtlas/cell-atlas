// Vite supplies only this viewer's two entry URLs and its ES modules.
// Keep classroom, experiment and voice requests on their normal network path.
const prefix = 'cell-atlas-specimens-';
const version = prefix + 'BUILD_HASH';
const base = new URL('./', self.location.href);
const files = /* BUILD_FILES */;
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
