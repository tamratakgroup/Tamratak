/* تمرتك — Service Worker: offline support + fast repeat visits */
const CACHE_NAME = 'tamratak-v1';

self.addEventListener('install', (e) => {
    self.skipWaiting();
});

self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (e) => {
    if (e.request.method !== 'GET') return;
    const url = new URL(e.request.url);
    if (url.origin !== location.origin && !/fonts|cdnjs/.test(url.hostname)) return;

    e.respondWith(
        caches.open(CACHE_NAME).then(async (cache) => {
            const cached = await cache.match(e.request);
            const network = fetch(e.request)
                .then((res) => {
                    if (res && res.ok) cache.put(e.request, res.clone());
                    return res;
                })
                .catch(() => cached);
            return cached || network;
        })
    );
});
