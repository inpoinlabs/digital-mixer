const root=self.registration.scope, prefix='inpoin-mixer-'+root, key=prefix+'v10';
const urls=['./','./index.html','./manifest.webmanifest','./mark.svg','./icon-192.png','./icon-512.png'].map(s=>new URL(s,root).href);
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(urls)).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
self.onfetch=e=>{
 const u=new URL(e.request.url);u.search='';
 if(e.request.method!=='GET'||!urls.includes(u.href))return;
 e.respondWith((async()=>{
  const cache=await caches.open(key);
  try{
   const response=await fetch(e.request);
   if(response.ok&&!response.redirected)await cache.put(u.href,response.clone()).catch(()=>{});
   return response
  }catch(err){return await cache.match(u.href)||Response.error()}
 })())
};
