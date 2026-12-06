// ================= GAMES =================
const G=(id,o)=>ACT[id]={kind:'game',...o};
const css=(id,t)=>{if(!document.getElementById(id)){const s=document.createElement('style');s.id=id;s.textContent=t;document.head.appendChild(s)}};

// ---------- Puzzle Garage (sliding vehicles, BFS-verified boards) ----------
G('garage',{title:'Puzzle Garage',subj:'Logic',desc:'Slide the cars and trucks to clear a path for the red car.',run(ctx){
 css('gcss',`.gwrap{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;justify-items:center}
 .gb{position:relative;width:min(100%,420px);aspect-ratio:1;background:#3C4441;border-radius:18px;padding:6px;box-shadow:inset 0 0 0 4px #2C3230,0 8px 20px rgb(0 0 0/.15);display:grid;grid-template:repeat(6,1fr)/repeat(6,1fr);gap:4px}
 .gc{border-radius:6px;background:#47504C;border:1px dashed rgb(255 255 255/.08);padding:0}
 .gv{position:relative;border-radius:12px;border:0;margin:2px;background-image:linear-gradient(rgb(255 255 255/.28),rgb(0 0 0/.1));box-shadow:inset 0 -4px 0 rgb(0 0 0/.22),0 4px 8px rgb(0 0 0/.3);transition:transform .15s;padding:0}
 .gv:active{transform:scale(.97)}
 .gv::before,.gv::after{content:"";position:absolute;background:rgb(25 35 45/.55);border-radius:4px}
 .gv.h::before{top:20%;bottom:20%;right:16%;width:13%}.gv.h::after{top:24%;bottom:24%;left:14%;width:9%}
 .gv.v::before{left:20%;right:20%;bottom:16%;height:13%}.gv.v::after{left:24%;right:24%;top:14%;height:9%}
 .gv.red{background-color:#C2412F}.gv.red.h::before{background:rgb(255 255 255/.55)}
 .gv.sel{outline:4px solid var(--brass);outline-offset:-2px}
 .gexit{position:absolute;right:-14px;width:14px;border-radius:0 8px 8px 0;background:var(--brass);display:grid;place-items:center;color:#fff;font-weight:900;font-size:12px}`);
 const COL=['#7C8A6E','#A8874F','#5D6B7A','#8A6A5B','#6E7F73','#B49A6A','#4F5D52','#9A7F65','#7A6F8C','#5E7A86','#8C7B4F','#6B5E52'];
 function solve(vs){
  const N=6,key=st=>st.join(',');
  const start=vs.map(v=>v.h?v.c:v.r),seen=new Map([[key(start),0]]);let q=[start];
  while(q.length){const nq=[];for(const st of q){const d=seen.get(key(st));
   if(st[0]===4)return d;
   const occ=Array.from({length:6},()=>Array(6).fill(-1));
   vs.forEach((v,i)=>{for(let k=0;k<v.len;k++){const r=v.h?v.r:st[i]+k,c=v.h?st[i]+k:v.c;occ[r][c]=i}});
   vs.forEach((v,i)=>{for(const dir of[-1,1]){let p=st[i];while(true){const np=p+dir;const lead=dir<0?np:np+v.len-1;if(lead<0||lead>5)break;const r=v.h?v.r:lead,c=v.h?lead:v.c;if(occ[r][c]!==-1)break;p=np;const ns=[...st];ns[i]=p;const k=key(ns);if(!seen.has(k)){if(seen.size>40000)return -1;seen.set(k,d+1);nq.push(ns)}}}});
  }q=nq}return -1;
 }
 function gen(L){
  const want=[[2,5],[5,9],[8,14],[11,22]][L],count=[5,8,10,12][L];let best=null;
  const t0=performance.now();for(let t=0;t<260&&performance.now()-t0<900;t++){
   const vs=[{r:2,c:rnd(0,1),len:2,h:true,red:true}];const occ=Array.from({length:6},()=>Array(6).fill(0));occ[2][vs[0].c]=occ[2][vs[0].c+1]=1;
   for(let k=0;k<count*3&&vs.length<=count;k++){const h=Math.random()<.5,len=Math.random()<.3?3:2;const r=h?rnd(0,5):rnd(0,6-len),c=h?rnd(0,6-len):rnd(0,5);if(h&&r===2)continue;
    let ok=true;for(let i=0;i<len;i++){if(occ[h?r:r+i][h?c+i:c])ok=false}if(!ok)continue;for(let i=0;i<len;i++)occ[h?r:r+i][h?c+i:c]=1;vs.push({r,c,len,h})}
   const m=solve(vs);if(m<1)continue;
   if(m>=want[0]&&m<=want[1])return{vs,m};
   if(m<=want[1]&&(!best||m>best.m))best={vs,m};
  }return best;
 }
 let B,moves,sel,limit;
 function round(){const g=gen(ctx.L);B=g.vs.map(v=>({...v}));B.min=g.m;B.orig=g.vs.map(v=>({...v}));moves=0;sel=0;limit=ctx.L>=2?g.m*2+2:0;B.resets=0;draw()}
 function occAt(r,c){return B.findIndex(v=>v.h?(v.r===r&&c>=v.c&&c<v.c+v.len):(v.c===c&&r>=v.r&&r<v.r+v.len))}
 function slideTo(i,r,c){const v=B[i];
  if(v.h){if(r!==v.r)return false;const target=c<v.c?c:c-v.len+1;const step=Math.sign(target-v.c);if(!step)return false;for(let x=v.c;x!==target;x+=step){const lead=step<0?x-1:x+v.len;if(occAt(v.r,lead)!==-1)return false}v.c=target}
  else{if(c!==v.c)return false;const target=r<v.r?r:r-v.len+1;const step=Math.sign(target-v.r);if(!step)return false;for(let y=v.r;y!==target;y+=step){const lead=step<0?y-1:y+v.len;if(occAt(lead,v.c)!==-1)return false}v.r=target}
  moves++;return true}
 function draw(){
  ctx.el.innerHTML=`<div class="gwrap"><p class="prompt" style="margin:0">Get the red car to the exit →</p>
  <div class="gb" id="gb"></div>
  <div class="row"><span class="pill">Moves: ${moves}${limit?' / '+limit:''}</span><span class="pill">Best possible: ${B.min}</span><button class="btn sm" id="rs">Reset board</button><button class="btn sm" id="nw">New board</button></div>
  <p class="hint">Tap a vehicle, then tap an empty square in its lane. Cars only slide forwards and backwards.</p><div class="fb" id="fb"></div></div>`;
  const gb=$('#gb');
  for(let r=0;r<6;r++)for(let c=0;c<6;c++){const b=document.createElement('button');b.className='gc';b.style.gridArea=`${r+1}/${c+1}`;b.setAttribute('aria-label',`row ${r+1} column ${c+1}`);b.onclick=()=>tap(r,c);gb.appendChild(b)}
  B.forEach((v,i)=>{const b=document.createElement('button');b.className='gv '+(v.h?'h':'v')+(v.red?' red':'')+(i===sel?' sel':'');b.style.gridArea=`${v.r+1}/${v.c+1}/span ${v.h?1:v.len}/span ${v.h?v.len:1}`;if(!v.red)b.style.backgroundColor=COL[i%COL.length];b.setAttribute('aria-label',v.red?'red car':'vehicle');b.onclick=()=>{sel=i;draw()};gb.appendChild(b)});
  const ex=document.createElement('div');ex.className='gexit';ex.style.cssText='top:calc(6px + (100% - 12px)*2/6);height:calc((100% - 12px)/6)';ex.textContent='›';gb.appendChild(ex);
  $('#rs').onclick=()=>{B.forEach((v,i)=>Object.assign(v,B.orig[i]));moves=0;B.resets++;draw()};
  $('#nw').onclick=round;
 }
 function tap(r,c){if(sel==null)return;if(!slideTo(sel,r,c)){$('#fb').className='fb bad';$('#fb').textContent='That vehicle can’t slide there — something is in the way, or it’s not in its lane.';return}
  draw();if(B[0].c===4){ctx.win(moves<=B.min?'Perfect parking!':'You cleared the way!',B.resets===0&&(!limit||moves<=limit),round,'planning')}
  else if(limit&&moves>=limit){$('#fb').className='fb bad';$('#fb').textContent='Out of moves on this board. Tap Reset board to try again.'}}
 round();
}});

