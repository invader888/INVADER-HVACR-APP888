// Simple cache-first service worker
const CACHE_NAME = 'invader-hvacr-v12_5_3';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './matrix.js',
  './dev-console.js',
  './manifest.json',
  './sw-register.js',
  './splash.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});
