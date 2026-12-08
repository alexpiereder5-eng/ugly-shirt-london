// Cache only generic address-card shell, no addresses, credentials or RPC data.
const CACHE='innviertel-london-hoam-private-v1';
const card=new URL('hoam.html',self.registration.scope).href;
const root=new URL('./',self.registration.scope).href;
const index=new URL('index.html',self.registration.scope).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.add(new Request(card,{cache:'reload',credentials:'omit'}));await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('innviertel-london-hoam-')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
  const r=event.request;
  if(r.method!=='GET'||r.mode!=='navigate')return;
  const u=new URL(r.url);u.hash='';u.search='';
  if(![root,index,card].includes(u.href))return;
  event.respondWith((async()=>{try{return await fetch(r)}catch(error){const cache=await caches.open(CACHE);const fallback=await cache.match(card);if(fallback)return fallback;throw error}})());
});
