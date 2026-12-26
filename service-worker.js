const CACHE_NAME = "orion-galaxy-launcher-v5";
const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./awakening-galaxy.webp",
  "./awakening-galaxy-landscape.webp"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.allSettled(SHELL.map(path => cache.add(path)));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys.filter(key => key.startsWith("orion-galaxy-launcher-") && key !== CACHE_NAME)
        .map(key => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  // Never let a cached text/code response replace the launcher document.
  if (request.mode === "navigate" || url.pathname.endsWith("/index.html") || url.pathname === "/") {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const response = await fetch(request, { cache: "no-store" });
        const contentType = (response.headers.get("content-type") || "").toLowerCase();

        if (response.ok && contentType.includes("text/html")) {
          cache.put("./index.html", response.clone());
          cache.put("./", response.clone());
          return response;
        }

        const cached = await cache.match("./index.html") || await cache.match("./");
        return cached || new Response(
          "ORION Galaxy Launcher could not load. Please refresh the page.",
          { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } }
        );
      } catch (_) {
        const cached = await cache.match("./index.html") || await cache.match("./");
        return cached || new Response(
          "ORION Galaxy Launcher is unavailable offline. Reconnect and refresh.",
          { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } }
        );
      }
    })());
    return;
  }

  // Images and other launcher assets: network first, cached copy as fallback.
  event.respondWith((async () => {
    try {
      const response = await fetch(request);
      if (response.ok) {
        const cache = await caches.open(CACHE_NAME);
        cache.put(request, response.clone());
      }
      return response;
    } catch (_) {
      return (await caches.match(request)) || Response.error();
    }
  })());
});
