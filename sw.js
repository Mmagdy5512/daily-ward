const SHELL='ward-shell-v11', AUDIO='ward-audio-v10';
const PRECACHE=["./", "./434OMF4L.woff2", "./BR2OBQWI.woff2", "./Z55ER44I.woff2", "./icon-180.png", "./icon-192.png", "./icon-512.png", "./index.html", "./kit-GT-America-Standard-Bold.woff2", "./kit-GT-America-Standard-Medium.woff2", "./kit-GT-America-Standard-Regular.woff2", "./kit-SeasonMix-Medium.woff2", "./kit-SeasonMix-Regular.woff2", "./kit-aime-300.woff2", "./kit-aime-400.woff2", "./kit-aime-700.woff2", "./kit-aime-800.woff2", "./kit-melange-grotesk-350.woff2", "./kit-melange-grotesk-400.woff2", "./kit-melange-grotesk-500.woff2", "./kit-melange-grotesk-600.woff2", "./main.css", "./4-main.js", "./2-ward-tracking-d80f9b8.js", "./manifest.webmanifest"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(SHELL).then(c=>Promise.all(PRECACHE.map(u=>c.add(new Request(u,{cache:'reload'}))))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==SHELL&&k!==AUDIO).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  if(u.origin===location.origin){
    e.respondWith(fetch(e.request).then(res=>{const cp=res.clone();caches.open(SHELL).then(c=>c.put(e.request,cp));return res;}).catch(()=>caches.match(e.request)));
  } else if(u.hostname==='everyayah.com'){
    e.respondWith(caches.open(AUDIO).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok)c.put(e.request,res.clone());return res;}))));
  }
});
