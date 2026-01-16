// Minimal Service Worker to satisfy PWA installation requirements
self.addEventListener('install', (e) => {
  console.log('[Service Worker] Install');
  self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  // Just pass the request through (network first)
  e.respondWith(fetch(e.request));
});