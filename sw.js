const C='ga-world-v20';const F=["./", "index.html", "manifest.json", "thumb.jpg", "icons/icon-192.png", "icons/icon-512.png", "assets/boutique.jpg", "assets/cover.jpg", "cover.jpg", "assets/d_check.png", "assets/d_gotta.png", "assets/d_spoiled.png", "assets/face.png", "assets/logo.png", "assets/patio.jpg", "assets/selfie.jpg", "assets/truck.jpg", "assets/warehouse.jpg", "assets/yacht1.jpg", "assets/yacht2.jpg", "assets/yacht3.jpg"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
