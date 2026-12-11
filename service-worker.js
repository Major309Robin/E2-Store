// E2 Store - intentionally does nothing but pass every request straight to the network.
// Its only job is to satisfy the browser's "this site can be installed as an app" checklist;
// it must not cache anything, since the whole point is that the installed app always shows
// whatever is live on the site right now, with nothing to invalidate after an update.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (event) => {
  event.respondWith(fetch(event.request));
});
