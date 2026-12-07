const scope = self.registration.scope;
const prefix = 'campos-trip:' + new URL(scope).pathname + ':';
const cacheName = prefix + 'e46aca6a08c4';
const files = ["./icon-192.png","./icon-512.png","./icon.svg","./index-C3InCVza.js","./index-CeknQ53W.css","./index.html","./manifest.webmanifest"];
const urls = new Set(files.map(path => new URL(path, scope).href));
const entry = new URL('index.html', scope).href;

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    // Bypass HTTP caches so the HTML and fingerprinted files belong to this release.
    await cache.addAll([...urls].map(url => new Request(url, {cache:'reload'})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    let upgradingLegacy = false;
    for (const name of await caches.keys()) {
      if (name === cacheName) continue;
      if (name.startsWith(prefix)) {
        await caches.delete(name);
      } else if (/^japan-[0-9a-f]{12}$/.test(name)) {
        // The old cache name was shared across paths. Verify ownership before retiring it.
        const cache = await caches.open(name);
        if (await cache.match(entry)) {
          upgradingLegacy = true;
          await caches.delete(name);
        }
      }
    }
    await self.clients.claim();
    if (upgradingLegacy) {
      // Older installed copies have no update listener. Refresh the open trip shell once.
      for (const client of await self.clients.matchAll({type:'window'})) {
        const current = new URL(client.url);
        current.search = '';
        current.hash = '';
        if (current.href === scope || current.href === entry) {
          await client.navigate(client.url).catch(() => {});
        }
      }
    }
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || !url.href.startsWith(scope)) return;
  const isShell = request.mode === 'navigate' &&
    (url.origin + url.pathname === scope || url.origin + url.pathname === entry);
  if (!isShell && !urls.has(url.href)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    return await cache.match(isShell ? entry : request.url) || fetch(request);
  })());
});
