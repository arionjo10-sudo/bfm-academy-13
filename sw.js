/* BFM Academy service worker: keeps the app and opened lessons working with a weak or missing signal.
   Raise CACHE (for example bfm-academy-5.8) whenever you publish a new version so phones fetch the update. */
const CACHE='bfm-academy-5.8';
const SHELL=['./','index.html','manifest.webmanifest','css/styles.css','js/config.js','js/backend.js','js/courses.js','js/helpdesk-frame.js','js/app.js','img/logo-gold.png','img/favicon-64.png','img/apple-touch-icon.png','img/icon-192.png','img/icon-512.png'];
const EXTRA=['fonts.googleapis.com','fonts.gstatic.com','cdn.jsdelivr.net'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  const u=new URL(r.url);
  const same=u.origin===self.location.origin;
  if(!same&&EXTRA.indexOf(u.hostname)<0)return; /* sign-in and database calls always go straight to the network */
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put('index.html',cp));return res;}).catch(()=>caches.match('index.html').then(m=>m||caches.match('./'))));
    return;
  }
  if(same&&/\.(js|css)$/.test(u.pathname)){ /* code and styles: newest first, saved copy only when offline */
    e.respondWith(fetch(r).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));}return res;}).catch(()=>caches.match(r)));
    return;
  }
  e.respondWith(caches.match(r).then(hit=>{
    const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));}return res;}).catch(()=>hit);
    return hit||net;
  }));
});
