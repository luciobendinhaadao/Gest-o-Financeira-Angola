// LucroPro: retire the legacy cache-first worker that could serve stale bundles.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith("lucropro-shell-")).map(name => caches.delete(name)));
    await self.registration.unregister();
    await self.clients.claim();
  })());
});
