/* Engram service worker: makes the installed app quick to open and lets lessons you have visited open offline.
   Pages always come from the network first, so new lessons appear straight away; the cache is only a fallback. */
const VERSION = "engram-v5";

// Where the site is served from: "/engram" on the project site, "" behind our own domain.
// Taken from the worker's own scope, so one file works in both places.
const BASE = new URL(self.registration.scope).pathname.replace(/\/$/, "");
const STATIC = `${VERSION}-static`;
const PAGES = `${VERSION}-pages`;
const MAX_PAGES = 120;

const OFFLINE_PAGE = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Offline | Engram</title><style>body{margin:0;min-height:100dvh;display:flex;align-items:center;justify-content:center;font-family:system-ui,sans-serif;background:#111018;color:#ecebf2;text-align:center;padding:24px}
a{color:#9d8bff}</style></head><body><div><h1 style="font-family:Georgia,serif">You are offline</h1>
<p>This page has not been saved on this device yet. Lessons you have opened before still work offline.</p><p><a href="__BASE__/today">Try again</a></p></div></body></html>`;

const OFFLINE_HTML = () => OFFLINE_PAGE.replace("__BASE__", BASE);

self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (!key.startsWith(VERSION)) await caches.delete(key);
    await self.clients.claim();
  })());
});

async function trim(cache) {
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - MAX_PAGES; i++) await cache.delete(keys[i]);
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;                    // Supabase, YouTube, Pyodide CDN: leave alone
  const path = url.pathname.startsWith(BASE) ? url.pathname.slice(BASE.length) : url.pathname;
  if (path.startsWith("/api/") || path === "/sw.js") return;

  // Build files are content-hashed, so they never change: cache first.
  if (path.startsWith("/_next/static/") || path.startsWith("/icons/") || path.startsWith("/notebooks/") || path.startsWith("/data/") || path === "/pyodide-worker.js") {
    event.respondWith((async () => {
      const cache = await caches.open(STATIC);
      const hit = await cache.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok) cache.put(req, res.clone());
      return res;
    })());
    return;
  }

  // Pages and their data: network first, saved copy when offline.
  const isPage = req.mode === "navigate" || req.headers.get("RSC") === "1" || url.searchParams.has("_rsc");
  if (!isPage) return;
  event.respondWith((async () => {
    const cache = await caches.open(PAGES);
    try {
      const res = await fetch(req);
      if (res.ok && res.type === "basic") { cache.put(req, res.clone()); trim(cache); }
      return res;
    } catch {
      const hit = await cache.match(req, { ignoreVary: true });
      if (hit) return hit;
      if (req.mode === "navigate") return new Response(OFFLINE_HTML(), { headers: { "content-type": "text/html; charset=utf-8" } });
      return Response.error();
    }
  })());
});

// Morning reminders. The server sends { title, body, url, tag }; tapping the notification opens the lesson.
self.addEventListener("push", (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch { data = { body: event.data ? event.data.text() : "" }; }
  event.waitUntil(self.registration.showNotification(data.title || "Engram", {
    body: data.body || "Today's lesson is ready.",
    icon: `${BASE}/icons/icon-192.png`,
    badge: `${BASE}/icons/favicon-32.png`,
    tag: data.tag || "engram",
    data: { url: data.url || `${BASE}/today` },
  }));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = new URL((event.notification.data && event.notification.data.url) || `${BASE}/today`, self.location.origin).href;
  event.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const w of wins) {
      if (new URL(w.url).origin === self.location.origin && "focus" in w) { await w.navigate(url).catch(() => {}); return w.focus(); }
    }
    return self.clients.openWindow(url);
  })());
});
