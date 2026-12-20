// ---------- READ & MATCH (Reading, ages 5–7) ----------
// Read a short sentence, tap the picture that matches, then Check. Sentences grow with the level:
// tier 0 = count + noun ("Two apples."), tier 1 = noun + place ("The cat is under the table."),
// tier 2 = count + place ("Three balls are on the box."), top levels = two sentences about one scene.
// Distractor pictures change ONE thing (the noun, the place word or the number), so the child must read every word.
// The sentence is never read aloud as a whole (it is a reading test); a child may tap a single word to hear it.
// Stickers only via pic() (closed-eye animals); the table is a drawn shape.
const RM_T=[// emoji, en [sg,pl], uz, ru [nom, gender, gen.sg (2–4), gen.pl (5)], ar [sg, dual, pl, gender]
 ['🍎',['apple','apples'],'olma',['яблоко','n','яблока','яблок'],['تفاحة','تفاحتان','تفاحات','f']],
 ['⚽',['ball','balls'],'toʻp',['мяч','m','мяча','мячей'],['كرة','كرتان','كرات','f']],
 ['🐱',['cat','cats'],'mushuk',['кошка','f','кошки','кошек'],['قطة','قطتان','قطط','f']],
 ['🦆',['duck','ducks'],'oʻrdak',['утка','f','утки','уток'],['بطة','بطتان','بطات','f']],
 ['📖',['book','books'],'kitob',['книга','f','книги','книг'],['كتاب','كتابان','كتب','m']],
 ['🥚',['egg','eggs'],'tuxum',['яйцо','n','яйца','яиц'],['بيضة','بيضتان','بيضات','f']],
 ['🍌',['banana','bananas'],'banan',['банан','m','банана','бананов'],['موزة','موزتان','موزات','f']],
 ['🎁',['gift','gifts'],'sovgʻa',['подарок','m','подарка','подарков'],['هدية','هديتان','هدايا','f']],
 ['🎈',['balloon','balloons'],'shar',['шарик','m','шарика','шариков'],['بالون','بالونان','بالونات','m']],
 ['🌸',['flower','flowers'],'gul',['цветок','m','цветка','цветков'],['زهرة','زهرتان','زهرات','f']],
 ['🐤',['chick','chicks'],'joʻja',['цыплёнок','m','цыплёнка','цыплят'],['كتكوت','كتكوتان','كتاكيت','m']],
 ['🐇',['rabbit','rabbits'],'quyon',['кролик','m','кролика','кроликов'],['أرنب','أرنبان','أرانب','m']],
 ['✏',['pencil','pencils'],'qalam',['карандаш','m','карандаша','карандашей'],['قلم','قلمان','أقلام','m']],
 ['🍋',['lemon','lemons'],'limon',['лимон','m','лимона','лимонов'],['ليمونة','ليمونتان','ليمونات','f']],
 ['🍊',['orange','oranges'],'apelsin',['апельсин','m','апельсина','апельсинов'],['برتقالة','برتقالتان','برتقالات','f']],
 ['🐦',['bird','birds'],'qush',['птица','f','птицы','птиц'],['عصفور','عصفوران','عصافير','m']]];
const RM_PL=[// place: en, uz (genitive stem), ru [on, under, next to], ar (definite)
 {id:'table',en:'table',uz:'stol',ru:['на столе','под столом','рядом со столом'],ar:'الطاولة'},
 {id:'box',e:'📦',en:'box',uz:'quti',ru:['на коробке','под коробкой','рядом с коробкой'],ar:'الصندوق'}];
const RM_PREP=['on','under','next'];
const rmCap=s=>s.charAt(0).toUpperCase()+s.slice(1);
// ---- sentence grammar, 4 languages ----
function rmCount(l,t,n){const T=RM_T[t];
 if(l==='en')return rmCap(['','one','two','three','four','five'][n])+' '+T[1][n>1?1:0]+'.';
 if(l==='uz')return ['','Bitta','Ikkita','Uchta','Toʻrtta','Beshta'][n]+' '+T[2]+'.';
 if(l==='ru'){const r=T[3];const w=n===1?{m:'Один',f:'Одна',n:'Одно'}[r[1]]:n===2?(r[1]==='f'?'Две':'Два'):['','','','Три','Четыре','Пять'][n];return w+' '+(n===1?r[0]:n<5?r[2]:r[3])+'.'}
 const a=T[4];if(n===1)return a[0]+' '+(a[3]==='f'?'واحدة':'واحد')+'.';if(n===2)return a[1]+'.';
 return (a[3]==='f'?['','','','ثلاث','أربع','خمس']:['','','','ثلاثة','أربعة','خمسة'])[n]+' '+a[2]+'.'}
