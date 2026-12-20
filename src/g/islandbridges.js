// Island Bridges (Hashi). Generator idea (grow islands from existing ones, then keep only puzzles whose
// solution is unique) is inspired by "Bridges" in Simon Tatham's Portable Puzzle Collection
// (https://www.chiark.greenend.org.uk/~sgtatham/puzzles/), MIT licence, (c) Simon Tatham and contributors.
// This is a fresh, much smaller implementation; no code was copied.
function islandbridges_rng(s){return()=>{s=s+0x6D2B79F5|0;let x=Math.imul(s^s>>>15,1|s);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}}
// edges between islands that can see each other (nearest island to the right / below)
function islandbridges_edges(W,H,isl){
 const at=new Map(isl.map((p,i)=>[p.y*W+p.x,i])),E=[];
 isl.forEach((p,i)=>{
  for(const[dx,dy]of[[1,0],[0,1]]){let x=p.x+dx,y=p.y+dy;const cells=[];
   while(x<W&&y<H){const j=at.get(y*W+x);if(j!=null){if(cells.length)E.push({a:i,b:j,h:dy===0,cells});break}cells.push(y*W+x);x+=dx;y+=dy}}});
 const occ=new Map();E.forEach((e,k)=>e.cells.forEach(c=>{if(!occ.has(c))occ.set(c,[]);occ.get(c).push(k)}));
 E.forEach(e=>e.cross=[]);occ.forEach(ks=>{for(const a of ks)for(const b of ks)if(a!==b&&E[a].h!==E[b].h&&!E[a].cross.includes(b))E[a].cross.push(b)});
 return E;
}
// counts solutions (stops at `lim`); returns {n, sol} or {n:-1} when the node budget runs out
function islandbridges_solve(isl,E,lim=2,budget=40000){
 const N=isl.length,inc=isl.map(()=>[]);E.forEach((e,k)=>{inc[e.a].push(k);inc[e.b].push(k)});
 let nodes=0,count=0,sol=null,out=false;
 const connected=hi=>{const seen=new Uint8Array(N),st=[0];seen[0]=1;let c=1;while(st.length){const i=st.pop();for(const k of inc[i])if(hi[k]>0){const e=E[k],j=e.a===i?e.b:e.a;if(!seen[j]){seen[j]=1;c++;st.push(j)}}}return c===N};
 function prop(lo,hi){let ch=true;
  while(ch){ch=false;
   for(let i=0;i<N;i++){const num=isl[i].n;let sl=0,sh=0;for(const k of inc[i]){sl+=lo[k];sh+=hi[k]}if(num<sl||num>sh)return false;
    for(const k of inc[i]){const nl=Math.max(lo[k],num-(sh-hi[k])),nh=Math.min(hi[k],num-(sl-lo[k]));if(nl>nh)return false;if(nl!==lo[k]||nh!==hi[k]){sl+=nl-lo[k];sh+=nh-hi[k];lo[k]=nl;hi[k]=nh;ch=true}}}
   for(let k=0;k<E.length;k++)if(lo[k]>0)for(const f of E[k].cross){if(lo[f]>0)return false;if(hi[f]>0){hi[f]=0;ch=true}}}
  return connected(hi)}
 function rec(lo,hi){if(out||count>=lim)return;if(++nodes>budget){out=true;return}
  if(!prop(lo,hi))return;
  // pick an undecided edge at the island with the fewest open options
  let best=-1,bs=1e9;for(let i=0;i<N;i++){let open=0,kk=-1;for(const k of inc[i])if(lo[k]<hi[k]){open+=hi[k]-lo[k];kk=k}if(kk>=0&&open<bs){bs=open;best=kk}}
  if(best<0){count++;if(!sol)sol=Array.from(lo);return}
  for(let v=hi[best];v>=lo[best];v--){const l2=lo.slice(),h2=hi.slice();l2[best]=h2[best]=v;rec(l2,h2);if(out||count>=lim)return}}
 const lo=new Int8Array(E.length),hi=Int8Array.from(E.map(e=>Math.min(2,isl[e.a].n,isl[e.b].n)));
 rec(lo,hi);return out?{n:-1}:{n:count,sol};
}
function islandbridges_gen(W,H,target,seed){
 const R=islandbridges_rng(seed),ri=(a,b)=>a+Math.floor(R()*(b-a+1));
 for(let att=0;att<400;att++){
  const g=new Int8Array(W*H),isl=[],br=[],D=[[1,0],[-1,0],[0,1],[0,-1]];// g: 0 sea, 1 island, 2 bridge
  const put=(x,y)=>{g[y*W+x]=1;isl.push({x,y})};
  const free=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&!g[y*W+x];
  const lonely=(x,y)=>D.every(([dx,dy])=>{const a=x+dx,b=y+dy;return a<0||b<0||a>=W||b>=H||g[b*W+a]!==1});
  put(ri(0,W-1),ri(0,H-1));
  for(let t=0;t<600&&isl.length<target;t++){
   const i=ri(0,isl.length-1),[dx,dy]=D[ri(0,3)],p=isl[i];const maxL=Math.min(Math.max(W,H)>9?6:5,dx?W:H);const L=ri(2,maxL);
   let ok=true;for(let s=1;s<L;s++)if(!free(p.x+dx*s,p.y+dy*s)){ok=false;break}
   const nx=p.x+dx*L,ny=p.y+dy*L;if(!ok||!free(nx,ny)||!lonely(nx,ny))continue;
   for(let s=1;s<L;s++)g[(p.y+dy*s)*W+p.x+dx*s]=2;put(nx,ny);br.push([i,isl.length-1,R()<.38?2:1])}
  if(isl.length<target*.8)continue;
  const n=isl.map(()=>0);br.forEach(([a,b,c])=>{n[a]+=c;n[b]+=c});
  // extra bridges between islands that see each other over open sea make loops
  let E=islandbridges_edges(W,H,isl);
  E.forEach(e=>{if(R()<.22&&e.cells.every(c=>!g[c])&&!br.some(b=>(b[0]===e.a&&b[1]===e.b)||(b[0]===e.b&&b[1]===e.a))){const c=R()<.3?2:1;e.cells.forEach(x=>g[x]=2);br.push([e.a,e.b,c]);n[e.a]+=c;n[e.b]+=c}});
  isl.forEach((p,i)=>p.n=n[i]);
  const r=islandbridges_solve(isl,E,2,30000);
  if(r.n===1)return{W,H,isl,E,sol:r.sol};
 }
 return null;
}

