/* Service worker: сайт открывается и работает без интернета. Сначала сеть, при её отсутствии — кэш.
   Изменили файлы сайта — поменяйте номер в V (v1 → v2), чтобы старый кэш очистился. */
const V = 'pc-v3';
const ASSETS = ['./', 'index.html', 'about.html', 'articles.html', 'pomodoro-dlya-ucheby.html', 'kak-ne-otvlekatsya.html', 'pomodoro-dlya-komandy.html', 'kakoy-interval-vybrat.html', 'privacy.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)); return r; })
    .catch(() => caches.match(e.request).then(m => m || caches.match('index.html'))));
});
