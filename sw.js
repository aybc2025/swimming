// Swim Tracker service worker.
// Shared github.io origin: only touch caches that start with PREFIX.
const PREFIX = 'swim-tracker-';
const CACHE = PREFIX + 'v4';
const SHELL = [
  './', 'index.html', 'manifest.json',
  'css/tokens.css', 'css/base.css', 'css/components.css',
  'js/main.js', 'js/data.js', 'js/derive.js', 'js/state.js', 'js/pwa.js',
  'js/components/dom.js', 'js/components/Icon.js', 'js/components/LevelPicker.js', 'js/components/LaneRope.js',
  'js/components/SessionSwitch.js', 'js/components/Header.js', 'js/components/SkillRow.js',
  'js/components/SkillGroup.js', 'js/components/SkillSheet.js', 'js/components/ErrorState.js',
  'fonts/bricolage-grotesque-latin-700-normal.woff2', 'fonts/bricolage-grotesque-latin-800-normal.woff2',
  'fonts/figtree-latin-400-normal.woff2', 'fonts/figtree-latin-600-normal.woff2',
  'icons/sprite.svg', 'img/wave-front.svg', 'img/wave-back.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-512-maskable.png',
  'icons/apple-touch-icon.png', 'icons/favicon-32.png', 'data/levels.json'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(SHELL);
    // Level files listed in data/levels.json are cached too.
    const ids = await (await fetch('data/levels.json', { cache: 'no-store' })).json();
    await cache.addAll(ids.map(id => `data/${id}.json`));
  })());
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('message', e => { if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting(); });

const STATIC = /\.(woff2|png|svg)$/;

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (STATIC.test(new URL(req.url).pathname)) {
    // fonts and icons: cache-first
    event.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); return r; })));
    return;
  }
  // pages, code and data: network-first so edits show up on the next visit
  event.respondWith(
    fetch(req).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); return r; })
      .catch(() => caches.match(req).then(hit => hit || (req.mode === 'navigate' ? caches.match('index.html') : Response.error())))
  );
});
