// Daily Word (wave 2, lang-a) — Wordle-style 5-letter puzzle, offline. One daily word per language (same for every child on the same day) + unlimited practice.
// No sharing, no leaderboard. Curated kid-safe lists (no music, magic, pigs, alcohol, Islamic words). Uzbek: oʻ gʻ sh ch count as one letter; no ng/ʼ words.
// Steps (tier of 3): 0 = hint button + common words · 1 = standard · 2 = hard mode (found letters must be reused) + wider list.
const DAILYWORD_W={
 en:'apple beach bread brave brush camel chair chalk cloud clock crown dream drink eagle earth field flame float flour fruit glass globe grape grass green happy heart honey horse house juice lemon light lunch maple melon month mouse north ocean olive onion orbit paint paper peace peach pearl plant plate quiet river salad scarf seeds shape sheep shell shirt shoes smile snack snail socks south space spoon stone storm sugar sunny table teach teeth thank tiger toast tooth towel tower train truck uncle water whale wheat wheel white world write young zebra amber angle ankle baker basin berry bench black blank blend block bloom board brain brick bride broom brown cabin cargo carry chest chick child clean clear climb coast coral couch count cover craft crane cream crisp cubic daily dairy dates delta desks diary dough dozen draft drawn eight elbow empty enjoy equal extra fancy feast fence fifty fresh frost giant given glove goose grain grand gravy guard guess guest habit hands hello hobby honor hotel humid ideal igloo image index inner joint judge kayak kneel knife label large later laugh layer learn level lever lilac limit linen liver llama local logic loose lunar acorn adult agree apron arrow award badge bagel blaze boots cable canal canoe cedar chart cliff cocoa comet crumb cubes cycle daisy depth eager early elder essay fable fiber flash flock focus forty frame gecko glide hound jeans kebab koala lemur lodge mango marsh medal metal mercy metro model moose motor nurse oasis otter owner panda pasta patch pedal penny pilot pizza plaza polar prize puppy quilt quail radar rainy ranch raven relax robin rocky roots rough round ruler sauce scale scout seven shade sheet shore skate skirt slide smart solar spice spray squid stack stamp stork straw sweet swing thumb tidal tulip twins vapor video vivid wagon waves whisk woods yacht yeast youth'.split(' '),
 ru:'книга школа ручка парта доска класс слово буква число сумка берег ветер вилка вишня город груша дверь дождь завод замок зебра зерно игрок кошка лампа лодка ложка мышка масло место метро носок озеро олень осень отдых палец парус песок пирог плита повар полка поезд почта птица рамка рыбка салат сахар свеча север семья сосна слива сокол спина стена трава тучка уголь улица финик цветы чашка шапка шарик щенок ягода жираф белка весна волна глина горох земля капля карта кисть кофта крыша кубик кукла лапша лимон мечта нитка обувь пенал пчела радио ранец рукав сапог скала тесто фрукт халат хвост чайка арбуз банан диван забор огонь аллея астра багаж батон бидон билет блюдо бочка брюки ванна ветка внуки вожак ворон ведро вагон гараж герой гость гроза грибы дятел жилет камин канал каток кедры кефир ключи комар конус кулак лента лесок лилия лотос марка мелок мешок мишка набор норка овощи океан омлет осина отряд пакет палка папка пицца поход почва ребус речка ручей рынок сарай сетка сироп совет спорт сквер стадо старт тапки тосты тыква туман уроки ферма халва хобот холод хомяк цапля шалаш шишка шорты экран якорь'.split(' '),
 uz:'qalam qovun limon banan gilos sabzi piyoz karam guruch shakar qatiq quyon tulki sigir kalit divan gilam qoshiq pichoq kitob ruchka sumka bulut quyosh osmon daryo shamol bahor tutun shahar bozor doʻkon salom aqlli amaki oshpaz tugma qogʻoz lagan qozon somsa palov xamir tuxum sariq qizil yashil bodom pista anjir xurmo shirin achchiq baliq tovuq xoʻroz oʻrdak lochin mushuk kuchuk kamar tikuv jiyda terak chinor tovus qarga tizza yelka kiyim kepka devor pechka sovun chelak savat qayiq metro yoʻlak inson jiyan kelin kuyov qoʻshni bilim raqam boʻyoq chiziq doira vodiy issiq sovuq yorugʻ sekin katta kichik qisqa kuchli jasur halol toʻgʻri suvli tuzli yogʻli taxta temir oltin kumush paxta gʻalla kulcha patir lavash manti shoʻrva kabob salat suzma vilka kursi javon radio lampa chiroq fonar parda koʻrpa beshik sport kurash suzish'.split(' ')
};
// Uzbek letters that are written with two characters but count as one
const DAILYWORD_UZD=['oʻ','gʻ','sh','ch'];
const dailyword_tok=(w,lg)=>{w=String(w).toLowerCase().replace(/[‘’'`ʼ]/g,'ʻ');if(lg!=='uz')return Array.from(w);const o=[];for(let i=0;i<w.length;){const d=DAILYWORD_UZD.find(x=>w.startsWith(x,i));if(d){o.push(d);i+=d.length}else{o.push(w[i]);i++}}return o};
const DAILYWORD_KB={en:['qwertyuiop','asdfghjkl','zxcvbnm'].map(r=>Array.from(r)),
 ru:['йцукенгшщзх','фывапролджэ','ячсмитьбю'].map(r=>Array.from(r)),
 uz:[['q','w','e','r','t','y','u','i','o','p'],['a','s','d','f','g','h','j','k','l','oʻ'],['z','x','v','b','n','m','sh','ch','gʻ']]};

G('dailyword',{title:'Daily Word',subj:'Language',ages:[9,18],langs:'EN · UZ · RU',
 desc:'Guess the 5-letter word of the day in six tries.',
 t4:{en:'Daily Word',uz:'Kun soʻzi',ru:'Слово дня',ar:'كلمة اليوم'},
 d4:{en:'Guess the 5-letter word of the day in six tries.',uz:'Kunning 5 harfli soʻzini olti urinishda top.',ru:'Угадай слово дня из 5 букв за шесть попыток.',ar:'خمّن كلمة اليوم المكوّنة من 5 أحرف في ست محاولات.'},
 run(ctx){
 css('dwcss',`.dww{max-width:520px;margin:0 auto}.dwtop{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-bottom:6px}.dwtop button{min-height:44px;padding:0 14px;border-radius:22px;border:1px solid var(--line);background:var(--card);font-weight:800}.dwtop button.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
 .dwg{display:grid;gap:6px;justify-content:center;margin:8px auto}.dwr{display:grid;grid-template-columns:repeat(5,var(--dws));gap:6px}.dwr.shake{animation:dwsh .35s}@keyframes dwsh{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
 .dww{--dws:clamp(46px,14vw,60px)}.dwc{width:var(--dws);height:var(--dws);border:2px solid var(--line);border-radius:10px;display:grid;place-items:center;font-size:clamp(20px,6vw,28px);font-weight:900;text-transform:uppercase;background:var(--card)}
 .dwc.f{border-color:var(--mut)}.dwc.g{background:#3F7346;border-color:#3F7346;color:#fff}.dwc.y{background:#C9A86A;border-color:#C9A86A;color:#fff}.dwc.x{background:#8a8f86;border-color:#8a8f86;color:#fff}
 .dwkb{display:grid;gap:6px;margin:10px auto 4px;max-width:520px}.dwkr{display:flex;gap:4px;justify-content:center}.dwk{flex:1 1 0;min-width:0;max-width:46px;min-height:52px;border-radius:8px;border:0;background:var(--soft);font-weight:900;font-size:clamp(13px,3.8vw,18px);text-transform:uppercase;padding:0}
 .dwk.wide{flex:1.6 1 0;max-width:74px;font-size:13px}.dwk.g{background:#3F7346;color:#fff}.dwk.y{background:#C9A86A;color:#fff}.dwk.x{background:#8a8f86;color:#fff;opacity:.75}
 .dwleg{display:flex;flex-wrap:wrap;gap:4px 12px;justify-content:center;font-size:13px;color:var(--mut);margin:0 0 4px}.dwleg span{display:inline-flex;align-items:center;gap:4px}.dwleg i{font-style:normal;display:inline-grid;place-items:center;width:20px;height:20px;border-radius:5px;color:#fff;font-size:12px;font-weight:900}.dwleg .g{background:#3F7346}.dwleg .y{background:#C9A86A}.dwleg .x{background:#8a8f86}
 .dwinfo{text-align:center;margin:6px 0}.dwinfo .pic{width:84px;height:84px;object-fit:contain}.dwrow{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:6px 0}`);
 const p=ctx.p,T=o=>L4(o),st=tier(ctx,3);
 const LGS=['en','uz','ru'];let lg=ctx.fixed?(LGS.includes(ctx.lang)?ctx.lang:'en'):LGS.includes(p.dwLang)?p.dwLang:LGS.includes(ctx.lang)?ctx.lang:'en';
 const list=l=>{const a=[...new Set(DAILYWORD_W[l].map(w=>w.toLowerCase()))].filter(w=>dailyword_tok(w,l).length===5&&!/ng|ʼ/.test(l==='uz'?w:''));return a};
 // the same daily word for everyone: days since 2026-01-01, stepped through a fixed shuffle of the list
 const today=dayKey(p);const dayN=Math.floor((Date.parse(today+'T00:00:00Z')-Date.parse('2026-01-01T00:00:00Z'))/864e5);
 const fixedOrder=(n,seed)=>{let s=seed>>>0||1;const r=()=>(s=(s*1103515245+12345)>>>0)/4294967296;const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const dailyWord=l=>{const a=list(l);const o=fixedOrder(a.length,l==='en'?7:l==='ru'?11:13);return a[o[((dayN%a.length)+a.length)%a.length]]};
 const practicePool=l=>{const a=list(l);return st===0?a.slice(0,Math.ceil(a.length*.45)):st===1?a.slice(0,Math.ceil(a.length*.75)):a};
 p.dw=p.dw||{};
 const DW_MODES=[{id:'daily',n:{en:'Today',uz:'Bugun',ru:'Сегодня',ar:'اليوم'},d:{en:'One new word each day, the same for the whole family.',uz:'Har kuni bitta yangi soʻz, butun oila uchun bir xil.',ru:'Одно новое слово в день, одно на всю семью.',ar:'كلمة جديدة كل يوم، نفسها لكل العائلة.'}},
  {id:'practice',n:{en:'Practice',uz:'Mashq',ru:'Тренировка',ar:'تدريب'},d:{en:'Extra words, as many as you like.',uz:'Qoʻshimcha soʻzlar, xohlagancha.',ru:'Дополнительные слова, сколько хочешь.',ar:'كلمات إضافية، بقدر ما تريد.'}}];
 let mode='daily',G0;// G0 = {ans:[tokens], word, rows:[[tokens]], cur:[tokens], over, won, hints:Set}
 const newGame=(word)=>({word,ans:dailyword_tok(word,lg),rows:[],cur:[],over:false,won:false,hints:[]});
 function startDaily(){mode='daily';const s=p.dw[lg];const word=dailyWord(lg);
  if(s&&s.day===today&&s.word===word){G0={...newGame(word),rows:s.rows.map(r=>dailyword_tok(r,lg)),over:s.over,won:s.won,hints:s.hints||[]}}else G0=newGame(word);render()}
 function startPractice(){mode='practice';const pool=practicePool(lg).filter(w=>w!==dailyWord(lg));p.dwDeck=p.dwDeck||{};let d=(p.dwDeck[lg]||[]).filter(i=>i<pool.length);if(!d.length)d=shuffle([...pool.keys()]);const i=d.shift();p.dwDeck[lg]=d;save();G0=newGame(pool[i]);render()}
 const saveDaily=()=>{if(mode!=='daily')return;p.dw[lg]={day:today,word:G0.word,rows:G0.rows.map(r=>r.join('')),over:G0.over,won:G0.won,hints:G0.hints};save()};
 const score=(g,a)=>{const res=Array(5).fill('x'),left={};a.forEach((c,i)=>{if(g[i]===c)res[i]='g';else left[c]=(left[c]||0)+1});g.forEach((c,i)=>{if(res[i]!=='g'&&left[c]>0){res[i]='y';left[c]--}});return res};
 const keyState=()=>{const k={};G0.rows.forEach(r=>{const s=score(r,G0.ans);r.forEach((c,i)=>{const v=s[i];if(k[c]==='g')return;if(v==='g'||(v==='y'&&k[c]!=='g'))k[c]=v;else if(!k[c])k[c]='x'})});G0.hints.forEach(i=>k[G0.ans[i]]='g');return k};
 const streak=()=>{const s=p.dwStreak&&p.dwStreak[lg];if(!s)return 0;const y=dayKey(p,new Date(Date.parse(today+'T12:00:00Z')-864e5));return s.last===today||s.last===y?s.n:0};
 const bump=()=>{p.dwStreak=p.dwStreak||{};const s=p.dwStreak[lg]||{n:0,last:''};const y=dayKey(p,new Date(Date.parse(today+'T12:00:00Z')-864e5));if(s.last===today)return;s.n=s.last===y?s.n+1:1;s.last=today;p.dwStreak[lg]=s};
 let fb='',shake=false;
 function render(){if(!ctx.el.isConnected)return;const ks=keyState();const done=G0.over;
  const rows=[];for(let r=0;r<6;r++){const g=G0.rows[r];const s=g?score(g,G0.ans):null;const cur=!g&&r===G0.rows.length&&!done?G0.cur:null;
   rows.push(`<div class="dwr ${cur&&shake?'shake':''}">${[0,1,2,3,4].map(i=>{const c=g?g[i]:cur?cur[i]:(r===G0.rows.length&&G0.hints.includes(i)&&!done?'':'');const hint=!g&&r===G0.rows.length&&!done&&G0.hints.includes(i)&&!(cur&&cur[i]);
    return `<div class="dwc ${g?s[i]:c?'f':''}" ${hint?'style="color:var(--mut)"':''}>${esc(c||(hint?G0.ans[i]:''))}</div>`}).join('')}</div>`)}
  const kb=DAILYWORD_KB[lg].map((row,ri)=>`<div class="dwkr">${ri===2?`<button class="dwk wide" data-k="enter">${esc(T({en:'Enter',uz:'Kiritish',ru:'Ввод',ar:'إدخال'}))}</button>`:''}${row.map(c=>`<button class="dwk ${ks[c]||''}" data-k="${c}">${esc(c)}</button>`).join('')}${ri===2?`<button class="dwk wide" data-k="back" aria-label="Delete">⌫</button>`:''}</div>`).join('');
  const sk=streak();
  let info='';if(done){const v=(typeof VOCAB!=='undefined'?VOCAB:[]).find(x=>String(x[lg]).toLowerCase()===G0.word);
   info=`<div class="dwinfo">${v&&v.img?pic(v.p):''}<p style="font-size:22px;font-weight:900;margin:4px 0;text-transform:uppercase" lang="${lg}">${esc(G0.word)}</p>${sayBtn(G0.word,lg,T({en:'Hear it',uz:'Tinglash',ru:'Послушать',ar:'استمع'}))}
    ${v&&lg!==curLang()?`<p class="hint"${langAttr()}>${esc(curLang()==='ar'?(v.arv||v.ar):v[curLang()]||'')}</p>`:''}</div>`}
  ctx.el.innerHTML=`<div class="dww"><div class="dwtop">${LGS.map(l=>`<button data-l="${l}" class="${l===lg?'on':''}">${l.toUpperCase()}</button>`).join('')}
</div>${wgModes('dailyword',DW_MODES,mode)}
   <div class="dwleg"${langAttr()}><span><i class="g">A</i>${esc(T({en:'right place',uz:'toʻgʻri joyda',ru:'на месте',ar:'في مكانه'}))}</span><span><i class="y">A</i>${esc(T({en:'in the word, wrong place',uz:'bor, boshqa joyda',ru:'есть, не на месте',ar:'موجود في مكان آخر'}))}</span><span><i class="x">A</i>${esc(T({en:'not in the word',uz:'soʻzda yoʻq',ru:'буквы нет',ar:'غير موجود'}))}</span></div>${st===2?' <b>'+esc(T({en:'Hard mode: use the letters you found.',uz:'Qiyin rejim: topgan harflaringni ishlat.',ru:'Сложный режим: используй найденные буквы.',ar:'الوضع الصعب: استخدم الحروف التي وجدتها.'}))+'</b>':''}</p>
   ${mode==='daily'&&sk>1?`<p class="hint" style="text-align:center;margin:0"${langAttr()}>${esc(T({en:`${sk} days in a row`,uz:`${sk} kun ketma-ket`,ru:`${sk} дн. подряд`,ar:`${sk} أيام متتالية`}))}</p>`:''}
   <div class="dwg" lang="${lg}">${rows.join('')}</div>${info}
   <div class="fb" id="dwfb"${langAttr()}>${esc(fb)}</div>
   ${done?`<div class="dwrow">${mode==='daily'?`<button class="btn pri" id="dwpr">${esc(T({en:'Practice more words',uz:'Yana mashq qilish',ru:'Ещё потренироваться',ar:'تدرّب على كلمات أخرى'}))}</button>`:''}</div>`:
   `<div class="dwkb" lang="${lg}">${kb}</div>${st===0&&G0.rows.length>=2&&G0.hints.length<2?`<div class="dwrow"><button class="btn sm" id="dwhn">${esc(T({en:'Show one letter',uz:'Bitta harfni koʻrsat',ru:'Показать букву',ar:'أظهر حرفًا'}))}</button></div>`:''}`}</div>`;
  shake=false;
  $$('[data-l]',ctx.el).forEach(b=>b.onclick=()=>{lg=b.dataset.l;p.dwLang=lg;save();fb='';sfx('tap');mode==='daily'?startDaily():startPractice()});
  wgBind(ctx.el,'dailyword',mode,m=>{fb='';m==='daily'?startDaily():startPractice()});
  $$('[data-k]',ctx.el).forEach(b=>b.onclick=()=>key(b.dataset.k));
  const pr=$('#dwpr',ctx.el);if(pr)pr.onclick=startPractice;
  const hn=$('#dwhn',ctx.el);if(hn)hn.onclick=()=>{const i=[0,1,2,3,4].find(i=>!G0.hints.includes(i)&&!G0.rows.some(r=>r[i]===G0.ans[i]));if(i==null)return;G0.hints.push(i);saveDaily();sfx('tap');render()}}
 function key(k){if(!G0||G0.over||ctx.busy)return;fb='';
  if(k==='back'){G0.cur.pop();sfx('tap');return render()}
  if(k==='enter')return submit();
  if(G0.cur.length<5){// on-screen s+h / c+h → sh / ch for Uzbek
   if(lg==='uz'&&k==='h'&&['s','c'].includes(G0.cur[G0.cur.length-1]))G0.cur[G0.cur.length-1]+='h';
   else if(lg==='uz'&&k==='ʻ'&&['o','g'].includes(G0.cur[G0.cur.length-1]))G0.cur[G0.cur.length-1]+='ʻ';
   else G0.cur.push(k);sfx('tap')}
  render()}
 function submit(){const g=G0.cur;if(g.length<5){fb=T({en:'Use 5 letters.',uz:'5 ta harf yozing.',ru:'Нужно 5 букв.',ar:'استخدم 5 أحرف.'});shake=true;sfx('bad');return render()}
  if(st===2&&G0.rows.length){// hard mode: greens stay, golds are reused
   const need=[];G0.rows.forEach(r=>{const s=score(r,G0.ans);r.forEach((c,i)=>{if(s[i]==='g'&&g[i]!==c)need.push(c);if(s[i]==='y'&&!g.includes(c))need.push(c)})});
   if(need.length){fb=T({en:'Hard mode: use ',uz:'Qiyin rejim: ishlating — ',ru:'Сложный режим: используй ',ar:'الوضع الصعب: استخدم '})+[...new Set(need)].join(', ').toUpperCase();shake=true;sfx('bad');return render()}}
  G0.rows.push(g);G0.cur=[];const won=g.join('')===G0.ans.join('');
  try{logQ(p,{act:ctx.id,q:(mode==='daily'?'Daily ':'Practice ')+lg,given:g.join(''),correct:G0.word,ok:won,first:won&&G0.rows.length===1,tries:G0.rows.length})}catch(e){}
  if(won){G0.over=G0.won=true;sfx('good');if(mode==='daily')bump();saveDaily();render();const n=G0.rows.length;
   setTimeout(()=>ctx.win(T({en:`Found it in ${n}!`,uz:`${n} urinishda topdingiz!`,ru:`Угадано за ${n}!`,ar:`وجدتها في ${n}!`}),n<=3&&!G0.hints.length,startPractice,'vocabulary'),900);return}
  if(G0.rows.length>=6){G0.over=true;saveDaily();render();sfx('bad');setTimeout(()=>ctx.lose(T({en:'The word was ',uz:'Soʻz: ',ru:'Это было слово ',ar:'الكلمة كانت '})+G0.word.toUpperCase(),startPractice),900);return}
  sfx('tap');saveDaily();render()}
 // physical keyboard (removed when the activity closes)
 const onKey=e=>{if(!ctx.el.isConnected){removeEventListener('keydown',onKey);return}if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==='Enter'){e.preventDefault();return key('enter')}if(e.key==='Backspace'){e.preventDefault();return key('back')}
  let c=String(e.key||'').toLowerCase();if(lg==='uz'&&/^[‘’'`ʻ]$/.test(c))c='ʻ';
  const all=DAILYWORD_KB[lg].flat().concat(lg==='uz'?['c','ʻ']:[]);if(c.length===1&&all.some(x=>x[0]===c||x===c))key(c)};
 addEventListener('keydown',onKey);
 startDaily();
}});