// ---------- Number Trails ----------
G('trails',{title:'Number Trails',subj:'Math',desc:'Tap tiles in the right order to complete the trail.',run(ctx){
 css('tcss',`.tb{display:grid;gap:8px;grid-template-columns:repeat(var(--n),minmax(0,1fr));max-width:520px;margin:0 auto}
 .tt{aspect-ratio:1;border-radius:14px;border:0;background:linear-gradient(#FFFBF2,#EFE4CE);color:#313B33;box-shadow:0 4px 0 #CDBB97,0 6px 10px rgb(0 0 0/.08);font-weight:800;font-size:clamp(15px,3.6vw,22px);transition:transform .08s,box-shadow .08s}.tt:active{transform:translateY(3px);box-shadow:0 1px 0 #CDBB97}
 .tt.done{background:var(--pri);color:var(--onpri);border-color:var(--pri)}.tt.g1{background:#E8DCC2;color:#313B33}.tt.g2{background:#D5E0CF;color:#313B33}.tt.g3{background:#E3D2C8;color:#313B33}.tt.g4{background:#D6DAE2;color:#313B33}.tt.pick{outline:3px solid var(--brass)}`);
 let mist;
 function round(){mist=0;const L=ctx.L,lv=ctx.lvl;
  if(L===0){const n=Math.min(8+Math.floor(lv/3),20);const seq=Array.from({length:n},(_,i)=>i+1);board(`Tap 1 to ${n} in order`,shuffle(seq).map(x=>({t:x,v:x})),seq,'counting')}
  else if(L===1){const k=rnd(2,Math.min(9,3+Math.floor(lv/4)));const seq=Array.from({length:8},(_,i)=>k*(i+1));const pool=new Set(seq);const extra=[];while(extra.length<8){const x=rnd(2,k*9);if(x%k)extra.push(x)}board(`Tap the multiples of ${k}, from smallest to largest`,shuffle([...seq,...extra]).map(x=>({t:x,v:x})),seq,'multiplication')}
  else if(L===2)equiv();
  else{const vals=shuffle([['1/4',.25],['0.3',.3],['35%',.35],['2/5',.4],['0.45',.45],['1/2',.5],['55%',.55],['3/5',.6],['2/3',2/3],['0.7',.7],['3/4',.75],['80%',.8],['−1/2',-.5],['−0.2',-.2],['0.05',.05],['9/10',.9]]).slice(0,12);const seq=[...vals].sort((a,b)=>a[1]-b[1]).map(x=>x[1]);board('Tap from smallest to largest value',vals.map(x=>({t:x[0],v:x[1]})),seq,'comparing numbers')}
 }
 function board(prompt,tiles,seq,skill){let i=0;const n=Math.ceil(Math.sqrt(tiles.length));
  ctx.el.innerHTML=`<p class="prompt">${prompt}</p><div class="tb" style="--n:${n}">${tiles.map((t,j)=>`<button class="tt" data-j="${j}">${esc(t.t)}</button>`).join('')}</div><div class="fb" id="fb"></div>`;
  $$('.tt',ctx.el).forEach(b=>b.onclick=()=>{const t=tiles[b.dataset.j];if(b.classList.contains('done'))return;
   if(t.v===seq[i]){b.classList.add('done');i++;$('#fb').textContent='';if(i===seq.length)ctx.win('Trail complete!',mist===0,round,skill)}
   else{mist++;b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),400);$('#fb').className='fb bad';$('#fb').textContent=mist>2?`Next is ${tiles.find(x=>x.v===seq[i]).t}`:'Not that one yet — look again.'}})}
 function equiv(){const sets=shuffle([['1/2','0.5','50%'],['1/4','0.25','25%'],['3/4','0.75','75%'],['1/5','0.2','20%'],['3/10','0.3','30%'],['2/5','0.4','40%'],['1/10','0.1','10%'],['9/10','0.9','90%']]).slice(0,4);
  const tiles=shuffle(sets.flatMap((s,g)=>s.map(t=>({t,g}))));let cur=[],found=0;
  ctx.el.innerHTML=`<p class="prompt">Find the groups of three equal values (fraction, decimal and percent)</p><div class="tb" style="--n:4">${tiles.map((t,j)=>`<button class="tt" data-j="${j}">${t.t}</button>`).join('')}</div><div class="fb" id="fb"></div>`;
  $$('.tt',ctx.el).forEach(b=>b.onclick=()=>{if(b.dataset.lock)return;const t=tiles[b.dataset.j];if(cur.includes(b)){cur=cur.filter(x=>x!==b);b.classList.remove('pick');return}
   cur.push(b);b.classList.add('pick');if(cur.length===3){const gs=cur.map(x=>tiles[x.dataset.j].g);if(gs.every(g=>g===gs[0])){found++;cur.forEach(x=>{x.classList.remove('pick');x.classList.add('g'+found);x.dataset.lock=1});$('#fb').className='fb ok';$('#fb').textContent='Equal values — nice!';if(found===4)ctx.win('All groups found!',mist===0,round,'fractions, decimals and percents')}
   else{mist++;$('#fb').className='fb bad';$('#fb').textContent='Those three are not all equal.';cur.forEach(x=>{x.classList.remove('pick');x.classList.add('shake');setTimeout(()=>x.classList.remove('shake'),400)})}cur=[]}})}
 round();
}});

// ---------- Memory ----------
G('memory',{title:'Memory',subj:'Language',desc:'Flip cards and find the matching pairs.',langs:'EN · UZ · RU · AR',run(ctx){
 css('mcss',`.mb{display:grid;gap:8px;grid-template-columns:repeat(var(--n),minmax(0,1fr));max-width:560px;margin:0 auto}
 .mc{aspect-ratio:3/4;border:0;background:none;padding:0;perspective:600px}
 .mc .in{position:relative;display:block;width:100%;height:100%;transition:transform .35s;transform-style:preserve-3d}
 .mc.up .in,.mc.got .in{transform:rotateY(180deg)}
 .mc .fc,.mc .bc{position:absolute;inset:0;border-radius:14px;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:grid;place-items:center;padding:4px;box-shadow:0 4px 10px rgb(0 0 0/.12)}
 .mc .bc{background:#313B33 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 28 28'%3E%3Cpath d='M14 3l3 6 6-3-3 6 6 3-6 3 3 6-6-3-3 6-3-6-6 3 3-6-6-3 6-3-3-6 6 3z' fill='none' stroke='%23C9A86A' stroke-width='1.2' opacity='.6'/%3E%3C/svg%3E");border:3px solid #C9A86A}
 .mc .fc{transform:rotateY(180deg);background:#FFFBF2;color:#313B33;border:2px solid #E2DACA;font-weight:800;font-size:clamp(13px,3vw,18px);line-height:1.15}
 .mc.got .fc{background:#E4EFDF;border-color:#3F7346}
 .mc .em{font-size:clamp(28px,7vw,42px)}`);
 let flips;
 function round(){flips=0;const L=ctx.L,lg=ctx.lang;let pairs;
  if(L===0)pairs=shuffle(VOCAB).slice(0,6).map(v=>[`<span class="em">${pic(v.p)}</span>`,`<span class="em">${pic(v.p)}</span>`]);
  else if(L===1)pairs=shuffle(VOCAB).slice(0,8).map(v=>[`<span class="em">${pic(v.p)}</span>`,`<span class="${lg==='ar'?'ar':''}">${esc(v[lg])}</span>`]);
  else if(L===2)pairs=shuffle([[6,7],[7,8],[8,9],[6,8],[7,9],[9,9],[12,4],[11,6],[8,8],[6,6]]).slice(0,8).map(([a,b])=>[`${a} × ${b}`,`${a*b}`]);
  else pairs=shuffle([['3/8','37.5%'],['1/3','33⅓%'],['5/8','62.5%'],['7/20','35%'],['2³','8'],['√81','9'],['10²','100'],['0.125','1/8'],['4/5','80%'],['3²+4²','5²']]).slice(0,10);
  const cards=shuffle(pairs.flatMap((p,i)=>[{h:p[0],i},{h:p[1],i}]));const n=cards.length<=12?4:cards.length<=16?4:5;
  let open=[],got=0;
  ctx.el.innerHTML=`<p class="prompt">${L===1?'Match each picture to its word':'Find the matching pairs'}</p><div class="mb" style="--n:${n}">${cards.map((c,j)=>`<button class="mc" data-j="${j}" aria-label="card"><span class="in"><span class="bc"></span><span class="fc">${c.h}</span></span></button>`).join('')}</div><p class="hint" id="fl">Flips: 0</p>`;
  $$('.mc',ctx.el).forEach(b=>b.onclick=()=>{if(open.length>=2||b.classList.contains('up')||b.classList.contains('got'))return;b.classList.add('up');SFX.tone(500,.04,'sine',.06);open.push(b);
   if(open.length===2){flips++;$('#fl').textContent='Flips: '+flips;const[a,d]=open;if(cards[a.dataset.j].i===cards[d.dataset.j].i){setTimeout(()=>{a.classList.add('got');d.classList.add('got');SFX.tone(760,.1,'triangle',.1);open=[];got++;if(got===pairs.length)ctx.win('All pairs found!',flips<=pairs.length*1.6,round,'memory and vocabulary')},250)}
    else setTimeout(()=>{open.forEach(x=>x.classList.remove('up'));open=[]},900)}})
 }
 round();
}});

