// Retired service worker. Keep this file at /sw.js.
//
// Earlier versions of this site registered a caching service worker at this
// URL, and browsers that visited then still have it installed. A browser only
// replaces an installed worker with another worker; if /sw.js returned 404 the
// old one would stay. So this file takes its place: it installs at once,
// deletes every cache the old worker filled, and unregisters itself.
//
// It has no fetch handler, so it never serves anything from a cache.
// Nothing registers this file any more (see pages/_app.js).

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
      await self.registration.unregister();
    })()
  );
});
