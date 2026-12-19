'use strict';
const CACHE='visit-planner-shell-v20261219-accounts';
const ROOT='/assets/field-7d42a9/';
const SHELL=[ROOT,ROOT+'planner.js?v=20261219-accounts',ROOT+'shared/',ROOT+'shared-nav.js',
  ...['app.js?v=20261219-accounts','style.css?v=20261219-accounts','icons.js','maps.js','dm.woff2','mark.svg','journey.webp'].map(n=>ROOT+'ui/'+n),'/assets/fonts/manrope.woff2','/pwa-icon-192.png','/pwa-icon-512.png','/assets/logos/ahuja-group.webp','/assets/logos/ahuja-group-dark.webp'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(SHELL.slice(0,2));await Promise.allSettled(SHELL.slice(2).map(x=>cache.add(x)));await self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('visit-planner-shell-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{const req=e.request,u=new URL(req.url);if(req.method!=='GET'||u.origin!==self.location.origin||req.headers.has('range'))return;
 if(req.mode==='navigate'&&(u.pathname===ROOT||u.pathname===ROOT+'shared/')){e.respondWith((async()=>{try{return await fetch(req)}catch{return (await caches.open(CACHE)).match(u.pathname)}})());return}
 const allowed=SHELL.includes(u.pathname+u.search)||(/^\/assets\/field-7d42a9\/company-logos\/[a-z0-9-]+\.webp$/.test(u.pathname)&&!u.search);
 if(!allowed)return;e.respondWith((async()=>{const c=await caches.open(CACHE);const cached=await c.match(req);if(cached)return cached;const r=await fetch(req);if(r.ok&&!r.redirected)await c.put(req,r.clone());return r})())
});
