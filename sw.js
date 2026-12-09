// Service Worker — បើកលឿន + ដំឡើងជា app បាន។ ទិន្នន័យ (API) មិនត្រូវបាន cache ទេ។
// ប្តូរលេខ VERSION នេះរាល់ពេលអាប់ដេតឯកសារ ដើម្បីបង្ខំឱ្យទូរស័ព្ទយកកំណែថ្មី។
const VERSION = 'v8';
const CACHE = 'dh-timetable-' + VERSION;
const SHELL = ['./', 'index.html', 'config.js', 'manifest.webmanifest',
  'icon-192.png', 'icon-512.png', 'maskable-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;                       // POST (API) ទៅ Server ផ្ទាល់
  const url = new URL(req.url);
  if (url.hostname.endsWith('script.google.com') || url.hostname.endsWith('googleusercontent.com') && url.pathname.includes('/macros/')) return;
  if (url.origin === location.origin) {                   // ឯកសារ app: បណ្តាញមុន → cache បើគ្មានអ៊ីនធឺណិត
    e.respondWith(fetch(req).then(res => {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('index.html'))));
    return;
  }
  // CDN (font, icon, xlsx): ប្រើ cache ភ្លាម ហើយអាប់ដេតនៅពីក្រោយ
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(res => {
      if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => hit);
    return hit || net;
  }));
});
