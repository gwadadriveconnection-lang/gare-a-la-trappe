// Mode hors ligne : le jeu est gardé sur le téléphone après une première visite avec du réseau.
// Avec du réseau, on prend toujours la dernière version ; sans réseau, la copie gardée.
const NOM="trappe-1",FICHIERS=["./","index.html","questions.js","fonts/bebas.woff2","fonts/figtree.woff2","manifest.webmanifest","icon-180.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(NOM).then(c=>c.addAll(FICHIERS.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(n=>n.startsWith("trappe-")&&n!=NOM).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);if(e.request.method!="GET"||u.origin!=location.origin||u.pathname.endsWith("stats.html"))return;
  e.respondWith((async()=>{
    const c=await caches.open(NOM),garde=()=>c.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode=="navigate"?c.match("./"):undefined));
    try{const r=await fetch(e.request,{signal:AbortSignal.timeout(4000)});if(r.ok)c.put(u.origin+u.pathname,r.clone());return r}
    catch{return await garde()||Response.error()}
  })());
});
