// Picture Mini-Crossword (wave 2, lang-a) — a fresh 5×5 crossword every round, built from the shared word bank (vocabPick).
// Younger / early levels: sticker clues. Older / later levels: written clues (English definitions; for UZ/RU/AR the clue is the word in another language).
// Steps (tier of 4): 0 = 3 words, first letters given, letter bank · 1 = 4 words, letter bank · 2 = 5 words, written clues, full keyboard · 3 = 6 words, written clues.
// Arabic grids run right-to-left. Uzbek oʻ gʻ sh ch are one square. No sacred or deen words in grids.
const MINICROSSWORD_DEF={apple:'A round fruit that grows on a tree',cat:'A small pet that says "meow"',dog:'A pet that barks and wags its tail',house:'A building where a family lives',lemon:'A sour yellow fruit',
 egg:'A hen lays it',milk:'A white drink that comes from cows',honey:'Sweet food that bees make',salt:'White grains that make food salty',corn:'Yellow grains on a cob',juice:'A drink squeezed from fruit',cake:'A sweet baked treat for a party',
 sheep:'A farm animal with a woolly coat',cow:'A farm animal that gives us milk',hen:'A farm bird that lays eggs',chick:'A baby chicken',lion:'A big wild cat with a mane',zebra:'A wild horse with black and white stripes',
 bear:'A big furry animal that sleeps in winter',wolf:'A wild animal like a big dog that howls',fox:'A wild animal with a bushy red tail',deer:'A forest animal; the male has antlers',bee:'An insect that makes honey',frog:'A green animal that jumps and croaks',
 cloud:'White and fluffy, it floats in the sky',rose:'A flower with thorns on its stem',door:'You open it to go into a room',brick:'A block used to build walls',box:'You can put things inside it',gift:'Something you give to someone',
 fork:'You eat with it; it has prongs',purse:'A small bag for money',crown:'A king or queen wears it',flag:'A cloth with the colours of a country',ball:'A round toy you kick or throw',kite:'It flies in the wind on a string',
 dress:'A piece of clothing, a long top and skirt in one',plane:'It flies people far away',train:'It runs on rails',books:'You read them',hand:'It has five fingers',baby:'A very young child',
 rice:'Small white grains we cook',soup:'Hot food you eat with a spoon',pear:'A green fruit, wide at the bottom',melon:'A big sweet fruit with seeds inside',moon:'It shines in the night sky',rain:'Water falling from clouds',
 snow:'Cold white flakes in winter',sea:'A very big area of salty water',wind:'Moving air',stone:'A small piece of rock',leaf:'A green part of a tree',fire:'It is hot and burns',chair:'You sit on it',bed:'You sleep in it',
 key:'It opens a lock',lamp:'It gives light in a room',clock:'It tells the time',spoon:'You eat soup with it',plate:'You put food on it',soap:'You wash your hands with it',broom:'You sweep the floor with it',shoes:'You wear them on your feet',
 scarf:'You wrap it around your neck',bus:'A big car for many people',ship:'A very big boat',pen:'You write with ink using it',ruler:'You draw straight lines with it',red:'The colour of a ripe tomato',blue:'The colour of a clear sky',
 green:'The colour of grass',white:'The colour of milk',black:'The colour of the night sky',brown:'The colour of wood',foot:'You stand on it',head:'The top part of your body',heart:'It pumps blood in your body',
 tooth:'You chew with it',bone:'A hard part inside your body',one:'The number before two',two:'The number after one',three:'The number after two',four:'The number after three',five:'The number after four',six:'The number after five',
 seven:'The number after six',eight:'The number after seven',nine:'The number after eight',ten:'The number after nine',son:'A boy child of a mother and father',mango:'A sweet tropical fruit',
 tree:'A tall plant with a trunk',star:'It twinkles in the night sky',book:'Pages with words to read'};
