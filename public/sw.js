const CACHE_NAME = 'personal-fit-shell-v1'
const APP_BASE = '/Personal-FIT/'
const APP_SHELL = [APP_BASE, APP_BASE + 'manifest.webmanifest', APP_BASE + 'icon.svg']

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  const url = new URL(request.url)

  if (request.method !== 'GET' || url.origin !== self.location.origin) return

  // Não armazena respostas de APIs nem conteúdo autenticado.
  if (url.pathname.includes('/rest/') || url.pathname.includes('/auth/')) return

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).then((response) => {
        if (response.ok) {
          const copy = response.clone()
          caches.open(CACHE_NAME).then((cache) => cache.put(APP_BASE, copy))
        }
        return response
      }).catch(async () => (await caches.match(APP_BASE)) || Response.error())
    )
    return
  }

  if (url.pathname.startsWith(APP_BASE)) {
    event.respondWith(
      caches.match(request).then((cached) => cached || fetch(request).then((response) => {
        if (response.ok && response.type === 'basic') {
          const copy = response.clone()
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy))
        }
        return response
      }))
    )
  }
})
