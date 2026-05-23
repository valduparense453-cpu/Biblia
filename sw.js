/* ═══════════════════════════════════════════════
   SERVICE WORKER — Biblia de Jerusalén PWA
   Versión: 2.0 | Estrategia: Cache-First + Network-Fallback
═══════════════════════════════════════════════ */

const CACHE_NAME = 'biblia-jerusalem-v2';
const OFFLINE_URL = './index.html';

// Recursos esenciales que se cachean al instalar
const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  // Fuentes de Google (si hay conexión se cachean en primer uso)
  'https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700&family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Lato:wght@300;400;700&display=swap',
];

// ── INSTALL: Pre-cachear recursos esenciales ──
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('[SW] Pre-cacheando recursos esenciales…');
      return cache.addAll(PRECACHE_URLS).catch(err => {
        console.warn('[SW] Algunos recursos no se cachearon:', err);
      });
    }).then(() => self.skipWaiting())
  );
});

// ── ACTIVATE: Limpiar caches viejos ──
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames =>
      Promise.all(
        cacheNames
          .filter(name => name !== CACHE_NAME)
          .map(name => {
            console.log('[SW] Eliminando cache viejo:', name);
            return caches.delete(name);
          })
      )
    ).then(() => self.clients.claim())
  );
});

// ── FETCH: Cache-First con Network-Fallback ──
self.addEventListener('fetch', event => {
  // Solo interceptar GET
  if (event.request.method !== 'GET') return;

  // Ignorar extensiones de Chrome y URLs no-http
  if (!event.request.url.startsWith('http')) return;

  // Estrategia especial para streams de radio (siempre red)
  if (isRadioStream(event.request.url)) {
    event.respondWith(fetch(event.request).catch(() => new Response('', { status: 503 })));
    return;
  }

  // Estrategia especial para API de Anthropic (siempre red)
  if (event.request.url.includes('anthropic.com')) {
    event.respondWith(fetch(event.request));
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      if (cachedResponse) {
        // Actualizar en background (Stale-While-Revalidate para CDN)
        if (isCdnResource(event.request.url)) {
          fetch(event.request).then(response => {
            if (response && response.status === 200) {
              caches.open(CACHE_NAME).then(cache => cache.put(event.request, response));
            }
          }).catch(() => {});
        }
        return cachedResponse;
      }

      // No está en caché → intentar red
      return fetch(event.request).then(response => {
        if (!response || response.status !== 200 || response.type === 'opaque') {
          return response;
        }
        // Guardar en caché para uso futuro
        const responseToCache = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, responseToCache));
        return response;
      }).catch(() => {
        // Sin red → devolver página offline
        if (event.request.destination === 'document') {
          return caches.match(OFFLINE_URL);
        }
        return new Response('Sin conexión', { status: 503, statusText: 'Offline' });
      });
    })
  );
});

// ── PUSH: Notificaciones push ──
self.addEventListener('push', event => {
  const data = event.data ? event.data.json() : {};
  const title = data.title || '✝ Biblia de Jerusalén';
  const options = {
    body: data.body || 'Es hora de leer la Palabra de Dios.',
    icon: './icons/icon-192.png',
    badge: './icons/icon-72.png',
    vibrate: [200, 100, 200],
    data: { url: data.url || './' },
    actions: [
      { action: 'open', title: '📖 Abrir Biblia' },
      { action: 'close', title: 'Después' }
    ]
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

// ── NOTIFICATION CLICK ──
self.addEventListener('notificationclick', event => {
  event.notification.close();
  if (event.action === 'open' || !event.action) {
    event.waitUntil(clients.openWindow(event.notification.data?.url || './'));
  }
});

// ── BACKGROUND SYNC ──
self.addEventListener('sync', event => {
  if (event.tag === 'sync-progress') {
    console.log('[SW] Sincronizando progreso de lectura…');
  }
});

// ── Helpers ──
function isRadioStream(url) {
  return url.includes('/stream') || url.includes('/live') ||
         url.includes('.mp3') || url.includes('.aac') ||
         url.includes('/sse') || url.includes(':8') ||
         url.includes('zeno.fm') || url.includes('radioefm') ||
         url.includes('streamguys') || url.includes('nuevotiempo');
}

function isCdnResource(url) {
  return url.includes('fonts.googleapis.com') ||
         url.includes('fonts.gstatic.com') ||
         url.includes('cdnjs.cloudflare.com');
}
