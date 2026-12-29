// Bump VERSION when you want already-open apps to show the "Update ready" button.
// Normal page changes reach people automatically the next time they open the app online.
const VERSION='1.0.0',CACHE='mcf-planner-'+VERSION;
const CORE=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('mcf-planner-')&&k!==CACHE).map(k=>caches.delete(k)))));
});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin===location.origin){
    // network first (so updates arrive), but fall back to the saved copy after 3 seconds or offline
    const net=fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res});
    const wait=new Promise((_,no)=>setTimeout(no,3000));
    e.respondWith(Promise.race([net,wait]).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||net)));
  }else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.open(CACHE).then(c=>c.match(r).then(m=>{
      const f=fetch(r).then(res=>{c.put(r,res.clone());return res}).catch(()=>m);
      return m||f;
    })));
  }
});
