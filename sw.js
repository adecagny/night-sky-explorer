// Works without a connection after the first visit: network first, saved copy as a fallback.
const C = 'night-sky-v5';
const FILES = ['./', 'app.css', 'data/sky.json?v=4', 'data/art.json', 'vendor/astronomy.browser.min.js', ...['content', 'voyager', 'questions', 'core', 'art', 'sky', 'worlds', 'quiz', 'missions', 'main'].map(n => `js/${n}.js`)];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return; e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }))); });
