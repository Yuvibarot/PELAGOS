const SHELL_CACHE = 'pelagos-shell-v30';
const CONTENT_CACHE = 'pelagos-content-v30';

function basePath() {
  return new URL(self.registration.scope).pathname.replace(/\/$/, '');
}

function asset(path) {
  return `${basePath()}${path.startsWith('/') ? path : `/${path}`}` || '/';
}

const SHELL_ASSETS = [asset('/'), asset('/offline.html'), asset('/favicon.svg'), asset('/manifest.webmanifest')];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(SHELL_CACHE).then((cache) => cache.addAll(SHELL_ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => ![SHELL_CACHE, CONTENT_CACHE].includes(key)).map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || !url.pathname.startsWith(`${basePath()}/`)) return;
  event.respondWith(caches.match(request).then((cached) => cached || fetch(request).then((response) => {
    const copy = response.clone();
    const target = url.pathname.includes('/offline-packages/') ? CONTENT_CACHE : SHELL_CACHE;
    void caches.open(target).then((cache) => cache.put(request, copy));
    return response;
  }).catch(() => request.mode === 'navigate' ? caches.match(asset('/offline.html')) : new Response('', { status: 503, statusText: 'Offline' }))));
});