const MINICROSSWORD_UZD=['oʻ','gʻ','sh','ch'];
const minicrossword_tok=(w,lg)=>{w=String(w).toLowerCase().replace(/[‘’'`ʼ]/g,'ʻ');if(lg!=='uz')return Array.from(w);const o=[];for(let i=0;i<w.length;){const d=MINICROSSWORD_UZD.find(x=>w.startsWith(x,i));if(d){o.push(d);i+=d.length}else{o.push(w[i]);i++}}return o};
const MINICROSSWORD_AB={en:Array.from('abcdefghijklmnopqrstuvwxyz'),uz:[...Array.from('abdefghijklmnopqrstuvxyz'),'oʻ','gʻ','sh','ch'],ru:Array.from('абвгдеёжзийклмнопрстуфхцчшщъыьэюя'),ar:Array.from('ابتثجحخدذرزسشصضطظعغفقكلمنهويءأإآؤئةى')};
// build a crossword: words = [{t:[tokens], ...}] → {cells:{"r,c":letter}, list:[{r,c,d,t,num,w}]}
function minicrossword_build(words,want,N=5){let best=null;
 const tryOnce=()=>{const pool=shuffle(words.filter(w=>w.t.length<=N&&w.t.length>=2));const g={},placed=[];const at=(r,c)=>g[r+','+c];
  const fits=(w,r,c,d)=>{const L=w.t.length,dr=d?1:0,dc=d?0:1;if(r<0||c<0||r+dr*(L-1)>=N||c+dc*(L-1)>=N)return -1;
   if(at(r-dr,c-dc)||at(r+dr*L,c+dc*L))return -1;let cross=0;
   for(let i=0;i<L;i++){const rr=r+dr*i,cc=c+dc*i,x=at(rr,cc);if(x){if(x!==w.t[i])return -1;cross++;continue}
    if(at(rr+dc,cc+dr)||at(rr-dc,cc-dr))return -1}
   if(cross===L)return -1;return cross};
  const put=(w,r,c,d)=>{const dr=d?1:0,dc=d?0:1;w.t.forEach((x,i)=>g[(r+dr*i)+','+(c+dc*i)]=x);placed.push({...w,r,c,d})};
  const first=pool.find(w=>w.t.length>=Math.min(N,4))||pool[0];if(!first)return null;const fr=rnd(0,N-1),fd=Math.random()<.5?0:1;
  const L=first.t.length;const s0=rnd(0,N-L);fd?put(first,s0,fr,1):put(first,fr,s0,0);
  for(const w of pool){if(placed.length>=want)break;if(placed.some(p=>p.t.join('')===w.t.join('')))continue;const opts=[];
   for(let r=0;r<N;r++)for(let c=0;c<N;c++)for(const d of [0,1]){const k=fits(w,r,c,d);if(k>0)opts.push([r,c,d,k])}
   if(opts.length){const o=pick(opts);put(w,o[0],o[1],o[2])}}
  return {g,placed}};
 for(let k=0;k<160;k++){const t=tryOnce();if(!t)break;if(!best||t.placed.length>best.placed.length)best=t;if(best.placed.length>=want)break}
 if(!best)return null;
 // numbering (reading order of the logical grid; Arabic shows it mirrored, so numbers run right-to-left)
 const starts={};let n=0;for(let r=0;r<N;r++)for(let c=0;c<N;c++){const s=best.placed.filter(p=>p.r===r&&p.c===c);if(s.length){n++;s.forEach(p=>p.num=n);starts[r+','+c]=n}}
 return {cells:best.g,list:best.placed.sort((a,b)=>a.d-b.d||a.num-b.num),starts,N}}

G('minicrossword',{title:'Mini Crossword',subj:'Language',ages:[7,18],langs:'EN · UZ · RU · AR',
 desc:'Fill a 5×5 crossword from picture or word clues.',
 t4:{en:'Mini Crossword',uz:'Mini krossvord',ru:'Мини-кроссворд',ar:'كلمات متقاطعة صغيرة'},
 d4:{en:'Fill a 5×5 crossword from picture or word clues.',uz:'Rasm yoki soʻz topishmoqlari boʻyicha 5×5 krossvordni toʻldir.',ru:'Заполни кроссворд 5×5 по картинкам или подсказкам.',ar:'املأ شبكة كلمات متقاطعة 5×5 من صور أو تلميحات.'},
 run(ctx){
 css('mxwcss',`.mcw{max-width:860px;margin:0 auto}.mctop{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-bottom:6px}.mctop button{min-height:44px;min-width:52px;padding:0 12px;border-radius:22px;border:1px solid var(--line);background:var(--card);font-weight:800}.mctop button.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
 .mclay{display:grid;gap:12px;align-items:start}@media(min-width:760px){.mclay{grid-template-columns:auto 1fr}}
 .mcg{display:grid;grid-template-columns:repeat(5,var(--mcs));grid-template-rows:repeat(5,var(--mcs));gap:3px;justify-content:center;margin:0 auto;--mcs:clamp(52px,16vw,68px)}
 .mcc{position:relative;border:0;border-radius:8px;background:var(--card);box-shadow:inset 0 0 0 2px var(--line);font-size:clamp(22px,7vw,30px);font-weight:900;text-transform:uppercase;padding:0;color:var(--ink)}
 .mcc.blk{background:transparent;box-shadow:none}.mcc.inw{background:#F4EBD8}.mcc.cur{box-shadow:inset 0 0 0 3px var(--brass);background:#FFF3D6}.mcc.giv{color:var(--mut)}.mcc.ok{background:var(--okbg);box-shadow:inset 0 0 0 2px var(--ok)}.mcc.no{box-shadow:inset 0 0 0 3px var(--bad)}
 .mcc .n{position:absolute;top:2px;inset-inline-start:4px;font-size:11px;font-weight:800;color:var(--mut)}
 .mcclue{display:flex;flex-wrap:wrap;align-items:center;gap:10px;min-height:64px;padding:8px 12px;border-radius:16px;background:var(--soft);margin:8px 0;font-weight:800}.mcclue .pic{width:56px;height:56px;object-fit:contain}.mcclue .big{font-size:40px}
 .mcl{display:grid;gap:6px}.mcl summary{min-height:44px;display:flex;align-items:center;font-weight:800;cursor:pointer;color:var(--mut)}.mcl details{display:grid;gap:6px}.mcl details[open]>summary{margin-bottom:4px}.mcl h4{margin:6px 0 0;font-size:14px;color:var(--mut)}.mcl button{display:flex;align-items:center;gap:8px;min-height:48px;padding:4px 10px;border-radius:12px;border:1px solid var(--line);background:var(--card);text-align:start;font-weight:700;width:100%}
 .mcl button.on{border-color:var(--brass);background:#FFF3D6}.mcl button.done{opacity:.6}.mcl .pic{width:36px;height:36px;object-fit:contain}.mcl b{min-width:22px}
 .mckb{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin:8px 0}.mck{min-width:40px;min-height:48px;padding:0 8px;border-radius:10px;border:0;background:linear-gradient(#FFF8EA,#EBDDC4);box-shadow:0 3px 0 #C2AA7E;font-weight:900;font-size:19px;text-transform:uppercase;color:#313B33}
 .mck.wide{min-width:64px;font-size:14px}.mcrow{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:6px 0}`);
 const p=ctx.p,age=+p.age||(ctx.grade+6),T=o=>L4(o),st=tier(ctx,4);
 const LG=['en','uz','ru','ar'];let lg=ctx.fixed?(LG.includes(ctx.lang)?ctx.lang:'en'):LG.includes(p.mcLang)?p.mcLang:LG.includes(ctx.lang)?ctx.lang:'en';
 const textClues=()=>st>=2||age>=12;
 const want=()=>[3,4,5,6][st];
 const word=(v,l)=>l==='ar'?v.ar:v[l];
 function pool(){let v=[];try{v=vocabPick({})}catch(e){v=VOCAB}
  v=v.filter(x=>!x.sacred&&!['deen','polite'].includes(x.th)&&word(x,lg)&&!/[\s\-]/.test(word(x,lg))&&!(lg==='uz'&&/ʼ|ng/.test(word(x,lg))));
  if(!textClues())v=v.filter(x=>x.img&&x.pic!==false&&ART[String(x.p).replace(/️/g,'')]);
  else if(lg==='en')v=v.filter(x=>MINICROSSWORD_DEF[String(x.en).toLowerCase()]);
  const seen=new Set();return v.map(x=>({v:x,w:String(word(x,lg)).toLowerCase(),t:minicrossword_tok(word(x,lg),lg)})).filter(x=>x.t.length>=3&&x.t.length<=5&&!seen.has(x.w)&&seen.add(x.w))}
 // written clue: EN definition, or the word in another language (the child's own language if different, otherwise English; Arabic players get English)
 const clueLang=()=>lg==='en'?'en':curLang()!==lg?curLang():'en';
 const clueText=x=>lg==='en'?MINICROSSWORD_DEF[x.v.en.toLowerCase()]:(clueLang()==='ar'?(x.v.arv||x.v.ar):x.v[clueLang()]);
 let X,ans,given,sel,dir,checks,hinted,done,marks,fb;
 // the current clue sits above the grid; the full list is folded on phones (it would repeat that clue) and open on wide screens
 let allOpen=(()=>{try{return matchMedia('(min-width:760px)').matches}catch(e){return false}})();
 const K=(r,c)=>r+','+c;
 function newPuzzle(){const pl=pool();X=minicrossword_build(pl,want());if(!X||X.list.length<2){ctx.el.innerHTML=`<p class="hint">${esc(T({en:'Not enough words for this language yet.',uz:'Bu til uchun soʻzlar hali yetarli emas.',ru:'Для этого языка пока мало слов.',ar:'لا توجد كلمات كافية لهذه اللغة بعد.'}))}</p>`;return}
  ans={};given=new Set();marks={};checks=0;hinted=false;done=false;fb='';
  if(st===0)X.list.forEach(w=>given.add(K(w.r,w.c)));given.forEach(k=>ans[k]=X.cells[k]);
  const w0=X.list[0];sel=[w0.r,w0.c];dir=w0.d;advanceFrom(w0);render();
  if(isPreReader(p))autoSay(T({en:'Look at the picture and fill in the word.',uz:'Rasmga qarab, soʻzni yoz.',ru:'Посмотри на картинку и впиши слово.',ar:'انظر إلى الصورة واكتب الكلمة.'}))}
 const wordAt=(r,c,d)=>X.list.find(w=>w.d===d&&(d?w.c===c&&r>=w.r&&r<w.r+w.t.length:w.r===r&&c>=w.c&&c<w.c+w.t.length));
 const curWord=()=>wordAt(sel[0],sel[1],dir)||wordAt(sel[0],sel[1],1-dir);
 const cellsOf=w=>w.t.map((_,i)=>w.d?[w.r+i,w.c]:[w.r,w.c+i]);
 function advanceFrom(w){const e=cellsOf(w).find(([r,c])=>!ans[K(r,c)]);if(e)sel=e}
 const keys=()=>{if(st>=2)return MINICROSSWORD_AB[lg];const need=[...new Set(Object.values(X.cells))];const ex=shuffle(MINICROSSWORD_AB[lg].filter(x=>!need.includes(x))).slice(0,st===0?0:3);return shuffle([...need,...ex])};
 let KEYS=[];
 function render(){if(!ctx.el.isConnected||!X)return;const cw=curWord();if(cw)dir=cw.d;const inW=new Set(cw?cellsOf(cw).map(([r,c])=>K(r,c)):[]);const ar=lg==='ar';
  if(!KEYS.length||KEYS._id!==X)(KEYS=keys(),KEYS._id=X);
  const grid=[];for(let r=0;r<5;r++)for(let c=0;c<5;c++){const k=K(r,c);if(!(k in X.cells)){grid.push(`<span class="mcc blk" aria-hidden="true"></span>`);continue}
   grid.push(`<button class="mcc ${inW.has(k)?'inw':''} ${sel[0]===r&&sel[1]===c&&!done?'cur':''} ${given.has(k)?'giv':''} ${marks[k]===true?'ok':marks[k]===false?'no':''}" data-r="${r}" data-c="${c}" aria-label="${r+1}-${c+1}">${X.starts[k]?`<span class="n">${X.starts[k]}</span>`:''}${esc(ans[k]||'')}</button>`)}
  const clueH=(w,small)=>{if(!textClues())return `${pic(w.v.p)}<span class="hint">${w.t.length} ${esc(T({en:'letters',uz:'harf',ru:'букв',ar:'أحرف'}))}</span>`;
   const cl=clueLang(),t=clueText(w);return `<span${langAttr(cl)}>${esc(t)}</span>${small?'':sayBtn(t,cl,T({en:'Read it to me',uz:'Oʻqib ber',ru:'Прочитай мне',ar:'اقرأ لي'}))}`};
  const solved=w=>cellsOf(w).every(([r,c])=>ans[K(r,c)]===X.cells[K(r,c)]);
  const lst=d=>X.list.filter(w=>w.d===d).map(w=>`<button data-w="${X.list.indexOf(w)}" class="${w===cw?'on':''} ${done&&solved(w)?'done':''}"><b>${w.num}</b>${clueH(w,true)}</button>`).join('');
  const across=X.list.some(w=>w.d===0),down=X.list.some(w=>w.d===1);
  ctx.el.innerHTML=`<div class="mcw"><div class="mctop">${LG.map(l=>`<button data-l="${l}" class="${l===lg?'on':''}">${l.toUpperCase()}</button>`).join('')}</div>
  <p class="hint" style="text-align:center;margin:2px 0"${langAttr()}>${esc(T(textClues()?{en:'Tap a square or a clue, then type the letters. Tap the same square again to switch across/down.',uz:'Katakni yoki topishmoqni bosing, keyin harflarni yozing. Yoʻnalishni almashtirish uchun katakni yana bosing.',ru:'Нажми на клетку или подсказку и вводи буквы. Нажми клетку ещё раз, чтобы сменить направление.',ar:'اضغط على مربع أو تلميح ثم اكتب الحروف. اضغط المربع مرة أخرى لتغيير الاتجاه.'}:{en:'Each picture is a word. Tap a square, then tap letters to fill it in.',uz:'Har bir rasm — bitta soʻz. Katakni bosing, keyin harflarni bosing.',ru:'Каждая картинка — это слово. Нажми на клетку, потом на буквы.',ar:'كل صورة كلمة. اضغط على مربع ثم اضغط الحروف.'}))}</p>
  ${cw&&!done?`<div class="mcclue"><b>${cw.num} ${cw.d?'↓':(ar?'←':'→')}</b>${clueH(cw)}</div>`:''}
  <div class="mclay"><div><div class="mcg" ${ar?'dir="rtl" lang="ar"':`lang="${lg}"`}>${grid.join('')}</div>
   ${done?'':`<div class="mckb" ${ar?'dir="rtl" lang="ar"':`lang="${lg}"`}>${KEYS.map(k=>`<button class="mck" data-k="${esc(k)}">${esc(k)}</button>`).join('')}<button class="mck wide" data-k="back" aria-label="Delete">⌫</button></div>`}
   <div class="mcrow">${done?'':`${st<=1?`<button class="btn sm" id="mchn">${esc(T({en:'Show a letter',uz:'Harf koʻrsat',ru:'Показать букву',ar:'أظهر حرفًا'}))}</button>`:''}<button class="btn sm pri" id="mcck">${esc(T({en:'Check',uz:'Tekshirish',ru:'Проверить',ar:'تحقق'}))}</button>`}</div>
   <div class="fb ${fb&&!done?'bad':''}"${langAttr()}>${esc(fb)}</div></div>
  <div class="mcl"><details id="mcall" ${allOpen?'open':''}><summary${langAttr()}>${esc(T({en:'All clues',uz:'Barcha topishmoqlar',ru:'Все подсказки',ar:'كل التلميحات'}))} (${X.list.length})</summary>${across?`<h4${langAttr()}>${esc(T({en:'Across',uz:'Gorizontal',ru:'По горизонтали',ar:'أفقي'}))}</h4>${lst(0)}`:''}${down?`<h4${langAttr()}>${esc(T({en:'Down',uz:'Vertikal',ru:'По вертикали',ar:'عمودي'}))}</h4>${lst(1)}`:''}</details></div></div></div>`;
  $$('[data-l]',ctx.el).forEach(b=>b.onclick=()=>{lg=b.dataset.l;p.mcLang=lg;save();sfx('tap');KEYS=[];newPuzzle()});
  $$('.mcc[data-r]',ctx.el).forEach(b=>b.onclick=()=>{if(done)return;const r=+b.dataset.r,c=+b.dataset.c;if(sel[0]===r&&sel[1]===c&&wordAt(r,c,1-dir))dir=1-dir;else{sel=[r,c];if(!wordAt(r,c,dir))dir=1-dir}sfx('tap');render()});
  $$('[data-w]',ctx.el).forEach(b=>b.onclick=()=>{if(done)return;const w=X.list[+b.dataset.w];dir=w.d;sel=[w.r,w.c];advanceFrom(w);sfx('tap');render()});
  $$('[data-k]',ctx.el).forEach(b=>b.onclick=()=>key(b.dataset.k));
  const al=$('#mcall',ctx.el);if(al)al.ontoggle=()=>{allOpen=al.open};
  const hn=$('#mchn',ctx.el);if(hn)hn.onclick=hint;const ck=$('#mcck',ctx.el);if(ck)ck.onclick=check}
 function step(delta){const w=curWord();if(!w)return;const cs=cellsOf(w);const i=cs.findIndex(([r,c])=>r===sel[0]&&c===sel[1]);const j=i+delta;if(j>=0&&j<cs.length)sel=cs[j]}
 function key(k){if(done||!X)return;const kk=K(sel[0],sel[1]);
  if(k==='back'){if(!ans[kk]||given.has(kk)){step(-1);const k2=K(sel[0],sel[1]);if(!given.has(k2))delete ans[k2]}else delete ans[kk];delete marks[K(sel[0],sel[1])];sfx('tap');return render()}
  if(!given.has(kk)){ans[kk]=k;delete marks[kk]}sfx('tap');
  const w=curWord();step(1);if(w){const cs=cellsOf(w);let g=0;while(given.has(K(sel[0],sel[1]))&&g++<5){const prev=sel.join();step(1);if(sel.join()===prev)break}}
  if(Object.keys(X.cells).every(c=>ans[c]))return check(true);
  if(w&&cellsOf(w).every(([r,c])=>ans[K(r,c)])){const nx=X.list.find(o=>cellsOf(o).some(([r,c])=>!ans[K(r,c)]));if(nx){dir=nx.d;sel=[nx.r,nx.c];advanceFrom(nx)}}
  render()}
 function hint(){const w=curWord();if(!w)return;const e=cellsOf(w).find(([r,c])=>ans[K(r,c)]!==X.cells[K(r,c)]);if(!e)return;const k=K(e[0],e[1]);ans[k]=X.cells[k];given.add(k);hinted=true;sfx('tap');
  if(Object.keys(X.cells).every(c=>ans[c]===X.cells[c]))return check(true);render()}
 function check(auto){const all=Object.keys(X.cells);const full=all.every(c=>ans[c]);if(!full&&auto!==true){fb=T({en:'Fill every square first.',uz:'Avval hamma kataklarni toʻldiring.',ru:'Сначала заполни все клетки.',ar:'املأ كل المربعات أولًا.'});return render()}
  const wrong=all.filter(c=>ans[c]!==X.cells[c]);
  if(!wrong.length){done=true;marks={};all.forEach(c=>marks[c]=true);fb='';render();sfx('good');
   try{logQ(p,{act:ctx.id,q:'Crossword '+lg+' '+X.list.map(w=>w.w).join(','),given:'solved',correct:'solved',ok:true,first:checks===0&&!hinted,tries:checks+1})}catch(e){}
   setTimeout(()=>ctx.win(T({en:'Crossword solved!',uz:'Krossvord yechildi!',ru:'Кроссворд решён!',ar:'حُلّت الكلمات المتقاطعة!'}),checks===0&&!hinted,newPuzzle,'vocabulary'),800);return}
  checks++;sfx('bad');wrong.forEach(c=>marks[c]=false);
  fb=T({en:`${wrong.length} square${wrong.length>1?'s are':' is'} not right yet. Fix the red ones.`,uz:`${wrong.length} ta katak hali notoʻgʻri. Qizillarini tuzating.`,ru:`Неверных клеток: ${wrong.length}. Исправь красные.`,ar:`${wrong.length} من المربعات غير صحيحة بعد. صحّح الحمراء.`});
  if(checks>=4&&!isPreReader(p)&&!ctx.gentle){done=true;all.forEach(c=>{ans[c]=X.cells[c]});render();setTimeout(()=>ctx.lose(T({en:'Here are the answers. Try a new one!',uz:'Mana javoblar. Yangisini sinab koʻring!',ru:'Вот ответы. Попробуй новый!',ar:'هذه هي الإجابات. جرّب واحدة جديدة!'}),newPuzzle),1600);return}
  render()}
 const onKey=e=>{if(!ctx.el.isConnected){removeEventListener('keydown',onKey);return}if(done||!X||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==='Backspace'){e.preventDefault();return key('back')}
  if(e.key.startsWith('Arrow')){e.preventDefault();const m={ArrowRight:[0,1],ArrowLeft:[0,-1],ArrowDown:[1,0],ArrowUp:[-1,0]}[e.key];let [r,c]=sel;if(lg==='ar')m[1]=-m[1];r+=m[0];c+=m[1];if(K(r,c) in X.cells){sel=[r,c];dir=m[0]?1:0;render()}return}
  let c=String(e.key).toLowerCase();if(lg==='uz'){const w=curWord(),cs=w?cellsOf(w):[],i=cs.findIndex(([r,cc])=>r===sel[0]&&cc===sel[1]);const cur=K(sel[0],sel[1]);
   // the letter just typed: the selected square if it is filled and is the word's last square, otherwise the one before it
   const pk=ans[cur]&&i===cs.length-1?cur:i>0?K(cs[i-1][0],cs[i-1][1]):null;
   if(/^[‘’'`ʻ]$/.test(c)){e.preventDefault();if(pk&&!given.has(pk)&&['o','g'].includes(ans[pk])){ans[pk]+='ʻ';render()}return}
   if(c==='h'&&pk&&!given.has(pk)&&['s','c'].includes(ans[pk])){e.preventDefault();ans[pk]+='h';render();return}}
  if(c.length===1&&MINICROSSWORD_AB[lg].concat(lg==='uz'?['c']:[]).some(x=>x[0]===c)){e.preventDefault();key(c)}};
 addEventListener('keydown',onKey);
 newPuzzle();
}});
