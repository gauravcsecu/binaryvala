// Purane app ka offline cache hatane ke liye. Sirf bv-* cache mitata hai, progress (localStorage) ko nahi chhoota.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bv-')).map(x=>caches.delete(x)))).then(()=>self.registration.unregister())));
