const CACHE_NAME = "notepad-app-v3";

const APP_ASSETS = [
  "/",
  "/index.html",
  "/style.css",
  "/js/app.js",
  "/manifest.json",
  "/icons/edit.png",
  "/icons/icon-192x192.png",
  "/icons/icon-513x513.png",
  "/icons/icon-maskable-513x513.png",
  "/screenshots/notepad-desktop.png",
  "/screenshots/notepad-mobile.png",
];

// Install serviceworker
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(APP_ASSETS);
    }),
  );

  self.skipWaiting();
});

// Activate event
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => {
            return caches.delete(key);
          }),
      );
    }),
  );
});

// Fetch event
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cachRes) => {
      return cachRes || fetch(event.request);
    }),
  );
});
