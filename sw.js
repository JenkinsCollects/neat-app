/* Neat service worker. VERSION is stamped from the file contents by build.py, so any change to the app produces a new worker. */
var VERSION = "bdf6f1f00e9b";
var CACHE = "neat-" + VERSION;
var FILES = ["./", "./index.html", "./manifest.webmanifest", "./fonts/bsd-700.woff2", "./fonts/bsd-800.woff2", "./fonts/instrument-400.woff2", "./fonts/instrument-500.woff2", "./fonts/instrument-600.woff2", "./fonts/plexmono-400.woff2", "./fonts/plexmono-500.woff2", "./icons/apple-touch-icon.png", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf("neat-") === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("message", function (e) { if (e.data === "skip") self.skipWaiting(); });
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(function (hit) {
    if (hit) return hit;
    if (req.mode === "navigate") return caches.match("./index.html");
    return fetch(req);
  }));
});
