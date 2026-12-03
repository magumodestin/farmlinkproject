/* FarmLink PWA helper - loaded on every page.
   1. registers the service worker (offline + installable)
   2. shows an "install app" button (Android Chrome / Windows) when the browser allows it
   3. shows a "you're offline" warning bar and swaps broken photos for a placeholder when there is no internet */
(function () {
  'use strict';

  // ---- 1. service worker (skip the Vite dev server so it does not cache your edits) ----
  if ('serviceWorker' in navigator && location.port !== '5173') {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/sw.js').catch(function (e) { console.warn('[FarmLink] service worker failed:', e); });
    });
  }

  // ---- remember where the user last logged in (offline.html reads this) ----
  window.FarmLinkRememberRole = function (role) {
    try { if (role) localStorage.setItem('farmlinkLastRole', role); } catch (e) {}
  };

  // ---- 2. install button ----
  var deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
    showInstall();
  });
  window.addEventListener('appinstalled', function () { deferredPrompt = null; var b = document.getElementById('flInstallBtn'); if (b) b.remove(); });

  function showInstall() {
    if (document.getElementById('flInstallBtn') || !document.body) {
      if (!document.body) document.addEventListener('DOMContentLoaded', showInstall);
      return;
    }
    var b = document.createElement('button');
    b.id = 'flInstallBtn';
    b.type = 'button';
    b.textContent = '📲 Install FarmLink app';
    b.style.cssText = 'position:fixed;right:14px;bottom:14px;z-index:99998;background:#2e7d32;color:#fff;border:0;border-radius:999px;padding:11px 18px;font:600 14px system-ui,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.3);cursor:pointer';
    b.onclick = function () {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      deferredPrompt.userChoice.finally(function () { deferredPrompt = null; b.remove(); });
    };
    document.body.appendChild(b);
  }

  // ---- 3. offline warning bar ----
  var PLACEHOLDER = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">' +
    '<rect width="400" height="300" fill="#e8f1ea"/>' +
    '<g fill="none" stroke="#7a9a84" stroke-width="6" stroke-linecap="round"><path d="M150 170l40-40 30 30 20-20 30 30"/><circle cx="165" cy="118" r="12"/><path d="M120 90l160 130"/></g>' +
    '<text x="200" y="250" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#6a8a74">Image unavailable offline</text></svg>');

  function bar() {
    var el = document.getElementById('flOfflineBar');
    if (el) return el;
    if (!document.body) return null;
    el = document.createElement('div');
    el.id = 'flOfflineBar';
    el.setAttribute('role', 'status');
    el.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:99999;background:#b45309;color:#fff;text-align:center;padding:8px 12px;font:600 13.5px system-ui,sans-serif;box-shadow:0 2px 8px rgba(0,0,0,.25)';
    el.textContent = '⚠️ You are offline — showing saved content. Photos and live data won\'t load until you reconnect.';
    document.body.appendChild(el);
    return el;
  }
  function swapBroken(root) {
    (root || document).querySelectorAll('img').forEach(function (img) {
      if (img.dataset.flFallback) return;
      if (img.complete && img.naturalWidth === 0 && img.src && img.src.indexOf('data:') !== 0) fallback(img);
      else img.addEventListener('error', function () { fallback(img); }, { once: true });
    });
  }
  function fallback(img) {
    if (navigator.onLine) return; // only while offline - online failures keep the site's own handling
    img.dataset.flFallback = '1';
    img.src = PLACEHOLDER;
    img.srcset = '';
  }
  function update() {
    var el = document.getElementById('flOfflineBar');
    if (navigator.onLine) {
      if (el) el.remove();
      document.documentElement.style.removeProperty('--fl-offset');
      return;
    }
    bar();
    swapBroken();
  }
  window.addEventListener('offline', update);
  window.addEventListener('online', update);
  // Capture image errors anywhere (React re-renders add new images later).
  document.addEventListener('error', function (e) {
    if (e.target && e.target.tagName === 'IMG' && !navigator.onLine) fallback(e.target);
  }, true);
  document.addEventListener('DOMContentLoaded', function () {
    update();
    new MutationObserver(function () { if (!navigator.onLine) swapBroken(); }).observe(document.body, { childList: true, subtree: true });
  });
})();
