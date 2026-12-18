const id='hermit-live-1268886c675000',assets=["account.js", "attic.webp", "audio/fire.wav.mp3", "audio/p.ogg.mp3", "audio/piano.mp3", "audio/rain.mp3", "audio/train.mp3", "base.css", "boot.js", "cabinets.js", "chat.js", "club.css", "club12.js", "config.js", "desk.js", "documents12.js", "fall95.webp", "fallDay.webp", "fallNight.webp", "fire.mp3", "i18n.js", "icon.png", "icon192.png", "index.html", "lantern.mp3", "library.js", "loft.js", "manifest.webmanifest", "meeting12.js", "members.js", "morning.webp", "motion.js", "radio.js", "reading.js", "reading12.css", "refine.css", "room.css", "room.webp", "routes.js", "salon.js", "season.js", "shell.js", "space.js", "spring95.webp", "springDay.webp", "springNight.webp", "still.js", "studio.js", "study.js", "summer95.webp", "summerDay.webp", "summerNight.webp", "sync.js", "thread.js", "timer.js", "tracks.js", "vault.js", "vendor/marked.min.js", "vendor/purify.min.js", "vendor/qrcode.js", "vendor/supabase.js", "vendor/zip.js", "views/coast.webp", "views/forest.webp", "views/train.webp", "village.css", "village.webp", "voice.js", "winter95.webp", "winterDay.webp", "winterNight.webp", "world.js", "writing.js"];
const urls=new Set(assets.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(id).then(c=>c.addAll(assets))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('hermit-live-')&&k!==id).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{
 const r=e.request,url=r.url===self.registration.scope?new URL('index.html',r.url).href:r.url;
 if(r.method!=='GET'||!urls.has(url))return;
 e.respondWith(caches.open(id).then(async cache=>{
 const hit=await cache.match(url);if(!hit)return fetch(r);
 const range=r.headers.get('range')?.match(/^bytes=(\d+)-(\d*)$/);
 if(!range)return hit;
 const blob=await hit.blob(),start=+range[1],end=Math.min(blob.size-1,range[2]?+range[2]:blob.size-1);
 if(start>end)return new Response(null,{status:416});
 return new Response(blob.slice(start,end+1),{status:206,headers:{'Content-Type':blob.type,'Accept-Ranges':'bytes','Content-Length':String(end-start+1),'Content-Range':'bytes '+start+'-'+end+'/'+blob.size}})
 }))
});