// ---------- Spelling ----------
G('spelling',{title:'Spelling',subj:'Language',desc:'Build the word from letter tiles.',langs:'EN · UZ · RU · AR',run(ctx){
 css('scss',`.slots,.tiles{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:12px 0}
 .sl,.ti{min-width:48px;height:56px;padding:0 10px;border-radius:12px;font-size:24px;font-weight:800;display:grid;place-items:center}
 .sl{border:2px dashed var(--line);background:transparent}.sl.f{border:0;background:linear-gradient(#FFF8EA,#EBDDC4);color:#313B33;box-shadow:0 3px 0 #C2AA7E}
 .ti{border:0;background:linear-gradient(#FFF8EA,#EBDDC4);color:#313B33;box-shadow:0 4px 0 #C2AA7E,0 6px 10px rgb(0 0 0/.1);transition:transform .08s}.ti:active{transform:translateY(3px)}.ti.used{visibility:hidden}.pic{font-size:72px;text-align:center;line-height:1.1}.model{text-align:center;font-size:28px;letter-spacing:.12em;color:var(--mut);opacity:.55}`);
 const toks=(w,lg)=>{if(lg!=='uz')return Array.from(w);const out=[];for(let i=0;i<w.length;){const d=UZ_DIGRAPHS.find(x=>w.startsWith(x,i));if(d){out.push(d);i+=d.length}else{out.push(w[i]);i++}}return out};
 const ALPH={en:'abcdefghijklmnopqrstuvwxyz',uz:'abdefghijklmnopqrstuvxyz',ru:'абвгдеёжзийклмнопрстуфхцчшщыэюя',ar:'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'};
 let tries;
 function round(){tries=0;const L=ctx.L;const lg=L>=2&&ctx.lang==='en'?'en':ctx.lang;let word,clue,model='',extra=0;
  if(L>=2&&lg==='en'){const d=pick(DEFS);word=d[0];clue=`<p class="prompt">${esc(d[1])}</p>`;extra=L===2?2:3}
  else{const v=pick(VOCAB.filter(v=>toks(v[lg],lg).length<=(L===0?5:8)));word=v[lg];clue=`<div class="pic">${pic(v.p)}</div>`;if(L===0)model=word;extra=L===0?0:2;if(lg!=='en'&&L>=1)clue+=`<p class="hint" style="text-align:center">English: ${esc(v.en)}</p>`}
  const t=toks(word,lg);const al=Array.from(ALPH[lg]);const pool=[...t];for(let i=0;i<extra;i++)pool.push(pick(al));
  const tiles=shuffle(pool).map((x,i)=>({x,i,used:false}));const slots=Array(t.length).fill(null);const rtl=lg==='ar';
  const draw=()=>{ctx.el.innerHTML=`${clue}${model?`<div class="model ${rtl?'ar':''}">${esc(model)}</div>`:''}<div class="row" style="justify-content:center">${sayBtn(word,lg,'Hear the word')}</div>
   <div class="slots ${rtl?'ar':''}" dir="${rtl?'rtl':'ltr'}">${slots.map((s,i)=>`<button class="sl ${s!=null?'f':''}" data-s="${i}">${s!=null?esc(tiles[s].x):''}</button>`).join('')}</div>
   <div class="tiles ${rtl?'ar':''}">${tiles.map(tl=>`<button class="ti ${tl.used?'used':''}" data-t="${tl.i}">${esc(tl.x)}</button>`).join('')}</div><div class="fb" id="fb"></div>`;
   $$('.ti',ctx.el).forEach(b=>b.onclick=()=>{const k=slots.indexOf(null);if(k<0)return;const tl=tiles[b.dataset.t];tl.used=true;slots[k]=tl.i;draw();check()});
   $$('.sl',ctx.el).forEach(b=>b.onclick=()=>{const s=slots[b.dataset.s];if(s==null)return;tiles[s].used=false;slots[b.dataset.s]=null;draw()})};
  const check=()=>{if(slots.includes(null))return;const built=slots.map(s=>tiles[s].x).join('');if(built===word){ctx.win(rtl?'أحسنت!':'Spelled it!',tries===0,round,'spelling')}else{tries++;$('#fb').className='fb bad';$('#fb').textContent='Not quite. Tap a letter to take it back.'}};
  draw()}
 round();
}});

// ---------- Balance Scale (pre-algebra) ----------
G('balance',{title:'Balance Scale',subj:'Math',desc:'Find the mystery weight that makes both sides balance.',run(ctx){
 css('bcss',`.scale{width:100%;max-width:520px;margin:0 auto;display:block}.pan{display:flex;flex-wrap:wrap;gap:3px;justify-content:center;align-content:flex-end;height:122px}
 .wt{min-width:30px;height:30px;border-radius:50%;background:var(--brass);color:#fff;font-weight:800;display:grid;place-items:center;font-size:15px;padding:0 6px}.bx{width:32px;height:32px;border-radius:8px;background:var(--pri);color:var(--onpri);font-weight:800;display:grid;place-items:center;font-style:italic}
 .stepper{display:flex;align-items:center;gap:10px;justify-content:center}.stepper b{font-size:32px;min-width:60px;text-align:center}`);
 let P2,guess,weighs;
 function round(){weighs=0;const L=ctx.L,lv=ctx.lvl;let x,l,r;
  if(L===0){const n=rnd(3,6+Math.floor(lv/6));P2={mode:'blocks',left:{x:0,k:n},right:{x:0,k:0},ans:n};guess=rnd(0,2)}
  else if(L===1){x=rnd(2,9+lv);const a=rnd(1,12);P2={mode:'x',left:{x:1,k:a},right:{x:0,k:x+a},ans:x};guess=0}
  else if(L===2){x=rnd(2,9);const a=rnd(2,4),b=rnd(1,10);P2={mode:'x',left:{x:a,k:b},right:{x:0,k:a*x+b},ans:x};guess=0}
  else{x=rnd(2,12);const c=rnd(1,3),a=c+rnd(1,3),b=rnd(1,8);P2={mode:'x',left:{x:a,k:b},right:{x:c,k:(a-c)*x+b},ans:x};guess=0}
  draw(0)}
 const side=(s,v)=>P2.mode==='blocks'?s.k:s.x*v+s.k;
 function items(s){let h='';for(let i=0;i<s.x;i++)h+='<span class="bx">x</span>';if(P2.mode==='blocks'){for(let i=0;i<s.k;i++)h+='<span class="wt">1</span>'}else if(s.k)h+=`<span class="wt">${s.k}</span>`;return h}
 function draw(tilt){const L=P2.left,R=P2.mode==='blocks'?{x:0,k:guess}:P2.right;const ang=Math.max(-14,Math.min(14,tilt*14));
  const eq=P2.mode==='blocks'?'':`${L.x>1?L.x:''}x${L.k?' + '+L.k:''} = ${R.x?(R.x>1?R.x:'')+'x + ':''}${R.k}`;
  ctx.el.innerHTML=`<p class="prompt">${P2.mode==='blocks'?'Add or remove weights so both sides balance.':'What must x be to balance the scale?'}</p>${eq?`<p class="hint" style="text-align:center;font-size:20px;font-weight:800">${eq}</p>`:''}
  <svg class="scale" viewBox="0 0 400 230" aria-hidden="true"><path d="M185 222h30l-6-134h-18z" fill="var(--soft)"/><circle cx="200" cy="88" r="8" fill="var(--brass)"/>
  <g style="transform:rotate(${ang}deg);transform-origin:200px 88px;transition:transform .6s"><rect x="20" y="84" width="360" height="8" rx="4" fill="var(--pri)"/>
  <path d="M80 92v66M320 92v66" stroke="var(--line)" stroke-width="2"/>
  <rect x="10" y="158" width="140" height="8" rx="4" fill="var(--brass)"/><rect x="250" y="158" width="140" height="8" rx="4" fill="var(--brass)"/>
  <foreignObject x="10" y="34" width="140" height="122"><div class="pan" xmlns="http://www.w3.org/1999/xhtml">${items(L)}</div></foreignObject>
  <foreignObject x="250" y="34" width="140" height="122"><div class="pan" xmlns="http://www.w3.org/1999/xhtml">${items(R)}</div></foreignObject></g></svg>
  <div class="stepper"><button class="btn" id="mn" aria-label="less">−</button><b>${P2.mode==='blocks'?guess:'x = '+guess}</b><button class="btn" id="pl" aria-label="more">+</button></div>
  <div class="row" style="justify-content:center;margin-top:12px"><button class="btn pri" id="wg">Weigh it</button></div><div class="fb" id="fb" style="text-align:center"></div>`;
  $('#mn').onclick=()=>{guess=Math.max(0,guess-1);draw(0)};$('#pl').onclick=()=>{guess=Math.min(60,guess+1);draw(0)};
  $('#wg').onclick=()=>{weighs++;const lv=P2.mode==='blocks'?L.k:side(P2.left,guess),rv=P2.mode==='blocks'?guess:side(P2.right,guess);const t=lv>rv?-1:lv<rv?1:0;draw(t);const fb=$('#fb');
   if(!t){ctx.win(P2.mode==='blocks'?'Balanced!':`x = ${guess}. Balanced!`,weighs===1,round,P2.mode==='blocks'?'equality':'equations')}
   else{fb.className='fb bad';fb.textContent=(lv>rv?'The left side is heavier.':'The right side is heavier.')+(P2.mode==='x'?` Left = ${lv}, right = ${rv}.`:'')}}}
 round();
}});

