/* FarmLink service worker - makes the app installable (Android + Windows) and usable offline.
   Bump CACHE_VERSION whenever you want every user to re-download the saved pages. */
const CACHE_VERSION = 'v1';
const CACHE = 'farmlink-' + CACHE_VERSION;

// Pages every role can land on. They are saved on install so they open with no internet.
const PAGES = [
  '/home.html',
  '/dashboard.html',          // buyer
  '/sell-products.html',      // seller
  '/sell-product.html',
  '/driver-dashboard.html',   // driver
  '/admin.html',              // admin
  '/login_register.html',
  '/offline.html',
];
const EXTRA = ['/pwa.js', '/manifest.json', '/icons/icon-192.png', '/icons/icon-512.png', '/imgs/logo.png', '/favicon.ico'];

// Third-party files the pages need to run (Supabase, Leaflet, fonts). Product photos from Google are NOT cached.
const CDN_HOSTS = ['cdn.jsdelivr.net', 'unpkg.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];

// Find the scripts/styles/images a saved page uses, so they are saved too.
function assetUrls(html, pageUrl) {
  const out = new Set();
  const re = /(?:src|href)\s*=\s*["']([^"'#]+)["']/gi;
  let m;
  while ((m = re.exec(html))) {
    let u;
    try { u = new URL(m[1], pageUrl); } catch { continue; }
    const sameOrigin = u.origin === self.location.origin;
    if (!sameOrigin && !CDN_HOSTS.includes(u.hostname)) continue;
    if (sameOrigin && /\.html?$/i.test(u.pathname)) continue; // pages are listed above
    if (sameOrigin && !/\.(js|css|png|jpe?g|svg|webp|ico|json|woff2?)$/i.test(u.pathname)) continue;
    out.add(u.href);
  }
  return [...out];
}

async function put(cache, url) {
  try {
    const res = await fetch(url, { cache: 'reload' });
    if (res && res.ok) { await cache.put(url, res.clone()); return res; }
  } catch { /* one missing file must not stop the install */ }
  return null;
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const assets = new Set();
    for (const p of PAGES) {
      const res = await put(cache, p);
      if (res && /html/.test(res.headers.get('content-type') || '')) {
        const text = await res.clone().text();
        assetUrls(text, new URL(p, self.location.origin)).forEach((a) => assets.add(a));
      }
    }
    // the React app's own (hashed) files come from /app/index.html behind /dashboard.html
    EXTRA.forEach((a) => assets.add(new URL(a, self.location.origin).href));
    await Promise.all([...assets].map((a) => put(cache, a)));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('farmlink-') && k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

const isApi = (url) => /supabase\.co$/.test(url.hostname) || url.pathname.startsWith('/api/') || url.pathname.startsWith('/database/');

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (isApi(url)) return; // live data always goes to the network

  // 1. Page visits: try the network, fall back to the saved copy, then to the offline page.
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const fresh = await fetch(req);
        if (fresh.ok && url.origin === self.location.origin) cache.put(url.pathname, fresh.clone());
        return fresh;
      } catch {
        const isStart = url.pathname === '/' || url.pathname === '/home.html';
        const forced = url.searchParams.get('offline') === '1';
        // Opening the app offline: offline.html sends the user to their last dashboard (buyer / seller / driver).
        if (isStart && !forced) return cache.match('/offline.html');
        const saved = (await cache.match(url.pathname === '/' ? '/home.html' : url.pathname)) || (await cache.match(req, { ignoreSearch: true }));
        return saved || cache.match('/offline.html');
      }
    })());
    return;
  }

  // 2. Product photos from other sites (Google etc.): never saved. Offline they fail and pwa.js shows a placeholder.
  if (req.destination === 'image' && url.origin !== self.location.origin) return;

  // 3. Our own files + Supabase/Leaflet/fonts: saved copy first, refreshed in the background.
  if (url.origin === self.location.origin || CDN_HOSTS.includes(url.hostname)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const hit = await cache.match(req);
      const refresh = fetch(req).then((res) => { if (res.ok) cache.put(req, res.clone()); return res; }).catch(() => null);
      if (hit) { event.waitUntil(refresh); return hit; }
      return (await refresh) || Response.error();
    })());
  }
});
