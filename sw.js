/* Wanai PWA service worker — Phase 1 (free, no paid services).
   Strategy: app shell cache-first (offline open), live market/feed data
   network-first and never faked — if the network is down, data requests
   fail honestly and the page shows its stale/snapshot state. */
const CACHE = "wanai-public-v6-2026-12-16";
const SHELL = [
  "./",
  "./index.html",
  "./offline.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-180.png",
  "./assets/wan-logo.png",
  "./assets/wanai-cover-clean.jpg",
  "./assets/trade-monitor-header.webp",
  "./assets/wanai-wordmark-small.webp",
  "./assets/wanai-wordmark.webp"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;

  const sameOrigin = url.origin === self.location.origin;
  const isShell = sameOrigin && (
    url.pathname.endsWith("/") ||
    url.pathname.endsWith("/index.html") ||
    url.pathname.endsWith("/offline.html") ||
    url.pathname.endsWith("/manifest.webmanifest") ||
    url.pathname.includes("/icons/") ||
    url.pathname.includes("/assets/")
  );

  if (isShell) {
    // Cache-first for the shell, refresh in background.
    e.respondWith(
      caches.match(e.request, { ignoreSearch: true }).then((hit) => {
        const net = fetch(e.request).then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(e.request, copy));
          }
          return res;
        }).catch(() => hit);
        return hit || net;
      })
    );
    return;
  }

  // Everything else (live feed, candles, prices): network only.
  // Never serve stale market data as if it were live.
  if (e.request.mode === "navigate") {
    e.respondWith(fetch(e.request).catch(() => caches.match("./offline.html")));
  }
});
