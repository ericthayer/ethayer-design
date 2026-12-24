// The site no longer uses a service worker (removed Dec 2026).
//
// Keep this file until at least 2028. Browsers that installed the old worker
// check this address again on their next visit; this version then deletes the
// old caches and unregisters itself. Without it, they would keep the old
// worker, and its stale files, indefinitely.
self.addEventListener('install', () => self.skipWaiting())

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) await caches.delete(name)
    await self.registration.unregister()
  })())
})
