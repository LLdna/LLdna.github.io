const CACHE = 'lldna-v1798017551';
const ASSETS = ["./", "./index.html", "./LL.js", "./gesture.js", "./manifest.json", "./icon.png", "./data/index.json", "./data/7333.xlsx", "./data/73公里.xlsx", "./data/南沙.xlsx"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(cached => {
      const net = fetch(e.request).then(r => {
        if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); }
        return r;
      }).catch(() => cached);
      return cached || net;
    })
  );
});
