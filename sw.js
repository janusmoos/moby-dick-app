const CACHE = 'moby-v8';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './data.js',
  './summaries.js',
  './resources.js',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/moby-dick_icon_3.png',
  './icons/woodcut-icons.svg',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((r) => r || fetch(e.request)),
  );
});
