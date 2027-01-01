/* Service Worker для WT Voice Catalog — Workbox v7 через CDN. */
importScripts('https://cdn.jsdelivr.net/npm/workbox-sw@7.1.0/workbox-sw.js');

if (typeof workbox === 'undefined') {
  console.error('[SW] Workbox не загрузился, SW отключён');
  self.addEventListener('fetch', e => e.respondWith(fetch(e.request)));
} else {
  workbox.setConfig({ modulePathPrefix: 'https://cdn.jsdelivr.net/npm/workbox-sw@7.1.0/' });
  workbox.precaching.precacheAndRoute(self.__WB_MANIFEST || []);
  const { registerRoute } = workbox.routing;
  const { CacheFirst, StaleWhileRevalidate, NetworkFirst } = workbox.strategies;
  const { CacheableResponsePlugin } = workbox.cacheableResponse;
  const { ExpirationPlugin } = workbox.expiration;
  registerRoute(
    ({ url }) => url.pathname.startsWith('/wt-voice-catalog/') && /audio-\d+\.bin$/.test(url.pathname),
    new CacheFirst({ cacheName: 'wt-audio-chunks', plugins: [new CacheableResponsePlugin({ statuses: [0, 200, 206] })] })
  );
  registerRoute(
    ({ url }) => url.pathname.startsWith('/wt-voice-catalog/') && url.pathname.endsWith('.json'),
    new StaleWhileRevalidate({ cacheName: 'wt-json', plugins: [new ExpirationPlugin({ maxAgeSeconds: 30 * 24 * 3600 }), new CacheableResponsePlugin({ statuses: [0, 200] })] })
  );
  registerRoute(
    ({ request }) => ['document', 'style', 'script', 'image'].includes(request.destination),
    new StaleWhileRevalidate({ cacheName: 'wt-static', plugins: [new ExpirationPlugin({ maxAgeSeconds: 30 * 24 * 3600 })] })
  );
  registerRoute(
    ({ url }) => url.pathname.startsWith('/wt-voice-catalog/'),
    new NetworkFirst({ cacheName: 'wt-fallback', networkTimeoutSeconds: 5, plugins: [new ExpirationPlugin({ maxAgeSeconds: 7 * 24 * 3600 })] })
  );
  self.addEventListener('activate', e => {
    e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => !['wt-audio-chunks','wt-json','wt-static','wt-fallback'].includes(k)).map(k => caches.delete(k)))));
    self.clients.claim();
  });
}
