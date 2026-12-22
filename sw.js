/* Awaaz Lab service worker. Raise VERSION every time you publish a change. */
const VERSION = 'awaaz-v5';
const SHELL = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const hit = await cache.match(url.href, { ignoreSearch: e.request.mode === 'navigate' });
    // recordings are downloaded once and then served from the phone, to save data
    if (hit && url.pathname.includes('/audio/')) return hit;
    // audio players ask for byte ranges; fetch the whole file so it can be cached
    const fresh = fetch(url.href).then(res => { if (res.status === 200) cache.put(url.href, res.clone()); return res; });
    if (hit) { e.waitUntil(fresh.catch(() => {})); return hit; }   // fast on slow Wi-Fi, updates in background
    return fresh.catch(() => cache.match('index.html').then(page => e.request.mode === 'navigate' && page ? page : Response.error()));
  }));
});
