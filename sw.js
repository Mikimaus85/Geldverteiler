/* Mein Geldverteiler – Offline-Speicher (Service Worker)
   Bei jeder neuen App-Version VERSION erhöhen, damit die Geräte das Update laden.
   Alle Programmteile liegen auf dem eigenen Server; es werden keine Dienste Dritter geladen. */
const VERSION = 'gv-62-1';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'anbieter.js', 'datenschutz.html', 'impressum.html', 'nutzungsbedingungen.html', 'support.html', 'werbung.html',
  'jspdf.umd.min.js', 'pdf.min.js', 'pdf.worker.min.js', 'jbig2_nowasm_fallback.js', 'openjpeg_nowasm_fallback.js',
  'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'favicon-32.png'];
/* Diese Dateien zuerst frisch vom Server holen (Änderungen an Anbieter-Angaben und Rechtstexten wirken sofort), ohne Internet aus dem Speicher */
const FRESH = ['anbieter.js', 'datenschutz.html', 'impressum.html', 'nutzungsbedingungen.html', 'support.html'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))));
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('gv-') && k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  const name = url.pathname.split('/').pop();
  e.respondWith((async () => {
    const c = await caches.open(VERSION);
    if (FRESH.includes(name)) {
      try { const r = await fetch(req, { cache: 'no-cache' }); if (r && r.ok) { c.put(req, r.clone()); return r; } } catch (_) {}
      const h = await c.match(req, { ignoreSearch: true }); if (h) return h;
      return fetch(req);
    }
    const key = req.mode === 'navigate' ? 'index.html' : req;
    const hit = await c.match(key, { ignoreSearch: req.mode === 'navigate' });
    if (hit) return hit;
    try {
      const r = await fetch(req);
      if (r && r.ok) c.put(req, r.clone());
      return r;
    } catch (err) {
      if (req.mode === 'navigate') { const i = await c.match('index.html'); if (i) return i; }
      throw err;
    }
  })());
});