// ---------- Bakery Orders (fractions) ----------
G('bakery',{title:'Bakery Orders',subj:'Math',desc:'Cut pies into equal slices and fill each fraction order.',run(ctx){
 css('kcss',`.pie{width:min(260px,70vw);display:block;margin:0 auto}.pie path{cursor:pointer;stroke:var(--card);stroke-width:3}.cutters{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:10px 0}.cutters button.on{background:var(--pri);color:var(--onpri)}`);
 const F=(n,d)=>`<span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1;vertical-align:middle;font-weight:800"><span>${n}</span><span style="border-top:2px solid;padding-top:2px">${d}</span></span>`;
 let order,cut,on,tries;
 function round(){tries=0;const L=ctx.L;
  if(L===0){order=pick([{t:'half a pie',n:1,d:2,c:[2,4]},{t:'a quarter of a pie',n:1,d:4,c:[2,4]},{t:'three quarters of a pie',n:3,d:4,c:[2,4]}])}
  else if(L===1){const d=pick([3,4,5,6,8]);const n=rnd(1,d-1);order={n,d,c:[2,3,4,5,6,8,10,12],eq:Math.random()<.4}}
  else if(L===2){const[a,b]=pick([[2,3],[2,4],[3,4],[2,6],[3,6],[4,6]]);order={n:a+b,d:a*b,parts:[[1,a],[1,b]],c:[2,3,4,5,6,8,10,12]};const g=gcd(order.n,order.d);order.n/=g;order.d/=g}
  else{const pr=pick([[[3,4],[1,6]],[[5,6],[1,4]],[[2,3],[1,4]],[[7,12],[1,6]],[[3,4],[1,3]]]);const n=pr[0][0]*pr[1][1]-pr[1][0]*pr[0][1],d=pr[0][1]*pr[1][1];const g=gcd(n,d);order={n:n/g,d:d/g,minus:pr,c:[2,3,4,6,8,10,12]}}
  cut=order.c[0];on=new Set();draw()}
 function draw(){const R=120,cx=130,cy=130;let paths='';for(let i=0;i<cut;i++){const a0=-Math.PI/2+i*2*Math.PI/cut,a1=a0+2*Math.PI/cut;const x0=cx+R*Math.cos(a0),y0=cy+R*Math.sin(a0),x1=cx+R*Math.cos(a1),y1=cy+R*Math.sin(a1);
  paths+=cut===1?`<circle cx="${cx}" cy="${cy}" r="${R}" data-i="0" fill="${on.has(0)?'#B5562F':'#F3E6CC'}"/>`:`<path data-i="${i}" d="M${cx} ${cy}L${x0} ${y0}A${R} ${R} 0 0 1 ${x1} ${y1}Z" fill="${on.has(i)?'#B5562F':'#F3E6CC'}"/>`}
  let txt=order.t?`Order: <b>${order.t}</b>`:order.parts?`Order: ${F(1,order.parts[0][1])} + ${F(1,order.parts[1][1])} of a pie`:order.minus?`Order: ${F(...order.minus[0])} − ${F(...order.minus[1])} of a pie`:`Order: ${F(order.n,order.d)} of a pie`;
  paths=`<circle cx="${cx}" cy="${cy}" r="${R+7}" fill="#C08A50"/><circle cx="${cx}" cy="${cy}" r="${R+2}" fill="#9E6B38"/>`+paths;ctx.el.innerHTML=`<p class="prompt" style="text-align:center">${txt}</p><p class="hint" style="text-align:center">Choose how many equal slices to cut, then tap slices to fill the order.</p>
  <div class="cutters">${order.c.map(c=>`<button class="btn sm ${c===cut?'on':''}" data-c="${c}">${c} slices</button>`).join('')}</div>
  <svg class="pie" viewBox="0 0 260 260">${paths}</svg><p style="text-align:center;font-weight:800">Filled: ${on.size}/${cut}</p>
  <div class="row" style="justify-content:center"><button class="btn pri" id="sv">Serve</button></div><div class="fb" id="fb" style="text-align:center"></div>`;
  $$('.cutters button',ctx.el).forEach(b=>b.onclick=()=>{cut=+b.dataset.c;on=new Set();draw()});
  $$('.pie [data-i]',ctx.el).forEach(p=>p.onclick=()=>{const i=+p.dataset.i;on.has(i)?on.delete(i):on.add(i);draw()});
  $('#sv').onclick=()=>{if(on.size*order.d===order.n*cut){ctx.win(`Served ${on.size}/${cut} — order complete!`,tries===0,round,'fractions')}else{tries++;const fb=$('#fb');fb.className='fb bad';fb.innerHTML=`You served ${on.size}/${cut}. ${tries>1?`Hint: the order equals ${order.n}/${order.d}. Try ${order.d} or ${order.d*2} slices.`:'That isn’t the same amount as the order.'}`}}}
 round();
}});

// ---------- Number Line Rocket ----------
G('rocket',{title:'Number Line Rocket',subj:'Math',desc:'Land the rocket exactly on the target number.',run(ctx){
 css('rcss',`.rkt{background:radial-gradient(circle at 20% 20%,rgb(255 255 255/.5) 1px,transparent 2px) 0 0/38px 38px,radial-gradient(circle at 70% 60%,rgb(255 255 255/.35) 1px,transparent 2px) 0 0/53px 53px,linear-gradient(#1C2340,#3B3E68);border-radius:20px;padding:16px 10px 6px;color:#fff}.rkt .nl .ln,.rkt .nl .tk{background:#F2E7CF}.rkt .nl .tk span{color:#fff}.rkt .prompt{color:#fff}
 .nl{position:relative;height:110px;margin:20px 8px}.nl .ln{position:absolute;left:0;right:0;top:70px;height:4px;background:var(--pri);border-radius:2px}
 .nl .tk{position:absolute;top:62px;width:2px;height:20px;background:var(--pri);transform:translateX(-1px)}.nl .tk span{position:absolute;top:22px;left:50%;transform:translateX(-50%);font-size:13px;font-weight:700;white-space:nowrap}
 .nl .rk{position:absolute;top:8px;transform:translateX(-50%);font-size:34px;transition:left .5s}.nl .tg{position:absolute;top:56px;width:14px;height:32px;border-radius:7px;background:var(--brass);opacity:.8;transform:translateX(-50%)}
 input[type=range].rng{width:100%;height:44px;accent-color:var(--brass)}`);
 let T,tries,val;
 function round(){tries=0;const L=ctx.L;
  if(L===0){T={min:0,max:10,step:1,tol:0,ticks:[0,1,2,3,4,5,6,7,8,9,10],v:rnd(1,9)};T.label=String(T.v)}
  else if(L===1){T={min:0,max:100,step:1,tol:2,ticks:[0,10,20,30,40,50,60,70,80,90,100],v:rnd(3,97)};T.label=String(T.v)}
  else if(L===2){const f=pick([['3/4',.75],['0.35',.35],['2/5',.4],['0.6',.6],['1/8',.125],['70%',.7],['0.9',.9],['1/3',1/3]]);T={min:0,max:1,step:.005,tol:.03,ticks:[0,.25,.5,.75,1],v:f[1],label:f[0]}}
  else{const f=pick([['−3',-3],['−7/2',-3.5],['2.5',2.5],['−0.5',-.5],['−6',-6],['4 1/4',4.25],['−2 3/4',-2.75],['7',7]]);T={min:-10,max:10,step:.05,tol:.25,ticks:[-10,-5,0,5,10],v:f[1],label:f[0]}}
  val=(T.min+T.max)/2;draw(false)}
 const pct=v=>(v-T.min)/(T.max-T.min)*100;
 function draw(shown){const fmt=v=>Number.isInteger(v)?v:v.toFixed(2).replace(/0+$/,'');
  ctx.el.innerHTML=`<div class="rkt"><p class="prompt" style="text-align:center">Land on <span style="font-size:1.4em;color:#F2C14E">${T.label}</span></p>
  <div class="nl"><div class="ln"></div>${T.ticks.map(t=>`<div class="tk" style="left:${pct(t)}%"><span>${fmt(t)}</span></div>`).join('')}${shown?`<div class="tg" style="left:${pct(T.v)}%"></div>`:''}<div class="rk" style="left:${pct(val)}%">🚀</div></div>
  <input class="rng" type="range" min="${T.min}" max="${T.max}" step="${T.step}" value="${val}" aria-label="Rocket position"></div>
  <div class="row" style="justify-content:center"><button class="btn pri" id="ln">Launch</button></div><div class="fb" id="fb" style="text-align:center"></div>`;
  const r=$('.rng',ctx.el);r.oninput=()=>{val=+r.value;$('.rk',ctx.el).style.left=pct(val)+'%'};
  $('#ln').onclick=()=>{const d=Math.abs(val-T.v);if(d<=T.tol+1e-9){draw(true);ctx.win('Perfect landing!',tries===0,round,'number line')}else{tries++;draw(true);const fb=$('#fb');fb.className='fb bad';fb.textContent=`You landed at about ${fmt(Math.round(val/T.step)*T.step)}. The target is ${val<T.v?'further right':'further left'} — the gold marker shows it.`}}}
 round();
}});

// ---------- Market Stall (money) ----------
G('market',{title:'Market Stall',subj:'Money',desc:'Run a dates-and-spices stall: take payment and give the right change.',run(ctx){
 css('mkcss',`.till{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:12px 0}.coin{min-width:66px;min-height:56px;border-radius:28px;border:0;font-weight:800}.coin.b{border-radius:10px;background:#7C8A6E;color:#fff}.coin.c{background:#C9A86A;color:#313B33}
 .awn{height:34px;border-radius:14px 14px 4px 4px;background:repeating-linear-gradient(90deg,#B0413E 0 28px,#F3E6CC 28px 56px);margin:-4px -4px 12px;box-shadow:0 6px 0 rgb(0 0 0/.06)}.tray{min-height:62px;border:2px dashed var(--line);border-radius:16px;padding:8px;display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center}.cust{font-size:20px;font-weight:700;text-align:center}`);
 const ITEMS=[['dates','🌴'],['saffron','🌼'],['mint tea','🍵'],['dried apricots','🍑'],['pistachios','🥜'],['honey','🍯'],['cinnamon','🟤']];
 const money=c=>c%100===0?'$'+c/100:'$'+(c/100).toFixed(2);
 let task,given,tries;
 function round(){tries=0;given=[];const L=ctx.L;const[it,ic]=pick(ITEMS);
  if(L===0){const p=rnd(2,9);task={say:`I’d like some ${it}, please. How much do I pay?`,ic,price:p*100,target:p*100,mode:'pay',den:[100,500]}}
  else if(L===1){const p=rnd(2,9),paid=1000;task={say:`${it} costs ${money(p*100)}. I pay with $10. What is my change?`,ic,target:paid-p*100,den:[100,500]}}
  else if(L===2){const p=rnd(110,480),paid=500;task={say:`${it} costs ${money(p)}. I pay with $5. What is my change?`,ic,target:paid-p,den:[1,5,10,25,100]}}
  else{const base=rnd(8,20)*100,off=pick([10,20,25,50]);const price=base*(100-off)/100;const paid=Math.ceil(price/1000)*1000+(price%1000===0?1000:0);task={say:`${it} is ${money(base)} with ${off}% off. I pay with ${money(paid)}. What is my change?`,ic,target:paid-price,den:[1,5,10,25,100,500]}}
  draw()}
 function draw(){const sum=given.reduce((a,b)=>a+b,0);
  ctx.el.innerHTML=`<div class="awn"></div><div class="cust"><div style="font-size:56px">${task.ic||'🛒'}</div>${esc(task.say).replace(/\$\d+(\.\d+)?/g,m=>`<b>${m}</b>`)}${task.mode==='pay'?`<p class="hint">Price tag: <b>${money(task.price)}</b></p>`:''}</div>
  <p class="hint" style="text-align:center">${task.mode==='pay'?'Tap money to pay the exact price.':'Tap coins and bills to build the change.'}</p>
  <div class="till">${task.den.map(d=>`<button class="coin ${d>=100?'b':'c'}" data-d="${d}">${d>=100?'$'+d/100:d+'¢'}</button>`).join('')}</div>
  <div class="tray">${given.length?given.map((g,i)=>`<button class="coin ${g>=100?'b':'c'}" data-r="${i}" style="min-width:52px;min-height:44px">${g>=100?'$'+g/100:g+'¢'}</button>`).join(''):'<span class="muted small">Your counter is empty</span>'}</div>
  <p style="text-align:center;font-weight:800">On the counter: ${money(sum)}</p><div class="row" style="justify-content:center"><button class="btn pri" id="gv">${task.mode==='pay'?'Pay':'Give change'}</button></div><div class="fb" id="fb" style="text-align:center"></div>`;
  $$('.till .coin',ctx.el).forEach(b=>b.onclick=()=>{given.push(+b.dataset.d);draw()});
  $$('.tray .coin',ctx.el).forEach(b=>b.onclick=()=>{given.splice(+b.dataset.r,1);draw()});
  $('#gv').onclick=()=>{if(sum===task.target)ctx.win(task.mode==='pay'?'Paid exactly!':'Correct change. Thank you!',tries===0,round,'money');else{tries++;const fb=$('#fb');fb.className='fb bad';fb.textContent=sum>task.target?'That’s too much.':'That’s not enough yet.'}}}
 round();
}});

