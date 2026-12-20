// ===== Letter Catch (Action, 3–7) — move the basket and catch the letters of a word, in order =====
// 4 languages from VOCAB (only words with a closed-eye sticker). Arabic slots run right-to-left. Each caught letter is spoken.
// No fail state: a wrong letter bounces away. Ages 3–4 (or by choice): "Dates" mode — catch dates, skip stones, counted aloud.
const LETTERCATCH_IMG={};
const lettercatch_img=n=>{let i=LETTERCATCH_IMG[n];if(!i){i=new Image();i.src='art/stk-'+n+'.webp';LETTERCATCH_IMG[n]=i}return i.complete&&i.naturalWidth?i:null};
const LETTERCATCH_ABC={en:'abcdefghijklmnopqrstuvwxyz'.split(''),uz:['a','b','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','x','y','z','oʻ','gʻ','sh','ch','ng'],
 ru:'абвгдеёжзийклмнопрстуфхцчшщъыьэюя'.split(''),ar:Array.from('ابتثجحخدذرزسشصضطظعغفقكلمنهوي')};
const LETTERCATCH_UZD=['sh','ch','oʻ','gʻ','ng'];
const lettercatch_toks=(w,l)=>{const t=[];if(l==='uz'){for(let i=0;i<w.length;){const d=LETTERCATCH_UZD.find(x=>w.startsWith(x,i));if(d){t.push(d);i+=d.length}else{t.push(w[i]);i++}}}else t.push(...Array.from(w));return t};
const LETTERCATCH_T={
 how:{en:'Drag the basket. Catch the letters of the word in order!',uz:'Savatni suring. Soʻz harflarini tartib bilan tuting!',ru:'Двигай корзинку. Лови буквы слова по порядку!',ar:'حرّك السلة. التقط حروف الكلمة بالترتيب!'},
 howD:{en:'Drag the basket. Catch the dates, skip the stones!',uz:'Savatni suring. Xurmolarni tuting, toshlardan qoching!',ru:'Двигай корзинку. Лови финики, пропускай камни!',ar:'حرّك السلة. التقط التمر واترك الحجارة!'},
 d_letters:{en:'See a picture. Catch its letters in order to spell the word.',uz:'Rasmni koʻring. Soʻzni yozish uchun harflarni tartib bilan tuting.',ru:'Смотри на картинку. Лови буквы по порядку и собери слово.',ar:'انظر إلى الصورة والتقط حروفها بالترتيب لتكتب الكلمة.'},
 d_dates:{en:'For little ones: catch the dates and count them. Let the stones fall.',uz:'Kichkintoylar uchun: xurmolarni tuting va sanang. Toshlarni tushib ketishiga qoʻying.',ru:'Для малышей: лови финики и считай их. Камни пропускай.',ar:'للصغار: التقط التمر وعُدّه، واترك الحجارة تسقط.'},
 letters:{en:'Letters',uz:'Harflar',ru:'Буквы',ar:'حروف'},dates:{en:'Dates',uz:'Xurmolar',ru:'Финики',ar:'تمر'},
 words:{en:'words',uz:'soʻz',ru:'слов',ar:'كلمات'},datesU:{en:'dates',uz:'xurmo',ru:'фиников',ar:'تمرات'},
 hear:{en:'Hear the word',uz:'Soʻzni eshit',ru:'Послушай слово',ar:'اسمع الكلمة'},
 lang:{en:'Language',uz:'Til',ru:'Язык',ar:'اللغة'},
 catchN:{en:'Catch {n} dates',uz:'{n} ta xurmo tuting',ru:'Поймай {n} фиников',ar:'التقط {n} تمرات'}};
