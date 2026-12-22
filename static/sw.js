// Names of the two caches used in this version of the service worker.
// Change to v2, etc. when you update any of the local resources, which will
// in turn trigger the install event again.
const PRECACHE = 'precache-v5'
const RUNTIME = 'runtime-v5'

// A list of local resources we always want to be cached.
const PRECACHE_URLS = [
  './',
  'index.html',
  '/css/styles.min.css',
  '/images/content-img/portfolio/web/img-portfolio-merchants-home-1.0.webp',
  '/images/content-img/portfolio/web/img-portfolio-curiteva-home-v1.4.webp',
  '/css/fonts/Knockout-HTF29-JuniorLiteweight-subset.woff',
  '/css/fonts/Knockout-HTF29-JuniorLiteweight-subset.woff2'
]

// The install handler takes care of precaching the resources we always need.
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(PRECACHE)
      .then(cache => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  )
})

// The activate handler takes care of cleaning up old caches.
self.addEventListener('activate', event => {
  const currentCaches = [PRECACHE, RUNTIME]
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return cacheNames.filter(cacheName => !currentCaches.includes(cacheName))
    }).then(cachesToDelete => {
      return Promise.all(cachesToDelete.map(cacheToDelete => {
        return caches.delete(cacheToDelete);
      }))
    }).then(() => self.clients.claim())
  )
})

// Menu modules have stable URLs and must track the deployed markup and styles.
// Prefer fresh code online, keeping the last working copy available offline.
self.addEventListener('fetch', event => {
  const { request } = event
  if (request.method !== 'GET' || !request.url.startsWith(self.location.origin)) return

  const networkFirst = request.mode === 'navigate' || request.destination === 'style' ||
    /^\/js\/(site-menu\/|photo-arc\/|credits\/|game\/|tab-set\/|case-nav\.js)/.test(new URL(request.url).pathname)

  // "no-cache" asks the server whether the browser's own saved copy is current.
  const fresh = networkFirst && request.mode !== 'navigate' ? { cache: 'no-cache' } : undefined
  const fromNetwork = () => fetch(request, fresh).then(response => {
    if (response.ok) {
      const copy = response.clone()
      event.waitUntil(caches.open(RUNTIME).then(cache => cache.put(request, copy)))
    }
    return response
  })

  // The stylesheet's address carries a version (?v=…) that the precached copy
  // lacks, so offline a style may match on its path alone.
  const fromCache = () => caches.match(request).then(cached =>
    cached || caches.match(request, { ignoreSearch: request.destination === 'style' }))

  event.respondWith(
    networkFirst
      ? fromNetwork().catch(() => fromCache())
      : caches.match(request).then(cached => cached || fromNetwork())
  )
})
