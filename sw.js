const CACHE_NAME = "kids-fun-world-v1";

const APP_FILES = [ "./", "./index.html", "./brain-galaxy.html", "./number-nebula.html", "./ballon-pop.html", "./manifest.json" ];

// Install and cache the main app files self.addEventListener("install", event => { event.waitUntil( caches.open(CACHE_NAME) .then(cache => cache.addAll(APP_FILES)) .then(() => self.skipWaiting()) ); });

// Activate new version and remove old caches self.addEventListener("activate", event => { event.waitUntil( caches.keys().then(keys => Promise.all( keys .filter(key => key.startsWith("kids-fun-world-") && key !== CACHE_NAME) .map(key => caches.delete(key)) ) ).then(() => self.clients.claim()) ); });

// Network-first strategy: check for updates online self.addEventListener("fetch", event => { const request = event.request;

if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) { return; }

event.respondWith( fetch(request) .then(response => { if (response && response.ok) { const copy = response.clone(); caches.open(CACHE_NAME).then(cache => { cache.put(request, copy); }); } return response; }) .catch(() => caches.match(request)) ); });