function rmWhere(l,t,pl,pr,n){const T=RM_T[t],P=RM_PL[pl],k=RM_PREP.indexOf(pr);
 if(l==='en'){const pw=['on','under','next to'][k];return n>1?rmCap(['','one','two','three','four','five'][n])+' '+T[1][1]+' are '+pw+' the '+P.en+'.':'The '+T[1][0]+' is '+pw+' the '+P.en+'.'}
 if(l==='uz'){const pw=P.uz+'ning '+['ustida','tagida','yonida'][k];return (n>1?['','','Ikkita','Uchta','Toʻrtta'][n]+' '+T[2]:rmCap(T[2]))+' '+pw+'.'}
 if(l==='ru'){const r=T[3];const pw=P.ru[k];if(n>1){const w=n===2?(r[1]==='f'?'две':'два'):['','','','три','четыре'][n];return rmCap(pw)+' '+w+' '+r[2]+'.'}return rmCap(r[0])+' '+pw+'.'}
 const a=T[4],pw=['على','تحت','بجانب'][k];if(n>1)return pw+' '+P.ar+' '+(n===2?a[1]:(a[3]==='f'?['','','','ثلاث','أربع']:['','','','ثلاثة','أربعة'])[n]+' '+a[2])+'.';return 'ال'+a[0]+' '+pw+' '+P.ar+'.'}
const rmSent=(l,s)=>s.kind==='count'?rmCount(l,s.t,s.n):s.kind==='two'?rmWhere(l,s.t,s.pl,s.pr,1)+' '+rmWhere(l,s.t2,s.pl,s.pr2,1):rmWhere(l,s.t,s.pl,s.pr,s.n);
const rmKey=s=>[s.kind,s.t,s.n,s.pl,s.pr,s.t2,s.pr2].join('|');
// ---- picture (scene) rendering: positions in % of a 4:3 box ----
const RM_TABLE=(x0,x1)=>`<svg class="rm-tab" style="left:${x0}%;width:${x1-x0}%" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><rect x="0" y="0" width="100" height="9" rx="3" fill="#B07A45"/><rect x="7" y="8" width="7" height="52" fill="#8F5F33"/><rect x="86" y="8" width="7" height="52" fill="#8F5F33"/></svg>`;
function rmRow(e,n,x0,x1,bottom,max=20){const w=Math.min(max,(x1-x0)/n),gap=((x1-x0)-w*n)/2;let h='';for(let i=0;i<n;i++)h+=`<span class="rm-th" style="left:${x0+gap+i*w}%;width:${w}%;bottom:${100-bottom}%">${pic(e)}</span>`;return h}
function rmScene(s){const T=e=>RM_T[e][0];let h='<span class="rm-fl"></span>';
 if(s.kind==='count'){let g='';for(let i=0;i<s.n;i++)g+=`<span class="rm-c">${pic(T(s.t))}</span>`;return `<span class="rm-grid rm-n${s.n}">${g}</span>`}
 const box=s.pl===1,items=s.kind==='two'?[[s.t,s.pr,1],[s.t2,s.pr2,1]]:[[s.t,s.pr,s.n]],hasNext=items.some(x=>x[1]==='next');
 const px0=hasNext?(box?6:3):(box?35:14),px1=hasNext?(box?36:44):(box?65:86);// place span
 const under=items.find(x=>x[1]==='under');
 let lift=0;if(box&&under){const w=Math.min(16,((hasNext?30:54))/under[2]);lift=w*4/3}// box rests on the things under it
 if(box)h+=`<span class="rm-box" style="left:${px0}%;width:${px1-px0}%;bottom:${8+lift}%">${pic('📦')}</span>`;else h+=RM_TABLE(px0,px1);
 const topY=box?92-lift-(px1-px0)*4/3*0.8:54,ext=box&&!hasNext?12:0;// surface height (bottom of things on top)
 items.forEach(([t,pr,n])=>{
  if(pr==='on')h+=rmRow(T(t),n,px0-ext,px1+ext,Math.max(26,topY),box?16:18);
  else if(pr==='under')h+=box?rmRow(T(t),n,px0-ext,px1+ext,92,16):rmRow(T(t),n,px0+7,px1-7,92,16);
  else h+=rmRow(T(t),n,px1+4,98,92,18)});
 return h}
