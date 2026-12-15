/* ═══════════════════════════════════════════════════════════
   DikNaath — Service Worker
   © Manik Roy
   Bump CACHE_NAME whenever any app file changes so installed
   copies pick up the update.
   ═══════════════════════════════════════════════════════════ */

const CACHE_NAME = 'diknaath-win-v2';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './favicon.png',
  './apple-touch-icon.png',
  './icon-144x144.png',
  './icon-152x152.png',
  './icon-192x192-any.png',
  './icon-192x192-maskable.png',
  './icon-512x512-any.png',
  './icon-512x512-maskable.png',
  './fonts/fonts.css',
  './fonts/inter-latin-300-normal.woff2',
  './fonts/inter-latin-400-normal.woff2',
  './fonts/inter-latin-500-normal.woff2',
  './fonts/inter-latin-600-normal.woff2',
  './fonts/inter-latin-700-normal.woff2',
  './fonts/inter-latin-900-normal.woff2',
  './fonts/inter-latin-ext-300-normal.woff2',
  './fonts/inter-latin-ext-400-normal.woff2',
  './fonts/inter-latin-ext-500-normal.woff2',
  './fonts/inter-latin-ext-600-normal.woff2',
  './fonts/inter-latin-ext-700-normal.woff2',
  './fonts/inter-latin-ext-900-normal.woff2'
];

// ── INSTALL: pre-cache each file separately (one miss won't drop the rest) ──
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        APP_SHELL.map((url) =>
          cache.add(new Request(url, { cache: 'reload' }))
            .catch((err) => console.warn('[DikNaath SW] Could not cache', url, err))
        )
      )
    )
  );
  self.skipWaiting();
});

// ── ACTIVATE: remove old caches ───────────────────────────────
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    ).then(() => self.clients.claim())
  );
});

// ── FETCH: cache-first for same-origin GETs ───────────────────
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    // ignoreSearch: shared links like /index.html?dir=NE&deg=45 still hit the cached page
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => {
          if (request.mode === 'navigate') {
            return caches.match('./index.html').then((r) => r || Response.error());
          }
          return Response.error();
        });
    })
  );
});
