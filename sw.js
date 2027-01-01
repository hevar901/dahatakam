const C='dahatakam-v4';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'])));self.skipWaiting()});
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.all(['app','auth','firestore','messaging'].map(n=>{const u='https://www.gstatic.com/firebasejs/13.5.1/firebase-'+n+'-compat.js';return fetch(u,{mode:'no-cors'}).then(r=>c.put(u,r)).catch(()=>{})})))));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// network first, cached copy when offline
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.pathname.startsWith('/__/')||![location.hostname,'www.gstatic.com','fonts.googleapis.com','fonts.gstatic.com'].includes(u.hostname))return;e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request)))});
// daily reminder sent from the Firebase console
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}const n=d.notification||d.data||{};
e.waitUntil(self.registration.showNotification(n.title||'داهاتەکەم',{body:n.body||'ئایا ئەمڕۆ خەرجی و داهاتەکانت تۆمار کردووە؟',icon:'icon-192.png',dir:'rtl',lang:'ckb',tag:'daily'}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const w=l.find(c=>c.url.startsWith(self.registration.scope));return w?w.focus():clients.openWindow(self.registration.scope)}))});