// ---------- Camel to the Oasis (coding) ----------
G('camel',{title:'Camel to the Oasis',subj:'Coding',desc:'Program the camel with arrow blocks to reach the oasis.',run(ctx){
 css('ccss',`.cg{display:grid;gap:3px;grid-template-columns:repeat(var(--n),minmax(0,1fr));max-width:420px;margin:0 auto;background:var(--soft);padding:6px;border-radius:16px}
 .cg{background:#D9C39A!important}.cg div{aspect-ratio:1;border-radius:8px;background:radial-gradient(circle at 30% 30%,#F6EAD0,#EAD6AE);display:grid;place-items:center;font-size:clamp(18px,5vw,28px);box-shadow:inset 0 -2px 0 rgb(0 0 0/.06)}.cg .rock{background:radial-gradient(circle at 30% 30%,#C9B796,#A9977A)}.cg .hit{background:var(--badbg)}
 .prog{display:flex;flex-wrap:wrap;gap:6px;min-height:52px;padding:8px;border:2px dashed var(--line);border-radius:14px;margin:10px 0}.blk{min-width:52px;height:44px;border-radius:10px;border:0;background:var(--pri);color:var(--onpri);font-weight:800;font-size:18px}.blk.run{background:var(--brass)}`);
 const D={U:[-1,0,'↑'],D:[1,0,'↓'],L:[0,-1,'←'],R:[0,1,'→']};
 let G2,prog,runs,running;
 function round(){runs=0;prog=[];running=false;G2=null;const n=[5,6,7,7][ctx.L];
  for(let t=0;t<200;t++){const rocks=new Set();const dens=[.15,.2,.25,.28][ctx.L];for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(Math.random()<dens)rocks.add(r*n+c);
   const s=[rnd(0,1),rnd(0,1)],o=[rnd(n-2,n-1),rnd(n-2,n-1)];rocks.delete(s[0]*n+s[1]);rocks.delete(o[0]*n+o[1]);
   const seen=new Set([s[0]*n+s[1]]);let q=[s],d=0,ok=false;while(q.length&&!ok){const nq=[];for(const[r,c]of q){if(r===o[0]&&c===o[1]){ok=true;break}for(const k in D){const nr=r+D[k][0],nc=c+D[k][1];const id=nr*n+nc;if(nr<0||nc<0||nr>=n||nc>=n||rocks.has(id)||seen.has(id))continue;seen.add(id);nq.push([nr,nc])}}q=nq;d++}
   if(ok&&d>n){G2={n,rocks,s,o,pos:[...s],hit:null};break}}
  if(!G2||G2.n!==n)G2={n,rocks:new Set(),s:[0,0],o:[n-1,n-1],pos:[0,0],hit:null};
  draw()}
 function draw(step=-1){const{n}=G2;let cells='';for(let r=0;r<n;r++)for(let c=0;c<n;c++){const id=r*n+c;const cam=G2.pos[0]===r&&G2.pos[1]===c;const oas=G2.o[0]===r&&G2.o[1]===c;cells+=`<div class="${G2.rocks.has(id)?'rock':''} ${G2.hit===id?'hit':''}">${cam?'🐫':oas?'🌴':G2.rocks.has(id)?'🪨':''}</div>`}
  ctx.el.innerHTML=`<p class="prompt">Build a program to walk the camel to the oasis 🌴</p><div class="cg" style="--n:${n}">${cells}</div>
  <div class="prog" aria-label="Your program">${prog.length?prog.map((b,i)=>`<button class="blk ${i===step?'run':''}" data-i="${i}">${D[b.d][2]}${b.k>1?'×'+b.k:''}</button>`).join(''):'<span class="muted small">Tap arrows to add blocks</span>'}</div>
  <div class="row" style="justify-content:center">${Object.keys(D).map(k=>`<button class="btn" data-d="${k}" aria-label="add ${k}" style="font-size:22px;min-width:56px">${D[k][2]}</button>`).join('')}</div>
  <p class="hint" style="text-align:center">${ctx.L>=1?'Tap a block in your program to repeat it (×2, ×3…). ':''}Blocks used: ${prog.length}</p>
  <div class="row" style="justify-content:center"><button class="btn" id="un">Undo</button><button class="btn" id="cl">Clear</button><button class="btn pri" id="go">Run</button></div><div class="fb" id="fb" style="text-align:center"></div>`;
  $$('[data-d]',ctx.el).forEach(b=>b.onclick=()=>{if(running)return;prog.push({d:b.dataset.d,k:1});reset()});
  $$('.blk',ctx.el).forEach(b=>b.onclick=()=>{if(running||ctx.L<1)return;const p=prog[b.dataset.i];p.k=p.k>=6?1:p.k+1;reset()});
  $('#un').onclick=()=>{if(!running){prog.pop();reset()}};$('#cl').onclick=()=>{if(!running){prog=[];reset()}};$('#go').onclick=run}
 function reset(){G2.pos=[...G2.s];G2.hit=null;draw()}
 function run(){if(running||!prog.length)return;runs++;running=true;G2.pos=[...G2.s];G2.hit=null;const steps=[];prog.forEach((b,i)=>{for(let k=0;k<b.k;k++)steps.push([b.d,i])});let j=0;
  const tick=()=>{if(j>=steps.length){running=false;draw();const fb=$('#fb');if(G2.pos[0]===G2.o[0]&&G2.pos[1]===G2.o[1])ctx.win('The camel reached the oasis!',runs===1,round,'sequencing');else{fb.className='fb bad';fb.textContent='The program ended before the oasis. Add more blocks and run again.'}return}
   const[d,bi]=steps[j++];const nr=G2.pos[0]+D[d][0],nc=G2.pos[1]+D[d][1];const n=G2.n;
   if(nr<0||nc<0||nr>=n||nc>=n||G2.rocks.has(nr*n+nc)){G2.hit=nr>=0&&nc>=0&&nr<n&&nc<n?nr*n+nc:null;running=false;draw(bi);const fb=$('#fb');fb.className='fb bad';fb.textContent=`Bump! Block ${bi+1} walks into ${G2.hit!=null?'a rock':'the edge'}. Fix it and run again.`;return}
   G2.pos=[nr,nc];draw(bi);setTimeout(tick,280)};tick()}
 round();
}});

