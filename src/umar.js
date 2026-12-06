// ================= UMAR'S JOURNEY — platformer, 99 levels =================
// IBRAHIM'S JOURNEY — a fictional boy named Ibrahim. No enemies are hurt:
// run, jump, ride flying carpets, dodge rolling barrels and thorns, collect dates and the three golden stars, reach the gate.
const UIMG={};function uimg(n){let i=UIMG[n];if(!i){i=UIMG[n]=new Image();i.src='art/'+n+'.webp'}return i.complete&&i.naturalWidth?i:null}
const UW=[
 {n:'Oasis Gardens',from:1,to:16,sky:['#9FD3E6','#F4E9D2'],sun:'#FFE6A3',far:'#B9C9B4',mid:'#7FA27A',top:'#7DAF5E',fill:'#C9A56E',fill2:'#B48E58',plat:'#D9B87A',acc:'#2E7D6B',night:false,style:'oasis'},
 {n:'Old City Rooftops',from:17,to:33,sky:['#F2B279','#F8E3C6'],sun:'#FFD08A',far:'#D7A982',mid:'#B98563',top:'#E9D8B6',fill:'#D3B48A',fill2:'#BE9B6E',plat:'#E8CFA2',acc:'#B5543A',night:false,style:'city'},
 {n:'Golden Dunes',from:34,to:50,sky:['#F6C77E','#FBEFD8'],sun:'#FFF1B8',far:'#E9C48A',mid:'#D9A866',top:'#F0CF8C',fill:'#DDB06C',fill2:'#C99A55',plat:'#B98B57',acc:'#8A5A12',night:false,style:'dunes'},
 {n:'Night Bazaar',from:51,to:66,sky:['#1C2340','#43406B'],sun:'#F4EBD0',far:'#2C3156',mid:'#3B3E68',top:'#8C6B9E',fill:'#4D4472',fill2:'#43395F',plat:'#A47FB2',acc:'#E8B04A',night:true,style:'bazaar'},
 {n:'Mountain Fort',from:67,to:83,sky:['#7FA3C2','#DCE6EC'],sun:'#FFFFFF',far:'#8FA2B3',mid:'#6E8296',top:'#A7B3A0',fill:'#8A8F86',fill2:'#777C73',plat:'#B7A27E',acc:'#B0413E',night:false,style:'fort'},
 {n:'Sky City',from:84,to:99,sky:['#5B7BD6','#C9D8F7'],sun:'#FFF6D8',far:'#93A9E3',mid:'#6F87C9',top:'#E7EEF9',fill:'#B9C6E2',fill2:'#A7B6D8',plat:'#9FE3E0',acc:'#13A3A0',night:false,style:'sky'}];
const worldOf=l=>UW.find(w=>l>=w.from&&l<=w.to);
const UWORDS=[['tree','water','flower','bird','fish','duck','grapes','apple'],['house','book','tea','bread','cat','pencil'],['camel','sun','star','horse','water'],['tea','bread','grapes','apple','star','book'],['horse','dog','bird','sun','tree'],['car','book','pencil','star','house']];
const UFACTS=[['An oasis is a green place in the desert where water comes up from under the ground.','Date palms can live for more than 100 years and give dates every year.','Al-Ahsa in Saudi Arabia is one of the biggest oases in the world, with millions of palm trees.'],
 ['Fez in Morocco has one of the largest car-free old cities in the world.','Bukhara’s old city has buildings more than 1,000 years old, like the Samanid Mausoleum.','In many old desert cities, families used flat roofs to dry fruit and to sleep on hot nights.'],
 ['The Rub‘ al Khali, the Empty Quarter, is the largest continuous sand desert in the world.','Camels can go for days without drinking water.','Some sand dunes “sing” — they hum when sand slides down them.'],
 ['The Grand Bazaar in Istanbul is one of the oldest and largest covered markets in the world.','Tashkent’s Chorsu Bazaar sits under a huge blue dome.','Spices like cinnamon and saffron travelled along the Silk Road through busy bazaars.'],
 ['The Citadel of Aleppo is one of the oldest and largest castles in the world.','The Ark of Bukhara was a fortress-city with its own palaces and mosque.','Forts were often built on hills so guards could see far away.'],
 ['The Burj Khalifa in Dubai has been the world’s tallest building since 2010.','The Museum of Islamic Art in Doha was designed by I. M. Pei, inspired by old Islamic buildings.','Modern towers use special glass that reflects the hot desert sun.']];
function levelWord(L,lang){const R=mulberry(L*131+7),wi=UW.indexOf(worldOf(L));const en=UWORDS[wi][Math.floor(R()*UWORDS[wi].length)];const v=VOCAB.find(x=>x.en===en);const w=v[lang]||v.en;
 const t=[];if(lang==='uz'){for(let i=0;i<w.length;){const d=UZ_DIGRAPHS.find(x=>w.startsWith(x,i));if(d){t.push(d);i+=d.length}else{t.push(w[i]);i++}}}else t.push(...Array.from(w));return{v,word:w,toks:t,lang,fact:UFACTS[wi][L%3]}}
