const SHELL_CACHE = 'pelagos-shell-v1';
const CONTENT_CACHE = 'pelagos-content-v1';
const SHELL_ASSETS = ['/', '/offline.html', '/favicon.svg', '/manifest.webmanifest'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(SHELL_CACHE).then((cache) => cache.addAll(SHELL_ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => ![SHELL_CACHE, CONTENT_CACHE].includes(key)).map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(caches.match(request).then((cached) => cached || fetch(request).then((response) => {
    const copy = response.clone();
    const target = request.url.includes('/offline-packages/') ? CONTENT_CACHE : SHELL_CACHE;
    void caches.open(target).then((cache) => cache.put(request, copy));
    return response;
  }).catch(() => request.mode === 'navigate' ? caches.match('/offline.html') : new Response('', { status: 503, statusText: 'Offline' }))));
});
