const CACHE_NAME = 'asset-local-cache-v1'

function getBasePath() {
  return self.location.pathname.replace(/sw\.js$/, '')
}

function withBase(path) {
  return `${getBasePath()}${path}`
}

const APP_SHELL = [withBase(''), withBase('manifest.webmanifest'), withBase('favicon.svg')]

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))),
  )
})

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached
      return fetch(event.request)
        .then((response) => {
          const copy = response.clone()
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy))
          return response
        })
        .catch(() => caches.match(withBase('')))
    }),
  )
})
