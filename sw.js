// L'ancien mode hors ligne s'efface tout seul : le jeu est maintenant sur gwadadrive.github.io/patonbe
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(n=>n.startsWith("trappe-")).map(n=>caches.delete(n)))).then(()=>self.registration.unregister())));
