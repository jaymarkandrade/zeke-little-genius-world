/* Zeke's Little Genius World — offline service worker.
 * The build step writes /precache.json listing every file in the static export.
 * On install we cache all of it, so the whole app works offline after the
 * first successful visit. The parent page shows real cache status.
 */
const VERSION = "__BUILD_ID__";
const CACHE = `zeke-${VERSION}`;
// "/" normally, "/zeke-little-genius-world/" on GitHub Pages.
const BASE = new URL(self.registration.scope).pathname;

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      const res = await fetch(BASE + "precache.json", { cache: "no-store" });
      const files = res.ok ? await res.json() : [BASE];
      // add in small batches so one failure doesn't abort everything
      for (let i = 0; i < files.length; i += 20) {
        await Promise.all(files.slice(i, i + 20).map((f) => cache.add(new Request(f, { cache: "reload" })).catch(() => {})));
      }
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const k of await caches.keys()) if (k.startsWith("zeke-") && k !== CACHE) await caches.delete(k);
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Pages: network first (fresh when online), cache when offline.
  if (req.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const net = await fetch(req);
          const c = await caches.open(CACHE);
          c.put(req, net.clone());
          return net;
        } catch {
          const c = await caches.open(CACHE);
          const path = url.pathname.endsWith("/") ? url.pathname : url.pathname + "/";
          return (await c.match(req)) || (await c.match(path)) || (await c.match(path + "index.html")) || (await c.match(BASE)) || Response.error();
        }
      })(),
    );
    return;
  }

  // Everything else: cache first, then network (and cache it).
  event.respondWith(
    (async () => {
      const c = await caches.open(CACHE);
      // Next's route payloads (/x/index.txt?_rsc=…, /_next/…) are cached without the query string.
      const ignoreSearch = url.pathname.startsWith(BASE + "_next/") || url.pathname.endsWith(".txt");
      const hit = await c.match(req, { ignoreSearch });
      if (hit) return hit;
      try {
        const net = await fetch(req);
        if (net.ok) c.put(req, net.clone());
        return net;
      } catch {
        return Response.error();
      }
    })(),
  );
});

self.addEventListener("message", async (event) => {
  if (event.data === "status") {
    const c = await caches.open(CACHE);
    const keys = await c.keys();
    let total = 0;
    try {
      total = (await (await c.match(BASE + "precache.json"))?.json())?.length ?? 0;
    } catch {}
    event.source?.postMessage({ type: "status", cached: keys.length, total, version: VERSION });
  }
});
