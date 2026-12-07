// ---------- Country Puzzle (g/countrypuzzle.js, geo-b) ----------
// Seterra-style: drag a country shape (from GEO in geo.js, read-only) onto the outline map; it snaps within a margin.
// Also tap-to-place (tap a piece, then tap the map) for touch and motor access. Regions unlock by level.
// Left out as pieces: Russia and France (overseas parts), Kosovo (disputed); unnamed paths are shown only as grey context.
const CP_REG=[['ca',{en:'Central Asia',uz:'Markaziy Osiyo',ru:'Центральная Азия',ar:'آسيا الوسطى'},['Kazakhstan','Uzbekistan','Turkmenistan','Tajikistan','Kyrgyzstan','Afghanistan']],
 ['ar',{en:'the Arabian Peninsula',uz:'Arabiston yarimoroli',ru:'Аравийский полуостров',ar:'شبه الجزيرة العربية'},['Saudi Arabia','Yemen','Oman','UAE','Qatar','Kuwait']],
 ['na',{en:'North Africa',uz:'Shimoliy Afrika',ru:'Северная Африка',ar:'شمال أفريقيا'},['Morocco','Algeria','Tunisia','Libya','Egypt','Mauritania']],
 ['me',{en:'the Middle East',uz:'Yaqin Sharq',ru:'Ближний Восток',ar:'الشرق الأوسط'},['Türkiye','Syria','Iraq','Iran','Jordan','Lebanon']],
 ['ha',{en:'the Nile and the Horn of Africa',uz:'Nil va Afrika Shoxi',ru:'Нил и Африканский Рог',ar:'وادي النيل والقرن الأفريقي'},['Egypt','Sudan','Eritrea','Ethiopia','Djibouti','Somalia']],
 ['sa',{en:'Iran and South Asia',uz:'Eron va Janubiy Osiyo',ru:'Иран и Южная Азия',ar:'إيران وجنوب آسيا'},['Iran','Afghanistan','Pakistan','India','Bangladesh']],
 ['cau',{en:'Türkiye and the Caucasus',uz:'Turkiya va Kavkaz',ru:'Турция и Кавказ',ar:'تركيا والقوقاز'},['Türkiye','Georgia','Armenia','Azerbaijan','Iran','Syria']],
 ['eu',{en:'Southern Europe',uz:'Janubiy Yevropa',ru:'Южная Европа',ar:'جنوب أوروبا'},['Portugal','Spain','Italy','Greece','Albania','Bosnia and Herzegovina']],
 ['wa',{en:'West Africa',uz:'Gʻarbiy Afrika',ru:'Западная Африка',ar:'غرب أفريقيا'},['Senegal','Mauritania','Mali','Guinea','Burkina Faso','Niger','Nigeria','Chad']],
 ['ea',{en:'East and Southeast Asia',uz:'Sharqiy va Janubi-Sharqiy Osiyo',ru:'Восточная и Юго-Восточная Азия',ar:'شرق وجنوب شرق آسيا'},['China','Mongolia','Malaysia','Indonesia','Brunei','Kazakhstan']]];
