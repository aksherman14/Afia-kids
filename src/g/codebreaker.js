G('codebreaker',{title:'Code Breaker',subj:'Logic',ages:[6,18],desc:'Find the hidden code. Brass dots and rings tell you how close each guess is.',
 t4:{en:'Code Breaker',uz:'Kodni top',ru:'Взломщик кода',ar:'كاشف الرمز'},
 d4:{en:'Find the hidden code. Brass dots and rings tell you how close each guess is.',uz:'Yashirin kodni toping. Nuqta va halqalar har bir taxmin qanchalik yaqinligini aytadi.',ru:'Найди спрятанный код. Точки и кольца подскажут, насколько близка каждая догадка.',ar:'اكتشف الرمز المخفي. النقاط والحلقات تخبرك بمدى قرب كل تخمين.'},
 run(ctx){
 css('cbcss',`.cbm{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:0 0 8px}.cbm .chip{max-width:none}.cbmd{text-align:center;font-size:14px;color:var(--mut);margin:0 auto 8px;max-width:520px}.cbm .chip.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
 .cbhead{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;text-align:center}.cbhead .prompt{margin:4px 0}
 .cbkey{display:flex;flex-wrap:wrap;gap:6px 16px;justify-content:center;font-size:14px;color:var(--mut);margin:2px 0 8px}.cbkey span{display:inline-flex;align-items:center;gap:6px}
 .cbwrap{max-width:560px;margin:0 auto}
 .cbrows{display:grid;gap:6px}
 .cbrow{display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:16px;background:var(--card);border:1px solid var(--line)}
 .cbrow.cbcur{border:2px solid var(--brass);box-shadow:0 3px 0 var(--line)}.cbrow.cbwin{border-color:var(--ok);background:var(--okbg)}
 .cbrow .cbno{width:22px;flex:none;font-weight:800;color:var(--mut);font-size:13px;text-align:center}
 .cbslots{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:6px;flex:1;max-width:calc(var(--n)*64px)}
 .cbs{aspect-ratio:1;max-height:64px;border-radius:12px;border:2px dashed var(--line);background:var(--soft);display:grid;place-items:center;font-weight:900;font-size:clamp(20px,5.4vw,30px);padding:0;color:var(--ink,#313B33)}
 .cbs.cbf{border-style:solid;border-color:var(--line);background:var(--card)}.cbrow.cbcur .cbs.cbnext{border-color:var(--brass)}
 .cbs .pic,.cbp .pic{width:80%;height:80%;object-fit:contain;pointer-events:none}
 .cbfb{display:grid;grid-template-columns:repeat(var(--c),14px);gap:4px;flex:none;align-content:center;min-width:40px}
 .cbfb i{width:14px;height:14px;border-radius:50%;box-sizing:border-box;background:radial-gradient(circle,var(--line) 0 3px,transparent 3.5px)}.cbfb i.cbx{background:#B08A3E;border:2px solid #8A6A2A}.cbfb i.cby{border:3px solid #6E7F4F;background:transparent}
 .cbkey i{display:inline-block;width:14px;height:14px;border-radius:50%;box-sizing:border-box}.cbkey i.cbx{background:#B08A3E;border:2px solid #8A6A2A}.cbkey i.cby{border:3px solid #6E7F4F}
 .cbpal{display:grid;grid-template-columns:repeat(auto-fit,minmax(56px,1fr));gap:8px;max-width:560px;margin:12px auto 0}
 .cbpal.cbbig{grid-template-columns:repeat(auto-fit,minmax(76px,1fr))}
 .cbp{min-height:56px;border-radius:16px;border:2px solid var(--line);background:var(--card);box-shadow:0 3px 0 var(--line);display:grid;place-items:center;font-size:26px;font-weight:900;padding:4px;color:var(--ink,#313B33)}
 .cbpal.cbbig .cbp{min-height:76px}.cbp:disabled{opacity:.35;box-shadow:none}.cbp.cbout{opacity:.45;background:var(--soft)}
 .cbhelp{max-width:560px;margin:12px auto 0;padding:10px;border-radius:16px;border:2px solid var(--brass);background:var(--card);overflow-x:auto}
 .cbhelp table{border-collapse:collapse;margin:0 auto}.cbhelp td,.cbhelp th{width:34px;height:34px;text-align:center;border:1px solid var(--line);font-weight:900;padding:0}
 .cbhelp th .pic{width:26px;height:26px;object-fit:contain}.cbhelp th.cbout{opacity:.35}.cbhelp td.cbno{color:var(--bad)}.cbhelp td.cbyes{background:var(--okbg);color:var(--ok)}.cbhelp th.cbsl{width:auto;padding:0 6px;font-size:12px;color:var(--mut)}
 .cbthink{max-width:560px;margin:10px auto 0;padding:10px 14px;border-radius:14px;background:var(--soft);line-height:1.45;font-weight:700}`);
 const TX={
  m_play:{en:'Break the code',uz:'Kodni toping',ru:'Разгадай код',ar:'اكشف الرمز'},m_rev:{en:'You hide, I guess',uz:'Siz yashiring, men topaman',ru:'Ты прячешь — я угадываю',ar:'أنت تخفي وأنا أخمّن'},
  p_play:{en:'Find the secret code of {n}. {rep}',uz:'{n} ta belgidan iborat yashirin kodni toping. {rep}',ru:'Найди секретный код из {n} знаков. {rep}',ar:'اكتشف الرمز السري من {n}. {rep}'},
  rep0:{en:'No repeats.',uz:'Takrorlanmaydi.',ru:'Без повторов.',ar:'بلا تكرار.'},rep1:{en:'Repeats are allowed!',uz:'Takrorlanishi mumkin!',ru:'Повторы возможны!',ar:'التكرار مسموح!'},
  keyx:{en:'right thing, right place',uz:'toʻgʻri narsa, toʻgʻri joy',ru:'верно и на месте',ar:'صحيح وفي مكانه'},keyy:{en:'right thing, wrong place',uz:'toʻgʻri narsa, boshqa joy',ru:'верно, но не на месте',ar:'صحيح لكن في مكان آخر'},
  check:{en:'Check',uz:'Tekshirish',ru:'Проверить',ar:'تحقّق'},erase:{en:'Erase',uz:'Oʻchirish',ru:'Стереть',ar:'مسح'},listen:{en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'},
  help:{en:'What do we know?',uz:'Nimani bilamiz?',ru:'Что мы знаем?',ar:'ماذا نعرف؟'},left:{en:'Codes still possible: {c}',uz:'Hali mumkin boʻlgan kodlar: {c}',ru:'Ещё возможных кодов: {c}',ar:'رموز ما زالت ممكنة: {c}'},
  helpHow:{en:'✕ = can’t be here. ✓ = must be here. Faded = not in the code.',uz:'✕ = bu yerda boʻlolmaydi. ✓ = shu yerda boʻlishi shart. Xira = kodda yoʻq.',ru:'✕ = здесь быть не может. ✓ = точно здесь. Бледные — нет в коде.',ar:'✕ = لا يمكن هنا. ✓ = يجب هنا. الباهت = ليس في الرمز.'},
  slot:{en:'Place {k}',uz:'{k}-joy',ru:'Место {k}',ar:'الخانة {k}'},
  guessN:{en:'Guess {g} of {m}',uz:'{g}/{m}-taxmin',ru:'Попытка {g} из {m}',ar:'التخمين {g} من {m}'},guessU:{en:'Guess {g}',uz:'{g}-taxmin',ru:'Попытка {g}',ar:'التخمين {g}'},
  fbSay:{en:'{x} in the right place, {y} in a wrong place.',uz:'{x} tasi joyida, {y} tasi boshqa joyda.',ru:'На месте: {x}, не на месте: {y}.',ar:'{x} في المكان الصحيح، و{y} في مكان آخر.'},
  win3:{en:'Code cracked in {g} guesses! My best plan needed {o}.',uz:'Kod {g} ta taxminda topildi! Mening eng yaxshi rejam {o} ta talab qildi.',ru:'Код разгадан за {g} попыт.! Моему лучшему плану нужно {o}.',ar:'كُشف الرمز في {g} تخمين! خطتي الأفضل احتاجت {o}.'},
  winPre:{en:'You found the secret code!',uz:'Yashirin kodni topdingiz!',ru:'Ты нашёл секретный код!',ar:'وجدتَ الرمز السري!'},
  lose:{en:'Out of guesses. The code was {c}. Try a new one!',uz:'Taxminlar tugadi. Kod: {c}. Yangisini sinab koʻring!',ru:'Попытки закончились. Код был: {c}. Попробуй новый!',ar:'انتهت التخمينات. الرمز كان: {c}. جرّب رمزًا جديدًا!'},
  r_set:{en:'Make a secret code of {n} for me to find. {rep} I won’t peek!',uz:'Men topishim uchun {n} ta belgidan yashirin kod tuzing. {rep} Qaramayman!',ru:'Составь секретный код из {n} знаков, а я его найду. {rep} Я не подглядываю!',ar:'كوّن رمزًا سريًا من {n} لأكتشفه. {rep} لن أختلس النظر!'},
  r_go:{en:'Hide it!',uz:'Yashirish!',ru:'Спрятать!',ar:'أخفِه!'},r_next:{en:'Next guess',uz:'Keyingi taxmin',ru:'Следующая догадка',ar:'التخمين التالي'},r_again:{en:'Play again',uz:'Yana oʻynash',ru:'Ещё раз',ar:'العب مجددًا'},
  r_first:{en:'There are {c} possible codes. I start with a guess that splits them well.',uz:'{c} ta mumkin kod bor. Ularni yaxshi ajratadigan taxmindan boshlayman.',ru:'Возможных кодов: {c}. Начну с догадки, которая хорошо их разделит.',ar:'هناك {c} رمزًا ممكنًا. أبدأ بتخمين يقسمها جيدًا.'},
  r_after:{en:'I got {x} dot(s) and {y} ring(s). Only codes that would give exactly that are left: {c}.',uz:'{x} ta nuqta va {y} ta halqa oldim. Aynan shuni beradigan kodlar qoldi: {c} ta.',ru:'Получил точек: {x}, колец: {y}. Остались только коды, которые дали бы ровно это: {c}.',ar:'حصلت على {x} نقطة و{y} حلقة. بقيت فقط الرموز التي تعطي ذلك تمامًا: {c}.'},
  r_one:{en:'Only one code fits every clue — it must be this one!',uz:'Barcha belgilarga faqat bitta kod mos — demak shu!',ru:'Всем подсказкам подходит только один код — значит, этот!',ar:'رمز واحد فقط يوافق كل الأدلة — لا بد أنه هذا!'},
  r_pick:{en:'Next I pick a code that fits all the clues and splits the rest best.',uz:'Endi barcha belgilarga mos va qolganlarini yaxshi ajratadigan kodni tanlayman.',ru:'Теперь беру код, который подходит ко всем подсказкам и лучше всего делит остальные.',ar:'الآن أختار رمزًا يوافق كل الأدلة ويقسم الباقي أفضل تقسيم.'},
  r_done:{en:'Found your code in {g} guesses!',uz:'Kodingizni {g} ta taxminda topdim!',ru:'Нашёл твой код за {g} попыток!',ar:'وجدتُ رمزك في {g} تخمينات!'},
  yours:{en:'Your secret code',uz:'Sizning yashirin kodingiz',ru:'Твой секретный код',ar:'رمزك السري'}};
 const t=(k,v={})=>L4(TX[k]).replace(/\{(\w+)\}/g,(_,x)=>v[x]);
 const W=(en,uz,ru,ar)=>({en,uz,ru,ar});
 const SYM=['🍎','🍇','🍊','🍋','🌴','🍯','🧀','🍉'],NAMES=[W('apple','olma','яблоко','تفاحة'),W('grapes','uzum','виноград','عنب'),W('orange','apelsin','апельсин','برتقالة'),W('lemon','limon','лимон','ليمونة'),W('dates','xurmo','финики','تمر'),W('honey','asal','мёд','عسل'),W('cheese','pishloq','сыр','جبن'),W('watermelon','tarvuz','арбуз','بطيخة')];
 const p=ctx.p,lang=curLang(),LA=langAttr(),pre=isPreReader(p),age=p.age!=null?p.age:(p.grade!=null?p.grade+6:8);
 // ladder: slots n, symbols k, repeats, guess limit, digits
 const LAD=[{n:3,k:3,rep:0,max:6},{n:3,k:5,rep:0,max:8},{n:4,k:6,rep:0,max:8},{n:4,k:6,rep:1,max:10},{n:4,k:10,rep:0,max:10,dig:1},{n:5,k:10,rep:0,max:12,dig:1}];
 const start0=age<=9?0:age<=12?1:2;
 const cfgNow=()=>{if(pre)return{...LAD[Math.min(1,tier(ctx,2))],max:99};const c={...LAD[Math.min(5,start0+tier(ctx,4))]};if(c.dig&&age<10)return{...LAD[3]};return c};
 const MODES=age>=8||p.role==='parent'?['play','rev']:['play'];
 let candCache=null,mode=MODES.includes(p.cbMode)?p.cbMode:'play',cfg,ALL,secret,guesses,cur,par,help=!!p.cbHelp,over=false,rv=null;
 // ---- code maths ----
 function allCodes(c){const out=[],a=[];const rec_=d=>{if(d===c.n){out.push(a.slice());return}for(let s=0;s<c.k;s++){if(!c.rep&&a.includes(s))continue;a.push(s);rec_(d+1);a.pop()}};rec_(0);return out}
 function score(a,b){let x=0;const ca=new Array(10).fill(0),cb=new Array(10).fill(0);for(let i=0;i<a.length;i++){if(a[i]===b[i])x++;ca[a[i]]++;cb[b[i]]++}let m=0;for(let s=0;s<10;s++)m+=Math.min(ca[s],cb[s]);return[x,m-x]}
 const same=(a,b)=>a.every((v,i)=>v===b[i]);
 const fits=(c,gs)=>gs.every(G_=>{const[x,y]=score(G_.g,c);return x===G_.x&&y===G_.y});
 const sample=(a,m)=>{if(a.length<=m)return a;const o=[],st=a.length/m;for(let i=0;i<m;i++)o.push(a[Math.floor(i*st)]);return o};
 function firstGuess(c){return c.rep?[...Array(c.n)].map((_,i)=>Math.min(c.k-1,Math.floor(i/2))):[...Array(c.n).keys()]}
 function nextGuess(cands,gs){if(!gs.length)return firstGuess(cfg);if(cands.length<=2)return cands[0];
  const pool=sample(cands,90),ev=sample(cands,700);let best=null,bm=1e9;
  for(const g of pool){const part=new Map();let mx=0;for(const c of ev){const[x,y]=score(g,c),k=x*10+y,v=(part.get(k)||0)+1;part.set(k,v);if(v>mx)mx=v;if(mx>=bm)break}if(mx<bm){bm=mx;best=g}}return best}
 function solverRun(sec){const gs=[];let cands=ALL;for(let i=0;i<20;i++){const g=nextGuess(cands,gs);const[x,y]=score(g,sec);gs.push({g,x,y});if(x===cfg.n)break;cands=cands.filter(c=>{const[a,b]=score(g,c);return a===x&&b===y})}return gs}
 // ---- symbols ----
 const symH=s=>cfg.dig?`<span>${s}</span>`:pic(SYM[s]);
 const symW=s=>cfg.dig?String(s):L4(NAMES[s]);
 const codeW=c=>c.map(symW).join(cfg.dig?' ':', ');
 const fbH=(x,y)=>`<span class="cbfb" style="--c:${cfg.n>4?3:2}" role="img" aria-label="${esc(t('fbSay',{x,y}))}">${[...Array(cfg.n)].map((_,i)=>`<i class="${i<x?'cbx':i<x+y?'cby':''}"></i>`).join('')}</span>`;
 const keyH=()=>`<div class="cbkey"${LA}><span><i class="cbx"></i>${esc(t('keyx'))}</span><span><i class="cby"></i>${esc(t('keyy'))}</span></div>`;
 const MD={play:{en:'I hide a secret code. You guess, and the dots tell you how close you are.',uz:'Men maxfiy kod yashiraman. Siz topasiz, nuqtalar qanchalik yaqinligingizni koʻrsatadi.',ru:'Я прячу код. Ты угадываешь, а точки показывают, насколько ты близко.',ar:'أنا أخفي رمزًا سريًا. أنت تخمّن، والنقاط تخبرك كم اقتربت.'},
  rev:{en:'You hide a code. I guess, and you give me the dots.',uz:'Siz kod yashirasiz. Men topaman, siz menga nuqta berasiz.',ru:'Ты прячешь код. Я угадываю, а ты ставишь мне точки.',ar:'أنت تخفي رمزًا. أنا أخمّن وأنت تعطيني النقاط.'}};
 const chips=()=>MODES.length>1?`<div class="cbm">${MODES.map(m=>`<button class="chip ${m===mode?'on':''}" data-m="${m}" aria-pressed="${m===mode}">${esc(t('m_'+m))}</button>`).join('')}</div>${MD[mode]?`<p class="cbmd"${LA}>${esc(L4(MD[mode]))}</p>`:''}`:'';
 const bindChips=()=>$$('[data-m]',ctx.el).forEach(b=>b.onclick=()=>{if(ctx.busy)return;mode=b.dataset.m;p.cbMode=mode;save();sfx('tap');round()});
 const repT=()=>t(cfg.rep?'rep1':'rep0');
 const nWord=()=>cfg.dig?L4({en:`${cfg.n} digits`,uz:`${cfg.n} ta raqam`,ru:`${cfg.n} цифр`,ar:`${cfg.n} أرقام`}):L4({en:`${cfg.n} pictures`,uz:`${cfg.n} ta rasm`,ru:`${cfg.n} картинок`,ar:`${cfg.n} صور`});
 function round(){cfg=cfgNow();ALL=allCodes(cfg);cur=[];guesses=[];over=false;rv=null;candCache=null;
  if(mode==='rev'){rv={phase:'set',gs:[],cands:ALL,think:''};drawRev(true);return}
  secret=ALL[Math.floor(Math.random()*ALL.length)];par=solverRun(secret).length;draw(true)}
 // ---- play mode ----
 function draw(fresh){const pr=t('p_play',{n:nWord(),rep:repT()});
  const rows=guesses.map((G_,i)=>`<div class="cbrow ${G_.x===cfg.n?'cbwin':''}"><span class="cbno">${i+1}</span><div class="cbslots" style="--n:${cfg.n}">${G_.g.map(s=>`<span class="cbs cbf">${symH(s)}</span>`).join('')}</div>${fbH(G_.x,G_.y)}</div>`).join('');
  const curRow=over?'':`<div class="cbrow cbcur"><span class="cbno">${guesses.length+1}</span><div class="cbslots" style="--n:${cfg.n}">${[...Array(cfg.n)].map((_,i)=>cur[i]!=null?`<button class="cbs cbf" data-c="${i}" aria-label="${esc(symW(cur[i]))}">${symH(cur[i])}</button>`:`<span class="cbs ${i===cur.length?'cbnext':''}"></span>`).join('')}</div><span class="cbfb" style="--c:2"></span></div>`;
  const used=new Set(cur);
  ctx.el.innerHTML=`${chips()}<div class="cbhead"><p class="prompt"${LA}>${esc(pr)}</p>${sayBtn(pr,lang,esc(t('listen')))}</div>${keyH()}
  <div class="cbwrap"><div class="cbrows">${rows}${curRow}</div>
  <p class="hint" style="text-align:center;margin:6px 0 0"${LA}>${esc(cfg.max>=99?t('guessU',{g:guesses.length+1}):t('guessN',{g:Math.min(cfg.max,guesses.length+1),m:cfg.max}))}</p></div>
  ${over?'':`<div class="cbpal ${pre?'cbbig':''}">${[...Array(cfg.k).keys()].map(s=>`<button class="cbp ${outSet().has(s)?'cbout':''}" data-s="${s}" ${(!cfg.rep&&used.has(s))||cur.length>=cfg.n?'disabled':''} aria-label="${esc(symW(s))}">${symH(s)}</button>`).join('')}</div>
  <div class="row" style="justify-content:center;margin-top:12px;gap:6px"><button class="btn sm" id="cber" ${cur.length?'':'disabled'}>${esc(t('erase'))}</button><button class="btn pri" id="cbck" ${cur.length===cfg.n?'':'disabled'}>${esc(t('check'))}</button>${guesses.length&&!pre?`<button class="btn sm" id="cbhp">${esc(t('help'))}</button>`:''}</div>`}
  <div class="fb" id="fb" style="text-align:center"${LA}></div>${help&&guesses.length&&!pre&&!over?helpH():''}`;
  bindChips();
  $$('.cbp',ctx.el).forEach(b=>b.onclick=()=>{const s=+b.dataset.s;if(cur.length>=cfg.n)return;cur.push(s);sfx('tap');if(pre||(age<8&&!cfg.dig))say(symW(s),lang);draw()});
  $$('[data-c]',ctx.el).forEach(b=>b.onclick=()=>{cur.splice(+b.dataset.c,1);sfx('whoosh');draw()});
  const E=$('#cber',ctx.el);if(E)E.onclick=()=>{cur.pop();sfx('whoosh');draw()};
  const C=$('#cbck',ctx.el);if(C)C.onclick=submit;
  const H=$('#cbhp',ctx.el);if(H)H.onclick=()=>{help=!help;p.cbHelp=help;save();sfx('tap');draw()};
  if(fresh)autoSay(pr)}
 const cands=()=>{if(candCache&&candCache.n===guesses.length)return candCache.c;const c=ALL.filter(x=>fits(x,guesses));candCache={n:guesses.length,c};return c};
 function outSet(){const o=new Set();if(!help||!guesses.length||pre)return o;const c=cands();for(let s=0;s<cfg.k;s++)if(!c.some(x=>x.includes(s)))o.add(s);return o}
 function helpH(){const c=cands(),out=outSet();
  const head=`<tr><th class="cbsl"></th>${[...Array(cfg.k).keys()].map(s=>`<th class="${out.has(s)?'cbout':''}" aria-label="${esc(symW(s))}">${symH(s)}</th>`).join('')}</tr>`;
  const body=[...Array(cfg.n).keys()].map(i=>`<tr><th class="cbsl"${LA}>${esc(t('slot',{k:i+1}))}</th>${[...Array(cfg.k).keys()].map(s=>{const any=c.some(x=>x[i]===s),all=c.length&&c.every(x=>x[i]===s);return `<td class="${all?'cbyes':!any?'cbno':''}">${all?'✓':!any?'✕':''}</td>`}).join('')}</tr>`).join('');
  return `<div class="cbhelp"><p class="hint" style="margin:0 0 6px;text-align:center"${LA}>${esc(t('helpHow'))}</p><table>${head}${body}</table>${age>=10||p.role==='parent'?`<p style="text-align:center;margin:8px 0 0;font-weight:800"${LA}>${esc(t('left',{c:c.length}))}</p>`:''}</div>`}
 function submit(){if(cur.length!==cfg.n||ctx.busy||over)return;const g=cur.slice(),[x,y]=score(g,secret);guesses.push({g,x,y});cur=[];
  const msg=t('fbSay',{x,y});
  if(x===cfg.n){over=true;sfx('good');draw();const n=guesses.length,first=n<=par+2;setTimeout(()=>{if(ctx.el.isConnected)ctx.win(pre?t('winPre'):t('win3',{g:n,o:par}),first,round,'logic')},700);return}
  sfx(x||y?'pop':'tap');
  if(guesses.length>=cfg.max){over=true;draw();setTimeout(()=>{if(ctx.el.isConnected)ctx.lose(t('lose',{c:codeW(secret)}),round)},700);return}
  draw();const f=$('#fb',ctx.el);if(f)f.textContent=msg;if(pre||age<8)say(msg,lang)}
 // ---- reversed mode: the child hides a code, the app reasons aloud ----
 function drawRev(fresh){const r=rv,pr=r.phase==='set'?t('r_set',{n:nWord(),rep:repT()}):'';
  const used=new Set(cur);
  const rows=r.gs.map((G_,i)=>`<div class="cbrow ${G_.x===cfg.n?'cbwin':''}"><span class="cbno">${i+1}</span><div class="cbslots" style="--n:${cfg.n}">${G_.g.map(s=>`<span class="cbs cbf">${symH(s)}</span>`).join('')}</div>${fbH(G_.x,G_.y)}</div>`).join('');
  ctx.el.innerHTML=`${chips()}${r.phase==='set'?`<div class="cbhead"><p class="prompt"${LA}>${esc(pr)}</p>${sayBtn(pr,lang,esc(t('listen')))}</div>
   <div class="cbwrap"><div class="cbrow cbcur"><span class="cbno">🔒</span><div class="cbslots" style="--n:${cfg.n}">${[...Array(cfg.n)].map((_,i)=>cur[i]!=null?`<button class="cbs cbf" data-c="${i}">${symH(cur[i])}</button>`:`<span class="cbs ${i===cur.length?'cbnext':''}"></span>`).join('')}</div></div></div>
   <div class="cbpal">${[...Array(cfg.k).keys()].map(s=>`<button class="cbp" data-s="${s}" ${(!cfg.rep&&used.has(s))||cur.length>=cfg.n?'disabled':''} aria-label="${esc(symW(s))}">${symH(s)}</button>`).join('')}</div>
   <div class="row" style="justify-content:center;margin-top:12px;gap:6px"><button class="btn sm" id="cber" ${cur.length?'':'disabled'}>${esc(t('erase'))}</button><button class="btn pri" id="cbgo" ${cur.length===cfg.n?'':'disabled'}>${esc(t('r_go'))}</button></div>`
  :`<p class="hint" style="text-align:center;margin:0 0 4px"${LA}>${esc(t('yours'))}</p><div class="cbwrap"><div class="cbrow"><span class="cbno">🔒</span><div class="cbslots" style="--n:${cfg.n}">${r.secret.map(s=>`<span class="cbs cbf">${symH(s)}</span>`).join('')}</div></div></div>${keyH()}
   <div class="cbwrap"><div class="cbrows">${rows}</div></div><div class="cbthink"${LA}>${esc(r.think)}</div>
   <div class="row" style="justify-content:center;margin-top:10px;gap:6px">${sayBtn(r.think,lang,esc(t('listen')))}${r.phase==='done'?`<button class="btn pri" id="cbag">${esc(t('r_again'))}</button>`:`<button class="btn pri" id="cbnx">${esc(t('r_next'))}</button>`}</div>`}`;
  bindChips();
  $$('.cbp',ctx.el).forEach(b=>b.onclick=()=>{if(cur.length>=cfg.n)return;cur.push(+b.dataset.s);sfx('tap');drawRev()});
  $$('[data-c]',ctx.el).forEach(b=>b.onclick=()=>{cur.splice(+b.dataset.c,1);sfx('whoosh');drawRev()});
  const E=$('#cber',ctx.el);if(E)E.onclick=()=>{cur.pop();sfx('whoosh');drawRev()};
  const Go=$('#cbgo',ctx.el);if(Go)Go.onclick=()=>{r.secret=cur.slice();cur=[];r.phase='run';r.think=t('r_first',{c:ALL.length});sfx('whoosh');drawRev();autoSay(r.think)};
  const Nx=$('#cbnx',ctx.el);if(Nx)Nx.onclick=revStep;
  const Ag=$('#cbag',ctx.el);if(Ag)Ag.onclick=()=>{sfx('tap');round()};
  if(fresh&&pr)autoSay(pr)}
 function revStep(){const r=rv;const g=nextGuess(r.cands,r.gs);const[x,y]=score(g,r.secret);r.gs.push({g,x,y});
  if(x===cfg.n){r.phase='done';r.think=t('r_done',{g:r.gs.length});sfx('good');ctx.play('logic')}
  else{r.cands=r.cands.filter(c=>{const[a,b]=score(g,c);return a===x&&b===y});r.think=t('r_after',{x,y,c:r.cands.length})+' '+(r.cands.length===1?t('r_one'):t('r_pick'));sfx(x||y?'pop':'tap')}
  drawRev();autoSay(r.think)}
 round();
}});
