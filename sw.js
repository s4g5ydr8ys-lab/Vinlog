const CACHE = 'vinlog-v1';
const ASSETS = [
  './vinlog-v5b.html',
  './manifest.json',
  './icon.png',
  './icon512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  // Always go network-first for API calls
  if (e.request.url.includes('googleapis.com') ||
      e.request.url.includes('anthropic.com') ||
      e.request.url.includes('nominatim') ||
      e.request.url.includes('tile.openstreetmap') ||
      e.request.url.includes('world-atlas')) {
    return;
  }
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request))
  );
});