const lettercatch_t=k=>L4(LETTERCATCH_T[k]);
css('lettercatchcss',`.lcx{display:grid;gap:8px;margin-top:10px}.lcx .smr{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center}
.lcx .gc{border:2px solid var(--line);background:var(--card);color:var(--ink);border-radius:14px;padding:6px 14px;font:inherit;font-weight:700;min-height:52px;cursor:pointer}.lcx .gc.on{border-color:var(--pri);background:var(--pri);color:var(--onpri)}
.pre .lcx .gc,.pre .lcx .say{min-height:76px;min-width:76px;font-size:18px}`);
AG('lettercatch',{title:'Letter Catch',desc:'Drag the basket to catch falling letters and spell the word. Every letter is spoken. Little ones catch dates and count.',
 t4:{uz:'Harf tut',ru:'Поймай букву',ar:'التقط الحرف'},
 d4:{uz:'Savatni surib, tushayotgan harflarni tuting va soʻzni yozing. Har bir harf aytiladi. Kichkintoylar xurmo tutib sanaydi.',ru:'Двигай корзинку, лови падающие буквы и собирай слово. Каждая буква звучит. Малыши ловят финики и считают.',ar:'حرّك السلة والتقط الحروف المتساقطة لتكوّن الكلمة. يُنطق كل حرف. والصغار يلتقطون التمر ويعدّون.'},
 ages:[3,7],run(ctx){
 const p=ctx.p,st=(p.lcset=p.lcset||{}),W=420,H=560,BY=488,young=(p.age||6)<=4;
 // v2 (owner fix): letters are the default from age 4; Dates is the default only for age ≤3 (still a choice for everyone)
 if(st.v!==2){st.mode=(p.age||6)<=3?'dates':'letters';st.v=2}if(!st.lang||!LETTERCATCH_ABC[st.lang])st.lang=curLang();if(ctx.fixed&&LETTERCATCH_ABC[ctx.lang])st.lang=ctx.lang;
 const T=()=>tier(ctx,5);
 const nWords=()=>[2,3,3,4,4][T()],nDates=()=>[5,6,8,9,10][T()];
 const goal=st.mode==='dates'?nDates():nWords();
 const A=arena(ctx,{W,H,mw:480,goal,unit:st.mode==='dates'?lettercatch_t('datesU'):lettercatch_t('words'),hint:L4h(st.mode==='dates'?LETTERCATCH_T.howD:LETTERCATCH_T.how)});const g=A.g; {const MW=480,ar=$('.arena',ctx.el),fh=()=>{if(ar)ar.style.setProperty('--mw',Math.round(Math.max(300,Math.min(MW,(innerHeight-250)*W/H)))+'px')};fh();addEventListener('resize',function rz(){if(!ctx.el.isConnected||!ar.isConnected){removeEventListener('resize',rz);return}fh()})}
 const ex=$('#extra',ctx.el);
 const LM=['letters','dates'].map(id=>({id,t:LETTERCATCH_T[id],d:LETTERCATCH_T['d_'+id]}));
 {const top=document.createElement('div');top.innerHTML=actModes({modes:LM,cur:st.mode,big:!!ctx.pre});ctx.el.prepend(top);
  actModesBind(top,{modes:LM,onPick:id=>{if(st.mode===id)return;st.mode=id;save();ACT.lettercatch.run(ctx)}})}
 const chips=()=>{ex.innerHTML=`<div class="lcx"><div class="smr">${st.mode==='dates'?`<button class="say" id="lcsayd">${typeof SPK!=='undefined'?SPK:''}<span class="lbl">${esc(lettercatch_t('hear'))}</span></button>`:''}${st.mode==='letters'?`<button class="say" id="lcsay">${typeof SPK!=='undefined'?SPK:''}<span class="lbl">${esc(lettercatch_t('hear'))}</span></button>`:''}</div>
  ${st.mode==='letters'&&!ctx.fixed?`<div class="smr"><span class="small muted">${esc(lettercatch_t('lang'))}</span>${Object.keys(LANGS).map(l=>`<button class="gc ${st.lang===l?'on':''}" data-l="${l}"${l==='ar'?' lang="ar"':''}>${esc(LANGS[l])}</button>`).join('')}</div>`:''}</div>`;
  // mode change rebuilds the game (goal and unit differ); language change starts a new word
  $$('[data-l]',ex).forEach(b=>b.onclick=()=>{st.lang=b.dataset.l;save();chips();newWord();if(!A.running)drawOnly()});
  const sb=$('#lcsay',ex);if(sb)sb.onclick=()=>{if(R.word)say(R.word.w,R.word.l)};const sd=$('#lcsayd',ex);if(sd)sd.onclick=()=>say(L4(LETTERCATCH_T.catchN).replace('{n}',nDates()),curLang())};
 const R={boost:1,bx:W/2,tx:W/2,tiles:[],parts:[],spawn:0,word:null,got:0,done:0,count:0,t:0,flash:0,pause:0,used:{}};
 const bw=()=>young?150:[136,126,116,108,100][T()];
 const fall=()=>([46,54,62,72,82][T()]*(young?.8:1)+(st.mode==='dates'?6:0))*R.boost;
 const every=()=>[1.5,1.35,1.2,1.05,.95][T()]/Math.sqrt(R.boost);
 // gentle in-game ramp: a little faster after every finished word (or every 2 dates), capped at +35%
 const faster=k=>{R.boost=Math.min(1.35,R.boost+k)};
 function pickWord(){const l=st.lang,mx=[3,4,5,5,6][T()],mn=T()>=3?3:2;let pool=VOCAB.filter(v=>v.img&&v[l]&&!/[\s-]/.test(v[l])&&(v.age||3)<=Math.max(4,(p.age||5)+1));
  const ok=pool.filter(v=>{const n=lettercatch_toks(v[l],l).length;return n>=mn&&n<=Math.max(mx,9)});if(ok.length)pool=ok;pool=lenGate(pool,ctx,v=>v[l],{lang:l,hi:l==='ar'?6:8});// one letter longer as levels rise
  const fresh=pool.filter(v=>!R.used[v[l]]);const v=pick(fresh.length?fresh:pool);R.used[v[l]]=1;
  return{v,l,w:v[l],toks:lettercatch_toks(v[l],l),img:v.img,show:l==='ar'?(v.arv||v.ar):v[l]}}
 function newWord(){R.word=pickWord();R.got=0;R.tiles=R.tiles.filter(t=>t.bounce);R.spawn=.4;if(A.running)setTimeout(()=>{if(ctx.el.isConnected&&R.word)say(R.word.w,R.word.l)},250)}
 function reset(){Object.assign(R,{boost:1,tiles:[],parts:[],spawn:.3,got:0,done:0,count:0,flash:0,pause:0});A.setScore(0);if(st.mode==='letters')newWord();else{R.word=null;autoSay(L4(LETTERCATCH_T.catchN).replace('{n}',nDates()))}}
 const need=()=>R.word?R.word.toks[R.got]:null;
 function spawn(){const sz=young?66:58,x=sz/2+8+Math.random()*(W-sz-16);
  if(st.mode==='dates'){const good=Math.random()<.62||!R.tiles.some(t=>t.good&&!t.bounce);R.tiles.push({x,y:70,s:sz,good,kind:good?'date':'stone',vy:fall()*(.85+Math.random()*.3)});return}
  const n=need();if(!n)return;const onScreen=R.tiles.some(t=>t.ch===n&&!t.bounce);
  const pNeed=[.6,.5,.45,.4,.35][T()];let ch;
  if(!onScreen||Math.random()<pNeed)ch=n;else{const abc=LETTERCATCH_ABC[R.word.l];const wordL=R.word.toks.filter(c=>c!==n);ch=T()>=2&&wordL.length&&Math.random()<.5?pick(wordL):pick(abc.filter(c=>c!==n))}
  R.tiles.push({x,y:70,s:sz,ch,vy:fall()*(.85+Math.random()*.3)})}
 function caught(t){const bx=R.bx;
  if(st.mode==='dates'){if(t.good){R.count++;A.setScore(R.count);sfx('pop');burst(R.parts,t.x,BY-10,'#8B5E34',12);say(String(R.count),curLang());if(R.count%2===0)faster(.05);t.gone=true;if(R.count>=nDates())finish()}else bounce(t);return}
  if(t.ch===need()){R.got++;sfx('good');say(t.ch,R.word.l);burst(R.parts,t.x,BY-10,'#C9A227',12);t.gone=true;
   if(R.got>=R.word.toks.length){R.done++;faster(.08);A.setScore(R.done);R.flash=1.6;R.pause=1.6;R.tiles.forEach(x=>x.bounce=x.bounce||!x.gone);setTimeout(()=>{if(ctx.el.isConnected&&R.word)say(R.word.w,R.word.l)},500);
    if(R.done>=nWords())setTimeout(()=>{if(ctx.el.isConnected)finish()},1500)}}
  else bounce(t)}
 function bounce(t){t.bounce=true;t.vy=-260;t.vx=(t.x<R.bx?-1:1)*90;sfx('tap')}
 function finish(){if(!A.running)return;A.end(st.mode==='dates'?R.count:R.done,reset)}
 // input: drag / move pointer over the canvas, or arrow keys
 const mv=e=>{if(!A.running||A.paused)return;R.tx=A.pos(e).x};
 A.cv.addEventListener('pointerdown',e=>{mv(e);try{A.cv.setPointerCapture(e.pointerId)}catch(_){}});A.cv.addEventListener('pointermove',mv);
 const kd=e=>{if(!A.cv.isConnected){removeEventListener('keydown',kd);return}if(!A.running||A.paused)return;if(e.key==='ArrowLeft'){R.tx=R.bx-50;e.preventDefault()}else if(e.key==='ArrowRight'){R.tx=R.bx+50;e.preventDefault()}};addEventListener('keydown',kd);
 const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
 const font=(sz,l)=>`800 ${sz}px ${l==='ar'?'"Noto Naskh Arabic","Geeza Pro",':''}system-ui,sans-serif`;
 function drawHeader(){g.fillStyle='rgba(255,252,243,.95)';rr(10,10,W-20,96,18);g.fill();
  if(st.mode==='dates'){const di=lettercatch_img('dates');const n=nDates();g.fillStyle='#6B5532';g.font=font(20);g.textAlign='center';g.textBaseline='middle';
   const s=Math.min(30,(W-60)/n);for(let i=0;i<n;i++){const x=W/2+(i-(n-1)/2)*s,y=40;g.globalAlpha=i<R.count?1:.25;if(di)g.drawImage(di,x-s/2+1,y-s/2,s-2,s-2);else{g.fillStyle='#8B5E34';g.beginPath();g.ellipse(x,y,s/3,s/2.4,0,0,7);g.fill()}}g.globalAlpha=1;
   g.fillStyle='#2B2B2B';g.font=font(30);g.fillText(`${R.count} / ${n}`,W/2,82);return}
  const wd=R.word;if(!wd)return;const im=lettercatch_img(wd.img);if(im)g.drawImage(im,20,22,72,72);
  const n=wd.toks.length,ar=wd.l==='ar',sl=Math.min(52,(W-130)/n),x0=104;
  for(let i=0;i<n;i++){const k=ar?n-1-i:i,x=x0+k*sl;const cur=i===R.got&&R.flash<=0;
   g.fillStyle=i<R.got?'#E9F3EA':cur?'#FFF1C9':'#F4EEE2';rr(x+2,26,sl-4,44,10);g.fill();g.lineWidth=cur?3:1.5;g.strokeStyle=cur?'#C9A227':'#CDBFA6';g.stroke();
   if(i<R.got){g.fillStyle='#2E5E3A';g.font=font(Math.min(28,sl*.62),wd.l);g.textAlign='center';g.textBaseline='middle';g.fillText(wd.toks[i],x+sl/2,49)}}
  // the whole word as a guide (hidden from level tier 2 on, shown again when finished)
  if(T()<2||R.flash>0||R.got>=n){g.fillStyle=R.flash>0?'#2E7D4F':'rgba(43,43,43,.55)';g.font=font(18,wd.l);g.textAlign='center';g.textBaseline='middle';g.fillText(wd.show,x0+n*sl/2,88)}}
function drawTile(t){g.globalAlpha=Math.max(0,Math.min(1,t.alpha??1));drawTile0(t);g.globalAlpha=1}
 function drawTile0(t){if(st.mode==='dates'){if(t.good){const di=lettercatch_img('dates');if(di)g.drawImage(di,t.x-t.s/2,t.y-t.s/2,t.s,t.s);else{g.fillStyle='#8B5E34';g.beginPath();g.ellipse(t.x,t.y,t.s/3.2,t.s/2.4,0,0,7);g.fill()}}
   else{g.fillStyle='#9A968E';g.beginPath();g.ellipse(t.x,t.y,t.s/2.3,t.s/2.9,.3,0,7);g.fill();g.fillStyle='rgba(255,255,255,.25)';g.beginPath();g.ellipse(t.x-6,t.y-6,t.s/7,t.s/10,.3,0,7);g.fill()}return}
  g.fillStyle=t.bounce?'#EFE7DA':'#FFFCF3';rr(t.x-t.s/2,t.y-t.s/2,t.s,t.s,14);g.fill();g.lineWidth=2.5;g.strokeStyle=t.bounce?'#CDBFA6':'#C9A227';g.stroke();
  g.fillStyle='#2B2B2B';g.font=font(t.s*.55,R.word&&R.word.l);g.textAlign='center';g.textBaseline='middle';g.fillText(t.ch,t.x,t.y+2)}
 function drawBasket(){const w=bw(),x=R.bx-w/2,y=BY;g.fillStyle='#B07A3E';g.beginPath();g.moveTo(x,y);g.lineTo(x+w,y);g.lineTo(x+w-14,y+50);g.lineTo(x+14,y+50);g.closePath();g.fill();
  g.strokeStyle='rgba(255,240,210,.55)';g.lineWidth=2;for(let i=1;i<4;i++){g.beginPath();g.moveTo(x+4+i*3,y+i*12.5);g.lineTo(x+w-4-i*3,y+i*12.5);g.stroke()}
  g.strokeStyle='#7A4E2D';g.lineWidth=5;g.beginPath();g.moveTo(x-2,y);g.lineTo(x+w+2,y);g.stroke()}
 function scene(dt){const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#EAF2EC');bg.addColorStop(1,'#F6EBD3');g.fillStyle=bg;g.fillRect(0,0,W,H);
  g.fillStyle='#E2D2B0';g.fillRect(0,BY+44,W,H-BY-44);R.tiles.forEach(drawTile);drawHeader();drawBasket();drawParts(g,R.parts,dt,260)}
 const drawOnly=()=>scene(0);
 function step(dt){R.t+=dt;
  if(A.running){R.bx+=(Math.max(bw()/2,Math.min(W-bw()/2,R.tx))-R.bx)*Math.min(1,dt*14);
   if(R.flash>0)R.flash-=dt;
   if(R.pause>0){R.pause-=dt;if(R.pause<=0&&st.mode==='letters'&&R.done<nWords())newWord()}
   else{R.spawn-=dt;if(R.spawn<=0){spawn();R.spawn=every()}}
   for(const t of R.tiles){if(t.bounce){t.vy+=420*dt;t.x+=(t.vx||0)*dt;t.y+=t.vy*dt;t.alpha=(t.alpha??1)-dt*.8;if(t.alpha<=0)t.gone=true;continue}
    t.y+=t.vy*dt;const w=bw();if(t.y+t.s/2>=BY&&t.y+t.s/2<=BY+26&&Math.abs(t.x-R.bx)<w/2+t.s*.2&&!t.gone)caught(t);if(t.y-t.s/2>H)t.gone=true}
   R.tiles=R.tiles.filter(t=>!t.gone)}
  scene(dt)}
 A.cv._st=R;chips();reset();A.loop(step);A.start(()=>{reset()});
}});
