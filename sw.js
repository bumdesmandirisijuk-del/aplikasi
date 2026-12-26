// Menyimpan aplikasi di HP supaya bisa dibuka tanpa sinyal. Naikkan VERSI setiap ada perubahan.
const VERSI = 'bumdes-261226-ad87';
const ISI = ['./', 'index.html', 'app.js', 'konfig.js', 'jspdf.js', 'autotable.js', 'logo.png', 'logo-m-192.png', 'logo-m-512.png', 'logo-m-penuh-192.png', 'logo-m-penuh-512.png', 'manifest.webmanifest', 'f400.woff2', 'f600.woff2', 'f700.woff2', 'f800.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSI).then(c => c.addAll(ISI.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== VERSI).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
