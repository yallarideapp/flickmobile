// The helper behind the site as an app on the phone. It always asks the web first, so a new price or a new version
// arrives at once. What was kept answers only without a connection. The owner's panel is never kept.
const MINE = 'flickmobile-web-app-';
const KEEP = MINE + '__BUILD__';
const PHOTOS = MINE + 'photos';
const FILES = __FILES__;
const MOST = 160; // photos that were seen, the newest

self.addEventListener('install', (event) => event.waitUntil(caches.open(KEEP).then((c) => Promise.all(FILES.map((f) => c.add(new Request(f, { cache: 'reload' })).catch(() => {})))).then(() => self.skipWaiting())));
// Other shops live on the same address, so only this shop's older files are cleared.
self.addEventListener('activate', (event) => event.waitUntil((async () => {
  for (const name of await caches.keys()) if (name.startsWith(MINE) && name !== KEEP && name !== PHOTOS) await caches.delete(name);
  await self.clients.claim();
})()));

async function keepPhoto(request, answer) {
  const c = await caches.open(PHOTOS);
  await c.delete(request); await c.put(request, answer);
  const all = await c.keys(); for (const old of all.slice(0, Math.max(0, all.length - MOST))) await c.delete(old);
}
const had = async (request) => (await (await caches.open(KEEP)).match(request, { ignoreSearch: true })) || (await (await caches.open(PHOTOS)).match(request, { ignoreSearch: true }));

self.addEventListener('fetch', (event) => {
  const { request } = event; const url = new URL(request.url); const root = new URL('./', self.location).pathname;
  if (request.method !== 'GET' || url.origin !== self.location.origin || !url.pathname.startsWith(root) || request.headers.has('range')) return;
  const path = url.pathname.slice(root.length);
  if (/^(admin|api|live)([./]|$)/i.test(path)) return;
  if (request.mode === 'navigate') { event.respondWith(fetch(request).catch(async () => (await caches.match(new URL('./', self.location).href, { cacheName: KEEP })) || Response.error())); return; }
  event.respondWith((async () => {
    try {
      const answer = await fetch(request);
      if (answer.status === 200 && request.destination === 'image') event.waitUntil(keepPhoto(request, answer.clone()).catch(() => {}));
      return answer;
    } catch (error) { const old = await had(request); if (old) return old; throw error; }
  })());
});