G('islandbridges',{title:'Island Bridges',subj:'Logic',ages:[9,18],desc:'Connect the island villages with bridges so every number is met — a Hashi logic puzzle.',
 t4:{en:'Island Bridges',uz:'Orol koʻpriklari',ru:'Мосты между островами',ar:'جسور الجزر'},
 d4:{en:'Connect the island villages with bridges so every number is met — a Hashi logic puzzle.',uz:'Orol qishloqlarini koʻpriklar bilan bogʻlang, har bir son bajarilsin — Hashi mantiqiy jumbogʻi.',ru:'Соедини деревни на островах мостами, чтобы выполнилось каждое число, — логическая головоломка Хаси.',ar:'صِل قرى الجزر بالجسور حتى يتحقق كل رقم — لغز هاشي المنطقي.'},
 run(ctx){
 css('isbcss',`.ibw{max-width:640px;margin:0 auto;text-align:center}.ibhow{font-size:14px;color:var(--mut);margin:0 auto 8px;max-width:560px;line-height:1.4}
 .ibsea{position:relative;margin:0 auto;border-radius:18px;background:linear-gradient(160deg,#CFE6EC,#A9D2DD);box-shadow:inset 0 0 0 2px rgb(47 95 120/.18);touch-action:none;user-select:none;-webkit-user-select:none;max-width:min(100%,560px)}
 .ibsea svg{display:block;width:100%;height:auto}.ibsea .isl{cursor:pointer}.ibsea .isl circle{fill:#F4E7C6;stroke:#8A6A3A;stroke-width:2.5;transition:fill .2s}
 .ibsea .isl.done circle{fill:#CFE3C2;stroke:#3F7346}.ibsea .isl.over circle{fill:#F6D9D4;stroke:#A4493D}.ibsea .isl.sel circle{stroke:#C99A3B;stroke-width:5}
 .ibsea .isl text{font:800 19px system-ui,sans-serif;fill:#3A2E1C;pointer-events:none}.ibsea .isl.over text{fill:#A4493D}
 .ibsea .br line{stroke:#7A5530;stroke-width:4;stroke-linecap:round}.ibsea .br .hit{stroke:transparent;stroke-width:22;cursor:pointer}.ibsea .br.wr line:not(.hit){stroke:#C0392B}.ibsea .br.gl line:not(.hit){stroke:#C99A3B}
 .ibsea .pv{stroke:#C99A3B;stroke-width:4;stroke-dasharray:6 6;fill:none}.ibsea .flash line:not(.hit){animation:ibf .5s 2}@keyframes ibf{50%{stroke:#C0392B;stroke-width:7}}
 .ibbar{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:12px 0}.ibstat{font-weight:700;margin:8px 0 0;min-height:22px}
 .ibrules{display:flex;flex-wrap:wrap;gap:6px 14px;justify-content:center;font-size:13px;color:var(--mut);margin:4px 0 8px}`);
 const T={
  how:{en:'Each island village needs as many bridges as its number. Drag from one island to another (or tap two islands) to build a bridge. Tap again for a double bridge, once more to remove it.',uz:'Har bir orol qishlogʻiga undagi son qadar koʻprik kerak. Koʻprik qurish uchun bir oroldan boshqasiga suring (yoki ikki orolni bosing). Ikki qavat koʻprik uchun yana bosing, olib tashlash uchun yana bir marta.',ru:'Каждой деревне на острове нужно столько мостов, сколько написано в её числе. Проведи пальцем от острова к острову (или нажми на два острова), чтобы построить мост. Нажми ещё раз — будет двойной мост, ещё раз — мост исчезнет.',ar:'كل قرية على جزيرة تحتاج عددًا من الجسور يساوي رقمها. اسحب من جزيرة إلى أخرى (أو اضغط جزيرتين) لبناء جسر. اضغط مرة أخرى لجسر مزدوج، ومرة ثالثة لإزالته.'},
  r1:{en:'Bridges go straight across.',uz:'Koʻpriklar toʻgʻri chiziqda.',ru:'Мосты идут прямо.',ar:'الجسور مستقيمة.'},r2:{en:'At most 2 between two islands.',uz:'Ikki orol orasida koʻpi bilan 2 ta.',ru:'Между двумя островами — не больше 2.',ar:'جسران على الأكثر بين جزيرتين.'},
  r3:{en:'Bridges never cross.',uz:'Koʻpriklar kesishmaydi.',ru:'Мосты не пересекаются.',ar:'الجسور لا تتقاطع.'},r4:{en:'All villages end up connected.',uz:'Oxirida barcha qishloqlar bogʻlanadi.',ru:'В конце все деревни связаны.',ar:'في النهاية تتصل كل القرى.'},
  undo:{en:'Undo',uz:'Orqaga',ru:'Отменить',ar:'تراجع'},hint:{en:'Hint',uz:'Yordam',ru:'Подсказка',ar:'تلميح'},check:{en:'Check',uz:'Tekshirish',ru:'Проверить',ar:'تحقّق'},
  clear:{en:'Start over',uz:'Qaytadan',ru:'Сначала',ar:'ابدأ من جديد'},newp:{en:'New map',uz:'Yangi xarita',ru:'Новая карта',ar:'خريطة جديدة'},listen:{en:'Listen',uz:'Tingla',ru:'Слушать',ar:'استمع'},
  cross:{en:'That bridge would cross another bridge.',uz:'Bu koʻprik boshqa koʻprikni kesib oʻtadi.',ru:'Этот мост пересёк бы другой мост.',ar:'هذا الجسر سيتقاطع مع جسر آخر.'},
  nosee:{en:'Those two islands can’t see each other in a straight line.',uz:'Bu ikki orol bir-birini toʻgʻri chiziqda koʻrmaydi.',ru:'Эти два острова не видят друг друга по прямой.',ar:'هاتان الجزيرتان لا تتقابلان في خط مستقيم.'},
  left:{en:'Villages finished: {d} of {n}',uz:'Tayyor qishloqlar: {n} tadan {d} ta',ru:'Готово деревень: {d} из {n}',ar:'القرى المكتملة: {d} من {n}'},
  split:{en:'Every number is met, but the villages are in separate groups. All of them must be joined.',uz:'Hamma sonlar bajarildi, lekin qishloqlar alohida guruhlarda. Hammasi bogʻlanishi kerak.',ru:'Все числа выполнены, но деревни разбиты на группы. Нужно соединить все.',ar:'تحققت كل الأرقام لكن القرى في مجموعات منفصلة. يجب أن تتصل كلها.'},
  okSoFar:{en:'No wrong bridges so far — keep going!',uz:'Hozircha notoʻgʻri koʻprik yoʻq — davom eting!',ru:'Пока неверных мостов нет — продолжай!',ar:'لا جسور خاطئة حتى الآن — تابع!'},
  wrongN:{en:'{n} bridge(s) are not right — they are shown in red.',uz:'{n} ta koʻprik notoʻgʻri — ular qizil rangda.',ru:'Неверных мостов: {n} — они показаны красным.',ar:'{n} من الجسور غير صحيحة — تظهر باللون الأحمر.'},
  hWrong:{en:'This bridge is not part of the answer, so it was taken down.',uz:'Bu koʻprik javobga kirmaydi, shuning uchun olib tashlandi.',ru:'Этого моста нет в ответе — он убран.',ar:'هذا الجسر ليس من الحل، لذلك أُزيل.'},
  hAdd:{en:'Here is a bridge from the answer (shown in gold).',uz:'Mana javobdagi bitta koʻprik (oltin rangda).',ru:'Вот один мост из ответа (золотой).',ar:'هذا جسر من الحل (باللون الذهبي).'},
  win:{en:'All the villages are connected! {n} islands, {h}.',uz:'Barcha qishloqlar bogʻlandi! {n} ta orol, {h}.',ru:'Все деревни соединены! Островов: {n}, {h}.',ar:'اتصلت كل القرى! {n} جزيرة، {h}.'},
  noH:{en:'no hints',uz:'yordamsiz',ru:'без подсказок',ar:'بلا تلميحات'},withH:{en:'{n} hint(s)',uz:'{n} ta yordam bilan',ru:'подсказок: {n}',ar:'{n} تلميح'},
  size:{en:'{w}×{h} sea · {n} villages',uz:'{w}×{h} dengiz · {n} ta qishloq',ru:'море {w}×{h} · деревень: {n}',ar:'بحر {w}×{h} · {n} قرية'}};
 const t=(k,v={})=>L4(T[k]).replace(/\{(\w+)\}/g,(_,x)=>v[x]),lang=curLang(),ar=lang==='ar'?' dir="rtl" lang="ar"':'';
 const p=ctx.p,age=+p.age||10;
 // difficulty: sea size and number of villages grow with the level (older players start one step up)
 const LV=[[7,7,8],[7,7,10],[9,9,14],[11,11,20],[13,13,28]];
 const step=Math.min(4,tier(ctx,5)+(age>=13&&ctx.lvl>=3?1:0));
 const S=40;let P=null,cur=null,hist=[],hints=0,sel=-1,seed=0;
 function newPuzzle(){const[w,h,n]=LV[step];seed=(Date.now()^Math.floor(Math.random()*1e9))|0;
  P=islandbridges_gen(w,h,n,seed)||islandbridges_gen(w,h,Math.round(n*.75),seed+1)||islandbridges_gen(7,7,8,seed+2);
  cur=new Int8Array(P.E.length);hist=[];hints=0;sel=-1;ctx.el.__ib=P;draw();msg('')}
 const counts=()=>{const c=P.isl.map(()=>0);P.E.forEach((e,k)=>{c[e.a]+=cur[k];c[e.b]+=cur[k]});return c};
 const linked=()=>{const N=P.isl.length,seen=new Uint8Array(N),st=[0];seen[0]=1;let c=1;while(st.length){const i=st.pop();P.E.forEach((e,k)=>{if(!cur[k])return;const j=e.a===i?e.b:e.b===i?e.a:-1;if(j>=0&&!seen[j]){seen[j]=1;c++;st.push(j)}})}return c===N};
 const cx=i=>P.isl[i].x*S+S/2,cy=i=>P.isl[i].y*S+S/2;
 function bridgeSvg(k,cls=''){const e=P.E[k],n=cur[k];if(!n&&!cls.includes('gl'))return'';const x1=cx(e.a),y1=cy(e.a),x2=cx(e.b),y2=cy(e.b);const o=e.h?[0,4.5]:[4.5,0];
  const ln=(d)=>`<line x1="${x1+o[0]*d}" y1="${y1+o[1]*d}" x2="${x2+o[0]*d}" y2="${y2+o[1]*d}"/>`;
  return `<g class="br ${cls}" data-k="${k}">${n===2?ln(-1)+ln(1):ln(0)}<line class="hit" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/></g>`}
 function draw(){const{W,H}=P,c=counts();const d=P.isl.filter((x,i)=>c[i]===x.n).length;
  ctx.el.innerHTML=`<div class="ibw"><p class="ibhow"${ar}>${esc(t('how'))} ${sayBtn(t('how'),lang,esc(t('listen')))}</p>
  <div class="ibrules"${ar}><span>• ${esc(t('r1'))}</span><span>• ${esc(t('r2'))}</span><span>• ${esc(t('r3'))}</span><span>• ${esc(t('r4'))}</span></div>
  <div class="ibsea" id="ibsea"><svg viewBox="${-S*.15} ${-S*.15} ${W*S+S*.3} ${H*S+S*.3}">${P.E.map((e,k)=>bridgeSvg(k)).join('')}<path class="pv" id="ibpv" d=""/>
  ${P.isl.map((x,i)=>`<g class="isl ${c[i]===x.n?'done':c[i]>x.n?'over':''} ${sel===i?'sel':''}" data-i="${i}"><circle cx="${cx(i)}" cy="${cy(i)}" r="${S*.4}"/><text x="${cx(i)}" y="${cy(i)+7}" text-anchor="middle">${x.n}</text></g>`).join('')}</svg></div>
  <p class="ibstat" id="ibst"${ar}>${esc(t('left',{d,n:P.isl.length}))} · <span class="muted small">${esc(t('size',{w:W,h:H,n:P.isl.length}))}</span></p><p class="fb" id="fb"${ar}></p>
  <div class="ibbar"><button class="btn" id="ibu">${esc(t('undo'))}</button><button class="btn" id="ibc">${esc(t('check'))}</button><button class="btn" id="ibh">${esc(t('hint'))}</button><button class="btn" id="ibr">${esc(t('clear'))}</button><button class="btn" id="ibn">${esc(t('newp'))}</button></div></div>`;
  bind()}
 const msg=(s,cls='')=>{const f=$('#fb',ctx.el);if(f){f.className='fb '+cls;f.textContent=s}};
 function edgeBetween(i,j){return P.E.findIndex(e=>(e.a===i&&e.b===j)||(e.a===j&&e.b===i))}
 function cycle(k){if(ctx.busy)return;const e=P.E[k];if(cur[k]===0){const blk=e.cross.find(f=>cur[f]>0);if(blk!=null){sfx('bad');msg(t('cross'),'bad');const g=$(`.br[data-k="${blk}"]`,ctx.el);if(g){g.classList.add('flash')}return}}
  hist.push(cur.slice());cur[k]=(cur[k]+1)%3;sfx(cur[k]?'tap':'whoosh');sel=-1;draw();after()}
 function after(){const c=counts();if(P.isl.every((x,i)=>c[i]===x.n)){if(linked()){win()}else msg(t('split'),'bad')}}
 function win(){const h=hints?t('withH',{n:hints}):t('noH');ctx.el.__ibDone=true;setTimeout(()=>{if(!ctx.el.isConnected)return;ctx.win(t('win',{n:P.isl.length,h}),hints===0,newPuzzle,'logic')},350)}
 function bind(){const sea=$('#ibsea',ctx.el),svg=$('svg',sea);const pt=ev=>{const r=svg.getBoundingClientRect(),m=S*.15;return[(ev.clientX-r.left)*(P.W*S+2*m)/r.width-m,(ev.clientY-r.top)*(P.H*S+2*m)/r.height-m]};
  const islAt=(x,y)=>P.isl.findIndex((q,i)=>Math.hypot(cx(i)-x,cy(i)-y)<S*.9);
  // neighbour of island i in the drag direction
  const nb=(i,dx,dy)=>{let best=-1,bd=1e9;P.E.forEach((e,k)=>{const j=e.a===i?e.b:e.b===i?e.a:-1;if(j<0)return;const vx=P.isl[j].x-P.isl[i].x,vy=P.isl[j].y-P.isl[i].y;if(Math.sign(vx)===Math.sign(dx)&&Math.sign(vy)===Math.sign(dy)){const d=Math.abs(vx)+Math.abs(vy);if(d<bd){bd=d;best=k}}});return best};
  sea.onpointerdown=ev=>{const[x,y]=pt(ev);const g=ev.target.closest('.br');const i=islAt(x,y);
   if(i<0){if(g){cycle(+g.dataset.k)}else if(sel>=0){sel=-1;draw()}return}
   ev.preventDefault();try{sea.setPointerCapture(ev.pointerId)}catch(e){}let k=-1;const pv=$('#ibpv',sea);
   sea.onpointermove=e2=>{const[x2,y2]=pt(e2);const dx=x2-cx(i),dy=y2-cy(i);if(Math.hypot(dx,dy)<S*.6){k=-1;pv.setAttribute('d','');return}
    const h=Math.abs(dx)>Math.abs(dy);k=nb(i,h?Math.sign(dx):0,h?0:Math.sign(dy));
    if(k>=0){const e=P.E[k],j=e.a===i?e.b:e.a;pv.setAttribute('d',`M${cx(i)} ${cy(i)}L${cx(j)} ${cy(j)}`)}else pv.setAttribute('d','')};
   sea.onpointerup=sea.onpointercancel=e2=>{sea.onpointermove=sea.onpointerup=sea.onpointercancel=null;pv.setAttribute('d','');
    if(e2.type==='pointercancel')return;
    if(k>=0){cycle(k);return}
    // tap: select, or connect with the selected island
    if(sel>=0&&sel!==i){const kk=edgeBetween(sel,i);if(kk>=0){cycle(kk);return}msg(t('nosee'),'bad');sel=i;draw();msg(t('nosee'),'bad');return}
    sel=sel===i?-1:i;sfx('tap');draw()}};
  $('#ibu',ctx.el).onclick=()=>{if(hist.length){cur=hist.pop();sel=-1;draw()}};
  $('#ibr',ctx.el).onclick=()=>{if(cur.some(Boolean)){hist.push(cur.slice());cur.fill(0);sel=-1;draw()}};
  $('#ibn',ctx.el).onclick=()=>{sfx('whoosh');newPuzzle()};
  $('#ibc',ctx.el).onclick=()=>{const wr=[];cur.forEach((v,k)=>{if(v&&v>P.sol[k])wr.push(k)});if(wr.length){hints++;wr.forEach(k=>{const g=$(`.br[data-k="${k}"]`,ctx.el);g&&g.classList.add('wr')});msg(t('wrongN',{n:wr.length}),'bad')}else msg(t('okSoFar'),'ok')};
  $('#ibh',ctx.el).onclick=()=>{hints++;let k=cur.findIndex((v,k)=>v>P.sol[k]);
   if(k>=0){hist.push(cur.slice());cur[k]=P.sol[k];draw();msg(t('hWrong'));after();return}
   k=cur.findIndex((v,k)=>v<P.sol[k]);if(k<0)return;hist.push(cur.slice());cur[k]=P.sol[k];draw();const g=$(`.br[data-k="${k}"]`,ctx.el);g&&g.classList.add('gl');msg(t('hAdd'));after()}}
 newPuzzle();
}});
