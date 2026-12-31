/* Lets the browser version start offline. Files with a hash in the name never change; everything else is checked online first. */
const C = 'xenon-1';
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(['./', './manifest.webmanifest', './icon-192.png', './maps/glass-tube.osz', './maps/discharge.osz', './maps/noble-gas.osz'])).catch(() => {}).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('xenon-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope) || r.headers.has('range')) return;
  const page = r.mode === 'navigate', key = page ? new Request(self.registration.scope) : r, put = x => { if (x.ok) { const k = x.clone(); caches.open(C).then(c => c.put(key, k)); } return x; };
  if (/\/assets\//.test(u.pathname)) e.respondWith(caches.match(key).then(h => h || fetch(r).then(put)));
  else e.respondWith(fetch(r).then(put).catch(() => caches.match(key).then(h => h || Response.error())));
});
