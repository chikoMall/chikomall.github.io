/* Chiko Molds – çevrimdışı çalışma için önbellek. Önce ağ (her zaman güncel sürüm), ağ yoksa önbellek. */
const CACHE = 'chiko-molds-1.10.44';
const FILES = ['./', './index.html', './manifest.webmanifest', './favicon.png', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin || url.pathname.startsWith('/api/') || url.pathname.startsWith('/ccsp/') || url.pathname.startsWith('/form3d/') || url.pathname.startsWith('/egitim/') || url.pathname.startsWith('/harc-hesabi/') || url.pathname.startsWith('/kalip-hesaplama/')) return; // CAD Studio sayfaları ve büyük indirmeler önbelleğe alınmaz
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
