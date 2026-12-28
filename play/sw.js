// Lets the loader page open without a connection. The game itself is kept by the loader.
const C = 'grimdark-shell', FILES = ['./', 'icon.png'];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(C).then((c) => c.addAll(FILES))); });
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const page = e.request.mode === 'navigate'; if (!page && !u.pathname.endsWith('/icon.png')) return;
  const k = page ? './' : 'icon.png';
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(C).then((c) => c.put(k, copy)); } return r; }).catch(() => caches.match(k)));
});
