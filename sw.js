// Réseau d'abord (sans le cache de 10 min de GitHub, pour voir tout de suite les mises à jour), copie locale en secours : l'appli s'ouvre même hors connexion.
const C='kite-v4';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','coast.js','masques.js','maree.js','departements.js','stations.json','lib/leaflet.js','lib/leaflet.css'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request)))});