// ---- item generator ----
function rmItem(t,lvl){const nT=RM_T.length,ri=()=>rnd(0,nT-1),rp=()=>pick(RM_PREP);
 let s;if(t===0)s={kind:'count',t:ri(),n:rnd(1,lvl<5?3:5)};
 else if(t===1)s={kind:'where',t:ri(),pl:rnd(0,1),pr:rp(),n:1};
 else if(lvl>=24&&Math.random()<.6){const a=ri();let b=ri();while(b===a)b=ri();const pp=shuffle(RM_PREP);s={kind:'two',t:a,t2:b,pl:rnd(0,1),pr:pp[0],pr2:pp[1]}}
 else s={kind:'where',t:ri(),pl:rnd(0,1),pr:rp(),n:rnd(2,4)};
 const nOpt=t===0?(lvl<=4?2:3):t===1?3:(lvl>=25?4:3);
 const muts=[];// each distractor changes one detail
 const other=(v,max)=>{let x=rnd(0,max);while(x===v)x=rnd(0,max);return x};
 if(s.kind==='count'){muts.push(()=>({...s,n:other(s.n-1,4)+1}),()=>({...s,t:other(s.t,nT-1)}),()=>({...s,n:other(s.n-1,4)+1}))}
 else if(s.kind==='where'){muts.push(()=>({...s,pr:pick(RM_PREP.filter(x=>x!==s.pr))}),()=>({...s,t:other(s.t,nT-1)}),()=>({...s,pr:pick(RM_PREP.filter(x=>x!==s.pr))}));if(s.n>1)muts.push(()=>({...s,n:other(s.n-2,2)+2}))}
 else muts.push(()=>({...s,pr:s.pr2,pr2:s.pr}),()=>({...s,t:pick([...Array(nT).keys()].filter(x=>x!==s.t&&x!==s.t2))}),()=>({...s,t2:pick([...Array(nT).keys()].filter(x=>x!==s.t&&x!==s.t2))}),()=>{const third=RM_PREP.find(x=>x!==s.pr&&x!==s.pr2);return Math.random()<.5?{...s,pr:third}:{...s,pr2:third}});
 const opts=[s],seen=new Set([rmKey(s)]);let guard=0;
 while(opts.length<nOpt&&guard++<60){const d=muts[guard%muts.length]();if(!seen.has(rmKey(d))){seen.add(rmKey(d));opts.push(d)}}
 const o=shuffle(opts);return{s,o,r:o.indexOf(s)}}
