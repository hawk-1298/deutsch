// Keeps the whole app on the device, so that it starts without a connection.
const CACHE = "zmd-7de5210e4f", FILES = ["index.html", "app.js", "choices.js", "coach.js", "families.js", "grammar.js", "levels.js", "partners.js", "prefixes.js", "style.css", "talks.js", "words.js", "platform.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-mask.png"];
addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: "reload"})))).then(() => skipWaiting())));
addEventListener("activate", e => e.waitUntil(caches.keys().then(all => Promise.all(all.filter(k => k.startsWith("zmd-") && k !== CACHE && k !== "zmd-fonts").map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {   // fonts stay after the first visit
    e.respondWith(caches.open("zmd-fonts").then(async c => await c.match(e.request) || fetch(e.request).then(r => { c.put(e.request, r.clone()); return r; })));
  } else if (url.origin === location.origin) {
    e.respondWith(caches.open(CACHE).then(async c => await c.match(e.request.mode === "navigate" ? "./index.html" : e.request, {ignoreSearch: true}) || fetch(e.request)));
  }
});
