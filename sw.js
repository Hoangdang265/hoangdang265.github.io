const VERSION = '887a88cbd8e8';
const FILES = ["./","index.html","manifest.webmanifest","css/app.css","js/ai.js","js/app.js","js/assistant.js","js/core.js","js/fx.js","js/speech.js","js/store.js","data/chunks.js","data/drills.js","data/families-a.js","data/families-b.js","data/families-c.js","data/families.js","data/links.js","data/phrasal.js","data/phrases.js","data/readings.js","data/talks.js","data/vocab.js","fonts/OFL-BeVietnamPro.txt","fonts/OFL-Literata.txt","fonts/be-vietnam-pro-latin-400-normal.woff2","fonts/be-vietnam-pro-latin-600-normal.woff2","fonts/be-vietnam-pro-latin-700-normal.woff2","fonts/be-vietnam-pro-vietnamese-400-normal.woff2","fonts/be-vietnam-pro-vietnamese-600-normal.woff2","fonts/be-vietnam-pro-vietnamese-700-normal.woff2","fonts/literata-latin-400-normal.woff2","fonts/literata-latin-600-normal.woff2","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/icon-mask.png"];
// Hai dòng trên do tools/stamp.mjs ghi, đừng sửa tay.
const CACHE = 'bac-thang-' + VERSION;
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('bac-thang-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  // Chỉ nhận tệp của app này: cùng tên miền còn có trang khác, ví dụ /hoangdang265f.github.io/.
  const root = new URL('./', location.href).pathname;
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(root) || !FILES.includes(u.pathname.slice(root.length) || './')) return;
  e.respondWith(caches.open(CACHE).then(async c => await c.match(e.request, { ignoreSearch: true }) || fetch(e.request)));
});