const TS=30,ROWS=11;
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// ---------- level generator ----------
function genLevelSeed(L,toks,K){
 const R=mulberry(L*7919+13+K*104729),ri=(a,b)=>a+Math.floor(R()*(b-a+1)),pk=a=>a[Math.floor(R()*a.length)];
 const W=worldOf(L),ch=UW.indexOf(W),d=(L-1)/98;
 const cols=[],ents={movers:[],barrels:[],springs:[],dates:[],stars:[],crumbles:[],letters:[],lamp:null,links:[]};
 let x=0,h=8;const col=(len,top,type=1)=>{for(let i=0;i<len;i++){const c=Array(ROWS).fill(0);if(top!=null)for(let y=top;y<ROWS;y++)c[y]=type;cols[x+i]=c}x+=len};
 const pit=len=>{for(let i=0;i<len;i++)cols[x+i]=Array(ROWS).fill(0);x+=len};
 const dateRow=(x0,len,row)=>{for(let i=0;i<len;i++)ents.dates.push({x:(x0+i)*TS+TS/2,y:row*TS+TS/2})};
 const dateArc=(x0,x1,row)=>{const n=Math.max(2,x1-x0);for(let i=0;i<=n;i++){const t=i/n;ents.dates.push({x:(x0+(x1-x0)*t)*TS+TS/2,y:(row-1.6*Math.sin(Math.PI*t))*TS})}};
 col(7,h);dateRow(3,3,h-1);
 const pool=[['flat',0],['step',0],['gap',0],['islands',0],['spikes',1],['spring',1],['carpet',2],['barrel',2],['crumble',3],['lift',3]].filter(s=>s[1]<=ch);
 const nSeg=7+Math.floor(L*.27);let last='';const starSegs=new Set();while(starSegs.size<3)starSegs.add(ri(1,nSeg-1));
 let cp=null;
 for(let s=0;s<nSeg;s++){
  let kind=pk(pool)[0];if(kind===last&&R()<.6)kind=pk(pool)[0];last=kind;
  // newest mechanic of this world shows up more
  if(R()<.25&&ch>0)kind=pool.filter(p=>p[1]===ch).map(p=>p[0])[0]||kind;
  const star=starSegs.has(s);const x0=x;
  if(kind==='flat'){const n=ri(3,6);col(n,h);dateRow(x0+1,n-2,h-1)}
  else if(kind==='step'){const nh=Math.max(4,Math.min(9,h+pk([-2,-1,1,2])));const n=ri(3,5);h=nh;col(n,h);dateRow(x0,2,h-1)}
  else if(kind==='gap'){const w=Math.min(3,1+Math.floor(R()*(1+d*2.6)));pit(w);const n=ri(2,4);col(n,h);dateArc(x0-.5,x0+w+.5,h-1)}
  else if(kind==='islands'){const k=ri(1,1+Math.floor(d*3));let ph=h;pit(1);for(let i=0;i<k;i++){ph=Math.max(4,Math.min(9,ph+pk([-1,0,0,1])));const pw=Math.max(1,ri(2,3)-(d>.6&&R()<.4?1:0));for(let j=0;j<pw;j++){const c=Array(ROWS).fill(0);c[ph]=2;cols[x+j]=c}dateRow(x,pw,ph-1);x+=pw;pit(ri(1,Math.min(3,1+Math.floor(d*3))))}h=Math.max(4,Math.min(9,ph+pk([0,1])));col(ri(2,3),h)}
  else if(kind==='spikes'){const n=ri(6,8);col(n,h);const k=Math.min(3,1+Math.floor(R()*(1+d*2.2)));const at=x0+2;for(let i=0;i<k;i++)cols[at+i][h-1]=3;dateArc(at-1,at+k,h-1)}
  else if(kind==='spring'){col(3,h);ents.springs.push({x:(x0+1)*TS,y:h*TS});const up=Math.min(h-3,ri(3,4));h=h-up;col(ri(3,4),h);dateRow(x0+1,1,h-2)}
  else if(kind==='carpet'){const w=ri(5,Math.round(6+d*4));const y=h;ents.links.push([[x0-1,h],[x0+w,h]]);pit(w);ents.movers.push({kind:'carpet',x:(x0)*TS+2,y:y*TS,w:TS*2.6,h:12,ax:x0*TS+2,bx:(x0+w)*TS-TS*2.6-2,ay:y*TS,by:y*TS,sp:50,t:R()*6});col(ri(2,3),h);dateRow(x0+1,w-2,h-2)}
  else if(kind==='barrel'){const n=ri(9,12);col(n,h);ents.barrels.push({x:(x0+n-2)*TS,y:h*TS-11,r:11,vx:-62,min:(x0+1)*TS,max:(x0+n-1)*TS,rot:0});dateRow(x0+2,n-4,h-3)}
  else if(kind==='crumble'){const w=ri(4,Math.round(5+d*3));for(let i=0;i<w;i++){const c=Array(ROWS).fill(0);c[h]=4;cols[x+i]=c;ents.crumbles.push({tx:x+i,ty:h,t:-1,gone:0})}x+=w;col(ri(2,3),h);dateRow(x0,w,h-1)}
  else if(kind==='lift'){col(2,h);const up=Math.min(h-3,ri(3,5));const lx=x;ents.links.push([[lx-1,h],[lx+2,h-up]]);pit(2);ents.movers.push({kind:'lift',x:lx*TS+4,y:h*TS,w:TS*2-8,h:12,ax:lx*TS+4,bx:lx*TS+4,ay:(h-up)*TS,by:h*TS,sp:44,t:R()*6});h=h-up;col(ri(3,4),h);dateRow(lx+2,2,h-1)}
  if(star){const sx=x0+Math.max(1,Math.floor((x-x0)/2));let top=ROWS;for(let y=0;y<ROWS;y++)if(cols[sx]&&cols[sx][y]){top=y;break}ents.stars.push({x:sx*TS+TS/2,y:Math.max(1.2,Math.min(top,h)-2.6)*TS,got:false})}
  if(!cp&&L>=8&&s===Math.floor(nSeg/2)){col(3,h);cp={x:(x-2)*TS,y:h*TS,on:false}}
  if(s===Math.max(1,Math.floor(nSeg/3))&&!ents.lamp){
   col(2,h);const steps=Math.max(1,Math.min(3,Math.floor((h-3)/2)));let ph=h;const px=x;col(6,h);for(let k=1;k<=steps;k++){ph=h-2*k;const c0=px+(k-1)*2;for(let j=0;j<2;j++)cols[c0+j][ph]=2}
   ents.lamp={x:(px+(steps-1)*2+1)*TS,y:(ph-1.7)*TS,got:false}}
 }
 col(4,h);const gate={x:(x-2)*TS,y:h*TS};col(6,h);
 if(toks.length){const ds=ents.dates;const n=toks.length;for(let i=0;i<n;i++){const k=Math.floor((i+.5)*ds.length/n);const d=ds[k];if(d){ents.letters.push({x:d.x,y:d.y,ch:toks[i],i,got:false});d.skip=true}}ents.dates=ds.filter(d=>!d.skip)}
 // backdrop features
 return{L,W,cols,len:x,ents,cp,gate,start:{x:2*TS,y:6*TS}};
}
// Every level is checked against Ibrahim's real jump physics; a level that can't be finished is rebuilt.
function levelOK(lv){const C=lv.cols,N=lv.len;const solid=(x,y)=>{const c=C[x];return c&&(c[y]===1||c[y]===2||c[y]===4)};const spike=(x,y)=>C[x]&&C[x][y]===3;
 const nodes=new Map();for(let x=0;x<N;x++)for(let y=1;y<ROWS;y++)if(solid(x,y)&&!solid(x,y-1)&&!spike(x,y-1)&&!(y>1&&solid(x,y-2)&&false))nodes.set(x+','+y,[x,y]);
 const springs=new Set(lv.ents.springs.map(s=>Math.round(s.x/TS)));
 const reach=(dy,boost)=>{const v=600*(boost?1.42:1),g=1650,peak=v*v/2/g;const rise=dy*TS;if(rise>peak-6)return -1;const t=v/g+Math.sqrt(2*(peak-rise)/g);return Math.floor((150*t+8)/TS)};
 const key=(x,y)=>x+','+y;const adj=(a)=>{const[x,y]=a,out=[];for(const[k,b]of nodes){const dx=Math.abs(b[0]-x),dy=y-b[1];if(dx===0)continue;if(dx===1&&dy<=0){out.push(k);continue}const g=reach(dy,springs.has(x));if(g>=0&&dx-1<=g){const lo=Math.min(x,b[0]),hi=Math.max(x,b[0]),top=Math.min(y,b[1]);let clear=true;for(let cx=lo+1;cx<hi&&clear;cx++)for(let cy=Math.max(0,top-3);cy<top;cy++)if(solid(cx,cy)){clear=false;break}if(clear)out.push(k)}}
  for(const[p,q]of lv.ents.links){if(p[0]===x&&p[1]===y)out.push(key(q[0],q[1]));if(q[0]===x&&q[1]===y)out.push(key(p[0],p[1]))}return out};
 let sy=1;while(sy<ROWS&&!solid(2,sy))sy++;const start=key(2,sy);if(!nodes.has(start))return false;
 const gx=Math.round(lv.gate.x/TS),gy=Math.round(lv.gate.y/TS);const goal=key(gx,gy);
 const seen=new Set([start]),q=[start];while(q.length){const k=q.shift();if(k===goal)return true;const a=nodes.get(k);if(!a)continue;for(const n of adj(a))if(!seen.has(n)&&nodes.has(n)){seen.add(n);q.push(n)}}return false}
function genLevel(L,toks=[]){let lv;for(let K=0;K<40;K++){lv=genLevelSeed(L,toks,K);if(levelOK(lv)){lv.K=K;return lv}}lv.K=-1;return lv}
// ---------- pre-rendered tile art ----------
const TILE_CACHE={};
function tileArt(W){if(TILE_CACHE[W.n])return TILE_CACHE[W.n];const mk=(fn)=>{const c=document.createElement('canvas');c.width=c.height=TS*2;const g=c.getContext('2d');g.scale(2,2);fn(g);return c};
 const star8=(g,cx,cy,r,col)=>{g.save();g.translate(cx,cy);g.fillStyle=col;for(let k=0;k<2;k++){g.save();g.rotate(k*Math.PI/4);g.fillRect(-r*.7,-r*.7,r*1.4,r*1.4);g.restore()}g.restore()};
 const fill=mk(g=>{g.fillStyle=W.fill;g.fillRect(0,0,TS,TS);star8(g,TS/2,TS/2,7,W.fill2);g.fillStyle=W.fill;g.beginPath();g.arc(TS/2,TS/2,3,0,7);g.fill();g.fillStyle='rgba(0,0,0,.06)';g.fillRect(0,TS-2,TS,2);g.fillRect(TS-2,0,2,TS)});
 const top=mk(g=>{g.drawImage(fill,0,0,TS,TS);const gr=g.createLinearGradient(0,0,0,9);gr.addColorStop(0,W.top);gr.addColorStop(1,W.top);g.fillStyle=gr;g.fillRect(0,0,TS,8);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(0,0,TS,2);g.fillStyle='rgba(0,0,0,.12)';g.fillRect(0,8,TS,2);
  if(W.style==='oasis'){g.fillStyle='#6A9B4E';for(let i=0;i<5;i++){g.beginPath();g.moveTo(i*7+1,1);g.lineTo(i*7+3,-3);g.lineTo(i*7+5,1);g.fill()}}});
 const plat=mk(g=>{const gr=g.createLinearGradient(0,0,0,TS*.55);gr.addColorStop(0,W.plat);gr.addColorStop(1,W.fill2);g.fillStyle=gr;g.beginPath();g.roundRect?g.roundRect(0,2,TS,TS*.5,4):g.rect(0,2,TS,TS*.5);g.fill();g.fillStyle=W.acc;g.fillRect(0,TS*.5-2,TS,3);star8(g,TS/2,TS*.27,4,'rgba(255,255,255,.35)')});
 const crum=mk(g=>{g.drawImage(plat,0,0,TS,TS);g.strokeStyle='rgba(60,30,10,.55)';g.lineWidth=1.3;g.beginPath();g.moveTo(6,4);g.lineTo(11,10);g.lineTo(8,15);g.moveTo(20,3);g.lineTo(17,9);g.lineTo(23,14);g.stroke()});
 return TILE_CACHE[W.n]={fill,top,plat,crum}}
