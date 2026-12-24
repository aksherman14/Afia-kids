import re,os,time,shutil,json,glob
src=open('/home/claude/llc/index.html').read()
D='/home/claude/afia-kids'
V=time.strftime('%Y%m%d-%H%M%S')
h=src
h=h.replace('<link rel="preconnect" href="https://fonts.googleapis.com">\n','')
h=re.sub(r'<link rel="stylesheet" href="https://fonts.googleapis.com[^"]*">','<link rel="stylesheet" href="fonts.css">',h)
h=h.replace('<meta name="viewport" content="width=device-width,initial-scale=1">','<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-status-bar-style" content="default">\n<meta name="apple-mobile-web-app-title" content="AFIA Kids">\n<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="icons/icon-180.png">\n<link rel="icon" href="icons/icon-32.png">')
h=h.replace('</style>\n</head>','.top{padding-top:max(10px,env(safe-area-inset-top))}\n.upd{position:fixed;left:50%;bottom:calc(max(12px,env(safe-area-inset-bottom)) + 80px);transform:translateX(-50%);z-index:95;display:flex;gap:10px;align-items:center;background:var(--pri);color:var(--onpri);padding:10px 12px 10px 16px;border-radius:18px;box-shadow:0 10px 30px rgb(0 0 0/.25);font-weight:800}.upd button{background:var(--onpri);color:var(--pri);border:0;border-radius:12px;min-height:40px;padding:0 14px;font-weight:900}\n</style>\n</head>',1)
sw_reg="""<script>window.APPV="V_PLACEHOLDER";
(function(){if(!('serviceWorker'in navigator))return;let reloading=false;
navigator.serviceWorker.addEventListener('controllerchange',()=>{if(reloading)return;reloading=true;location.reload()});
function banner(w){if(document.querySelector('.upd'))return;const d=document.createElement('div');d.className='upd';d.innerHTML='New version ready <button>Update</button>';d.querySelector('button').onclick=()=>{w.postMessage('skip');d.remove()};document.body.appendChild(d)}
navigator.serviceWorker.register('sw.js').then(reg=>{if(reg.waiting&&navigator.serviceWorker.controller)banner(reg.waiting);
 reg.addEventListener('updatefound',()=>{const nw=reg.installing;nw&&nw.addEventListener('statechange',()=>{if(nw.state==='installed'&&navigator.serviceWorker.controller)banner(nw)})});
 const chk=()=>{if(navigator.onLine)reg.update().catch(()=>{})};document.addEventListener('visibilitychange',()=>{if(!document.hidden)chk()});setInterval(chk,30*60*1000)}).catch(()=>{});})();
</script></body></html>"""
assert h.endswith('</body></html>\n') or h.endswith('</body></html>')
h=h.rstrip()
h=h[:-len('</body></html>')]+sw_reg.replace('V_PLACEHOLDER',V)+'\n'
os.makedirs(D,exist_ok=True)
open(f'{D}/index.html','w').write(h)
for f in ['fonts.css']: shutil.copy(f'/home/claude/dist/{f}',f'{D}/{f}')
for sub in ['fonts','icons']:
    os.makedirs(f'{D}/{sub}',exist_ok=True)
    for f in glob.glob(f'/home/claude/dist/{sub}/*'): shutil.copy(f,f'{D}/{sub}/')
# bundled media: voice clips and artwork (kept in a long-lived cache so app updates don't re-download them)
for sub,src in [('audio','/home/claude/voice/out'),('art','/home/claude/art/out'),('art-signs','/home/claude/art/signs')]:
    os.makedirs(f'{D}/{sub}',exist_ok=True)
    for f in glob.glob(f'{src}/*'): shutil.copy(f,f'{D}/{sub}/')
# pictures first: offline play needs the art before the 16,000+ voice clips (FX-01, release QA NEW-01)
media=[sub+'/'+os.path.basename(f) for sub in ['art','art-signs','audio'] for f in sorted(glob.glob(f'{D}/{sub}/*'))]
man={"name":"AFIA Kids","short_name":"AFIA Kids","description":"Ad-free learning, Quran and games for Muslim families.","start_url":"./","scope":"./","display":"standalone","orientation":"any","background_color":"#F8F5EE","theme_color":"#F8F5EE",
 "icons":[{"src":"icons/icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icons/icon-512.png","sizes":"512x512","type":"image/png"},{"src":"icons/icon-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]}
open(f'{D}/manifest.webmanifest','w').write(json.dumps(man,indent=1))
pre=['./','index.html','parents.html','fonts.css','manifest.webmanifest','parents.webmanifest']+(['m100.json'] if os.path.exists(f'{D}/m100.json') else [])+['fonts/'+os.path.basename(f) for f in glob.glob(f'{D}/fonts/*')]+['icons/'+os.path.basename(f) for f in glob.glob(f'{D}/icons/*') if '1024' not in f]
sw=f"""// Little Language Club — offline service worker. Version {V}
const V='llc-{V}';const PRE={json.dumps(pre)};const MEDIA={json.dumps(media)};
self.addEventListener('install',e=>{{e.waitUntil(caches.open(V).then(c=>c.addAll(PRE)))}});
self.addEventListener('message',e=>{{if(e.data==='skip')self.skipWaiting()}});
self.addEventListener('activate',e=>{{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('llc-')&&k!==V&&k!=='llc-quran-audio'&&k!=='llc-quran-text'&&k!=='llc-media').map(k=>caches.delete(k)))).then(()=>{{fillMedia().catch(()=>{{}});return self.clients.claim()}}))}});// media fill runs in the background: activation (and the first page load) must not wait for every clip
async function fillMedia(){{const c=await caches.open('llc-media');const have=new Set((await c.keys()).map(r=>new URL(r.url).pathname.split('/').slice(-2).join('/')));for(const m of MEDIA){{if(have.has(m))continue;try{{const r=await fetch(m);if(r.ok)await c.put(m,r)}}catch(e){{}}}}}}
self.addEventListener('fetch',e=>{{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(u.hostname==='cdn.islamic.network'){{e.respondWith(caches.open('llc-quran-audio').then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(res=>{{if(res.ok)c.put(e.request,res.clone());return res}}))));return}}
 if(u.hostname==='api.alquran.cloud'){{e.respondWith(fetch(e.request).then(res=>{{const cl=res.clone();caches.open('llc-quran-text').then(c=>c.put(e.request,cl));return res}}).catch(()=>caches.match(e.request)));return}}
 if(u.origin!==location.origin)return;
 if(/[/](audio|art|art-bands)[/]/.test(u.pathname)){{e.respondWith(caches.open('llc-media').then(c=>c.match(e.request,{{ignoreSearch:true}}).then(r=>r||fetch(e.request).then(res=>{{if(res.ok)c.put(e.request,res.clone());return res}}))));return}}
 if(e.request.mode==='navigate'){{e.respondWith(caches.match(/parents(\\.html)?$/.test(u.pathname)?'parents.html':'index.html').then(r=>r||fetch(e.request)));return}}
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))}});
"""
open(f'{D}/sw.js','w').write(sw)
open(f'{D}/.nojekyll','w').write('')
print('built',V,len(h)//1024,'KB')
