// ---------- shared helpers for Number Trails + Balance Scale (tb*) ----------
const tbLA=()=>curLang()==='ar'?' dir="rtl" lang="ar"':'';
const tbF=(o,...a)=>L4(o).replace(/\{(\d)\}/g,(m,i)=>a[i]);
const tbAge=ctx=>ctx.p&&ctx.p.age!=null?ctx.p.age:[5,9,12,15][ctx.L]||8;
const TB_LISTEN={en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'};
function tbPrompt(text,sub,spoken){return `<div class="tbp"><p class="prompt"${tbLA()}>${esc(text)}</p>${sayBtn(spoken||text,curLang(),L4(TB_LISTEN))}</div>${sub?`<p class="hint"${tbLA()} style="margin-top:-6px">${sub}</p>`:''}`}
function tbAuto(ctx,text){if(isPreReader(ctx.p))setTimeout(()=>say(text,curLang()),250)}
// Shared mode picker (Math group): list = [[id,label,desc?],...] ordered best-fit first.
// 4 or fewer modes: all shown. More: the first 3 (or 2 + the selected one) and one "More games" chip that shows the rest.
// Under the chips, one line says what the selected mode does. `extra` (toggles such as a timer) goes on its own row.
const MX_MORE={en:'More games ▾',uz:'Boshqa oʻyinlar ▾',ru:'Ещё игры ▾',ar:'ألعاب أخرى ▾'};
function mxModeBar(list,cur,extra=''){if((!list||list.length<2)&&!extra)return '';list=list||[];const many=list.length>4;let vis=list.slice(0,3).map(m=>m[0]);if(many&&!vis.includes(cur))vis=[...vis.slice(0,2),cur];
 const d=(list.find(m=>m[0]===cur)||[])[2];
 return `<div class="mxw">${list.length>1?`<div class="mxm" role="group">${list.map(([id,l])=>`<button type="button" class="chip${id===cur?' on':''}${many&&!vis.includes(id)?' mxh':''}" data-mx="${id}" aria-pressed="${id===cur}">${esc(L4(l))}</button>`).join('')}${many?`<button type="button" class="chip mxmore" data-mxmore aria-expanded="false">${esc(L4(MX_MORE))}</button>`:''}</div>`:''}${d&&list.length>1?`<p class="mxd"${tbLA()}>${esc(L4(d))}</p>`:''}${extra?`<div class="mxx">${extra}</div>`:''}</div>`}
function mxBindModes(root,onPick){$$('[data-mx]',root).forEach(b=>b.onclick=()=>{sfx('tap');onPick(b.dataset.mx)});const m=$('[data-mxmore]',root);if(m)m.onclick=()=>{sfx('tap');$$('.mxh',root).forEach(x=>x.classList.remove('mxh'));m.remove()}}
// Timers for the kit14 games that survive the "How to play" card: K14.life() clears every pending timer on 'llc-pause',
// which the How card fires as it opens, so a peek/demo that was waiting never finished (dead end on first play).
function mxLife(ctx){const alive=()=>ctx.el.isConnected;let ts=[];return{alive,later(f,ms){const h=setTimeout(()=>{ts=ts.filter(x=>x!==h);if(alive())f()},ms);ts.push(h);return h},stop(){ts.forEach(clearTimeout);ts=[]}}}
function tbModeBar(ctx,key,list,cur,extra=''){return mxModeBar(list,cur,extra)}
function tbBindModes(ctx,key,set){mxBindModes(ctx.el,m=>{ctx.p.gm=ctx.p.gm||{};ctx.p.gm[key]=m;save();set(m)})}
const tbFb=(cls,text)=>{const f=$('#fb');if(f){f.className='fb '+cls;f.innerHTML=`<span${tbLA()}>${esc(text)}</span>`}};
css('tbcss',`.tbp{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:4px 0 10px}.tbp .prompt{margin:0;flex:1;min-width:180px}
 .tbm{display:flex;gap:6px;overflow-x:auto;padding:2px 2px 8px;margin-bottom:4px;scrollbar-width:none}.tbm .chip{flex:none;max-width:none}.tbm .chip.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
 .mxw{margin:0 0 8px}.mxm,.mxx{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.mxm .chip,.mxx .chip{max-width:100%;flex:none}.mxm .chip.on,.mxx .chip.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}.mxm .mxh{display:none}.mxm .mxmore{border-style:dashed;color:var(--mut)}
 .mxd{margin:6px auto 0;max-width:520px;text-align:center;font-size:14px;line-height:1.35;color:var(--mut)}.mxx{margin-top:6px}`);

// ---------- Number Trails ----------
const TRT={
 path:{en:'Trail',uz:'Yoʻl',ru:'Тропа',ar:'المسار'},walk:{en:'Camel Walk',uz:'Tuya yurishi',ru:'Прогулка верблюда',ar:'مشي الجمل'},
 down:{en:'Countdown',uz:'Teskari sanash',ru:'Обратный отсчёт',ar:'العد التنازلي'},oe:{en:'Odd & Even',uz:'Toq va juft',ru:'Чётные и нечётные',ar:'فردي وزوجي'},
 nl:{en:'Number–Letter',uz:'Son–harf',ru:'Число–буква',ar:'رقم–حرف'},hid:{en:'Path Puzzle',uz:'Yoʻl jumbogʻi',ru:'Головоломка-путь',ar:'لغز المسار'},
 beat:{en:'⏱ Beat your time',uz:'⏱ Vaqtingni yangila',ru:'⏱ Побей своё время',ar:'⏱ تحدَّ وقتك'},
 tapN:{en:'Tap 1 to {0} in order',uz:'1 dan {0} gacha tartib bilan bosing',ru:'Нажимай от 1 до {0} по порядку',ar:'اضغط من 1 إلى {0} بالترتيب'},
 tapDown:{en:'Count down! Tap {0} down to {1}',uz:'Teskari sanang! {0} dan {1} gacha bosing',ru:'Обратный отсчёт! Нажимай от {0} до {1}',ar:'عُدّ تنازليًا! اضغط من {0} إلى {1}'},
 tapBy:{en:'Count down by {2}s! Tap {0} down to {1}',uz:'{2} tadan teskari sanang: {0} dan {1} gacha',ru:'Считай назад по {2}: от {0} до {1}',ar:'عُدّ تنازليًا بخطوة {2}: من {0} إلى {1}'},
 skip:{en:'Count by {0}s — tap them from smallest to largest',uz:'{0} tadan sanang — kichigidan kattasiga bosing',ru:'Считай по {0} — нажимай от меньшего к большему',ar:'عُدّ بخطوة {0} — اضغط من الأصغر إلى الأكبر'},
 mult:{en:'Tap the multiples of {0}, from smallest to largest',uz:'{0} ning karralilarini kichigidan kattasiga bosing',ru:'Нажимай числа, кратные {0}, от меньшего к большему',ar:'اضغط مضاعفات {0} من الأصغر إلى الأكبر'},
 sums:{en:'Work out each sum. Tap them from the smallest answer to the largest',uz:'Har bir yigʻindini toping. Eng kichik javobdan kattasiga bosing',ru:'Посчитай каждую сумму. Нажимай от меньшего ответа к большему',ar:'احسب كل مجموع. اضغط من أصغر ناتج إلى أكبره'},
 place:{en:'Same digits, new numbers! Tap from smallest to largest',uz:'Raqamlar bir xil, sonlar har xil! Kichigidan kattasiga bosing',ru:'Цифры те же, числа разные! Нажимай от меньшего к большему',ar:'نفس الأرقام وأعداد مختلفة! اضغط من الأصغر إلى الأكبر'},
 order:{en:'Tap from smallest to largest value',uz:'Eng kichik qiymatdan kattasiga bosing',ru:'Нажимай от меньшего значения к большему',ar:'اضغط من أصغر قيمة إلى أكبرها'},
 primes:{en:'Tap the prime numbers, from smallest to largest',uz:'Tub sonlarni kichigidan kattasiga bosing',ru:'Нажимай простые числа от меньшего к большему',ar:'اضغط الأعداد الأولية من الأصغر إلى الأكبر'},
 squares:{en:'Tap the square numbers (1, 4, 9…), from smallest to largest',uz:'Kvadrat sonlarni (1, 4, 9…) kichigidan kattasiga bosing',ru:'Нажимай квадраты чисел (1, 4, 9…) от меньшего к большему',ar:'اضغط الأعداد المربعة (1، 4، 9…) من الأصغر إلى الأكبر'},
 pct:{en:'Work out each one. Tap from the smallest answer to the largest',uz:'Har birini hisoblang. Eng kichik javobdan kattasiga bosing',ru:'Вычисли каждое. Нажимай от меньшего ответа к большему',ar:'احسب كل واحدة. اضغط من أصغر ناتج إلى أكبره'},
 eqs:{en:'Solve each equation for x. Tap from the smallest x to the largest',uz:'Har bir tenglamada x ni toping. Eng kichik x dan kattasiga bosing',ru:'Найди x в каждом уравнении. Нажимай от меньшего x к большему',ar:'أوجد x في كل معادلة. اضغط من أصغر x إلى أكبرها'},
 equiv:{en:'Find the groups of three equal values (fraction, decimal and percent)',uz:'Teng qiymatli uchliklarni toping (kasr, oʻnli kasr va foiz)',ru:'Найди группы из трёх равных значений (дробь, десятичная, процент)',ar:'اعثر على مجموعات من ثلاث قيم متساوية (كسر، عدد عشري، نسبة مئوية)'},
 oddP:{en:'Odd trail first: tap 1, 3, 5… in order',uz:'Avval toq yoʻl: 1, 3, 5… ni tartib bilan bosing',ru:'Сначала нечётная тропа: 1, 3, 5… по порядку',ar:'أولًا مسار الفردي: اضغط 1، 3، 5… بالترتيب'},
 evenP:{en:'Now the even trail: tap 2, 4, 6… in order',uz:'Endi juft yoʻl: 2, 4, 6… ni tartib bilan bosing',ru:'Теперь чётная тропа: 2, 4, 6… по порядку',ar:'الآن مسار الزوجي: اضغط 2، 4، 6… بالترتيب'},
 nlP:{en:'Switch between numbers and letters: {0}',uz:'Son va harfni almashtirib bosing: {0}',ru:'Чередуй числа и буквы: {0}',ar:'بدّل بين الأرقام والحروف: {0}'},
 walkP:{en:'Help the camel walk to {0}. Choose 1 or 2 steps, then tap each square and say its number.',uz:'Tuyaga {0} gacha yetishga yordam bering. 1 yoki 2 qadam tanlang, keyin har bir katakni bosib, sonini ayting.',ru:'Помоги верблюду дойти до {0}. Выбери 1 или 2 шага, потом нажимай клетки и называй числа.',ar:'ساعد الجمل ليصل إلى {0}. اختر خطوة أو خطوتين، ثم اضغط كل مربع وقل رقمه.'},
 walkGo:{en:'Tap the next {0} squares: {1}',uz:'Keyingi {0} ta katakni bosing: {1}',ru:'Нажми следующие клетки ({0}): {1}',ar:'اضغط المربعات التالية ({0}): {1}'},
 step:{en:'Steps',uz:'Qadam',ru:'Шаги',ar:'خطوات'},
 hidP:{en:'Fill the path: each number must touch the one before it (sideways or corner). Place {0}.',uz:'Yoʻlni toʻldiring: har bir son oldingisiga tegib tursin (yon yoki burchak). {0} ni qoʻying.',ru:'Заполни путь: каждое число касается предыдущего (сбоку или углом). Поставь {0}.',ar:'املأ المسار: كل رقم يلمس الذي قبله (جانبًا أو زاوية). ضع {0}.'},
 hidBad:{en:'{0} must touch {1}.',uz:'{0} {1} ga tegib turishi kerak.',ru:'{0} должно касаться {1}.',ar:'يجب أن يلمس {0} الرقم {1}.'},
 undo:{en:'Undo',uz:'Bekor qilish',ru:'Отменить',ar:'تراجع'},
 notYet:{en:'Not that one yet — look again.',uz:'Hali bu emas — yana qarang.',ru:'Пока не это — посмотри ещё.',ar:'ليس هذا بعد — انظر مرة أخرى.'},
 next:{en:'Next is {0}',uz:'Keyingisi: {0}',ru:'Следующее: {0}',ar:'التالي: {0}'},
 done:{en:'Trail complete!',uz:'Yoʻl tayyor!',ru:'Тропа пройдена!',ar:'اكتمل المسار!'},
 lamp:{en:'Lift-off! The lamp is lit!',uz:'Uchdik! Chiroq yondi!',ru:'Старт! Фонарь зажёгся!',ar:'انطلقنا! أُضيء الفانوس!'},
 arrived:{en:'The camel made it!',uz:'Tuya yetib keldi!',ru:'Верблюд дошёл!',ar:'وصل الجمل!'},
 eqOk:{en:'Equal values — nice!',uz:'Qiymatlar teng — barakalla!',ru:'Равные значения — отлично!',ar:'قيم متساوية — أحسنت!'},
 eqBad:{en:'Those three are not all equal.',uz:'Bu uchtasi teng emas.',ru:'Эти три не равны.',ar:'هذه الثلاثة ليست متساوية.'},
 eqHint:{en:'Look at the glowing tile — find its two partners.',uz:'Yorqin katakka qarang — uning ikki juftini toping.',ru:'Посмотри на светящуюся плитку — найди ей пару из двух.',ar:'انظر إلى المربع المضيء — اعثر على شريكيه.'},
 eqAll:{en:'All groups found!',uz:'Hamma guruhlar topildi!',ru:'Все группы найдены!',ar:'وُجدت كل المجموعات!'},
 best:{en:'Your best: {0} s',uz:'Rekordingiz: {0} s',ru:'Твой рекорд: {0} с',ar:'أفضل وقت لك: {0} ث'},
 time:{en:'{0} s',uz:'{0} s',ru:'{0} с',ar:'{0} ث'},
 newBest:{en:'New personal best: {0} s!',uz:'Yangi shaxsiy rekord: {0} s!',ru:'Новый личный рекорд: {0} с!',ar:'رقم شخصي جديد: {0} ث!'},
 of:{en:'of',uz:'ning',ru:'от',ar:'من'}
};
const TR_ABC={en:'ABCDEFGHIJKL',uz:['A','B','D','E','F','G','H','I','J','K','L','M'],ru:'АБВГДЕЁЖЗИЙК',ar:['أ','ب','ت','ث','ج','ح','خ','د','ذ','ر','ز','س']};
const trSup=s=>String(s).replace(/[0-9-]/g,c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'['0123456789'.indexOf(c)]||'⁻');
const trM=x=>String(x).replace('-','−');
G('trails',{title:'Number Trails',subj:'Math',desc:'Tap tiles in the right order to complete the trail.',run(ctx){
 css('tcss',`.tbw{position:relative;max-width:520px;margin:0 auto}.tb{display:grid;gap:8px;grid-template-columns:repeat(var(--n),minmax(0,1fr))}
 .tt{position:relative;aspect-ratio:1;border-radius:14px;border:0;background:linear-gradient(#FFFBF2,#EFE4CE);color:#313B33;box-shadow:0 4px 0 #CDBB97,0 6px 10px rgb(0 0 0/.08);font-weight:800;font-size:clamp(15px,3.6vw,22px);transition:transform .08s,box-shadow .08s;padding:2px}.tt:active{transform:translateY(3px);box-shadow:0 1px 0 #CDBB97}
 .tb.big .tt{font-size:clamp(26px,7vw,40px);min-height:72px}
 .tt.done{background:var(--pri);color:var(--onpri)}.tt.done.ev{background:#5E7A3A;color:#fff}.tt.done.od{background:#A0712A;color:#fff}
 .tt.g1{background:#8A5A2B;color:#fff}.tt.g2{background:#4E6B3A;color:#fff}.tt.g3{background:#2F5D7C;color:#fff}.tt.g4{background:#7A3E5D;color:#fff}.tt.g5{background:#5B4E8A;color:#fff}
 .tt:is(.g1,.g2,.g3,.g4,.g5)::after{content:"✓";position:absolute;top:3px;right:6px;font-size:13px}
 .tt.pick{outline:3px solid var(--brass)}.tt.hl{outline:4px dashed var(--brass);animation:trp 1s infinite}@keyframes trp{50%{transform:scale(1.06)}}
 .tsv{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}.tsv polyline{fill:none;stroke-width:5;stroke-linecap:round;stroke-linejoin:round;opacity:.6}.tsv.glow polyline{opacity:.95;stroke-width:7;filter:drop-shadow(0 0 6px var(--brass))}
 .tsv circle{opacity:.85}
 .trw{display:flex;gap:6px;overflow-x:auto;padding:58px 6px 10px;scroll-behavior:smooth}.trw .sq{flex:none;width:72px;height:72px;border-radius:12px;border:2px solid var(--line);background:var(--card);font-size:30px;font-weight:900;position:relative}
 .trw .sq.on{background:var(--pri);color:var(--onpri)}.trw .sq .cm{position:absolute;left:50%;bottom:100%;transform:translateX(-50%);width:54px;height:54px;display:grid;place-items:center;font-size:40px}.trw .sq .cm img{width:54px;height:54px}
 .trs{display:flex;gap:14px;justify-content:center;margin-top:14px}.trs button{width:110px;height:96px;border-radius:18px;font-size:34px;font-weight:900;border:2px solid var(--brass);background:var(--card)}.trs button small{display:block;font-size:13px;letter-spacing:4px;color:var(--brass)}.trs button:disabled{opacity:.35}
 .lampx{text-align:center;font-size:54px;margin-top:10px;filter:grayscale(1) opacity(.45);transition:filter .6s}.lampx img{width:72px;height:72px}.lampx.lit{filter:drop-shadow(0 0 18px #F2C14E)}
 .hd{display:grid;gap:6px;grid-template-columns:repeat(var(--n),minmax(0,1fr));max-width:420px;margin:0 auto;position:relative}.hd .tt.gv{background:#E3D2B4;color:#313B33;box-shadow:none}.hd .tt.me{background:var(--pri);color:var(--onpri)}
 .trtm{font-weight:800;color:var(--mut);text-align:center;min-height:22px}`);
 const p=ctx.p,ag=tbAge(ctx),pre=isPreReader(p),lang=curLang();
 const modes=[['path',TRT.path]];
 if(ag<=6||ctx.L===0)modes.push(['walk',TRT.walk]);
 if(ag<=7||ctx.L<=1)modes.push(['down',TRT.down]);
 if(ag>=5&&ag<=8||ctx.L===1)modes.push(['oe',TRT.oe]);
 if(ag>=7||ctx.L>=1){modes.push(['nl',TRT.nl]);modes.push(['hid',TRT.hid])}
 const TRD={path:{en:'Read the task, then tap the tiles one by one in that order.',uz:'Topshiriqni oʻqing, keyin kataklarni shu tartibda birma-bir bosing.',ru:'Прочитай задание и нажимай плитки по одной в этом порядке.',ar:'اقرأ المهمة، ثم اضغط المربعات واحدًا تلو الآخر بهذا الترتيب.'},
  walk:{en:'Walk the camel along a number line, 1 or 2 steps at a time.',uz:'Tuyani sonlar chizigʻi boʻylab 1 yoki 2 qadamdan yurgizing.',ru:'Веди верблюда по числовой прямой, по 1 или 2 шага.',ar:'امشِ بالجمل على خط الأعداد، خطوة أو خطوتين في كل مرة.'},
  down:{en:'Count backwards: tap from the biggest number to the smallest.',uz:'Teskari sanang: eng katta sondan eng kichigiga bosing.',ru:'Считай назад: нажимай от большего числа к меньшему.',ar:'عُدّ للخلف: اضغط من أكبر رقم إلى أصغره.'},
  oe:{en:'Two trails: first the odd numbers 1, 3, 5…, then the even ones 2, 4, 6…',uz:'Ikki yoʻl: avval toq sonlar 1, 3, 5…, keyin juftlari 2, 4, 6…',ru:'Две тропы: сначала нечётные 1, 3, 5…, потом чётные 2, 4, 6…',ar:'مساران: أولًا الأعداد الفردية 1، 3، 5…، ثم الزوجية 2، 4، 6…'},
  nl:{en:'Switch between numbers and letters: 1, A, 2, B, 3, C…',uz:'Son va harfni almashtiring: 1, A, 2, B, 3, D…',ru:'Чередуй числа и буквы: 1, А, 2, Б, 3, В…',ar:'بدّل بين الأرقام والحروف: 1، أ، 2، ب، 3، ت…'},
  hid:{en:'Fill the empty squares so each number touches the one before it.',uz:'Boʻsh kataklarni toʻldiring: har bir son oldingisiga tegib tursin.',ru:'Заполни пустые клетки так, чтобы каждое число касалось предыдущего.',ar:'املأ المربعات الفارغة بحيث يلمس كل رقم الرقمَ الذي قبله.'}};
 modes.forEach(m=>m[2]=TRD[m[0]]);
 let mode=(p.gm&&p.gm.trails)||'path';if(!modes.some(m=>m[0]===mode))mode='path';
 const canBeat=ag>=8;
 let mist,timer=null,t0=0;
 const dg=s=>p.trAr&&lang==='ar'?String(s).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]):String(s);
 const head=()=>tbModeBar(ctx,'trails',modes,mode,(canBeat&&['path','nl','oe','down'].includes(mode)?`<button class="chip${p.trBeat?' on':''}" id="trbt">${esc(L4(TRT.beat))}</button>`:'')+(lang==='ar'?`<button class="chip${p.trAr?' on':''}" id="trar" lang="ar">١٢٣</button>`:''));
 function bindHead(){tbBindModes(ctx,'trails',m=>{mode=m;round()});
  const bt=$('#trbt');if(bt)bt.onclick=()=>{p.trBeat=!p.trBeat;save();round()};const ar=$('#trar');if(ar)ar.onclick=()=>{p.trAr=!p.trAr;save();round()}}
 const T=(o,...a)=>tbF(o,...a);
 function round(){mist=0;clearInterval(timer);timer=null;
  if(mode==='walk')return walk();if(mode==='hid')return hidato();
  if(mode==='down')return countdown();if(mode==='oe')return oddEven();if(mode==='nl')return numLetter();
  const L=ctx.L,s=tier(ctx,5),lv=ctx.lvl;
  if(L===0){
   if(s===2)return countdown(true);
   const n=Math.min([pre?5:6,10,10,15,20][s],ag<=3?10:ag<=4?15:20);const seq=Array.from({length:n},(_,i)=>i+1);
   return board(T(TRT.tapN,n),shuffle(seq).map(x=>({t:x,v:x})),seq,'counting',{speak:true,slip:1,big:n<=10})}
  if(L===1){
   if(s===3){const facts=[],seen=new Set;const top=10+Math.min(10,lv-18);let g=0;while(facts.length<8&&g++<500){const a=rnd(1,top-1),b=rnd(1,Math.max(1,top-a));if(!seen.has(a+b)){seen.add(a+b);facts.push({t:`${a} + ${b}`,v:a+b})}}
    return board(T(TRT.sums),shuffle(facts),facts.map(f=>f.v).sort((a,b)=>a-b),'addition')}
   if(s===4){const ds=shuffle([0,1,2,3,4,5,6,7,8,9]).slice(0,lv>=28?4:3);const perm=a=>a.length<2?[a]:a.flatMap((x,i)=>perm([...a.slice(0,i),...a.slice(i+1)]).map(r=>[x,...r]));
    let nums=[...new Set(perm(ds).filter(r=>r[0]!==0).map(r=>+r.join('')))];nums=shuffle(nums).slice(0,9);
    return board(T(TRT.place),shuffle(nums).map(x=>({t:x,v:x})),[...nums].sort((a,b)=>a-b),'place value')}
   const k=s===0?[2,5,10][(lv-1)%3]:s===1?[3,4][lv%2]:rnd(6,9);const cnt=s===0?8:8;const seq=Array.from({length:cnt},(_,i)=>k*(i+1));
   const ex=new Set;let g=0;while(ex.size<(s===0?4+Math.min(4,lv%6):8)&&g++<500){const x=k*rnd(1,cnt)+(rnd(0,1)?1:-1)*rnd(1,Math.max(1,Math.min(k-1,3)));if(x>0&&x%k&&!seq.includes(x))ex.add(x)}
   return board(T(s===0?TRT.skip:TRT.mult,k),shuffle([...seq,...ex]).map(x=>({t:x,v:x})),seq,s===0?'skip counting':'multiplication')}
  if(L===2){
   if(s===1)return equiv();
   if(s===0){const R=lv<=3?10:20;const vs=new Set;while(vs.size<(lv<=3?8:10))vs.add(rnd(-R,R));const a=[...vs];return board(T(TRT.order),shuffle(a).map(x=>({t:trM(x),v:x})),[...a].sort((x,y)=>x-y),'negative numbers')}
   if(s===2){const fr=[],seen=new Set;let g=0;while(fr.length<8&&g++<800){const b=rnd(2,lv>=16?12:9),a=rnd(1,b-1+(lv>=16?b:0));const v=a/b,key=v.toFixed(6);if(!seen.has(key)){seen.add(key);fr.push({t:`${a}/${b}`,v})}}
    return board(T(TRT.order),shuffle(fr),fr.map(f=>f.v).sort((x,y)=>x-y),'fractions')}
   if(s===3){if((lv-1)%6<3){const pr=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47];const seq=shuffle(pr).slice(0,7).sort((a,b)=>a-b);const comp=shuffle([4,6,8,9,10,12,14,15,16,18,21,22,25,27,33,35,39,45,49,51]).slice(0,9);
     return board(T(TRT.primes),shuffle([...seq,...comp]).map(x=>({t:x,v:x})),seq,'prime numbers')}
    const sq=[1,4,9,16,25,36,49,64,81,100,121,144];const seq=shuffle(sq).slice(0,7).sort((a,b)=>a-b);const ex=new Set;while(ex.size<9){const x=rnd(2,150);if(!sq.includes(x))ex.add(x)}
    return board(T(TRT.squares),shuffle([...seq,...ex]).map(x=>({t:x,v:x})),seq,'square numbers')}
   const its=[],seen=new Set;let g=0;while(its.length<8&&g++<800){let t,v;if(rnd(0,1)){const pc=[10,20,25,50,75][rnd(0,lv>=28?4:3)];const base=pc===25||pc===75?4*rnd(2,20):10*rnd(1,15);t=lang==='uz'?`${base} ning ${pc}%`:`${pc}% ${L4(TRT.of)} ${base}`;v=pc*base/100}
    else{const b=[2,3,4,5,10][rnd(0,4)],a=rnd(1,b-1),base=b*rnd(2,12);t=lang==='uz'?`${base} ning ${a}/${b} qismi`:`${a}/${b} ${L4(TRT.of)} ${base}`;v=a*base/b}
    if(!seen.has(v)){seen.add(v);its.push({t,v})}}
   return board(T(TRT.pct),shuffle(its),its.map(f=>f.v).sort((x,y)=>x-y),'ratio and percent')}
  // L3
  if(s===0){const its=[],seen=new Set;let g=0;while(its.length<10&&g++<900){const b=[2,3,4,5,8,10,20][rnd(0,6)],a=rnd(-b,b*2)||1;const v=a/b,key=v.toFixed(6);if(seen.has(key)||v===0)continue;const fm=b===3?0:rnd(0,2);
    let t=fm===0?`${a}/${b}`:fm===1?String(+v.toFixed(3)):`${+(v*100).toFixed(1)}%`;seen.add(key);its.push({t:trM(t),v})}
   return board(T(TRT.order),shuffle(its),its.map(f=>f.v).sort((x,y)=>x-y),'comparing numbers')}
  if(s===1){const pool=[];[2,3,4,5,6,7,8,9,10].forEach(b=>{pool.push([`${b}²`,b*b]);if(b<=5)pool.push([`${b}${trSup(3)}`,b**3]);pool.push([`√${b*b}`,b])});pool.push(['2⁵',32],['2⁶',64],['∛27',3],['∛64',4],['∛125',5],['10⁰',1],['2⁻¹',.5]);
   const its=[],seen=new Set;shuffle(pool).forEach(([t,v])=>{if(its.length<9&&!seen.has(v)){seen.add(v);its.push({t,v})}});return board(T(TRT.order),its,its.map(f=>f.v).sort((x,y)=>x-y),'exponents and roots')}
  if(s===2){const its=[],seen=new Set;let g=0;while(its.length<8&&g++<900){const m=rnd(10,99)/10,e=rnd(lv>=16?-3:0,5);const v=m*10**e,key=v.toPrecision(6);if(seen.has(key))continue;seen.add(key);its.push({t:`${String(m).replace(/\.0$/,'')}×10${trSup(e)}`,v})}
   return board(T(TRT.order),shuffle(its),its.map(f=>f.v).sort((x,y)=>x-y),'scientific notation')}
  if(s===3){const vs=new Set;while(vs.size<10)vs.add(rnd(-50,50)/20);const a=[...vs];return board(T(TRT.order),shuffle(a).map(x=>({t:trM(x),v:x})),[...a].sort((x,y)=>x-y),'negative numbers and decimals')}
  const its=[],seen=new Set;let g=0;while(its.length<8&&g++<900){const x=rnd(lv>=28?-9:-5,12);if(seen.has(x))continue;const a=rnd(1,5),b=rnd(-9,9);const form=rnd(0,2);let t;
   if(form===0)t=`${a===1?'':a}x = ${trM(a*x)}`;else if(form===1)t=`${a===1?'':a}x ${b<0?'−':'+'} ${Math.abs(b)} = ${trM(a*x+b)}`;else t=`x ${b<0?'−':'+'} ${Math.abs(b)} = ${trM(x+b)}`;
   seen.add(x);its.push({t,v:x})}
  return board(T(TRT.eqs),shuffle(its),its.map(f=>f.v).sort((x,y)=>x-y),'equations')}
 // points for the drawn trail (low on each tile so numbers stay readable)
 const ptOf=(b,dy=.78)=>[b.offsetLeft+b.offsetWidth/2,b.offsetTop+b.offsetHeight*dy];
 function drawTrail(svg,lines){svg.innerHTML=lines.map(([bs,col])=>bs.length?`<polyline points="${bs.map(b=>ptOf(b).join(',')).join(' ')}" stroke="${col}"/>${bs.map(b=>{const[x,y]=ptOf(b);return `<circle cx="${x}" cy="${y}" r="5" fill="${col}"/>`}).join('')}`:'').join('')}
 function startClock(){if(!(canBeat&&p.trBeat)||timer)return;t0=Date.now();timer=setInterval(()=>{const e=$('#trtm');if(e)e.textContent=T(TRT.time,((Date.now()-t0)/1000).toFixed(1))+(bestOf()?' · '+T(TRT.best,bestOf()):'')},100)}
 const bKey=()=>mode+':'+ctx.L+':'+tier(ctx,5);
 const bestOf=()=>p.trBest&&p.trBest[bKey()];
 function stopClock(){if(!timer)return'';clearInterval(timer);timer=null;const s=+((Date.now()-t0)/1000).toFixed(1);p.trBest=p.trBest||{};const old=p.trBest[bKey()];if(!old||s<old){p.trBest[bKey()]=s;save();return ' '+T(TRT.newBest,s)}return ' '+T(TRT.time,s)}
 // opt: speak, slip, big, split (index where 2nd trail starts), prompt2, lamp, winMsg
 function board(prompt,tiles,seq,skill,opt={}){let i=0;const big=opt.big||pre;let n=Math.ceil(Math.sqrt(tiles.length));if(big)n=Math.min(n,tiles.length<=6?3:4);
  const done1=[],done2=[];
  ctx.el.innerHTML=`${head()}${tbPrompt(prompt)}${canBeat&&p.trBeat?`<div class="trtm" id="trtm">${bestOf()?T(TRT.best,bestOf()):''}</div>`:''}<div class="tbw"><div class="tb${big?' big':''}" style="--n:${n}">${tiles.map((t,j)=>`<button class="tt" data-j="${j}">${esc(dg(t.t))}</button>`).join('')}</div><svg class="tsv" aria-hidden="true"></svg></div>${opt.lamp?`<div class="lampx" id="lamp">${pic('🏮')}</div>`:''}<div class="fb" id="fb" aria-live="polite"></div>`;
  bindHead();tbAuto(ctx,prompt);const svg=$('.tsv',ctx.el);
  const redraw=()=>drawTrail(svg,[[done1,'var(--brass)'],[done2,'#5E7A3A']]);
  $$('.tt',ctx.el).forEach(b=>b.onclick=()=>{const t=tiles[b.dataset.j];if(b.classList.contains('done')||ctx.busy)return;startClock();
   if(t.v===seq[i]){const second=opt.split!=null&&i>=opt.split;b.classList.add('done');if(opt.split!=null)b.classList.add(second?'ev':'od');(second?done2:done1).push(b);i++;redraw();sfx('tap');
    $$('.tt.hl',ctx.el).forEach(x=>x.classList.remove('hl'));
    if(opt.speak||pre)say(String(t.t),lang);
    if(i===opt.split){$('.tbp .prompt',ctx.el).textContent=opt.prompt2;const sb=$('.tbp .say',ctx.el);if(sb)sb.dataset.say=opt.prompt2;tbAuto(ctx,opt.prompt2);tbFb('ok','')}else $('#fb').textContent='';
    if(i===seq.length){svg.classList.add('glow');sfx('good');const extra=stopClock();if(opt.lamp)$('#lamp').classList.add('lit');
     setTimeout(()=>ctx.win((opt.winMsg?L4(opt.winMsg):L4(TRT.done))+extra,mist<=(opt.slip||0),round,skill),opt.lamp?900:500)}}
   else{mist++;sfx('bad');b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),400);
    if(mist>2||pre){const nt=tiles.find(x=>x.v===seq[i]);const nb=$$('.tt',ctx.el).find(x=>tiles[x.dataset.j]===nt);if(nb)nb.classList.add('hl');const msg=T(TRT.next,nt.t);tbFb('bad',msg);if(pre)say(msg,lang)}
    else tbFb('bad',L4(TRT.notYet))}})}
 function countdown(fromPath){const s=tier(ctx,5);let top,step;
  if(ctx.L===0&&(fromPath||s<2)){top=pre&&s===0?5:10;step=1}else{const o=[[10,1],[20,2],[100,10],[50,5],[30,3]][s];top=o[0];step=o[1]}
  const seq=[];for(let x=top;x>=(step===1?1:0);x-=step)seq.push(x);const end=seq[seq.length-1];
  board(step===1?T(TRT.tapDown,top,end):T(TRT.tapBy,top,end,step),shuffle(seq).map(x=>({t:x,v:x})),seq,'counting back',{speak:true,slip:1,big:seq.length<=10,lamp:true,winMsg:TRT.lamp})}
 function oddEven(){const n=[pre?6:8,10,12,14,16][tier(ctx,5)];const all=Array.from({length:n},(_,i)=>i+1);const od=all.filter(x=>x%2),ev=all.filter(x=>x%2===0);
  board(L4(TRT.oddP),shuffle(all).map(x=>({t:x,v:x})),[...od,...ev],'odd and even',{speak:true,slip:1,split:od.length,prompt2:L4(TRT.evenP)})}
 function numLetter(){const k=[4,5,6,7,8][tier(ctx,5)];const abc=[...(TR_ABC[lang]||TR_ABC.en)];const seq=[],tiles=[];
  for(let i=0;i<k;i++){seq.push('n'+(i+1),'l'+i);tiles.push({t:i+1,v:'n'+(i+1)},{t:abc[i],v:'l'+i})}
  const ex=`1 → ${abc[0]} → 2 → ${abc[1]} → …`;board(T(TRT.nlP,ex),shuffle(tiles),seq,'attention switching',{slip:1})}
 function equiv(){const lv=ctx.lvl;const base=[['1/2','0.5','50%'],['1/4','0.25','25%'],['3/4','0.75','75%'],['1/5','0.2','20%'],['2/5','0.4','40%'],['3/5','0.6','60%'],['4/5','0.8','80%'],['1/10','0.1','10%'],['3/10','0.3','30%'],['7/10','0.7','70%'],['9/10','0.9','90%']];
  const hard=[['1/3','0.33…','33⅓%'],['2/3','0.66…','66⅔%'],['1/8','0.125','12.5%'],['3/8','0.375','37.5%'],['1/20','0.05','5%'],['3/2','1.5','150%'],['5/4','1.25','125%'],['2/1','2','200%'],['1/25','0.04','4%'],['7/20','0.35','35%']];
  const k=lv<=9?4:lv<=12?4:5;const nh=lv<=8?0:lv<=10?1:2;const sets=[...shuffle(hard).slice(0,nh),...shuffle(base).slice(0,k-nh)];
  const tiles=shuffle(sets.flatMap((s,g)=>s.map(t=>({t,g}))));let cur=[],found=0,bad=0;const prompt=L4(TRT.equiv);
  ctx.el.innerHTML=`${head()}${tbPrompt(prompt)}<div class="tbw"><div class="tb" style="--n:${k===5?5:4}">${tiles.map((t,j)=>`<button class="tt" data-j="${j}">${esc(dg(t.t))}</button>`).join('')}</div></div><div class="fb" id="fb" aria-live="polite"></div>`;
  bindHead();tbAuto(ctx,prompt);
  $$('.tt',ctx.el).forEach(b=>b.onclick=()=>{if(b.dataset.lock||ctx.busy)return;sfx('tap');if(cur.includes(b)){cur=cur.filter(x=>x!==b);b.classList.remove('pick');return}
   cur.push(b);b.classList.add('pick');if(cur.length===3){const gs=cur.map(x=>tiles[x.dataset.j].g);if(gs.every(g=>g===gs[0])){found++;bad=0;$$('.tt.hl',ctx.el).forEach(x=>x.classList.remove('hl'));cur.forEach(x=>{x.classList.remove('pick');x.classList.add('g'+found);x.dataset.lock=1});sfx('good');tbFb('ok',L4(TRT.eqOk));if(found===k)setTimeout(()=>ctx.win(L4(TRT.eqAll),mist===0,round,'fractions, decimals and percents'),400)}
   else{mist++;bad++;sfx('bad');tbFb('bad',L4(TRT.eqBad));cur.forEach(x=>{x.classList.remove('pick');x.classList.add('shake');setTimeout(()=>x.classList.remove('shake'),400)});
    if(bad>=3){const open=$$('.tt',ctx.el).filter(x=>!x.dataset.lock);if(open.length){open[0].classList.add('hl');tbFb('bad',L4(TRT.eqHint))}}}cur=[]}})}
 // Camel Walk: a straight 1–10 (later 1–20) number board (Siegler & Ramani). The child chooses 1 or 2 steps (no dice), then taps and says each number.
 function walk(){const N=tier(ctx,5)>=3&&!pre?20:10;let pos=0,need=[],wrong=0;const prompt=T(TRT.walkP,N);
  ctx.el.innerHTML=`${head()}${tbPrompt(prompt)}<div class="trw" id="trw"><button class="sq on" data-k="0" aria-label="start">·<span class="cm">${pic('🐫')}</span></button>${Array.from({length:N},(_,i)=>`<button class="sq" data-k="${i+1}">${dg(i+1)}</button>`).join('')}</div>
   <div class="trs" id="trs"><button data-s="1" aria-label="1 ${esc(L4(TRT.step))}">${dg(1)}<small>●</small></button><button data-s="2" aria-label="2 ${esc(L4(TRT.step))}">${dg(2)}<small>●●</small></button></div><div class="fb" id="fb" aria-live="polite" style="text-align:center"></div>`;
  bindHead();tbAuto(ctx,prompt);
  const sqs=$$('.sq',ctx.el),cm=$('.cm',ctx.el);
  const sync=()=>{const busy=need.length>0;$$('#trs button',ctx.el).forEach(b=>b.disabled=busy||pos+ +b.dataset.s>N);$$('.sq.hl',ctx.el).forEach(x=>x.classList.remove('hl'));if(busy&&(wrong>1||pre))sqs[need[0]].classList.add('hl')};
  $$('#trs button',ctx.el).forEach(b=>b.onclick=()=>{if(b.disabled)return;sfx('tap');const s=+b.dataset.s;need=Array.from({length:s},(_,i)=>pos+i+1);const m=T(TRT.walkGo,s,need.join(', '));tbFb('ok',m);if(pre)say(m,lang);sync()});
  sqs.forEach(q=>q.onclick=()=>{const k=+q.dataset.k;if(!need.length||ctx.busy)return;
   if(k===need[0]){need.shift();pos=k;q.classList.add('on');q.appendChild(cm);sfx('pop');say(String(k),lang);q.scrollIntoView({block:'nearest',inline:'center'});
    if(pos===N){sfx('good');setTimeout(()=>ctx.win(L4(TRT.arrived),wrong===0,round,'counting'),600)}else if(!need.length)tbFb('ok','');sync()}
   else if(k>pos){wrong++;sfx('bad');q.classList.add('shake');setTimeout(()=>q.classList.remove('shake'),400);const m=T(TRT.next,need[0]);tbFb('bad',m);if(pre)say(m,lang);sync()}});
  sync()}
 // Path Trail (Hidato): generated from a real path, so it is always solvable; any valid path that fits the clues is accepted.
 function hidato(){const S=[3,4,4,5,6][tier(ctx,5)],N=S*S;const nb=(a,b)=>a!==b&&Math.abs(a%S-b%S)<=1&&Math.abs((a/S|0)-(b/S|0))<=1;
  let path=null;for(let tries=0;!path&&tries<60;tries++){const pth=[rnd(0,N-1)],used=new Set(pth);
   while(pth.length<N){const c=pth[pth.length-1];const opts=[];for(let j=0;j<N;j++)if(!used.has(j)&&nb(c,j))opts.push(j);if(!opts.length)break;
    const deg=j=>{let d=0;for(let q=0;q<N;q++)if(!used.has(q)&&q!==j&&nb(j,q))d++;return d};opts.sort((a,b)=>deg(a)-deg(b)||Math.random()-.5);const nx=opts[0];pth.push(nx);used.add(nx)}
   if(pth.length===N)path=pth}
  const keep=[.55,.5,.42,.38,.33][tier(ctx,5)];const given=new Map;path.forEach((c,i)=>{if(i===0||i===N-1||Math.random()<keep)given.set(i+1,c)});
  const at=new Map(given);let cur=1,hist=[],bad=0;const nextMissing=()=>{while(cur<=N&&at.has(cur))cur++;return cur};
  const cellNum=c=>{for(const[k,v]of at)if(v===c)return k;return 0};
  function paint(){const m=nextMissing();if(m>N)return;const prompt=T(TRT.hidP,m);
   ctx.el.innerHTML=`${head()}${tbPrompt(prompt)}<div class="tbw" style="max-width:420px"><div class="hd" style="--n:${S}">${Array.from({length:N},(_,c)=>{const k=cellNum(c);return `<button class="tt${k?(given.has(k)?' gv':' me'):''}" data-c="${c}">${k?dg(k):''}</button>`}).join('')}</div><svg class="tsv" aria-hidden="true"></svg></div>
   <div class="row" style="justify-content:center;margin-top:10px"><button class="btn" id="hun"${hist.length?'':' disabled'}>${esc(L4(TRT.undo))}</button></div><div class="fb" id="fb" aria-live="polite"></div>`;
   bindHead();const cells=$$('.hd .tt',ctx.el);const order=[...at.keys()].sort((a,b)=>a-b);
   const runs=[];let run=[];order.forEach((k,i)=>{if(i&&k!==order[i-1]+1){runs.push(run);run=[]}run.push(cells[at.get(k)])});runs.push(run);
   $('.tsv',ctx.el).innerHTML=runs.filter(r=>r.length>1).map(r=>`<polyline points="${r.map(b=>[b.offsetLeft+b.offsetWidth/2,b.offsetTop+b.offsetHeight*.78].join(',')).join(' ')}" stroke="var(--brass)"/>`).join('');
   const ok=c=>!cellNum(c)&&(!at.has(m-1)||nb(at.get(m-1),c))&&(!at.has(m+1)||nb(at.get(m+1),c));
   if(bad>=3)cells.forEach((b,c)=>{if(ok(c))b.classList.add('hl')});
   $('#hun').onclick=()=>{const k=hist.pop();if(k){at.delete(k);cur=Math.min(cur,k);sfx('tap');paint()}};
   cells.forEach((b,c)=>b.onclick=()=>{if(ctx.busy)return;if(cellNum(c))return;
    if(ok(c)){at.set(m,c);hist.push(m);bad=0;sfx('tap');if(pre)say(String(m),lang);if(nextMissing()>N){paint2();sfx('good');setTimeout(()=>ctx.win(L4(TRT.done),mist===0,round,'logic paths'),500)}else paint()}
    else{mist++;bad++;sfx('bad');b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),400);const prev=at.has(m-1)&&!nb(at.get(m-1),c)?m-1:m+1;tbFb('bad',T(TRT.hidBad,m,prev));if(bad>=3)cells.forEach((x,q)=>{if(ok(q))x.classList.add('hl')})}})}
  function paint2(){const cells=$$('.hd .tt',ctx.el);const pts=Array.from({length:N},(_,i)=>cells[at.get(i+1)]);cells.forEach((b,c)=>{const k=cellNum(c);b.textContent=dg(k);if(!given.has(k))b.className='tt me'});
   const sv=$('.tsv',ctx.el);sv.innerHTML=`<polyline points="${pts.map(b=>[b.offsetLeft+b.offsetWidth/2,b.offsetTop+b.offsetHeight*.78].join(',')).join(' ')}" stroke="var(--brass)"/>`;sv.classList.add('glow')}
  paint()}
 round();
}});
