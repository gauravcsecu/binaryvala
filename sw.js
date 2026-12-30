// Clears the offline cache of the old app on this address. Only bv-* caches are removed; saved progress (localStorage) is not touched.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bv-')).map(x=>caches.delete(x)))).then(()=>self.registration.unregister())));
