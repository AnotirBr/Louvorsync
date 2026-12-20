// LouvorSync service worker — funciona offline
const V='louvorsync-v6',SHELL=['./','index.html','css/app.css','js/app.js','js/firebase.js','manifest.json','logo.jpg','icon-32.png','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!=V&&k!=V+'-rt').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET')return;
 if(r.mode=='navigate'||(u.origin==location.origin&&/\.(html|js|css)$/.test(u.pathname)&&!u.pathname.endsWith('sw.js'))){const nav=r.mode=='navigate',key=nav?'index.html':u.pathname.replace(/^.*?\/(css|js)\//,'$1/');e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(key,c))}return res}).catch(()=>caches.match(key).then(h=>h||caches.match(r))));return}
 const cacheable=u.origin==location.origin||/fonts\.(googleapis|gstatic)\.com|i\.ytimg\.com|www\.gstatic\.com|images\.unsplash\.com/.test(u.host);if(!cacheable)return;
 e.respondWith(caches.match(r).then(hit=>{const net=fetch(r).then(res=>{if(res.ok||res.type=='opaque'){const c=res.clone();caches.open(V+'-rt').then(x=>x.put(r,c))}return res}).catch(()=>hit);return hit||net}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(ws=>{for(const w of ws)if('focus' in w)return w.focus();return clients.openWindow('./')}))});