// ---------- the game ----------
AG('umar',{noLevel:true,title:'Ibrahim’s Journey',desc:'Run and jump through 99 levels of gardens, rooftops, dunes, bazaars, forts and a sky city.',run(ctx){
 const p=ctx.p;p.umar=p.umar||{best:{},unlocked:1};const U=p.umar;if(U.hearts==null){U.hearts=5;U.next=null;U.k=0}
 const HDELAY=[30,60,180,300,600];
 const tickHearts=()=>{const now=Date.now();let ch=false;while(U.hearts<5&&U.next&&now>=U.next){U.hearts++;U.k++;ch=true;U.next=U.hearts<5?U.next+HDELAY[Math.min(U.k,4)]*1000:null}if(U.hearts>=5){U.next=null;U.k=0}if(U.hearts<5&&!U.next){U.next=now+HDELAY[Math.min(U.k,4)]*1000;ch=true}if(ch)save();return U.hearts};
 const loseHeart=()=>{tickHearts();U.hearts=Math.max(0,U.hearts-1);if(!U.next)U.next=Date.now()+HDELAY[Math.min(U.k,4)]*1000;save()};
 const gainHeart=()=>{U.hearts=Math.min(5,U.hearts+1);if(U.hearts>=5){U.next=null;U.k=0}save()};
 const mmss=ms=>{const t=Math.max(0,Math.ceil(ms/1000));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
 const heartsHTML=()=>{tickHearts();return `<span class="uhearts" aria-label="${U.hearts} of 5 hearts">${'<b class="hf">♥</b>'.repeat(U.hearts)}${'<b class="he">♥</b>'.repeat(5-U.hearts)}</span>${U.hearts<5&&U.next?` <span class="small muted" data-hcd>next heart in ${mmss(U.next-Date.now())}</span>`:''}`};
 const hIv=setInterval(()=>{if(!ctx.el.isConnected)return clearInterval(hIv);const before=U.hearts;tickHearts();$$('[data-hcd]',ctx.el).forEach(e=>e.textContent=U.hearts<5&&U.next?'next heart in '+mmss(U.next-Date.now()):'');if(U.hearts!==before){$$('.uhw',ctx.el).forEach(e=>e.innerHTML=heartsHTML());const hh=$('#uhh',ctx.el);if(hh)hh.textContent='♥ '+U.hearts;const oc=$('#ocont',ctx.el);if(oc&&U.hearts>0)oc.disabled=false}},1000);
 css('ucss',`.umap .wld{margin:18px 0 8px;display:flex;align-items:center;gap:10px}.umap .wld i{width:14px;height:14px;border-radius:4px;flex:none}
 .ugrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(54px,1fr));gap:8px}.ulv{aspect-ratio:1;border-radius:14px;border:0;font-weight:900;font-size:17px;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;box-shadow:0 3px 0 rgb(0 0 0/.18)}
 .ulv small{font-size:9px;letter-spacing:1px;color:#FFE08A}.ulv.lock{opacity:.35}.ulv.cur{outline:3px solid var(--brass);outline-offset:2px}
 .uwrap{position:relative;user-select:none;-webkit-user-select:none;touch-action:none}.uwrap canvas{display:block;width:100%;border-radius:18px;background:#9FD3E6}
 .uctl{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:10px}.uctl .pad{display:flex;gap:10px}
 .ub{width:76px;height:68px;border-radius:20px;border:0;background:var(--pri);color:var(--onpri);font-size:28px;font-weight:900;box-shadow:0 4px 0 rgb(0 0 0/.25);touch-action:none}.ub:active,.ub.on{transform:translateY(3px);box-shadow:0 1px 0 rgb(0 0 0/.25)}
 .ub.jump{width:96px;background:var(--brass);color:#fff}
 .uhud{position:absolute;top:8px;left:8px;right:8px;display:flex;gap:6px;justify-content:space-between;pointer-events:none}.uhud span{background:rgb(20 24 30/.55);color:#fff;font-weight:800;font-size:13px;padding:5px 10px;border-radius:14px;backdrop-filter:blur(4px)}
 .uov{position:fixed;inset:0;display:grid;place-items:center;background:rgb(20 24 30/.55);z-index:400;padding:16px;overflow:auto}.uov .winbox{margin:auto;max-height:calc(100vh - 32px);overflow:auto}
 .ux,.urot{display:none}
 .uhearts{font-size:20px;letter-spacing:2px}.uhearts .hf{color:#D9534F}.uhearts .he{color:var(--line)}
 .uword{position:absolute;top:40px;left:8px;display:flex;gap:4px;pointer-events:none;z-index:2}.uword i{font-style:normal;min-width:24px;height:28px;padding:0 4px;border-radius:8px;display:grid;place-items:center;background:rgb(20 24 30/.35);color:rgb(255 255 255/.35);font-weight:900;font-size:15px}.uword i.got{background:#5BC0BE;color:#fff}
 .uwrap.ufs .uword{top:calc(max(12px,env(safe-area-inset-top)) + 36px)}
 .uwin{max-width:420px}.ucard{display:flex;gap:14px;align-items:center;text-align:left;background:var(--soft);border-radius:16px;padding:10px 14px;margin:8px 0}.ufact{font-size:14px;text-align:left;margin:6px 0 10px}
 .uq{max-width:440px}.uq .opt{text-align:center}.uq .ti{min-width:44px;height:50px;padding:0 10px;border-radius:12px;border:0;font-size:22px;font-weight:900;background:linear-gradient(#FFF8EA,#EBDDC4);color:#313B33;box-shadow:0 4px 0 #C2AA7E}.uslot{min-width:40px;height:46px;border-radius:10px;border:2px dashed var(--line);display:grid;place-items:center;font-size:22px;font-weight:900;padding:0 6px}.uslot.f{border:0;background:linear-gradient(#FFF8EA,#EBDDC4);color:#313B33}
 .uov{overflow:auto}
 .uwrap.ufs{position:fixed;inset:0;z-index:300;background:#10151B;border-radius:0;display:flex;align-items:center;justify-content:center}.uwrap.ufs canvas{border-radius:0}
 .uwrap.ufs .uctl{position:absolute;left:0;right:0;bottom:max(12px,env(safe-area-inset-bottom));padding:0 max(14px,env(safe-area-inset-left)) 0 max(14px,env(safe-area-inset-right));margin:0;pointer-events:none}
 .uwrap.ufs .uctl>*{pointer-events:auto}.uwrap.ufs .ub{background:rgb(20 24 30/.42);color:#fff;backdrop-filter:blur(4px);box-shadow:none;border:2px solid rgb(255 255 255/.35)}.uwrap.ufs .ub.jump{background:rgb(217 164 65/.6)}
 .uwrap.ufs .ubar{display:none}.uwrap.ufs .ux{display:grid;place-items:center;position:absolute;top:max(10px,env(safe-area-inset-top));right:max(10px,env(safe-area-inset-right));width:46px;height:46px;border-radius:50%;border:0;background:rgb(20 24 30/.55);color:#fff;font-size:20px;z-index:5}
 .uwrap.ufs .uhud{top:max(12px,env(safe-area-inset-top));right:66px}
 @media (orientation:portrait){.uwrap.ufs .urot{display:block;position:absolute;top:56px;left:50%;transform:translateX(-50%);background:rgb(20 24 30/.6);color:#fff;font-size:13px;font-weight:700;padding:6px 12px;border-radius:12px;white-space:nowrap}}
 body.ufsb{overflow:hidden}body.ufsb .top{display:none}`);
 let view='map',lvl=Math.min(U.unlocked,99);
 function map(){view='map';stopLoop();document.body.classList.remove('gaming','ufsb');SES.ufs=false;try{document.fullscreenElement&&document.exitFullscreen()}catch(e){}
  ctx.el.innerHTML=`<div class="umap"><div class="row" style="justify-content:space-between"><p class="prompt" style="margin:0">Choose a level</p><span class="uhw">${heartsHTML()}</span></div><p class="hint" style="margin:4px 0 10px">Each fall or bump costs a heart. Hearts come back over time — or climb to a wisdom lamp and answer its question to earn one.</p><p class="hint" style="margin-top:-8px">Ibrahim is a boy on a journey across six worlds. Collect dates and the three golden stars, then reach the gate. No one gets hurt — just jump, dodge and explore!</p>
  ${UW.map((w,wi)=>`<div class="wld"><i style="background:${w.acc}"></i><b>World ${wi+1}: ${w.n}</b><span class="small muted">Levels ${w.from}–${w.to}</span></div><div class="ugrid">${Array.from({length:w.to-w.from+1},(_,i)=>{const n=w.from+i,lock=n>U.unlocked,b=U.best[n];return `<button class="ulv ${lock?'lock':''} ${n===lvl?'cur':''}" data-l="${n}" style="background:linear-gradient(160deg,${w.acc},${w.mid})" ${lock?'disabled aria-label="locked"':''}>${lock?'🔒':n}${b!=null?`<small>${'★'.repeat(b)}${'☆'.repeat(3-b)}</small>`:''}</button>`}).join('')}</div>`).join('')}</div>`;
  $$('.ulv',ctx.el).forEach(b=>b.onclick=()=>{lvl=+b.dataset.l;if(tickHearts()<1){toast('No hearts left — the next one comes back soon');return}play()});
  const cur=$('.ulv.cur',ctx.el);if(cur&&U.unlocked>8)setTimeout(()=>cur.scrollIntoView({block:'center'}),50)}
 // ----- runtime -----
 let G,raf=0,cv,g,LW=440,LH=ROWS*TS,keys={l:0,r:0,j:0},jumpHeld=false;
 function stopLoop(){cancelAnimationFrame(raf);raf=0;removeEventListener('keydown',kd);removeEventListener('keyup',ku)}
 const kd=e=>{if(!cv||!cv.isConnected)return stopLoop();const k=e.key;if(k==='Escape'&&$('#uw')&&$('#uw').classList.contains('ufs')){$('#ux').click();return}if(['ArrowLeft','a','A'].includes(k))keys.l=1;else if(['ArrowRight','d','D'].includes(k))keys.r=1;else if([' ','ArrowUp','w','W'].includes(k)){if(!keys.j)G&&(G.P.buf=.12);keys.j=1}else return;e.preventDefault()};
 const ku=e=>{const k=e.key;if(['ArrowLeft','a','A'].includes(k))keys.l=0;else if(['ArrowRight','d','D'].includes(k))keys.r=0;else if([' ','ArrowUp','w','W'].includes(k))keys.j=0};
 function play(){stopLoop();view='play';document.body.classList.add('gaming');const LWd=levelWord(lvl,p.lang||'en');const lv=genLevel(lvl,LWd.toks);const W=lv.W;
  ctx.el.innerHTML=`<div class="uwrap" id="uw"><canvas></canvas><div class="uhud"><span id="ulv">${W.n} · Level ${lvl}</span><span><span id="uhh">♥ ${U.hearts}</span> · <span id="ust">★ 0/3 · Dates 0</span></span></div><div class="uword" id="uwd">${LWd.toks.map((t,i)=>`<i data-wi="${i}">${esc(t)}</i>`).join('')}</div>
  <button class="ux" id="ux" aria-label="Exit full screen">✕</button><div class="urot">Turn your phone sideways for a bigger view</div>
  <div class="uctl"><div class="pad"><button class="ub" id="bl" aria-label="Left">◀</button><button class="ub" id="br" aria-label="Right">▶</button></div>
  <div class="row ubar" style="gap:6px"><button class="btn sm" id="um">Levels</button><button class="btn sm" id="ur">Restart</button><button class="btn sm pri" id="uf">⛶ Full screen</button></div>
  <button class="ub jump" id="bj" aria-label="Jump">JUMP</button></div></div><p class="hint" style="text-align:center">Keyboard: arrows or A/D to move, Space or ↑ to jump. Hold jump to go higher. Esc leaves full screen.</p>`;
  cv=$('canvas',ctx.el);g=cv.getContext('2d');
  const fit=()=>{const fs=$('#uw')&&$('#uw').classList.contains('ufs');const w=fs?innerWidth:(cv.clientWidth||400);const h=fs?Math.min(innerHeight,Math.round(innerWidth/1.15)):Math.round(Math.min(innerHeight*.62,Math.max(w*.62,250)));cv.style.width=fs?w+'px':'';cv.style.height=h+'px';const dpr=Math.min(2.5,devicePixelRatio||1);cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);LW=LH*w/h;g.setTransform(cv.width/LW,0,0,cv.height/LH,0,0);g.imageSmoothingEnabled=true};
  fit();const ro=new ResizeObserver(fit);ro.observe(cv);
  const hold=(id,k)=>{const b=$('#'+id,ctx.el);const on=e=>{e.preventDefault();b.setPointerCapture&&b.setPointerCapture(e.pointerId);if(k==='j'){G.P.buf=.12}keys[k]=1;b.classList.add('on')},off=e=>{keys[k]=0;b.classList.remove('on')};b.onpointerdown=on;b.onpointerup=off;b.onpointercancel=off;b.onlostpointercapture=off};
  hold('bl','l');hold('br','r');hold('bj','j');
  $('#um').onclick=()=>{ro.disconnect();map()};$('#ur').onclick=()=>{reset(true)};
  const setFS=async on=>{const el=$('#uw');if(!el)return;el.classList.toggle('ufs',on);document.body.classList.toggle('ufsb',on);
   try{if(on&&!document.fullscreenElement&&el.requestFullscreen)await el.requestFullscreen({navigationUI:'hide'});if(!on&&document.fullscreenElement)await document.exitFullscreen()}catch(e){}
   try{if(on&&screen.orientation&&screen.orientation.lock)await screen.orientation.lock('landscape')}catch(e){}
   setTimeout(fit,60);setTimeout(fit,400)};
  $('#uf').onclick=()=>setFS(true);$('#ux').onclick=()=>setFS(false);
  document.onfullscreenchange=()=>{if(!document.fullscreenElement&&$('#uw')&&$('#uw').classList.contains('ufs')&&!window.__keepFS)setFS(false)};
  addEventListener('resize',()=>{if(cv&&cv.isConnected)fit()});
  if(SES.ufs)setFS(true);
  addEventListener('keydown',kd);addEventListener('keyup',ku);
  G={lv,W,art:tileArt(W),cam:0,parts:[],dates:0,stars:0,t:0,deaths:0,won:false,flash:0,crumbles:lv.ents.crumbles,P:null,paused:false,word:LWd,letters:0};const myCv=cv;
  lv.ents.dates.forEach(d=>d.got=false);lv.ents.stars.forEach(s=>s.got=false);
  reset(true);let last=performance.now(),acc=0;
  const frame=t=>{if(cv!==myCv||!myCv.isConnected){ro.disconnect();return}const dt=Math.min(.05,(t-last)/1000);last=t;if(!document.hidden&&!G.won&&!G.paused){acc+=dt;while(acc>=1/120){step(1/120);acc-=1/120}}draw(dt);raf=requestAnimationFrame(frame)};
  raf=requestAnimationFrame(frame);
 }
 function reset(full){const lv=G.lv;const at=!full&&lv.cp&&lv.cp.on?{x:lv.cp.x+TS*.5,y:lv.cp.y-40}:{x:lv.start.x,y:lv.start.y};
  G.P={x:at.x,y:at.y,w:18,h:28,vx:0,vy:0,ground:false,coy:0,buf:0,face:1,run:0,on:null,cut:false,squash:0};
  if(full){G.dates=0;G.stars=0;G.letters=0;lv.ents.dates.forEach(d=>d.got=false);lv.ents.stars.forEach(s=>s.got=false);lv.ents.letters.forEach(l=>l.got=false);if(lv.ents.lamp)lv.ents.lamp.got=false;$$('#uwd i',ctx.el).forEach(e=>e.classList.remove('got'));if(lv.cp)lv.cp.on=false;G.deaths=0;G.t=0}
  G.crumbles.forEach(c=>{c.t=-1;c.gone=0});G.cam=Math.max(0,G.P.x-LW*.35);hud()}
 const hud=()=>{const s=$('#ust',ctx.el);if(s)s.textContent=`★ ${G.stars}/3 · Dates ${G.dates}`};
 const GRAV=1650,JUMP=600,SPD=150,ACC=1300;
 function tileAt(tx,ty){const c=G.lv.cols[tx];if(tx<0)return 1;if(!c||ty<0||ty>=ROWS)return 0;const t=c[ty];if(t===4){const cr=G.crumbles.find(k=>k.tx===tx&&k.ty===ty);if(cr&&cr.gone>0)return 0}return t}
 const solid=t=>t===1||t===2||t===4;
 function step(dt){const P=G.P,lv=G.lv;G.t+=dt;
  // movers
  for(const m of lv.ents.movers){m.t+=dt;const ph=(Math.sin(m.t*m.sp/60)+1)/2;const nx=m.ax+(m.bx-m.ax)*ph,ny=m.ay+(m.by-m.ay)*ph;m.dx=nx-m.x;m.dy=ny-m.y;m.x=nx;m.y=ny;if(P.on===m){P.x+=m.dx;P.y+=m.dy}}
  for(const b of lv.ents.barrels){b.x+=b.vx*dt;b.rot+=b.vx*dt/b.r;if(b.x<b.min){b.x=b.min;b.vx*=-1}if(b.x>b.max){b.x=b.max;b.vx*=-1}}
  for(const c of G.crumbles){if(c.t>=0&&!c.gone){c.t+=dt;if(c.t>.55){c.gone=3.2;burst(G.parts,c.tx*TS+TS/2,c.ty*TS+8,G.W.plat,10,120);SFX.tone(180,.12,'square',.05)}}else if(c.gone>0){c.gone-=dt;if(c.gone<=0){c.gone=0;c.t=-1}}}
  // input
  const dir=(keys.r?1:0)-(keys.l?1:0);const target=dir*SPD;P.vx+=Math.sign(target-P.vx)*Math.min(Math.abs(target-P.vx),ACC*dt*(P.ground?1:.75));if(dir)P.face=dir;
  P.buf=Math.max(0,P.buf-dt);P.coy=P.ground?.1:Math.max(0,P.coy-dt);
  if(P.buf>0&&P.coy>0){P.vy=-JUMP;P.buf=0;P.coy=0;P.ground=false;P.on=null;P.cut=false;SFX.tone(420,.08,'triangle',.08,260);burst(G.parts,P.x+P.w/2,P.y+P.h,'rgba(255,255,255,.8)',6,70)}
  if(!keys.j&&P.vy<-260&&!P.cut){P.vy*=.5;P.cut=true}
  P.vy=Math.min(900,P.vy+GRAV*dt);
  // X
  P.x+=P.vx*dt;if(P.x<0){P.x=0;P.vx=0}
  {const y0=Math.floor((P.y+2)/TS),y1=Math.floor((P.y+P.h-2)/TS);if(P.vx>0){const tx=Math.floor((P.x+P.w)/TS);for(let ty=y0;ty<=y1;ty++)if(solid(tileAt(tx,ty))){P.x=tx*TS-P.w-.01;P.vx=0;break}}else if(P.vx<0){const tx=Math.floor(P.x/TS);for(let ty=y0;ty<=y1;ty++)if(solid(tileAt(tx,ty))){P.x=(tx+1)*TS+.01;P.vx=0;break}}}
  // Y
  const prevB=P.y+P.h;P.y+=P.vy*dt;const wasG=P.ground;P.ground=false;const onWas=P.on;P.on=null;
  {const x0=Math.floor((P.x+2)/TS),x1=Math.floor((P.x+P.w-2)/TS);
   if(P.vy>=0){const ty=Math.floor((P.y+P.h)/TS);for(let tx=x0;tx<=x1;tx++){const t=tileAt(tx,ty);if(solid(t)&&prevB<=ty*TS+6){P.y=ty*TS-P.h;if(!wasG&&P.vy>300)P.squash=.12;P.vy=0;P.ground=true;if(t===4){const cr=G.crumbles.find(k=>k.tx===tx&&k.ty===ty);if(cr&&cr.t<0)cr.t=0}break}}}
   else{const ty=Math.floor(P.y/TS);for(let tx=x0;tx<=x1;tx++)if(solid(tileAt(tx,ty))){P.y=(ty+1)*TS;P.vy=0;break}}}
  for(const m of lv.ents.movers){if(P.vy>=0&&P.x+P.w>m.x+2&&P.x<m.x+m.w-2&&prevB<=m.y+8&&P.y+P.h>=m.y-1&&P.y+P.h<=m.y+m.h+10){P.y=m.y-P.h;P.vy=0;P.ground=true;P.on=m}}
  for(const s of lv.ents.springs){if(P.vy>=0&&P.x+P.w>s.x+4&&P.x<s.x+TS-4&&P.y+P.h>=s.y-12&&P.y+P.h<=s.y+2){P.vy=-JUMP*1.42;P.ground=false;P.cut=true;s.boing=.25;SFX.tone(300,.25,'sine',.12,500)}}
  if(P.squash>0)P.squash-=dt;P.run+=Math.abs(P.vx)*dt*.06;
  // hazards
  const hx0=Math.floor((P.x+4)/TS),hx1=Math.floor((P.x+P.w-4)/TS),hy0=Math.floor((P.y+6)/TS),hy1=Math.floor((P.y+P.h-1)/TS);
  for(let tx=hx0;tx<=hx1;tx++)for(let ty=hy0;ty<=hy1;ty++)if(tileAt(tx,ty)===3&&P.y+P.h>ty*TS+TS*.45)return oops();
  for(const b of lv.ents.barrels){const cx=Math.max(P.x,Math.min(b.x,P.x+P.w)),cy=Math.max(P.y,Math.min(b.y,P.y+P.h));if((cx-b.x)**2+(cy-b.y)**2<(b.r-2)**2)return oops()}
  if(P.y>LH+40)return oops();
  // pickups
  const pc=(x,y,r)=>x>P.x-r&&x<P.x+P.w+r&&y>P.y-r&&y<P.y+P.h+r;
  for(const d of lv.ents.dates)if(!d.got&&pc(d.x,d.y,8)){d.got=true;G.dates++;burst(G.parts,d.x,d.y,'#E8B04A',6,90);SFX.tone(880+(G.dates%5)*60,.05,'triangle',.06);hud()}
  for(const s of lv.ents.stars)if(!s.got&&pc(s.x,s.y,12)){s.got=true;G.stars++;burst(G.parts,s.x,s.y,'#FFD45C',24,180);SFX.tone(660,.1,'triangle',.12);setTimeout(()=>SFX.tone(990,.18,'triangle',.12),90);hud()}
  for(const l of lv.ents.letters)if(!l.got&&pc(l.x,l.y,10)){l.got=true;G.letters++;burst(G.parts,l.x,l.y,'#5BC0BE',12,120);SFX.tone(740,.08,'triangle',.1,200);const e=$(`#uwd [data-wi="${l.i}"]`,ctx.el);if(e)e.classList.add('got')}
  const lp=lv.ents.lamp;if(lp&&!lp.got&&pc(lp.x,lp.y,14)){lp.got=true;askWisdom();return}
  if(lv.cp&&!lv.cp.on&&P.x>lv.cp.x){lv.cp.on=true;SFX.tone(520,.15,'sine',.1,300);toast('Checkpoint!')}
  if(P.x+P.w>lv.gate.x+8&&P.x<lv.gate.x+TS*1.6)win();
  G.cam+=((P.x-LW*.38)-G.cam)*Math.min(1,dt*6);G.cam=Math.max(0,Math.min(G.cam,lv.len*TS-LW));
 }
 function oops(){G.deaths++;loseHeart();const hh=$('#uhh',ctx.el);if(hh)hh.textContent='♥ '+U.hearts;if(U.hearts<1){outOfHearts();return}G.flash=.35;SFX.tone(200,.25,'sine',.1,-120);burst(G.parts,G.P.x+9,Math.min(G.P.y+14,LH-10),'#ffffff',14,140);reset(false)}
 function win(){if(G.won)return;G.won=true;spellThenCard();}
 function finish(){const s=G.stars,first=U.best[lvl]==null;U.best[lvl]=Math.max(U.best[lvl]||0,s);U.unlocked=Math.max(U.unlocked,Math.min(99,lvl+1));
  if(first)logTask(p,ctx.id,{first:G.deaths===0,star:true,skill:'platform'});else save();celebrate(ctx.el);
  const ov=document.createElement('div');ov.className='uov';const v=G.word.v;ov.innerHTML=`<div class="winbox uwin"><p class="wt">${lvl===99?'Journey complete!':'Level '+lvl+' complete!'}</p>
  <div class="ucard"><span style="font-size:44px">${pic(v.p)}</span><div><b class="${G.word.lang==='ar'?'ar':''}" style="font-size:26px">${esc(G.word.word)}</b><p class="small" style="margin:2px 0">${['en','uz','ru','ar'].filter(l=>l!==G.word.lang).map(l=>`<span class="${l==='ar'?'ar':''}">${esc(v[l])}</span>`).join(' · ')}</p>${sayBtn(G.word.word,G.word.lang,'Listen')}</div></div>
  <p class="ufact"><b>${esc(G.W.n)} fact:</b> ${esc(G.word.fact)}</p><p style="font-size:30px;margin:4px 0;color:#D9A441;letter-spacing:4px">${'★'.repeat(s)}<span style="opacity:.3">${'★'.repeat(3-s)}</span></p><p class="muted small">${G.dates} dates · ${G.deaths?G.deaths+' retries':'no retries!'}${first?' · +1 star':''}</p><div class="row" style="justify-content:center">${lvl<99?'<button class="btn pri" id="nx">Next level</button>':''}<button class="btn" id="ag">Play again</button><button class="btn" id="mp">Levels</button></div></div>`;
  SES.ufs=$('#uw').classList.contains('ufs');window.__keepFS=true;setTimeout(()=>window.__keepFS=false,800);$('#uw').appendChild(ov);if($('#nx'))$('#nx').onclick=()=>{lvl++;play()};$('#ag').onclick=()=>play();$('#mp').onclick=()=>map()}
 function wisdomQ(){const L=bandOf(p.grade),pool=['math','sci','lang'];if(p.quranOK)pool.push('quran');const k=pick(pool);
  if(k==='math'){const q=mathChoices(genMath(p.grade,Math.max(1,(p.prog.mathpractice||{}).lvl||1)));return{q:q.q,o:q.o,r:q.r,ex:q.ex}}
  if(k==='sci'||k==='quran'){const x=pick((k==='sci'?SCIENCE:QURANQ)[L]);const o=shuffle(x.a);return{q:x.q,o,r:o.indexOf(x.a[0]),ex:x.ex}}
  const v=pick(VOCAB),tl=pick(['en','uz','ru','ar'].filter(l=>l!==(p.lang||'en')));const o=shuffle(shuffle(VOCAB).filter(x=>x!==v).slice(0,2).concat([v]));return{q:`How do you say “${v[p.lang||'en']}” ${v.p} in ${LANGS[tl]}?`,o:o.map(x=>x[tl]),r:o.indexOf(v)}}
 function askWisdom(){G.paused=true;keys.l=keys.r=keys.j=0;const q=wisdomQ();const ov=document.createElement('div');ov.className='uov';
  ov.innerHTML=`<div class="winbox uq"><p class="wt" style="font-size:24px">Wisdom lamp</p><p class="muted small" style="margin:0 0 8px">Answer correctly to earn a heart ♥</p><p style="font-weight:800;font-size:18px">${esc(q.q)}</p><div class="opts">${q.o.map((o,i)=>`<button class="opt" data-i="${i}">${esc(o)}</button>`).join('')}</div><div class="fb" id="wfb"></div><button class="btn pri" id="wgo" style="display:none">Keep going</button></div>`;
  $('#uw').appendChild(ov);
  $$('.opt',ov).forEach(b=>b.onclick=()=>{const ok=+b.dataset.i===q.r;$$('.opt',ov).forEach(x=>x.disabled=true);b.classList.add(ok?'ok':'bad');$$('.opt',ov)[q.r].classList.add('ok');
   logQ(p,{act:'umar',q:'Wisdom lamp: '+q.q,given:q.o[+b.dataset.i],correct:q.o[q.r],ok,first:true,quiz:true});
   const fb=$('#wfb',ov);if(ok){gainHeart();fb.className='fb ok';fb.textContent=U.hearts>=5?'Correct! Your hearts are full.':'Correct! +1 heart ♥';SFX.tone(880,.15,'triangle',.12);const hh=$('#uhh',ctx.el);if(hh)hh.textContent='♥ '+U.hearts}else{fb.className='fb bad';fb.textContent='Not this time. '+(q.ex||'')}
   $('#wgo',ov).style.display='';$('#wgo',ov).focus()});
  $('#wgo',ov).onclick=()=>{ov.remove();G.paused=false}}
 function outOfHearts(){G.paused=true;keys.l=keys.r=keys.j=0;const ov=document.createElement('div');ov.className='uov';
  ov.innerHTML=`<div class="winbox"><p class="wt">Out of hearts</p><p class="uhw" style="margin:4px 0">${heartsHTML()}</p><p class="muted small">Take a short break — a heart comes back soon. Then carry on from your last lantern.</p><div class="row" style="justify-content:center"><button class="btn pri" id="ocont" disabled>Continue</button><button class="btn" id="omap">Levels</button></div></div>`;
  $('#uw').appendChild(ov);$('#ocont',ov).onclick=()=>{if(tickHearts()<1)return;ov.remove();reset(false);G.paused=false};$('#omap',ov).onclick=()=>map()}
 function spellThenCard(){const t=G.word.toks;if(G.letters<t.length){finish();return}
  const ov=document.createElement('div');ov.className='uov';let n=0;const order=shuffle(t.map((c,i)=>({c,i})));const rtl=G.word.lang==='ar';
  ov.innerHTML=`<div class="winbox uq"><p class="wt" style="font-size:24px">You found every letter!</p><p class="muted small">Tap them in the right order to spell the word.</p><div style="font-size:48px">${pic(G.word.v.p)}</div><div class="row ${rtl?'ar':''}" id="sp" dir="${rtl?'rtl':'ltr'}" style="justify-content:center;min-height:48px;margin:6px 0">${t.map(()=>'<span class="uslot"></span>').join('')}</div><div class="row ${rtl?'ar':''}" style="justify-content:center">${order.map((o,j)=>`<button class="ti" data-j="${j}">${esc(o.c)}</button>`).join('')}</div></div>`;
  $('#uw').appendChild(ov);
  $$('.ti',ov).forEach(b=>b.onclick=()=>{const o=order[b.dataset.j];if(o.c===t[n]){$$('.uslot',ov)[n].textContent=o.c;$$('.uslot',ov)[n].classList.add('f');b.style.visibility='hidden';n++;SFX.tone(600+n*60,.06,'triangle',.08);if(n===t.length){say(G.word.word,G.word.lang);setTimeout(()=>{ov.remove();finish()},900)}}else{b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),400)}})}
 // ----- drawing -----
 function skyline(W,par,y0,col,seed,kind){const R=mulberry(seed);const off=-(G.cam*par)%600;g.fillStyle=col;
  for(let rep=-1;rep<Math.ceil(LW/600)+1;rep++){const bx=off+rep*600;const R2=mulberry(seed);for(let i=0;i<9;i++){const x=bx+i*68+R2()*20,w=34+R2()*30,h=40+R2()*70;
   if(kind==='sky'){g.fillRect(x,y0-h*1.6,w*.7,h*1.6+2);g.fillStyle='rgba(255,255,255,.35)';for(let k=0;k<6;k++)g.fillRect(x+4,y0-h*1.6+8+k*14,w*.7-8,3);g.fillStyle=col}
   else if(kind==='dunes'){g.beginPath();g.ellipse(x+w,y0+10,w*1.6,h*.55,0,Math.PI,0);g.fill()}
   else if(kind==='fort'){g.beginPath();g.moveTo(x-40,y0+40);g.lineTo(x+w*.6,y0-h*1.2);g.lineTo(x+w*1.8,y0+40);g.fill()}
   else{g.fillRect(x,y0-h,w,h+2);if(R2()<.6){g.beginPath();g.arc(x+w/2,y0-h,w/2,Math.PI,0);g.fill();g.fillRect(x+w/2-1.5,y0-h-w/2-8,3,9)}if(R2()<.35){g.fillRect(x+w+4,y0-h-38,7,h+40);g.beginPath();g.arc(x+w+7.5,y0-h-38,5,Math.PI,0);g.fill()}}}}}
 function palm(x,y,s,col){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle=col;g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(6,-30,2,-62);g.stroke();g.fillStyle=col;for(let i=0;i<6;i++){const a=-Math.PI/2+(i-2.5)*.55;g.beginPath();g.ellipse(2+Math.cos(a)*16,-62+Math.sin(a)*8,18,4,a,0,7);g.fill()}g.restore()}
 function drawUmar(P){const run0=P.ground&&Math.abs(P.vx)>20;const pose=G.won?'cheer':!P.ground?'jump':run0?(Math.sin(P.run*2.2)>0?'run':'stand'):'stand';const SP=uimg('ib-'+pose);if(SP){const h=50,w=SP.naturalWidth*h/SP.naturalHeight;g.save();g.translate(P.x-G.cam+P.w/2,P.y+P.h);g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(0,0,11,3,0,0,7);g.fill();g.scale(P.face<0?-1:1,1);g.drawImage(SP,-w/2,-h+1,w,h);g.restore();return}
 const x=P.x-G.cam,y=P.y,run=P.ground&&Math.abs(P.vx)>20;const sw=run?Math.sin(P.run*2.2):0;const sq=P.squash>0?1-P.squash*1.5:1;
  g.save();g.translate(x+P.w/2,y+P.h);g.scale(P.face*(2-sq),sq);
  // shadow
  g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(0,0,10,3,0,0,7);g.fill();
  // legs
  g.strokeStyle='#2B3442';g.lineWidth=4.5;g.lineCap='round';g.beginPath();if(!P.ground){g.moveTo(-3,-11);g.lineTo(-6,-4);g.moveTo(3,-11);g.lineTo(6,-6)}else{g.moveTo(-2,-11);g.lineTo(-2+sw*5,-1);g.moveTo(2,-11);g.lineTo(2-sw*5,-1)}g.stroke();
  g.fillStyle='#F2F2F2';g.beginPath();g.ellipse(!P.ground?-6:-2+sw*5,-1,3.5,2,0,0,7);g.ellipse(!P.ground?6:2-sw*5,-1,3.5,2,0,0,7);g.fill();
  // body: teal modern hoodie
  const bg=g.createLinearGradient(0,-26,0,-10);bg.addColorStop(0,'#1F9C91');bg.addColorStop(1,'#137A71');g.fillStyle=bg;g.beginPath();g.roundRect?g.roundRect(-7,-24,14,15,5):g.rect(-7,-24,14,15);g.fill();
  g.fillStyle='#E8B04A';g.fillRect(-7,-15,14,2);
  // arms
  g.strokeStyle='#1F9C91';g.lineWidth=4;g.beginPath();g.moveTo(-5,-21);g.lineTo(-7-sw*4,!P.ground?-29:-14);g.moveTo(5,-21);g.lineTo(7+sw*4,!P.ground?-29:-14);g.stroke();
  // head
  g.fillStyle='#C98F62';g.beginPath();g.arc(0,-30,7.5,0,7);g.fill();
  g.fillStyle='#fff';g.beginPath();g.ellipse(0,-34.5,8,4.2,0,Math.PI,0);g.fill();g.fillRect(-8,-35,16,2.2);// white kufi
  g.fillStyle='#E8E2D6';g.fillRect(-6,-36.4,12,1);
  g.fillStyle='#1B1E24';g.beginPath();g.arc(3.4,-30,1.3,0,7);g.fill();g.strokeStyle='#7A4A2E';g.lineWidth=1.2;g.beginPath();g.arc(3,-27.6,2,.2,Math.PI-.6);g.stroke();
  g.restore()}
 function draw(dt){if(!G)return;const W=G.W,lv=G.lv,cam=G.cam;
  const sky=g.createLinearGradient(0,0,0,LH);sky.addColorStop(0,W.sky[0]);sky.addColorStop(1,W.sky[1]);g.fillStyle=sky;g.fillRect(0,0,LW,LH);
  const BG=uimg('bg-world'+(UW.indexOf(W)+1));
  if(BG){const h=LH,w=BG.naturalWidth*h/BG.naturalHeight,px=cam*.25,k0=Math.floor(px/w);for(let k=k0;k<k0+Math.ceil(LW/w)+2;k++){const x=k*w-px;if(k%2){g.save();g.translate(x+w,0);g.scale(-1,1);g.drawImage(BG,0,0,w,h);g.restore()}else g.drawImage(BG,x,0,w,h)}g.fillStyle=W.night?'rgba(20,24,50,.18)':'rgba(248,245,238,.2)';g.fillRect(0,0,LW,LH)}else{
  // sun / moon (full circle, no crescent)
  g.fillStyle=W.sun;g.globalAlpha=W.night?.95:.9;g.beginPath();g.arc(LW*.78-cam*.03,70,W.night?18:28,0,7);g.fill();g.globalAlpha=.18;g.beginPath();g.arc(LW*.78-cam*.03,70,W.night?34:52,0,7);g.fill();g.globalAlpha=1;
  if(W.night){g.fillStyle='rgba(255,255,255,.8)';const R=mulberry(7);for(let i=0;i<60;i++){const x=(R()*LW*2-cam*.05)%LW,y=R()*LH*.5;g.fillRect(x<0?x+LW:x,y,1.3,1.3)}}
  skyline(W,.15,LH*.62,W.far,11,W.style==='dunes'?'dunes':W.style==='fort'?'fort':W.style==='sky'?'sky':'city');
  skyline(W,.35,LH*.74,W.mid,23,W.style==='dunes'?'dunes':W.style==='sky'?'sky':'city');
  {const hy=LH*.74;g.fillStyle=W.mid;g.fillRect(0,hy,LW,LH-hy);const hz=g.createLinearGradient(0,hy,0,LH);hz.addColorStop(0,'rgba(255,255,255,.12)');hz.addColorStop(1,'rgba(10,14,20,.45)');g.fillStyle=hz;g.fillRect(0,hy,LW,LH-hy)}
  if(W.style==='oasis'||W.style==='dunes'){const off=-(cam*.55)%220;for(let i=-1;i<LW/220+2;i++)palm(off+i*220+60,LH*.86,1,W.style==='oasis'?'#4E7A4C':'#9B7A47')}
  if(W.night){const off=-(cam*.6)%140;for(let i=-1;i<LW/140+2;i++){const x=off+i*140;g.strokeStyle='rgba(232,176,74,.4)';g.lineWidth=1;g.beginPath();g.moveTo(x,20);g.quadraticCurveTo(x+70,50,x+140,20);g.stroke();for(let k=1;k<4;k++){const lx=x+k*35,ly=20+Math.sin(k/4*Math.PI)*30*0.8;g.fillStyle='rgba(232,176,74,.25)';g.beginPath();g.arc(lx,ly+6,10,0,7);g.fill();g.fillStyle=['#E8B04A','#D9534F','#5BC0BE'][k%3];g.beginPath();g.ellipse(lx,ly+6,4,6,0,0,7);g.fill()}}}
  }
  // tiles
  const a=G.art,tx0=Math.max(0,Math.floor(cam/TS)-1),tx1=Math.min(lv.len,Math.ceil((cam+LW)/TS)+1);
  for(let tx=tx0;tx<tx1;tx++){const c=lv.cols[tx];if(!c)continue;for(let ty=0;ty<ROWS;ty++){const t=c[ty];if(!t)continue;const sx=tx*TS-cam,sy=ty*TS;
   if(t===1){g.drawImage(ty===0||!c[ty-1]||c[ty-1]===3?a.top:a.fill,sx,sy,TS+.5,TS+.5)}
   else if(t===2)g.drawImage(a.plat,sx,sy,TS,TS);
   else if(t===4){const cr=G.crumbles.find(k=>k.tx===tx&&k.ty===ty);if(cr&&cr.gone>0)continue;const sh=cr&&cr.t>0?(Math.random()-.5)*3:0;g.drawImage(a.crum,sx+sh,sy,TS,TS)}
   else if(t===3){g.fillStyle='#3E4A3A';for(let k=0;k<4;k++){g.beginPath();g.moveTo(sx+k*7.5+1,sy+TS);g.lineTo(sx+k*7.5+4.5,sy+TS*.42);g.lineTo(sx+k*7.5+8,sy+TS);g.fill()}g.fillStyle='#D9534F';for(let k=0;k<4;k++){g.beginPath();g.arc(sx+k*7.5+4.5,sy+TS*.45,1.4,0,7);g.fill()}}}}
  // springs (drums)
  for(const s of lv.ents.springs){const sx=s.x-cam,b=s.boing>0?(s.boing-=dt,4):0;{const I=uimg('g-spring');if(I){const hh=18-b;g.drawImage(I,sx+2,s.y-hh,TS-4,hh);continue}}g.fillStyle='#8A5A2B';g.beginPath();g.moveTo(sx+5,s.y);g.lineTo(sx+TS-5,s.y);g.lineTo(sx+TS-9,s.y-12+b);g.lineTo(sx+9,s.y-12+b);g.fill();g.fillStyle='#F3E6CC';g.beginPath();g.ellipse(sx+TS/2,s.y-12+b,11,3.2,0,0,7);g.fill();g.strokeStyle=G.W.acc;g.lineWidth=2;g.beginPath();g.moveTo(sx+7,s.y-5);g.lineTo(sx+TS-7,s.y-5);g.stroke()}
  // movers
  for(const m of lv.ents.movers){const sx=m.x-cam;if(m.kind==='carpet'){const wv=Math.sin(G.t*6)*2;g.fillStyle='#B0413E';g.beginPath();g.moveTo(sx,m.y+wv);g.quadraticCurveTo(sx+m.w/2,m.y-3-wv,sx+m.w,m.y+wv);g.lineTo(sx+m.w,m.y+9+wv);g.quadraticCurveTo(sx+m.w/2,m.y+6-wv,sx,m.y+9+wv);g.fill();g.strokeStyle='#E8B04A';g.lineWidth=1.6;g.beginPath();g.moveTo(sx+4,m.y+3+wv);g.quadraticCurveTo(sx+m.w/2,m.y-wv,sx+m.w-4,m.y+3+wv);g.stroke();g.fillStyle='#E8B04A';for(let k=0;k<6;k++)g.fillRect(sx+6+k*(m.w-12)/5-1,m.y+9+wv,2,4)}
   else{g.fillStyle='#9C7B45';g.fillRect(sx,m.y,m.w,m.h);g.fillStyle='#E8B04A';g.fillRect(sx,m.y,m.w,3);g.strokeStyle='rgba(156,123,69,.5)';g.beginPath();g.moveTo(sx+m.w/2,m.y);g.lineTo(sx+m.w/2,0);g.stroke()}}
  // barrels
  for(const b of lv.ents.barrels){const sx=b.x-cam;g.save();g.translate(sx,b.y);g.rotate(b.rot);g.fillStyle='#9B6A3C';g.beginPath();g.arc(0,0,b.r,0,7);g.fill();g.strokeStyle='#5E3D20';g.lineWidth=2;g.beginPath();g.arc(0,0,b.r-3,0,7);g.stroke();g.beginPath();g.moveTo(-b.r,0);g.lineTo(b.r,0);g.moveTo(0,-b.r);g.lineTo(0,b.r);g.stroke();g.restore()}
  // dates & stars
  for(const d of lv.ents.dates){if(d.got)continue;const sx=d.x-cam;if(sx<-10||sx>LW+10)continue;const bob=Math.sin(G.t*3+d.x)*1.5;{const I=uimg('g-date');if(I){g.drawImage(I,sx-9,d.y+bob-9,18,18*I.naturalHeight/I.naturalWidth);continue}}g.fillStyle='#7A3E1D';g.beginPath();g.ellipse(sx,d.y+bob,4.2,6.2,.4,0,7);g.fill();g.fillStyle='rgba(255,220,170,.55)';g.beginPath();g.ellipse(sx-1.3,d.y-2+bob,1.2,2.2,.4,0,7);g.fill()}
  for(const s of lv.ents.stars){if(s.got)continue;const sx=s.x-cam,sp=G.t*1.5;{const I=uimg('g-star');if(I){const y=s.y+Math.sin(G.t*2)*3;g.fillStyle='rgba(255,212,92,.25)';g.beginPath();g.arc(sx,y,17,0,7);g.fill();g.drawImage(I,sx-13,y-13,26,26);continue}}g.save();g.translate(sx,s.y+Math.sin(G.t*2)*3);g.fillStyle='rgba(255,212,92,.25)';g.beginPath();g.arc(0,0,18,0,7);g.fill();g.rotate(sp);g.fillStyle='#F2C14E';for(let k=0;k<2;k++){g.save();g.rotate(k*Math.PI/4);g.fillRect(-8,-8,16,16);g.restore()}g.fillStyle='#FFE9A8';g.beginPath();g.arc(0,0,4,0,7);g.fill();g.restore()}
  for(const l of lv.ents.letters){if(l.got)continue;const sx=l.x-cam;if(sx<-20||sx>LW+20)continue;const bob=Math.sin(G.t*3+l.i)*2;g.fillStyle='rgba(91,192,190,.3)';g.beginPath();g.arc(sx,l.y+bob,14,0,7);g.fill();g.fillStyle='#1F8A87';g.beginPath();g.arc(sx,l.y+bob,10.5,0,7);g.fill();g.fillStyle='#fff';g.font='800 13px "Nunito Sans", Amiri, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(l.ch,sx,l.y+bob+1);g.textBaseline='alphabetic'}
  {const lp=lv.ents.lamp;if(lp&&!lp.got){const sx=lp.x-cam,y=lp.y+Math.sin(G.t*2)*2;const LI=uimg('g-lamp');if(LI){g.fillStyle='rgba(242,193,78,.28)';g.beginPath();g.arc(sx,y,24+Math.sin(G.t*4)*2,0,7);g.fill();const lh=34,lw=LI.naturalWidth*lh/LI.naturalHeight;g.drawImage(LI,sx-lw/2,y-lh/2,lw,lh)}else{g.fillStyle='rgba(242,193,78,.28)';g.beginPath();g.arc(sx,y,22+Math.sin(G.t*4)*2,0,7);g.fill();g.fillStyle='#C99A3B';g.beginPath();g.ellipse(sx,y+4,11,5,0,0,7);g.fill();g.beginPath();g.moveTo(sx+8,y+3);g.quadraticCurveTo(sx+18,y,sx+17,y-3);g.lineTo(sx+10,y+1);g.fill();g.fillStyle='#FFB347';g.beginPath();g.ellipse(sx+17,y-7,2.5,5,0,0,7);g.fill();g.fillStyle='#fff';g.font='900 11px Nunito Sans, sans-serif';g.textAlign='center';g.fillText('?',sx-1,y+8)}}}
  // checkpoint lantern
  if(lv.cp){const sx=lv.cp.x-cam;g.fillStyle='#5E4B3C';g.fillRect(sx,lv.cp.y-48,3,48);g.fillStyle=lv.cp.on?'rgba(255,200,80,.35)':'transparent';g.beginPath();g.arc(sx+10,lv.cp.y-40,16,0,7);g.fill();g.fillStyle=lv.cp.on?'#F2C14E':'#7D7262';g.beginPath();g.ellipse(sx+10,lv.cp.y-38,6,9,0,0,7);g.fill();g.fillStyle='#5E4B3C';g.fillRect(sx+3,lv.cp.y-49,10,2)}
  // gate
  {const sx=lv.gate.x-cam,y=lv.gate.y,w=TS*1.6,h=TS*2.6;const GI=uimg('g-gate');if(GI){const gh=h+30,gw=GI.naturalWidth*gh/GI.naturalHeight;g.globalAlpha=.25+Math.sin(G.t*3)*.1;g.fillStyle='#FFF';g.beginPath();g.arc(sx+w/2,y-h*.5,34,0,7);g.fill();g.globalAlpha=1;g.drawImage(GI,sx+w/2-gw/2,y-gh,gw,gh)}else{g.fillStyle=G.W.acc;g.beginPath();g.moveTo(sx-6,y);g.lineTo(sx-6,y-h);g.quadraticCurveTo(sx+w/2,y-h-36,sx+w+6,y-h);g.lineTo(sx+w+6,y);g.fill();
   const gl=g.createLinearGradient(0,y-h,0,y);gl.addColorStop(0,'#FFF3C4');gl.addColorStop(1,'#F2C14E');g.fillStyle=gl;g.beginPath();g.moveTo(sx,y);g.lineTo(sx,y-h+6);g.quadraticCurveTo(sx+w/2,y-h-24,sx+w,y-h+6);g.lineTo(sx+w,y);g.fill();
   g.globalAlpha=.25+Math.sin(G.t*3)*.1;g.fillStyle='#FFF';g.beginPath();g.arc(sx+w/2,y-h*.55,30,0,7);g.fill();g.globalAlpha=1}}
  drawUmar(G.P);drawParts(g,G.parts,dt,300);
  if(G.flash>0){G.flash-=dt;g.fillStyle=`rgba(255,255,255,${G.flash})`;g.fillRect(0,0,LW,LH)}
  // progress bar
  const pr=Math.min(1,G.P.x/(lv.gate.x));g.fillStyle='rgba(0,0,0,.25)';g.fillRect(10,LH-8,LW-20,4);g.fillStyle='#F2C14E';g.fillRect(10,LH-8,(LW-20)*pr,4);
 }
 map();
}});
