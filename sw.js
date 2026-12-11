// Service worker de Dex (versión web). Red primero: siempre la última versión si hay conexión;
// si no la hay, abre la copia guardada. Las llamadas a APIs (Anthropic, Binance, Twelve Data) no se tocan.
const CACHE = 'dex-v1';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy));
      return res;
    }).catch(() => caches.match(req))
  );
});
