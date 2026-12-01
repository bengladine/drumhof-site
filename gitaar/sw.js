// The guitar app moved to practime.app. This worker replaces the old one: it removes the offline copy and itself,
// and reloads open pages, so phones load the forwarding page (index.html) instead of the old app.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("gitaar")) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: "window" })) c.navigate(c.url);
})()));
