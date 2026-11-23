/**
 * Soliq-servis service worker — saytni telefonga ilova sifatida o'rnatish va internetsiz ochish uchun.
 *
 *  - Sahifalar (navigatsiya): avval tarmoq; internet bo'lmasa — keshdagi sayt qobig'i (SPA o'zi chizadi)
 *  - JS/CSS/rasm/shrift/tarjimalar: keshdan darhol, orqa fonda yangilanadi (stale-while-revalidate)
 *  - API (/api/) va boshqa domenlar: keshlanmaydi — ma'lumot doim yangi bo'lishi kerak
 *
 * Yangi versiya: CACHE nomini o'zgartirish shart emas — fayllar orqa fonda yangilanadi,
 * xeshli JS/CSS esa nomi bilan farqlanadi. Eskirgan kesh yozuvlari LIMIT dan oshsa tozalanadi.
 */
const CACHE = 'soliq-servis-v1';
const SHELL = ['/', '/manifest.webmanifest', '/assets/pwa/icon-192.png'];
const LIMIT = 250;

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

async function trim(cache) {
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - LIMIT; i++) await cache.delete(keys[i]);
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;

  // Sahifa: tarmoq, bo'lmasa — sayt qobig'i
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('/', copy));
          return res;
        })
        .catch(() => caches.match('/').then((r) => r || Response.error())),
    );
    return;
  }

  // Statik fayllar: keshdan darhol, orqa fonda yangilash
  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const cached = await cache.match(request);
      const network = fetch(request)
        .then((res) => {
          if (res.ok && res.type === 'basic') {
            cache.put(request, res.clone());
            trim(cache);
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    }),
  );
});
