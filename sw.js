// Keeps a copy of the map on the phone, so it still opens when the signal drops.
// The newest version always wins when there is a connection.
const CACHE = 'naksha-7b277f8a9d', FILES = ["./","./index.html","./manifest.json","./assets/icon-180.png","./assets/icon-192.png","./assets/icon-512.png","./assets/icon-maskable-512.png","./assets/icon.svg","./assets/naksha.css","./assets/naksha.js","./assets/fonts/anek-devanagari-wordmark.woff2","./assets/fonts/anek-latin.woff2"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE), saved = await cache.match(e.request, { ignoreSearch: true });
    const fresh = fetch(e.request).then((r) => { if (r.ok) cache.put(e.request, r.clone()); return r; });
    if (!saved) return fresh;
    fresh.catch(() => {});
    return Promise.race([fresh, new Promise((ok) => setTimeout(ok, 2500, saved))]).catch(() => saved);
  })());
});
