const CACHE   = "makermind-v2.4.0";
const VERSION = "2.4.0";
const TICKER  = "/makermind/ticker.json";
const ASSETS  = [
  "/makermind/",
  "/makermind/index.html",
  "/makermind/manifest.json",
  TICKER,
  "/makermind/icons/lnd-logo-192.png",
  "/makermind/icons/lnd-logo-512.png",
  "/makermind/fonts/dm-sans-latin-ext.woff2",
  "/makermind/fonts/dm-sans-latin.woff2",
  "/makermind/fonts/syne-latin-ext.woff2",
  "/makermind/fonts/syne-latin.woff2"
];

self.addEventListener("install", e => {
  e.waitUntil(
    // "reload" skips the browser's own 10-minute copy, so an update never saves the old page again.
    caches.open(CACHE).then(c => c.addAll(ASSETS.map(u => new Request(u, {cache:"reload"})))).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("makermind-v") && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
      .then(() => {
        self.clients.matchAll({type:"window"}).then(clients =>
          clients.forEach(c => c.postMessage({type:"NEW_VERSION", version:VERSION}))
        );
      })
  );
});

self.addEventListener("fetch", e => {
  const url = e.request.url;
  if(url.includes("anthropic.com")||url.includes("openrouter.ai")||url.includes("googleapis.com")||url.includes("pollinations.ai")){
    e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
    return;
  }
  // The app asks for ticker.json?t=<time>. Always get the newest, and keep only one offline copy.
  if(new URL(url).pathname === TICKER){
    e.respondWith(
      fetch(e.request).then(res => {
        if(res.ok){
          const clone = res.clone();
          e.waitUntil(caches.open(CACHE).then(c => c.put(TICKER, clone)));
        }
        return res;
      }).catch(() => caches.match(TICKER))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request).then(res => {
      const clone = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, clone));
      return res;
    }))
  );
});
