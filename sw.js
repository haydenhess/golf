/* Keeps a copy of the app's own files so it opens with no signal. Never holds scores, keys or anything from GitHub's API. */
const CACHE="golf-485df8f4c8",FILES=["./","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png","holes/full-1.webp","holes/full-2.webp","holes/full-3.webp","holes/full-4.webp","holes/full-5.webp","holes/full-6.webp","holes/full-7.webp","holes/full-8.webp","holes/full-9.webp"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("golf-")&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
  e.respondWith(caches.open(CACHE).then(c=>c.match(e.request.mode==="navigate"?"./":e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
