// Super Academy has moved. This worker replaces the old offline one, which would keep showing the old site.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  await self.clients.claim();
  const open = await self.clients.matchAll({ type: 'window' });
  await self.registration.unregister();
  for (const k of await caches.keys()) if (/^sa-v\d+$/.test(k)) await caches.delete(k); // only this site's files
  for (const c of open) c.navigate(c.url).catch(() => {});
})()));
