// Service worker mínimo: instalável + cache "network-first" só do mesmo domínio.
// NUNCA intercepta chamadas externas (Supabase / CDNs).
const CACHE = "smart-ia-scan-v1";
const ASSETS = [
  "index.html", "dashboard.html", "manifest.webmanifest",
  "assets/tailwind-config.js", "assets/config.js", "assets/supabase.js", "assets/icon.svg",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return; // deixa passar API/CDN
  e.respondWith(
    fetch(e.request)
      .then((r) => { const cp = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, cp)); return r; })
      .catch(() => caches.match(e.request))
  );
});
