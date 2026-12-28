// Works without a connection after the first visit: network first, saved copy as a fallback.
const C = 'night-sky-v12';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png', 'app.css', ...['andromeda', 'antennae', 'arrokoth', 'aurora', 'beehive', 'blackhole', 'bootprint', 'butterfly', 'carina', 'casa', 'catseye', 'crab', 'deepfield', 'dimorphos', 'doublecluster', 'eagle', 'earth', 'earthset', 'enceladus', 'helix', 'horsehead', 'hubble', 'hudf', 'ingenuity', 'io', 'iss', 'jclouds', 'jpole', 'jupiter', 'lagoon', 'm13', 'm82', 'm87', 'mars', 'marssunset', 'mercury', 'mizar', 'moon', 'moonearth', 'neptune', 'ngc1300', 'omegacen', 'orion', 'paledot', 'perseverance', 'pillars', 'pleiades', 'pluto', 'plutomtn', 'record', 'ring', 'saturn', 'saturntop', 'sgra', 'sombrero', 'sun', 'titan', 'triton', 'uranus', 'veil', 'venus', 'voylaunch', 'webbmirror', 'westerlund2', 'whirlpool'].map(n => `photos/${n}.webp`), 'data/sky.json?v=4', 'data/art.json', 'vendor/astronomy.browser.min.js', ...['content', 'voyager', 'questions', 'core', 'art', 'sky', 'worlds', 'quiz', 'missions', 'main', 'stories', 'photos', 'scope', 'calendar', 'camp-content', 'camp-questions', 'labs', 'camp', 'explore'].map(n => `js/${n}.js`)];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => {
  const photos = FILES.filter(file => file.startsWith('photos/'));
  return Promise.all([
    c.addAll(FILES.filter(file => !file.startsWith('photos/'))),
    Promise.allSettled(photos.map(file => c.add(file)))
  ]);
})); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil((async () => {
  const current = await caches.open(C), version = key => +key.slice(11);
  const old = (await caches.keys()).filter(key => /^night-sky-v[0-9]+$/.test(key) && key !== C).sort((a, b) => version(b) - version(a));
  for (const key of old) {
    try { // keep photos that this release could not download
      const previous = await caches.open(key);
      for (const file of FILES.filter(f => f.startsWith('photos/'))) {
        if (await current.match(file)) continue;
        const photo = await previous.match(file);
        if (photo) await current.put(file, photo);
      }
      await caches.delete(key);
    } catch { } // could not copy: leave the old cache for the next update
  }
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => { if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return; e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; }).catch(() => caches.open(C).then(c => c.match(e.request, { ignoreSearch: true })))); });