const CP_POOL=[['ca','ar','na'],['ca','ar','na','me','ha'],['me','ha','sa','cau','eu','ar','na'],['sa','cau','eu','wa','ea','me','ha'],null];
const CP_SKIP=['Russia','France','Kosovo'];
const CP_COL=['#C98B5B','#6F9A6B','#5E8DB0','#B0715E','#8C79B5','#C2A14D','#4F9A92','#B56A8A','#7A8F4A','#A0785A'];
const CPT={
 how:{en:'Drag each country onto its place on the map. Or tap a country, then tap the map.',uz:'Har bir davlatni xaritadagi oʻrniga suring. Yoki davlatni bosing, soʻng xaritani bosing.',ru:'Перетащи каждую страну на её место на карте. Или нажми на страну, а потом на карту.',ar:'اسحب كل دولة إلى مكانها على الخريطة، أو اضغط الدولة ثم اضغط الخريطة.'},
 build:{en:'Build the map of {0}.',uz:'Xaritani yigʻing: {0}.',ru:'Собери карту: {0}.',ar:'ركّب خريطة {0}.'},
 mixed:{en:'a mystery region',uz:'sirli hudud',ru:'загадочный регион',ar:'منطقة غامضة'},
 place:{en:'Find the shape of {0} and put it in its place.',uz:'{0} shaklini topib, oʻrniga qoʻying.',ru:'Найди форму: {0} — и поставь на место.',ar:'ابحث عن شكل {0} وضعه في مكانه.'},
 wrongPlace:{en:'Not there. Look at the shape and its neighbours.',uz:'U yerda emas. Shakli va qoʻshnilariga qarang.',ru:'Не там. Посмотри на форму и соседей.',ar:'ليس هناك. انظر إلى الشكل وجيرانه.'},
 wrongShape:{en:'That shape is not {0}. Try another piece.',uz:'Bu shakl {0} emas. Boshqa boʻlakni sinang.',ru:'Эта форма — не {0}. Попробуй другую.',ar:'هذا الشكل ليس {0}. جرّب قطعة أخرى.'},
 glow:{en:'Look for the glowing place.',uz:'Yorqin joyga qarang.',ru:'Посмотри на светящееся место.',ar:'انظر إلى المكان المضيء.'},
 snap:{en:'{0} — in place!',uz:'{0} — joyida!',ru:'{0} — на месте!',ar:'{0} — في مكانها!'},
 done:{en:'You built {0}!',uz:'Tayyor: {0}!',ru:'Готово: {0}!',ar:'أكملتَ {0}!'},
 left:{en:'{0} left',uz:'{0} ta qoldi',ru:'Осталось: {0}',ar:'بقي {0}'},
 listen:{en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'}
};
const cp_F=(o,...a)=>L4(o).replace(/\{(\d)\}/g,(m,i)=>a[i]);
const cp_BB={};
const cp_bb=n=>{if(cp_BB[n])return cp_BB[n];let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;GEO.filter(g=>g[0]===n).forEach(([,d])=>{const v=d.match(/-?[\d.]+/g).map(Number);for(let i=0;i<v.length;i+=2){x0=Math.min(x0,v[i]);x1=Math.max(x1,v[i]);y0=Math.min(y0,v[i+1]);y1=Math.max(y1,v[i+1])}});return cp_BB[n]=[x0,y0,x1-x0,y1-y0]};
const cp_d=n=>GEO.filter(g=>g[0]===n).map(g=>g[1]).join('');
G('countrypuzzle',{title:'Country Puzzle',subj:'Geography',ages:[6,12],
 desc:'Drag country shapes onto the map and build whole regions.',
 t4:{en:'Country Puzzle',uz:'Davlatlar jumbogʻi',ru:'Пазл из стран',ar:'أحجية الدول'},
 d4:{en:'Drag country shapes onto the map and build whole regions.',uz:'Davlat shakllarini xaritaga surib, butun hududlarni yigʻing.',ru:'Перетаскивай формы стран на карту и собирай целые регионы.',ar:'اسحب أشكال الدول إلى الخريطة وركّب مناطق كاملة.'},
 run(ctx){
 css('cpcss',`.cpzw{position:relative;border-radius:18px;overflow:hidden;background:#BFDDE6;border:1px solid var(--line)}.cpzw svg{display:block;width:100%;height:auto;max-height:58vh;touch-action:none;user-select:none;-webkit-user-select:none}
 .cpzw .cpz-x{fill:#DCD6C8;stroke:#fff;stroke-width:.8;vector-effect:non-scaling-stroke}.cpzw .cpz-s{fill:#F6EBCF;stroke:#A0785A;stroke-width:1.4;stroke-dasharray:4 3;vector-effect:non-scaling-stroke}.cpzw.cpz-sil .cpz-s{stroke:#F6EBCF;stroke-dasharray:none;stroke-width:1.2}
 .cpzw .cpz-s.cpz-hl{fill:#F2C14E;animation:cpp 1s infinite}@keyframes cpp{50%{opacity:.55}}.cpzw .cpz-put{stroke:#fff;stroke-width:1.2;vector-effect:non-scaling-stroke;stroke-dasharray:none}.cpzw .cpz-l{font-weight:800;fill:#313B33;paint-order:stroke;stroke:#FFFBF2;stroke-width:3px;stroke-linejoin:round;pointer-events:none}
 .cpzt{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:10px}.cpzp{width:92px;min-height:92px;border-radius:16px;border:2px solid var(--line);background:var(--card);padding:6px 4px 4px;display:flex;flex-direction:column;align-items:center;gap:2px;touch-action:none;cursor:grab;font-weight:800;font-size:12px;line-height:1.15}
 .cpzp svg{width:64px;height:64px;pointer-events:none}.cpzp.cpz-on{border-color:var(--pri);box-shadow:0 0 0 3px var(--soft)}.cpzp.cpz-no{animation:cps .35s}@keyframes cps{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}.cpzp.cpz-gone{visibility:hidden;width:0;min-height:0;padding:0;border:0;margin:0}
 .cpzg{position:fixed;z-index:50;pointer-events:none;filter:drop-shadow(0 6px 10px rgb(0 0 0/.25));opacity:.92}
 .cpzh{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px}.cpzh .prompt{margin:0;flex:1;min-width:180px}`);
 const p=ctx.p,lang=curLang(),pre=isPreReader(p),age=p.age!=null?p.age:8,sea=langAttr();
 const d=Math.min(4,tier(ctx,5)+(age>=10?1:0));
 const gn=n=>typeof geoName==='function'?geoName(n):n;
 const st=(p.gm=p.gm||{},p.gm.cpz=p.gm.cpz||{k:0});
 let pieces,placed,miss,sel=null,target=null,vb,ac=null,tries={};
 function pickRegion(){if(d<4){const pool=CP_POOL[d];const id=pool[st.k%pool.length];st.k++;save();const r=CP_REG.find(x=>x[0]===id);return{name:L4(r[1]),list:r[2]}}
  const named=[...new Set(GEO.map(g=>g[0]).filter(n=>n&&!CP_SKIP.includes(n)))];const c0=pick(named),b0=cp_bb(c0),cx=b0[0]+b0[2]/2,cy=b0[1]+b0[3]/2;
  const near=named.map(n=>{const b=cp_bb(n);return[n,Math.hypot(b[0]+b[2]/2-cx,b[1]+b[3]/2-cy)]}).sort((a,b)=>a[1]-b[1]).slice(0,7).map(x=>x[0]);return{name:L4(CPT.mixed),list:near}}
 function round(){if(ac)ac.abort();ac=new AbortController();if(!ctx.el.isConnected)return;
  const R=pickRegion();pieces=shuffle(R.list).map((n,i)=>({n,bb:cp_bb(n),col:CP_COL[i%CP_COL.length]}));placed=new Set;miss=0;sel=null;tries={};
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;pieces.forEach(({bb})=>{x0=Math.min(x0,bb[0]);y0=Math.min(y0,bb[1]);x1=Math.max(x1,bb[0]+bb[2]);y1=Math.max(y1,bb[1]+bb[3])});
  const pad=Math.max(18,(x1-x0)*.12);vb=[x0-pad,y0-pad,x1-x0+2*pad,y1-y0+2*pad];if(vb[3]<vb[2]*.5){const e=vb[2]*.5-vb[3];vb[1]-=e/2;vb[3]+=e}
  const nameMode=d>=3,sil=d>=2,labels=!nameMode;
  target=nameMode?pieces[0].n:null;
  const regionName=R.name;
  const prompt=()=>nameMode&&target?cp_F(CPT.place,gn(target)):cp_F(CPT.build,regionName);
  ctx.el.innerHTML=`<div class="cpzh"><p class="prompt" id="cpq"${sea}>${esc(prompt())}</p><span id="cpsay">${sayBtn(prompt(),lang,L4(CPT.listen))}</span><span class="pill" id="cpl">${esc(cp_F(CPT.left,pieces.length))}</span></div>
  <div class="cpzw${sil?' cpz-sil':''}"><svg viewBox="${vb.join(' ')}" id="cpm" preserveAspectRatio="xMidYMid meet"><rect x="${vb[0]-500}" y="${vb[1]-500}" width="${vb[2]+1000}" height="${vb[3]+1000}" fill="#BFDDE6"/>
  ${GEO.filter(g=>!pieces.some(q=>q.n===g[0])).map(([,dd])=>`<path d="${dd}" class="cpz-x"/>`).join('')}
  ${pieces.map((q,i)=>`<path d="${cp_d(q.n)}" class="cpz-s" data-s="${i}"/>`).join('')}<g id="cplab"></g></svg></div>
  <div class="cpzt">${shuffle(pieces.map((_,i)=>i)).map(i=>{const q=pieces[i],b=q.bb,m=Math.max(b[2],b[3])*.08+1;return `<button class="cpzp" data-i="${i}" aria-label="${labels?esc(gn(q.n)):'?'}"><svg viewBox="${b[0]-m} ${b[1]-m} ${b[2]+2*m} ${b[3]+2*m}"><path d="${cp_d(q.n)}" fill="${q.col}" stroke="#fff" stroke-width="${Math.max(b[2],b[3])/60}"/></svg>${labels?`<span${sea}>${esc(gn(q.n))}</span>`:''}</button>`}).join('')}</div>
  <p class="hint"${sea}>${esc(L4(CPT.how))}</p><div class="fb" id="fb" aria-live="polite"></div>`;
  if(pre)autoSay(prompt());
  const sv=$('#cpm',ctx.el),fb=$('#fb',ctx.el);
  const toMap=(x,y)=>{const m=sv.getScreenCTM();if(!m)return null;const q=new DOMPoint(x,y).matrixTransform(m.inverse());return[q.x,q.y]};
  const overMap=(x,y)=>{const r=sv.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom};
  const msg=(t,cls)=>{fb.className='fb '+(cls||'');fb.innerHTML=`<span${sea}>${esc(t)}</span>`;if(pre)say(t,lang)};
  const setPrompt=()=>{$('#cpq',ctx.el).textContent=prompt();$('#cpsay',ctx.el).innerHTML=sayBtn(prompt(),lang,L4(CPT.listen));$('#cpl',ctx.el).textContent=cp_F(CPT.left,pieces.length-placed.size)};
  function tryPlace(i,pt){if(ctx.busy||placed.has(i))return;const q=pieces[i];
   if(nameMode&&q.n!==target){miss++;sfx('bad');const b=$(`.cpzp[data-i="${i}"]`,ctx.el);b.classList.add('cpz-no');setTimeout(()=>b.classList.remove('cpz-no'),400);msg(cp_F(CPT.wrongShape,gn(target)),'bad');return}
   const b=q.bb,cx=b[0]+b[2]/2,cy=b[1]+b[3]/2,tol=Math.max(d<=1?16:11,Math.max(b[2],b[3])*(d<=1?.35:.25));
   if(Math.hypot(pt[0]-cx,pt[1]-cy)<=tol){placed.add(i);const s=$(`.cpz-s[data-s="${i}"]`,sv);s.classList.remove('cpz-hl');s.classList.add('cpz-put');s.style.fill=q.col;sfx('good');say(gn(q.n),lang);
    const pb=$(`.cpzp[data-i="${i}"]`,ctx.el);pb.classList.add('cpz-gone');pb.classList.remove('cpz-on');sel=null;
    if(b[2]*b[3]>=60||d<=1)$('#cplab',sv).insertAdjacentHTML('beforeend',`<text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="middle" font-size="${vb[2]/34}" class="cpz-l">${esc(gn(q.n))}</text>`);
    msg(cp_F(CPT.snap,gn(q.n)),'ok');
    if(placed.size===pieces.length){setTimeout(()=>ctx.win(cp_F(CPT.done,regionName),miss===0,round,'geography:countries'),700);return}
    if(nameMode){target=pieces.find((x,j)=>!placed.has(j)).n}setPrompt();if(nameMode&&pre)autoSay(prompt());return}
   miss++;tries[i]=(tries[i]||0)+1;sfx('bad');let t=L4(CPT.wrongPlace);if(tries[i]>=2){$(`.cpz-s[data-s="${i}"]`,sv).classList.add('cpz-hl');t+=' '+L4(CPT.glow)}msg(t,'bad')}
  // drag + tap-to-place
  $$('.cpzp',ctx.el).forEach(btn=>btn.addEventListener('pointerdown',e=>{if(ctx.busy)return;e.preventDefault();const i=+btn.dataset.i,q=pieces[i];if(labels||pre)say(labels?gn(q.n):'',lang);
   const sx=e.clientX,sy=e.clientY;let moved=false,g=null;const r=sv.getBoundingClientRect(),k=r.width/vb[2];
   const w=Math.max(44,q.bb[2]*k),h=Math.max(44,q.bb[3]*k),sc=Math.max(1,44/Math.max(q.bb[2]*k,q.bb[3]*k));const lift=e.pointerType==='touch'?36:0;
   const mv=ev=>{if(!moved&&Math.hypot(ev.clientX-sx,ev.clientY-sy)<6)return;if(!moved){moved=true;btn.classList.add('cpz-on');
     g=document.createElement('div');g.className='cpzg';const b=q.bb;g.innerHTML=`<svg width="${q.bb[2]*k*sc}" height="${q.bb[3]*k*sc}" viewBox="${b[0]} ${b[1]} ${b[2]} ${b[3]}" style="overflow:visible"><path d="${cp_d(q.n)}" fill="${q.col}" stroke="#fff" stroke-width="${1/k}"/></svg>`;document.body.appendChild(g)}
    g.style.left=(ev.clientX-q.bb[2]*k*sc/2)+'px';g.style.top=(ev.clientY-lift-q.bb[3]*k*sc/2)+'px'};
   const up=ev=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);if(g)g.remove();
    if(!moved){sfx('tap');sel=sel===i?null:i;$$('.cpzp',ctx.el).forEach(x=>x.classList.toggle('cpz-on',+x.dataset.i===sel));return}
    btn.classList.remove('cpz-on');if(ev.type==='pointercancel')return;const x=ev.clientX,y=ev.clientY-lift;if(!overMap(x,y))return;const pt=toMap(x,y);if(pt)tryPlace(i,pt)};
   addEventListener('pointermove',mv,{signal:ac.signal});addEventListener('pointerup',up,{signal:ac.signal});addEventListener('pointercancel',up,{signal:ac.signal})}));
  sv.addEventListener('click',e=>{if(sel==null)return;const pt=toMap(e.clientX,e.clientY);if(pt)tryPlace(sel,pt)});
  addEventListener('llc-pause',()=>{$$('.cpzg').forEach(x=>x.remove())},{signal:ac.signal});
  const watch=setInterval(()=>{if(!ctx.el.isConnected||!sv.isConnected){clearInterval(watch);if(!ctx.el.isConnected&&ac)ac.abort();$$('.cpzg').forEach(x=>x.remove())}},1500)}
 round();
}});
