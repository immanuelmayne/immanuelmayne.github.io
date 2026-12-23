// This site has moved. This worker replaces the old offline one, which would keep showing the old site.
// Pages now come from the network, so visitors reach the moving page. A game that is open right now
// keeps its files until it is closed; then this worker is gone.
const OLD = 'immaniverse-';
const playing = c => new URL(c.url).pathname.includes('/games/') || new URL(c.url).pathname.endsWith('/play.html');
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  await self.clients.claim();
  const open = await self.clients.matchAll({ type: 'window' });
  await self.registration.unregister();
  if (!open.some(playing)) for (const k of await caches.keys()) if (k.startsWith(OLD)) await caches.delete(k);
  for (const c of open) if (!open.some(playing)) c.navigate(c.url).catch(() => {});
})()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const saved = () => caches.match(e.request, { ignoreSearch: true });
  if (e.request.destination === 'document') e.respondWith(fetch(e.request).catch(async () => (await saved()) || Response.error()));
  else e.respondWith(saved().then(hit => hit || fetch(e.request)));
});