G('readmatch',{title:'Read & Match',desc:'Read the sentence, then tap the picture that matches it.',subj:'Reading',ages:[5,7],
 t4:{en:'Read & Match',uz:'Oʻqi va top',ru:'Прочитай и найди',ar:'اقرأ وطابِق'},
 d4:{en:'Read the sentence, then tap the picture that matches it.',uz:'Gapni oʻqing, keyin unga mos rasmni bosing.',ru:'Прочитай предложение и выбери подходящую картинку.',ar:'اقرأ الجملة، ثم اختر الصورة المطابقة لها.'},
 run(ctx){
  css('rdmcss',`.rm-langs{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin:0 0 8px}.rm-langs button{min-height:40px;padding:0 14px;border-radius:20px;border:1px solid var(--line);background:var(--card);font-weight:800}.rm-langs button.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
  .rm-sen{font-size:clamp(26px,6.4vw,40px);font-weight:800;line-height:1.35;text-align:center;margin:6px auto 4px;max-width:760px}.rm-sen button{font:inherit;color:inherit;background:none;border:0;border-bottom:3px dotted transparent;padding:0 2px;margin:0 1px;border-radius:6px;cursor:pointer}.rm-sen button:hover,.rm-sen button:focus-visible{border-bottom-color:var(--brass);background:var(--soft)}
  .rm-ops{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(46%,200px),1fr));gap:12px;max-width:820px;margin:12px auto 0}
  .rm-op{position:relative;aspect-ratio:4/3;min-height:96px;border:3px solid var(--line);border-radius:20px;background:var(--card);box-shadow:0 4px 0 var(--line);overflow:hidden;padding:0;cursor:pointer;transition:transform .08s}.rm-op:active{transform:translateY(2px)}
  .rm-op.sel{border-color:var(--pri);box-shadow:0 0 0 4px color-mix(in srgb,var(--pri) 25%,transparent)}.rm-op.ok{border-color:var(--ok);background:var(--okbg)}.rm-op.bad{border-color:var(--bad);background:var(--badbg);opacity:.6}
  .rm-op .pic,.rm-op img{width:100%;height:auto;display:block;pointer-events:none}.rm-fl{position:absolute;left:3%;right:3%;bottom:8%;height:2px;background:var(--line)}
  .rm-th,.rm-box{position:absolute;display:block}.rm-tab{position:absolute;bottom:8%;height:38%}
  .rm-grid{position:absolute;inset:8%;display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:4%}.rm-c{width:26%}.rm-n1 .rm-c{width:44%}.rm-n2 .rm-c{width:36%}
  .rm-dots{display:flex;gap:6px;justify-content:center;margin:4px 0}.rm-dots i{width:12px;height:12px;border-radius:50%;background:var(--line)}.rm-dots i.f{background:var(--ok)}.rm-dots i.m{background:var(--brass)}
  .rm-bar{display:flex;justify-content:center;gap:10px;margin-top:14px}.rm-bar .btn{min-width:160px;min-height:56px;font-size:19px}`);
  const p=ctx.p,pre=isPreReader(p),el=ctx.el;if(window.__llcTest)Object.assign(window.__llcTest,{rmScene,rmSent,rmItem});
  const U={how:{en:'Read the sentence. Tap the picture that matches. Then press Check.',uz:'Gapni oʻqing. Mos rasmni bosing. Keyin «Tekshirish»ni bosing.',ru:'Прочитай предложение. Нажми на подходящую картинку. Потом нажми «Проверить».',ar:'اقرأ الجملة. اختر الصورة المطابقة. ثم اضغط «تحقّق».'},
   word:{en:'Stuck on a word? Tap it to hear it.',uz:'Soʻzni oʻqiy olmayapsizmi? Uni bosing — eshitasiz.',ru:'Трудное слово? Нажми на него, чтобы услышать.',ar:'كلمة صعبة؟ اضغط عليها لتسمعها.'},
   check:{en:'Check',uz:'Tekshirish',ru:'Проверить',ar:'تحقّق'},
   again:{en:'Look again. Read every word.',uz:'Yana qarang. Har bir soʻzni oʻqing.',ru:'Посмотри ещё раз. Прочитай каждое слово.',ar:'انظر مرة أخرى. اقرأ كل كلمة.'},
   good:{en:'Yes! That matches.',uz:'Ha! Bu mos keladi.',ru:'Да! Подходит.',ar:'نعم! هذه مطابقة.'},
   read:{en:'Reading in:',uz:'Oʻqish tili:',ru:'Язык чтения:',ar:'لغة القراءة:'}};
  const LN={en:'English',uz:'Oʻzbekcha',ru:'Русский',ar:'العربية'};
  let lang=ctx.fixed?(LN[ctx.lang]?ctx.lang:'en'):p.rmLang&&LN[p.rmLang]?p.rmLang:(LN[curLang()]?curLang():'en');
  const N=pre?4:5;let items,i,first,tries,sel;
  const tierNow=()=>Math.min(2,tier(ctx,3)+((+ctx.grade||0)>=2?1:0));
  function start(){const t=tierNow();items=[];const seen=new Set();let g=0;while(items.length<N&&g++<80){const it=rmItem(t,ctx.lvl);const k=rmKey(it.s);if(!seen.has(k)){seen.add(k);items.push(it)}}i=0;first=0;draw(true)}
  function draw(fresh){const it=items[i];tries=0;sel=-1;if(window.__llcTest)window.__llcTest.readmatch=it.r;const sen=rmSent(lang,it.s),ar=lang==='ar';
   el.innerHTML=`<div class="rm-langs" role="group" aria-label="${esc(L4(U.read))}">${Object.keys(LN).map(k=>`<button data-l="${k}" class="${k===lang?'on':''}" ${k==='ar'?'dir="rtl" lang="ar"':`lang="${k}"`}>${LN[k]}</button>`).join('')}</div>
   <div class="rm-dots" aria-hidden="true">${items.map((_,k)=>`<i class="${k<i?(items[k].ok?'f':'m'):''}"></i>`).join('')}</div>
   ${i===0?`<p class="hint" style="text-align:center;margin:4px 0"${langAttr()}>${esc(L4(U.how))}</p>`:''}
   <p class="rm-sen" ${ar?'dir="rtl" lang="ar"':`lang="${lang}"`}>${sen.split(' ').map(w=>`<button data-w="${esc(w.replace(/[.,]/g,''))}">${esc(w)}</button>`).join(' ')}</p>
   <p class="hint small" style="text-align:center;margin:0"${langAttr()}>${esc(L4(U.word))}</p>
   <div class="rm-ops">${it.o.map((s,k)=>`<button class="rm-op" data-i="${k}" aria-label="${esc(L4({en:'Picture',uz:'Rasm',ru:'Картинка',ar:'صورة'}))} ${k+1}" aria-pressed="false">${rmScene(s)}</button>`).join('')}</div>
   <p class="fb" id="rmfb" aria-live="polite" style="text-align:center;min-height:1.4em"></p>
   <div class="rm-bar"><button class="btn pri" id="rmchk" disabled${langAttr()}>${esc(L4(U.check))}</button></div>`;
   $$('.rm-langs [data-l]',el).forEach(b=>b.onclick=()=>{lang=b.dataset.l;p.rmLang=lang;save();sfx('tap');draw()});
   $$('.rm-sen [data-w]',el).forEach(b=>b.onclick=()=>{sfx('tap');say(b.dataset.w,lang)});
   $$('.rm-op',el).forEach(b=>b.onclick=()=>{if(b.disabled)return;sel=+b.dataset.i;$$('.rm-op',el).forEach(x=>{x.classList.toggle('sel',x===b);x.setAttribute('aria-pressed',x===b)});sfx('tap');$('#rmchk',el).disabled=false});
   $('#rmchk',el).onclick=check;
   if(fresh&&pre)setTimeout(()=>{if(el.isConnected)say(L4(U.how),curLang())},250)}
  function check(){if(sel<0)return;const it=items[i],b=$(`.rm-op[data-i="${sel}"]`,el),fb=$('#rmfb',el);tries++;
   if(sel===it.r){sfx('good');b.classList.remove('sel');b.classList.add('ok');it.ok=tries===1;if(it.ok)first++;fb.className='fb ok';fb.textContent=L4(U.good);$('#rmchk',el).disabled=true;$$('.rm-op',el).forEach(x=>x.disabled=true);
    setTimeout(()=>{if(!el.isConnected)return;i++;if(i<N)draw();else finish()},900)}
   else{if(!pre)sfx('bad');b.classList.remove('sel');b.classList.add('bad');b.disabled=true;sel=-1;$('#rmchk',el).disabled=true;fb.className='fb bad';fb.textContent=L4(U.again);if(pre)say(L4(U.again),curLang())}}
  function finish(){const msg=L4({en:`You read ${first} of ${N} sentences on the first try!`,uz:`${N} ta gapdan ${first} tasini birinchi urinishda oʻqidingiz!`,ru:`С первой попытки прочитано ${first} из ${N} предложений!`,ar:`قرأت ${first} من ${N} جمل من المحاولة الأولى!`});
   if(pre||first>=Math.ceil(N*.6))ctx.win(msg,first===N,start,'sentence reading');
   else ctx.lose(L4({en:`${first} of ${N} on the first try. Read every word slowly, then look at the pictures.`,uz:`Birinchi urinishda ${N} tadan ${first} ta. Har bir soʻzni sekin oʻqing, keyin rasmlarga qarang.`,ru:`С первой попытки ${first} из ${N}. Читай каждое слово медленно, потом смотри на картинки.`,ar:`${first} من ${N} من المحاولة الأولى. اقرأ كل كلمة ببطء، ثم انظر إلى الصور.`}),start)}
  start()}});
