// 도쿄 3박 4일 혼자 여행 앱 (100만 원 샘플 코스) — 오프라인용. 같은 폴더 파일은 네트워크 우선·실패하면 저장본, 지도 조각은 본 것만 저장
const C='trip-tyo-public-a3095684',FILES=['./','./index.html','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('trip-tyo-public-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);
 if(u.origin===location.origin&&u.pathname.startsWith(new URL('./',self.registration.scope).pathname)){e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))));return}
 if(u.hostname.endsWith('tile.openstreetmap.org')){e.respondWith(caches.open('osm-tiles').then(c=>c.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{c.put(e.request,r.clone());return r}))))}
});
