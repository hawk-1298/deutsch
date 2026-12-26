// Keeps the whole app on the device, so that it starts without a connection.
const CACHE = "zmd-2582925eb9", FILES = ["index.html", "app.js", "choices.js", "coach.js", "families.js", "grammar.js", "levels.js", "partners.js", "prefixes.js", "style.css", "talks.js", "words.js", "platform.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-mask.png"];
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

// The daily reminder. The app leaves a note here with what is open, so that nothing about your progress goes through other services.
addEventListener("push", e => e.waitUntil((async () => {
  const note = await caches.match("./note.json", {cacheName: "zm-note"}).then(r => r?.json()).catch(() => null) || {}, d = new Date();
  const today = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, "0")).join("-"), n = (note.due || []).filter(x => x <= today).length;
  const body = Date.now() - (note.test || 0) < 120000 ? "Die Probe hat geklappt. So sieht deine Erinnerung aus." : note.done === today ? "Heute schon geschafft. Öffne die App kurz, damit dein Fortschritt übertragen wird."
    : n ? `Heute ${n === 1 ? "wartet 1 Wort" : `warten ${n} Wörter`} zum Wiederholen. Zehn Minuten reichen.` : "Zeit für deine zehn Minuten. Deine Übung ist bereit.";
  await registration.showNotification("Zehn Minuten Deutsch", {body, tag: "daily", renotify: true, icon: "icon-192.png", lang: "de"});
})()));
addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({type: "window", includeUncontrolled: true}).then(all => all.length ? all[0].focus() : clients.openWindow("./")));
});