// ---------- Sudoku ----------
G('sudoku',{title:'Sudoku',subj:'Logic',desc:'Fill the grid so every row, column and box has each symbol once.',run(ctx){
 css('sdcss',`.sd{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));max-width:460px;margin:0 auto;border:3px solid var(--pri);border-radius:12px;overflow:hidden}
 .sd button{aspect-ratio:1;border:1px solid var(--line);background:var(--card);font-weight:800;font-size:clamp(14px,4vw,24px);padding:0}.sd button.giv{background:var(--soft)}.sd button.sel{background:#EBDDC4;color:#313B33}.sd button.bad{color:var(--bad)}
 .sd .br{border-right:3px solid var(--pri)}.sd .bb{border-bottom:3px solid var(--pri)}.pad{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:12px 0}.pad button{min-width:48px;height:52px;font-size:22px}`);
 const PICS=['🍎','🐟','⭐','🌸'];
 function make(br,bc){const n=br*bc;let g=[];for(let r=0;r<n;r++){g.push([]);for(let c=0;c<n;c++)g[r].push((bc*(r%br)+Math.floor(r/br)+c)%n)}
  const bands=shuffle([...Array(n/br).keys()]).flatMap(b=>shuffle([...Array(br).keys()]).map(i=>b*br+i));g=bands.map(r=>g[r]);
  const stacks=shuffle([...Array(n/bc).keys()]).flatMap(s=>shuffle([...Array(bc).keys()]).map(i=>s*bc+i));g=g.map(row=>stacks.map(c=>row[c]));
  const sym=shuffle([...Array(n).keys()]);return g.map(row=>row.map(v=>sym[v]+1))}
 function count(b,br,bc,lim=2){const n=br*bc;let cnt=0;const f=()=>{let best=null,bo=null;for(let i=0;i<n*n;i++){if(b[i])continue;const r=Math.floor(i/n),c=i%n;const o=[];for(let v=1;v<=n;v++)if(ok(b,r,c,v,br,bc))o.push(v);if(!best||o.length<bo.length){best=i;bo=o;if(!o.length)break}}
  if(best==null){cnt++;return}for(const v of bo){b[best]=v;f();b[best]=0;if(cnt>=lim)return}};f();return cnt}
 function ok(b,r,c,v,br,bc){const n=br*bc;for(let i=0;i<n;i++){if(b[r*n+i]===v||b[i*n+c]===v)return false}const r0=r-r%br,c0=c-c%bc;for(let i=0;i<br;i++)for(let j=0;j<bc;j++)if(b[(r0+i)*n+c0+j]===v)return false;return true}
 let st,sel,mist;
 function round(){mist=0;sel=null;const L=ctx.L;const[br,bc,holes]=[[2,2,6],[2,2,9],[2,3,18],[3,3,44]][L];const n=br*bc;const sol=make(br,bc).flat();const b=[...sol];
  for(const i of shuffle([...Array(n*n).keys()])){if(b.filter(x=>!x).length>=holes)break;const k=b[i];b[i]=0;if(count([...b],br,bc)!==1)b[i]=k}
  st={br,bc,n,sol,b,giv:b.map(x=>!!x),pics:L===0};draw()}
 const show=v=>!v?'':st.pics?PICS[v-1]:v;
 function draw(){const{n,br,bc}=st;
  ctx.el.innerHTML=`<p class="prompt">Each row, column and box needs ${st.pics?'every picture':'each number from 1 to '+n} once.</p><div class="sd" style="--n:${n}">${st.b.map((v,i)=>{const r=Math.floor(i/n),c=i%n;const bad=v&&!st.giv[i]&&v!==st.sol[i]&&mist>0;return `<button data-i="${i}" class="${st.giv[i]?'giv':''} ${i===sel?'sel':''} ${(c+1)%bc===0&&c<n-1?'br':''} ${(r+1)%br===0&&r<n-1?'bb':''} ${!ok(st.b.map((x,j)=>j===i?0:x),r,c,v,br,bc)&&v?'bad':''}">${show(v)}</button>`}).join('')}</div>
  <div class="pad">${[...Array(n).keys()].map(k=>`<button class="btn" data-v="${k+1}">${st.pics?PICS[k]:k+1}</button>`).join('')}<button class="btn" data-v="0">Erase</button></div><p class="hint" style="text-align:center">Tap a square, then a ${st.pics?'picture':'number'}. Clashes turn red.</p>`;
  $$('.sd button',ctx.el).forEach(b=>b.onclick=()=>{if(st.giv[b.dataset.i])return;sel=+b.dataset.i;draw()});
  $$('.pad button',ctx.el).forEach(b=>b.onclick=()=>{if(sel==null)return;const v=+b.dataset.v;st.b[sel]=v;const r=Math.floor(sel/n),c=sel%n;if(v&&!ok(st.b.map((x,j)=>j===sel?0:x),r,c,v,br,bc))mist++;draw();if(st.b.every((x,i)=>x===st.sol[i]))ctx.win('Solved!',mist===0,round,'logic')})}
 round();
}});

// ---------- Tower of Hanoi ----------
G('hanoi',{title:'Tower of Hanoi',subj:'Logic',desc:'Move the whole tower to the last peg — never put a big disc on a small one.',run(ctx){
 css('hcss',`.pegs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;max-width:600px;margin:0 auto}.peg{position:relative;height:220px;border-radius:16px;border:2px solid var(--line);background:var(--card);display:flex;flex-direction:column-reverse;align-items:center;padding:10px 4px;gap:3px}
 .peg::before{content:"";position:absolute;bottom:10px;top:20px;width:10px;border-radius:5px;background:linear-gradient(90deg,#8A6440,#B98E58,#8A6440);z-index:0}.peg::after{content:"";position:absolute;bottom:4px;left:8%;right:8%;height:10px;border-radius:5px;background:linear-gradient(#B98E58,#8A6440)}.peg.sel{border-color:var(--brass);box-shadow:0 0 0 3px color-mix(in srgb,var(--brass) 30%,transparent)}.disc{position:relative;z-index:1;height:24px;border-radius:12px;background-image:linear-gradient(rgb(255 255 255/.35),rgb(0 0 0/.12));box-shadow:0 3px 0 rgb(0 0 0/.18);transition:transform .15s}.peg.sel .disc:last-child{transform:translateY(-14px)}`);
 const C=['#B0413E','#C98E4B','#A8874F','#7C8A6E','#5D6B7A','#7A6F8C'];
 let pegs,sel,moves,n;
 function round(){n=3+ctx.L+(ctx.lvl>15?1:0);n=Math.min(n,6);pegs=[[...Array(n).keys()].map(i=>n-i),[],[]];sel=null;moves=0;draw()}
 function draw(){const opt=2**n-1;
  ctx.el.innerHTML=`<p class="prompt">Move all ${n} discs to the right-hand peg.</p><div class="pegs">${pegs.map((p,i)=>`<button class="peg ${sel===i?'sel':''}" data-p="${i}" aria-label="peg ${i+1}">${p.map(d=>`<span class="disc" style="width:${20+d*(70/n)}%;background-color:${C[d-1]}"></span>`).join('')}</button>`).join('')}</div>
  <div class="row" style="justify-content:center;margin-top:12px"><span class="pill">Moves: ${moves}</span><span class="pill">Fewest possible: ${opt}</span><button class="btn sm" id="rs">Restart</button></div><div class="fb" id="fb" style="text-align:center"></div>`;
  $$('.peg',ctx.el).forEach(b=>b.onclick=()=>{const i=+b.dataset.p;if(sel==null){if(pegs[i].length)sel=i;draw();return}
   if(i===sel){sel=null;draw();return}const d=pegs[sel][pegs[sel].length-1],top=pegs[i][pegs[i].length-1];
   if(top&&top<d){b.classList.add('shake');$('#fb').className='fb bad';$('#fb').textContent='A bigger disc can’t go on a smaller one.';return}
   pegs[i].push(pegs[sel].pop());sel=null;moves++;draw();if(pegs[2].length===n)ctx.win(moves===opt?'Perfect — fewest moves!':`Tower moved in ${moves} moves!`,moves<=Math.ceil(opt*1.5),round,'planning')});
  $('#rs').onclick=round}
 round();
}});

