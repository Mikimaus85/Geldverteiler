/* Mein Geldverteiler – Offline-Speicher (Service Worker)
   Bei jeder neuen App-Version VERSION erhöhen, damit die Geräte das Update laden. */
const VERSION = 'gv-41.0';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'datenschutz.html', 'impressum.html', 'support.html', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'favicon-32.png'];
const LIBS = [
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'
];
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })));
    // PDF-Bibliotheken für den Offline-Betrieb vorab laden (Fehler werden ignoriert und später nachgeholt)
    await Promise.all(LIBS.map(async u => { try { const r = await fetch(u, { mode: 'no-cors' }); await c.put(u, r); } catch (_) {} }));
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const lib = url.hostname === 'cdnjs.cloudflare.com';
  if (url.origin !== location.origin && !lib) return;
  e.respondWith((async () => {
    const c = await caches.open(VERSION);
    const key = req.mode === 'navigate' ? 'index.html' : req;
    const hit = await c.match(key, { ignoreSearch: req.mode === 'navigate' });
    if (hit) return hit;
    try {
      const r = await fetch(req);
      if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone());
      return r;
    } catch (err) {
      if (req.mode === 'navigate') { const i = await c.match('index.html'); if (i) return i; }
      throw err;
    }
  })());
});
