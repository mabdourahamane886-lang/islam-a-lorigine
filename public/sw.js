const CACHE="iao-public-v3";
const pages=new Set(["/application","/publications","/recherche","/","/coran","/hadiths","/tafsir","/fiqh","/sira","/apprentissage","/bibliotheque","/encyclopedie-savants","/nahwu","/tajwid","/apprentissage/huruf","/apprentissage/lecture","/apprentissage/sarf","/sciences-islamiques","/lieux-merveilles","/a-propos"]);
self.addEventListener("install",event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(["/offline.html","/logo-mark.svg"])))});
self.addEventListener("activate",event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("iao-public-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",event=>{
 const req=event.request; const url=new URL(req.url);
 if(req.method!=="GET"||url.origin!==self.location.origin||url.search||req.headers.has("authorization"))return;
 const path=url.pathname.replace(/\/$/,"")||"/";
 const nav=req.mode==="navigate"&&pages.has(path);
 const asset=url.pathname.startsWith("/_next/static/")||["/logo-mark.svg","/logo-islam-a-lorigine.svg"].includes(url.pathname);
 if(!nav&&!asset)return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const res=await fetch(req);if(res.ok&&!res.headers.get("cache-control")?.includes("no-store")&&!res.headers.get("cache-control")?.includes("private"))await cache.put(req,res.clone());return res}catch{const hit=await cache.match(req);if(hit)return hit;if(nav){const fallback=await cache.match("/offline.html");if(fallback)return fallback}return Response.error()}})());
});