// ---------- Pattern games ----------
G('patterns',{title:'Pattern Builder',subj:'Logic',desc:'Spot the rule and continue the pattern — shapes, numbers and grids.',run(ctx){
 css('pcss',`.pseq{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;margin:12px 0}.ps{width:54px;height:54px;border-radius:12px;display:grid;place-items:center;background:var(--soft);font-weight:800;font-size:20px}.ps.e{border:2px dashed var(--brass);background:transparent}
 .ps svg{width:40px;height:40px}.mat{display:grid;grid-template-columns:repeat(3,72px);gap:6px;justify-content:center;margin:12px auto}.mat div{height:72px;border-radius:12px;background:var(--soft);display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:2px;padding:4px}.mat .q{border:2px dashed var(--brass);background:transparent;font-size:28px;font-weight:800}`);
 const SH={c:'<circle cx="20" cy="20" r="15"/>',s:'<rect x="6" y="6" width="28" height="28" rx="4"/>',t:'<path d="M20 5l16 29H4z"/>',d:'<path d="M20 3l17 17-17 17L3 20z"/>'};
 const COLS=['#B0413E','#3F6E8C','#C99A3B','#5B8A57'];
 const shp=(k,i,sz=40,fill=true)=>`<svg viewBox="0 0 40 40" width="${sz}" height="${sz}" fill="${fill?COLS[i]:'none'}" stroke="${COLS[i]}" stroke-width="3">${SH[k]}</svg>`;
 let tries;
 function round(){tries=0;const L=ctx.L;if(L===0)return build();const r=Math.random();if(L===1)return r<.6?numbers(1):build(true);if(L===2)return r<.5?numbers(2):matrix(false);return r<.5?numbers(3):matrix(true)}
 function build(hard){const units=hard?['ABCD','AABB','ABAC']:['AB','AAB','ABB','ABC'];const u=pick(units);const keys=shuffle(Object.keys(SH)).slice(0,4);const map={A:0,B:1,C:2,D:3};
  const seq=[];while(seq.length<u.length*2+(hard?2:1))seq.push(u[seq.length%u.length]);const shown=seq.length;const want=[];for(let i=0;i<3;i++)want.push(u[(shown+i)%u.length]);const fill=[];
  const used=[...new Set(u)];
  const draw=()=>{ctx.el.innerHTML=`<p class="prompt" style="text-align:center">What comes next? Fill the three empty spaces.</p><div class="pseq">${seq.map(x=>`<div class="ps">${shp(keys[map[x]],map[x])}</div>`).join('')}${[0,1,2].map(i=>`<div class="ps e">${fill[i]!=null?shp(keys[map[fill[i]]],map[fill[i]]):''}</div>`).join('')}</div>
   <div class="row" style="justify-content:center">${used.map(x=>`<button class="btn" data-x="${x}" style="min-height:64px">${shp(keys[map[x]],map[x],36)}</button>`).join('')}<button class="btn" id="er">Undo</button></div><div class="fb" id="fb" style="text-align:center"></div>`;
   $$('[data-x]',ctx.el).forEach(b=>b.onclick=()=>{if(fill.length>=3)return;fill.push(b.dataset.x);draw();if(fill.length===3){if(fill.join('')===want.join(''))ctx.win('Pattern complete!',tries===0,round,'patterns');else{tries++;$('#fb').className='fb bad';$('#fb').textContent=tries>1?`Hint: the pattern repeats every ${u.length} shapes.`:'Not quite — look at how the pattern repeats.'}}});
   $('#er').onclick=()=>{fill.pop();draw()}};draw()}
 function numbers(L){let seq,ans,rule;const a=rnd(1,9);
  const R={1:[()=>{const k=rnd(2,10);seq=[0,1,2,3,4].map(i=>a+k*i);rule=`add ${k} each time`},()=>{const k=rnd(2,5);const s=a*k*5;seq=[0,1,2,3,4].map(i=>s-k*i);rule=`subtract ${k} each time`},()=>{seq=[1,2,3,4,5].map(i=>a*2**(i-1));rule='double each time'},()=>{seq=[1,3,5,7,9];rule='odd numbers: add 2'}],
   2:[()=>{seq=[];let x=a;for(let i=0;i<6;i++){seq.push(x);x+=i%2?3:2}rule='add 2, then add 3, alternating'},()=>{seq=[1,2,3,4,5,6].map(i=>i*i);rule='square numbers: 1×1, 2×2, 3×3…'},()=>{seq=[];let x=a;for(let i=0;i<5;i++){seq.push(x);x=x*2+1}rule='double, then add 1'},()=>{seq=[1,3,6,10,15];rule='add 2, then 3, then 4… (triangular numbers)'}],
   3:[()=>{seq=[1,1,2,3,5,8];rule='each number is the sum of the two before it'},()=>{seq=[2,3,5,7,11,13];rule='prime numbers'},()=>{seq=[1,8,27,64];rule='cube numbers: n×n×n'},()=>{const s=rnd(2,4)*64;seq=[s,s/2,s/4,s/8,s/16];rule='halve each time'},()=>{seq=[3,-6,12,-24,48];rule='multiply by −2'}]};
  pick(R[L])();ans=seq.pop();const opts=shuffle([...new Set([ans,ans+1,ans-1,ans+2,ans*2,ans-2])].slice(0,4));if(!opts.includes(ans))opts[0]=ans;
  ctx.el.innerHTML=`<p class="prompt" style="text-align:center">What number comes next?</p><div class="pseq">${seq.map(x=>`<div class="ps">${x}</div>`).join('')}<div class="ps e">?</div></div><div class="opts" style="max-width:480px;margin:0 auto">${shuffle(opts).map(o=>`<button class="opt" style="text-align:center" data-o="${o}">${o}</button>`).join('')}</div><div class="fb" id="fb" style="text-align:center"></div>`;
  $$('.opt',ctx.el).forEach(b=>b.onclick=()=>{if(+b.dataset.o===ans){b.classList.add('ok');ctx.win('You found the rule: '+rule,tries===0,round,'number patterns')}else{tries++;b.classList.add('bad');$('#fb').className='fb bad';$('#fb').textContent=tries>1?'Hint: '+rule+'.':'Look at how each number changes.'}})}
 function matrix(two){const keys=shuffle(Object.keys(SH)).slice(0,3);const cell=(r,c)=>{const k=keys[r],cnt=c+1;const fill=two?(c%2===0):true;let h='';for(let i=0;i<cnt;i++)h+=shp(k,r,20,fill);return h};
  const ans=cell(2,2);const wrong=[()=>{let h='';for(let i=0;i<2;i++)h+=shp(keys[2],2,20,true);return h},()=>{let h='';for(let i=0;i<3;i++)h+=shp(keys[1],1,20,two?true:true);return h},()=>{let h='';for(let i=0;i<3;i++)h+=shp(keys[2],2,20,two?false:true);return h},()=>{let h='';for(let i=0;i<4;i++)h+=shp(keys[2],2,20,true);return h}];
  const opts=shuffle([ans,...shuffle(wrong).map(f=>f()).filter(h=>h!==ans).slice(0,3)]);
  ctx.el.innerHTML=`<p class="prompt" style="text-align:center">Which tile completes the grid?</p><div class="mat">${[0,1,2].flatMap(r=>[0,1,2].map(c=>r===2&&c===2?'<div class="q">?</div>':`<div>${cell(r,c)}</div>`)).join('')}</div>
  <div class="row" style="justify-content:center">${opts.map((o,i)=>`<button class="btn" data-i="${i}" style="min-height:76px;min-width:84px;flex-wrap:wrap;gap:2px">${o}</button>`).join('')}</div><div class="fb" id="fb" style="text-align:center"></div>`;
  $$('[data-i]',ctx.el).forEach(b=>b.onclick=()=>{if(opts[b.dataset.i]===ans)ctx.win(two?'Two rules spotted!':'Grid complete!',tries===0,round,'visual patterns');else{tries++;b.classList.add('shake');$('#fb').className='fb bad';$('#fb').textContent=tries>1?(two?'Hint: each row keeps its shape; the count goes up by one; filled and empty alternate.':'Hint: each row keeps its shape and the count goes up by one.'):'Look across each row, then down each column.'}})}
 round();
}});

// ---------- Ordering games: Timeline & Food chain ----------
function orderGame(ctx,getSet,prompt,winMsg,skill,reveal,kind='list'){
 css('ocss2',`.ol{display:grid;gap:8px;max-width:620px;margin:0 auto;position:relative}.oi{display:flex;align-items:center;gap:10px;padding:10px 8px 10px 12px;border:2px solid var(--line);border-radius:16px;background:var(--card);font-weight:700;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab;transition:box-shadow .15s,border-color .15s;position:relative}
 .oi .gr{width:22px;flex:none;color:var(--mut);font-size:18px;line-height:1;letter-spacing:-2px}.oi .num{width:28px;height:28px;flex:none;border-radius:50%;display:grid;place-items:center;background:var(--soft);font-size:13px;font-weight:900}.oi span.t{flex:1}
 .oi.drag{z-index:5;box-shadow:0 14px 30px rgb(0 0 0/.18);border-color:var(--brass);cursor:grabbing;transition:none}.oi.ok{border-color:var(--ok);background:var(--okbg)}.oi.no{border-color:var(--bad)}
 .oi .mv{width:40px;height:40px;border-radius:12px;border:1px solid var(--line);background:var(--soft);font-size:16px;flex:none}
 .tl{display:flex;align-items:flex-start;overflow-x:auto;gap:0;padding:18px 4px 6px;margin-top:14px}.tl div{flex:1;min-width:110px;text-align:center;position:relative;font-size:13px;font-weight:700}.tl div::before{content:"";position:absolute;top:-10px;left:0;right:0;height:4px;background:var(--brass)}.tl div::after{content:"";position:absolute;top:-15px;left:50%;width:14px;height:14px;margin-left:-7px;border-radius:50%;background:var(--pri);border:3px solid var(--card)}.tl b{display:block;font-family:"Cormorant Garamond",serif;font-size:22px;color:var(--brass)}
 .fc{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;margin-top:14px;font-weight:800}.fc i{font-style:normal;color:var(--brass);font-size:22px}`);
 let items,checks,correct;
 function round(){checks=0;const set=getSet();correct=[...set].sort((a,b)=>a.y-b.y);do{items=shuffle(set)}while(items.every((x,i)=>x===correct[i]));draw(null)}
 function draw(marks){const done=marks&&marks.every(Boolean);
  ctx.el.innerHTML=`<p class="prompt">${prompt}</p><p class="hint" style="margin-top:-8px">${done?'':'Drag the cards into order (or use the arrows), then check.'}</p><div class="ol">${items.map((x,i)=>`<div class="oi ${marks?marks[i]?'ok':'no':''}" data-i="${i}"><span class="gr" aria-hidden="true">⋮⋮</span><span class="num">${i+1}</span><span class="t">${esc(x.t)}</span>${done?'':`<button class="mv" data-u="${i}" aria-label="move up">↑</button><button class="mv" data-d="${i}" aria-label="move down">↓</button>`}</div>`).join('')}</div>
  ${done?(kind==='time'?`<div class="tl">${correct.map(x=>`<div><b>${x.y}</b>${esc(x.t)}</div>`).join('')}</div>`:kind==='chain'?`<div class="fc">${correct.map((x,i)=>`${i?'<i>→</i>':''}<span>${esc(x.t)}</span>`).join('')}</div><p class="hint" style="text-align:center">Each arrow shows energy passing to the next living thing.</p>`:''):`<div class="row" style="justify-content:center;margin-top:12px"><button class="btn pri" id="ck">Check order</button></div><div class="fb" id="fb" style="text-align:center"></div>`}`;
  if(done)return;
  $$('[data-u]',ctx.el).forEach(b=>b.onclick=e=>{e.stopPropagation();const i=+b.dataset.u;if(i>0){[items[i-1],items[i]]=[items[i],items[i-1]];draw(null)}});
  $$('[data-d]',ctx.el).forEach(b=>b.onclick=e=>{e.stopPropagation();const i=+b.dataset.d;if(i<items.length-1){[items[i+1],items[i]]=[items[i],items[i+1]];draw(null)}});
  const list=$('.ol',ctx.el);
  $$('.oi',ctx.el).forEach(card=>card.onpointerdown=e=>{if(e.target.closest('.mv'))return;e.preventDefault();const from=+card.dataset.i;const cards=$$('.oi',ctx.el);const rects=cards.map(c=>c.getBoundingClientRect());const y0=e.clientY;let to=from;card.classList.add('drag');card.setPointerCapture(e.pointerId);
   const mid=rects.map(r=>r.top+r.height/2),h=rects[from].height+8;
   card.onpointermove=ev=>{const dy=ev.clientY-y0;card.style.transform=`translateY(${dy}px) scale(1.02)`;const cy=mid[from]+dy;to=mid.filter(m=>m<cy).length;to=Math.max(0,Math.min(items.length-1,to>from?to-1:to));
    cards.forEach((c,k)=>{if(k===from)return;let sh=0;if(from<to&&k>from&&k<=to)sh=-h;if(from>to&&k<from&&k>=to)sh=h;c.style.transform=sh?`translateY(${sh}px)`:'';c.style.transition='transform .15s'})};
   card.onpointerup=card.onpointercancel=()=>{card.onpointermove=null;card.onpointerup=card.onpointercancel=null;const it=items.splice(from,1)[0];items.splice(to,0,it);if(to!==from)SFX.tone(520,.04,'sine',.05);draw(null)}});
  $('#ck').onclick=()=>{checks++;const m=items.map((x,i)=>x===correct[i]);if(m.every(Boolean)){draw(m);setTimeout(()=>ctx.win(winMsg,checks===1,round,skill),reveal?1600:700)}else{draw(m);$('#fb').className='fb bad';$('#fb').textContent=`${m.filter(Boolean).length} of ${m.length} are in the right place. Keep going!`}}}
 round();
}
G('timeline',{title:'Timeline',subj:'History',desc:'Put events from Islamic history in the order they happened.',run(ctx){
 orderGame(ctx,()=>ctx.L===0?pick([ORDER_SETS.prayers,ORDER_SETS.life]):pick(ORDER_SETS.history),ctx.L===0?'Put these in order, first to last.':'Put these events in order, earliest first.','Great timekeeping!','chronology',ctx.L>0,ctx.L>0?'time':'list')}});
