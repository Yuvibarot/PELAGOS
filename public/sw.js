const scope = new URL(self.registration.scope);
const prefix = 'pelagos-shell-v30:' + scope.pathname + ':';
const shellName = prefix + '__SHELL_REVISION__';
const contentName = 'pelagos-content-v30:' + scope.pathname;
const files = /*BUILD_ASSETS*/[];
const shellUrls = ['./', 'offline-fallback.html', 'favicon.svg', 'pelagos-192.png', 'pelagos-512.png', 'manifest.webmanifest', ...files]
  .map((path) => new URL(path, scope).href);

self.addEventListener('install', (event) => {
  // Keep the previous worker active until the complete new shell is available.
  event.waitUntil(caches.open(shellName).then((cache) =>
    cache.addAll(shellUrls.map((url) => new self.Request(url, { cache: 'reload' })))));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const previous = (await caches.keys()).filter((name) => name.startsWith(prefix) && name !== shellName);
    await Promise.all(previous.map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

async function respond(request, url) {
  const shell = await caches.open(shellName);
  if (request.mode === 'navigate') {
    const file = url.pathname === scope.pathname + 'offline-fallback.html' ? url.href : scope.href;
    const cached = await shell.match(file, { ignoreVary: true });
    if (cached) return cached;
    try {
      return await fetch(request);
    } catch {
      return await shell.match(scope.pathname + 'offline-fallback.html') || Response.error();
    }
  }
  const lesson = /\/D\d{2}-L\d+-M\d+-C\d+-L\d+-[^/]+\.json$/.test(url.pathname);
  const cache = lesson ? await caches.open(contentName) : shell;
  // Static, same-origin application files may be fetched with or without
  // an Origin header depending on the browser's module preload path.
  const hit = await cache.match(request, { ignoreVary: true });
  if (hit) return hit;
  try {
    const response = await fetch(request);
    // Only save versioned application files. Never store arbitrary requests.
    if (response.ok && !response.redirected &&
        ((lesson && response.headers.get('content-type')?.includes('application/json')) ||
         (/\/lesson-D\d{2}-[^/]+\.js$/.test(url.pathname) && response.headers.get('content-type')?.includes('javascript')))) {
      await cache.put(request, response.clone()).catch(() => undefined);
    }
    return response;
  } catch {
    return new Response('', { status: 503, statusText: 'Offline' });
  }
}

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  event.respondWith(respond(event.request, url));
});
