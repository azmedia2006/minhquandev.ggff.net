const CACHE_NAME = 'antigravity-pwa-v14';
const ASSETS = [
  '/',
  '/index.html',
  '/avatar-cat.jpg',
  '/news.css?v=14',
  '/verify.css?v=10',
  '/lab.css?v=10',
  '/cv-domain.css?v=12',
  '/tiktok-tut.css?v=14',
  '/styles.css?v=3',
  '/script.js?v=14',
  '/skills-antigravity/',
  '/skills-antigravity/index.html',
  '/verify-antigravity-khong-can-sms/',
  '/verify-antigravity-khong-can-sms/index.html',
  '/san-goi-google-one-an/',
  '/san-goi-google-one-an/index.html',
  '/mien-phi-ten-mien-cv-ola/',
  '/mien-phi-ten-mien-cv-ola/index.html',
  '/tut-khang-nghi-cam-chat-tiktok/',
  '/tut-khang-nghi-cam-chat-tiktok/index.html',
  '/manifest.webmanifest',
  '/icon-180.png',
  '/icon-192.png',
  '/icon-512.png',
  '/icon.svg'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  if (/\.(png|jpe?g|svg|webmanifest)$/i.test(url.pathname)) {
    event.respondWith(
      caches.match(event.request).then(
        (cached) =>
          cached ||
          fetch(event.request).then((net) => {
            if (net && net.ok) {
              const copy = net.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
            }
            return net;
          })
      )
    );
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((net) => {
        if (net && net.ok) {
          const copy = net.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return net;
      })
      .catch(() =>
        caches.match(event.request).then((cached) => cached || caches.match('/index.html'))
      )
  );
});