G('foodchain',{title:'Food Chain',subj:'Science',desc:'Build the food chain to show how energy passes from the Sun.',run(ctx){
 orderGame(ctx,()=>ORDER_SETS.food[Math.min(ctx.L,2)],'Order the food chain: where does the energy go next? Start with the Sun.','Energy flows from the Sun!','ecosystems',true,'chain')}});

// ---------- Circuit (rotate wires to light the lamp) ----------
G('circuit',{title:'Light the Lamp',subj:'Science',desc:'Turn the wire pieces to complete the circuit from battery to lamp.',run(ctx){
 css('cicss',`.cw{display:flex;align-items:center;justify-content:center;gap:4px}.cgr{display:grid;gap:3px;grid-template-columns:36px repeat(var(--n),minmax(0,1fr)) 36px;width:min(100%,480px);background:var(--soft);padding:5px;border-radius:14px}
 .cgr button{aspect-ratio:1;border:0;border-radius:8px;background:var(--card);padding:0}.cgr svg{width:100%;height:100%;display:block;transition:transform .15s}.cend{font-size:26px;display:grid;place-items:center}`);
 const rot=m=>((m<<1)|(m>>3))&15;const DIRS=[[1,-1,0],[2,0,1],[4,1,0],[8,0,-1]];const OPP={1:4,2:8,4:1,8:2};
 let g,n,taps;
 function round(){taps=0;n=[3,4,5,6][ctx.L];const sr=rnd(0,n-1),er=rnd(0,n-1);let path;
  for(let t=0;t<500;t++){const seen=new Set([sr*n]);const p=[[sr,0]];const dfs=()=>{const[r,c]=p[p.length-1];if(c===n-1&&r===er)return true;for(const[,dr,dc]of shuffle(DIRS)){const nr=r+dr,nc=c+dc;if(nr<0||nc<0||nr>=n||nc>=n||seen.has(nr*n+nc))continue;seen.add(nr*n+nc);p.push([nr,nc]);if(dfs())return true;p.pop()}return false};if(dfs()&&p.length>=n+1){path=p;break}}
  g=Array(n*n).fill(0).map(()=>pick([5,3]));const sol=Array(n*n).fill(null);
  path.forEach(([r,c],i)=>{let m=0;const prev=i?path[i-1]:[r,c-1],next=i<path.length-1?path[i+1]:[r,c+1];for(const q of[prev,next]){const dr=q[0]-r,dc=q[1]-c;m|=DIRS.find(d=>d[1]===dr&&d[2]===dc)[0]}g[r*n+c]=m;sol[r*n+c]=m});
  g=g.map(m=>{let k=rnd(0,3);while(k--)m=rot(m);return m});g.sr=sr;g.er=er;draw()}
 function lit(){const on=new Set();let q=[];if(g[g.sr*n]&8){on.add(g.sr*n);q.push(g.sr*n)}while(q.length){const i=q.pop();const r=Math.floor(i/n),c=i%n;for(const[b,dr,dc]of DIRS){if(!(g[i]&b))continue;const nr=r+dr,nc=c+dc;if(nr<0||nc<0||nr>=n||nc>=n)continue;const j=nr*n+nc;if(g[j]&OPP[b]&&!on.has(j)){on.add(j);q.push(j)}}}return{on,done:on.has(g.er*n+n-1)&&(g[g.er*n+n-1]&2)}}
 function draw(){const L=lit();
  const cell=(m,i)=>{const c=L.on.has(i)?'#D9A441':'var(--mut)';let s2='';for(const[b,dr,dc]of DIRS)if(m&b)s2+=`<line x1="50" y1="50" x2="${50+dc*50}" y2="${50+dr*50}" stroke="${c}" stroke-width="14" stroke-linecap="round"/>`;return `<button data-i="${i}" aria-label="wire piece"><svg viewBox="0 0 100 100">${s2}<circle cx="50" cy="50" r="8" fill="${c}"/></svg></button>`};
  let html='';for(let r=0;r<n;r++){html+=`<div class="cend">${r===g.sr?'🔋':''}</div>`;for(let c=0;c<n;c++)html+=cell(g[r*n+c],r*n+c);html+=`<div class="cend" style="${r===g.er?(L.done?'filter:drop-shadow(0 0 12px #F2C94C)':'filter:grayscale(1) opacity(.5)'):''}">${r===g.er?'💡':''}</div>`}
  ctx.el.innerHTML=`<p class="prompt" style="text-align:center">Tap pieces to turn them. Connect the battery to the lamp.</p>
  <div class="cw"><div class="cgr" style="--n:${n}">${html}</div></div>
  <p class="hint" style="text-align:center">Electricity only flows through a closed, unbroken path.</p>`;
  $$('.cgr button',ctx.el).forEach(b=>b.onclick=()=>{taps++;const i=+b.dataset.i;g[i]=rot(g[i]);draw();if(lit().done)ctx.win('The lamp is on!',taps<=n*n,round,'circuits')})}
 round();
}});

// ---------- Plant Lab (experiments) ----------
G('plantlab',{title:'Plant Lab',subj:'Science',desc:'Test light and water to find what each plant needs to grow.',run(ctx){
 css('plcss',`.plab{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px}@media(max-width:600px){.plab{grid-template-columns:minmax(0,1fr)}}.pot{height:220px;display:flex;align-items:flex-end;justify-content:center;background:linear-gradient(var(--soft),var(--card));border-radius:18px;position:relative;overflow:hidden}
 .stem{width:10px;background:#5B8A57;border-radius:5px;transition:height 1.2s}.potb{position:absolute;bottom:0;width:90px;height:50px;background:#A8693F;border-radius:0 0 18px 18px}.leafy{position:absolute;font-size:38px;transition:bottom 1.2s}
 .nb{width:100%;border-collapse:collapse;font-size:14px}.nb td,.nb th{border-bottom:1px solid var(--line);padding:6px;text-align:left}`);
 const PL=[{n:'Cactus',ic:'🌵',l:2,w:0,tip:'Cacti come from deserts: lots of sun, very little water.'},{n:'Fern',ic:'🌿',l:0,w:1,tip:'Ferns grow on shady forest floors with steady moisture.'},{n:'Sunflower',ic:'🌻',l:2,w:1,tip:'Sunflowers follow the sun and like regular water.'},{n:'Mint',ic:'🌱',l:1,w:2,tip:'Mint likes partial sun and moist soil.'}];
 const LT=['Shade','Part sun','Full sun'],WT=['A little','Some','Lots'];
 let pl,l,w,notes,tests;
 function round(){pl=pick(PL);l=1;w=1;notes=[];tests=0;draw(null)}
 function draw(h){ctx.el.innerHTML=`<p class="prompt">Help the ${pl.n} ${pl.ic} grow its tallest. Change the conditions and run a 7-day test.</p>
  <div class="plab"><div><label>Light</label><div class="seg" id="ls">${LT.map((t,i)=>`<button class="${i===l?'on':''}" data-l="${i}">${t}</button>`).join('')}</div>
  <label>Water</label><div class="seg" id="ws">${WT.map((t,i)=>`<button class="${i===w?'on':''}" data-w="${i}">${t}</button>`).join('')}</div>
  <div class="row" style="margin-top:14px"><button class="btn pri" id="rn">Run 7-day test</button></div><div class="fb" id="fb"></div></div>
  <div class="pot"><div class="stem" style="height:${h==null?20:20+h*1.4}px;margin-bottom:46px"></div><div class="leafy" style="bottom:${h==null?50:50+h*1.4}px">${h==null?'🌱':h>=90?pl.ic:h<30?'🥀':'🌱'}</div><div class="potb"></div></div></div>
  ${notes.length?`<h3 style="margin-top:16px">Lab notebook</h3><table class="nb"><tr><th>Test</th><th>Light</th><th>Water</th><th>Growth</th></tr>${notes.map((x,i)=>`<tr><td>${i+1}</td><td>${LT[x.l]}</td><td>${WT[x.w]}</td><td>${x.h} cm</td></tr>`).join('')}</table><p class="hint">Tip: scientists change one thing at a time so they know what made the difference.</p>`:''}`;
  $$('#ls button',ctx.el).forEach(b=>b.onclick=()=>{l=+b.dataset.l;draw(h)});$$('#ws button',ctx.el).forEach(b=>b.onclick=()=>{w=+b.dataset.w;draw(h)});
  $('#rn').onclick=()=>{tests++;const score=100-40*Math.abs(l-pl.l)-35*Math.abs(w-pl.w);const hh=Math.max(8,score);notes.push({l,w,h:Math.round(hh/4)});draw(hh);
   const fb=$('#fb');if(hh>=90){ctx.win(`Healthy ${pl.n}! ${pl.tip}`,tests<=2,round,'experiments')}else{fb.className='fb bad';fb.textContent=hh<40?'The plant is struggling. Try changing one condition.':'Better! Can you grow it even taller?'}}}
 round();
}});
