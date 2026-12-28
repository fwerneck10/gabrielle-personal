// Guarda só os arquivos do próprio app para abrir sem internet. Respostas do banco nunca entram no cache.
const C = 'gabrielle-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(clients.claim()));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || !u.href.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok && r.status === 200) { const k = r.clone(); e.waitUntil(caches.open(C).then((c) => c.put(e.request, k))); } return r; })
    .catch(async () => (await caches.match(e.request)) ?? (e.request.mode === 'navigate' ? await caches.match(self.registration.scope) : undefined) ?? Response.error()));
});
