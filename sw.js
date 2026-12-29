/* Guarda o jogo no celular para abrir sem internet. Com internet, busca sempre a versão mais nova. */
const NOME='ana-jansen-1',FORA=['https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js'];
const MEUS=["./","manifest.webmanifest","icone-192.png","icone-512.png","pedro.js","pessoa.js","pedro3d.js","pedro2.js","retratos.js","fotos.js","maos.js","papeis.js","mundo.js","capricho.js","molhado.js","sala.js","falas.js","musica.js","menu.js","jornal.js","camera.js","jogo.js"];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(NOME).then(c=>Promise.all([c.addAll(MEUS),...FORA.map(u=>c.add(new Request(u,{mode:'cors'})))])))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('ana-jansen-')&&n!==NOME).map(n=>caches.delete(n)))).then(()=>clients.claim())));
const guarda=(q,r)=>{if(r&&(r.ok||r.type==='opaque')){const c=r.clone();return caches.open(NOME).then(k=>k.put(q,c)).catch(()=>{}).then(()=>r)}return r};
addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
 if(u.origin===location.origin){e.respondWith(fetch(q,{cache:'no-cache'}).then(r=>{const c=r.ok&&r.clone();if(c)e.waitUntil(caches.open(NOME).then(k=>k.put(q,c)));return r}).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||(q.mode==='navigate'?caches.match('./'):Response.error()))));return}
 if(/(^|\.)(jsdelivr\.net|googleapis\.com|gstatic\.com)$/.test(u.hostname))e.respondWith(caches.match(q).then(r=>r||fetch(q).then(x=>guarda(q,x))))});
