// Lưu app vào máy để chạy không cần mạng. Có mạng thì luôn mở bản mới nhất.
const O='cham-ocr-1', C='cham-phieu-v7', F=['./','index.html','omr.js?v=6','xlsx.js','exceljs.js','ten.js?v=7','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const old=(await caches.keys()).filter(x=>x.startsWith('cham-phieu-')&&x!==C); await Promise.all(old.map(x=>caches.delete(x))); await self.clients.claim();
  // trang đang mở là bản cũ thì tải lại ngay
  // (không được chờ ở đây: trang tải lại phải đợi bước này xong, chờ nhau là treo)
  if(old.length) self.clients.matchAll({type:'window'}).then(L=>L.forEach(c=>{ if(c.url.startsWith(self.registration.scope)) c.navigate(c.url).catch(()=>{}); }))
})()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async()=>{
    const c=await caches.open(C);
    if(e.request.mode==='navigate'){
      const net=fetch(e.request,{cache:'no-cache'}).then(r=>{ if(r.ok) c.put('./',r.clone()); return r; }), hit=await c.match('./');
      if(!hit) return net;
      return Promise.race([net.catch(()=>hit),new Promise(r=>setTimeout(()=>r(hit),2500))]).then(r=>r.ok?r:hit);
    }
    // bộ đọc chữ (khoảng 9 MB) giữ riêng, không tải lại mỗi khi app lên bản mới
    if(e.request.url.includes('/ocr/')){ const oc=await caches.open(O), h=await oc.match(e.request); if(h) return h; const r=await fetch(e.request); if(r.ok) await oc.put(e.request,r.clone()); return r; }
    const hit=await c.match(e.request); if(hit) return hit;
    const r=await fetch(e.request); if(r.ok) c.put(e.request,r.clone()); return r;
  })());
});
