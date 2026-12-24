// Caches public, same-origin files only. Never add customer data or API responses here.
const PREFIX = 'b360one-', CACHE = PREFIX + '413e9f51cc', FILES = ["icons/icon-192.png","icons/apple-touch-icon.png","app.69b0bcca7b.css","app.5fa9b00e42.js","./","manifest.zh-Hant.webmanifest","./zh-cn/","manifest.zh-Hans.webmanifest","./en/","manifest.en.webmanifest","./th/","manifest.th.webmanifest"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'update') self.skipWaiting(); });
const cached = r => caches.open(CACHE).then(c => c.match(r, { ignoreSearch: true }));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode !== 'navigate') { e.respondWith(cached(r).then(hit => hit || fetch(r))); return; }
  // Pages: network first, but fall back to the saved copy after 3 seconds on a poor connection.
  e.respondWith((async () => {
    const net = fetch(r), hit = await cached(r);
    if (!hit) return net.catch(() => caches.open(CACHE).then(c => c.match('./')));
    net.catch(() => {});
    return Promise.race([net.then(x => x.ok ? x : hit, () => hit), new Promise(ok => setTimeout(ok, 3000, hit))]);
  })());
});
