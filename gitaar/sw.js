// Service worker for drumhof.com/gitaar: makes the page installable and lets it open without internet.
// Network first (so changes show up right away), the last copy from the cache when offline.
// Songs/PDFs themselves come from Firestore, which keeps its own offline copy (persistentLocalCache).
const CACHE = "gitaar-v2";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const r = e.request, url = new URL(r.url);
  if (r.method !== "GET") return;
  const own = url.origin === location.origin && (url.pathname.startsWith("/gitaar/") || url.pathname === "/huiswerk/firebase-config.js");
  const firebaseLib = url.hostname === "www.gstatic.com" && url.pathname.startsWith("/firebasejs/");
  if (!own && !firebaseLib) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      // own files: always ask the server if there is a newer version (fresh Request: a page load can't take options)
      const res = await fetch(own ? new Request(r.url, { cache: "no-cache", credentials: "same-origin" }) : r);
      if (res.ok) cache.put(r, res.clone());
      return res;
    } catch (err) {
      const hit = await cache.match(r, { ignoreSearch: url.pathname.endsWith("/gitaar/") || url.pathname.endsWith("/index.html") });
      if (hit) return hit;
      throw err;
    }
  })());
});
