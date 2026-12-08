// ================= SYLLABLE STEPS & RHYME (wave 2, lang-b; lead-language #7) =================
// Ages 3–6. Steps: hear a word and hop the camel one stone per syllable (taps only: no beat, no drums, no music).
// Rhyme: "Which one rhymes with cat?" — tap a picture to hear it, then Check. Everything is spoken. EN · RU · UZ words.
const SS_W={en:[['cat','🐱','cat'],['dog','🐶','dog'],['sun','☀','sun'],['tree','🌳','tree'],['star','⭐','star'],['fish','🐟','fish'],['cake','🎂','cake'],['book','📖','book'],['bee','🐝','bee'],['cow','🐄','cow'],['house','🏠','house'],['kite','🪁','kite'],['ball','⚽','ball'],['egg','🥚','egg'],['milk','🥛','milk'],['bread','🍞','bread'],['key','🔑','key'],['door','🚪','door'],['duck','🦆','duck'],['fox','🦊','fox'],['bear','🐻','bear'],['frog','🐸','frog'],['corn','🌽','corn'],['bird','🐦','bird'],['cloud','☁','cloud'],['train','🚆','train'],
 ['apple','🍎','ap-ple'],['lemon','🍋','lem-on'],['camel','🐫','cam-el'],['zebra','🦓','ze-bra'],['rabbit','🐇','rab-bit'],['monkey','🐒','mon-key'],['pencil','✏','pen-cil'],['flower','🌸','flow-er'],['lion','🦁','li-on'],['honey','🍯','hon-ey'],['turkey','🦃','tur-key'],['falcon','🦅','fal-con'],['balloon','🎈','bal-loon'],['rooster','🐓','roost-er'],['orange','🍊','or-ange'],['carrot','🥕','car-rot'],['rainbow','🌈','rain-bow'],['mushroom','🍄','mush-room'],['hedgehog','🦔','hedge-hog'],['basket','🧺','bas-ket'],['teapot','🫖','tea-pot'],['peanut','🥜','pea-nut'],['water','💧','wa-ter'],['muffin','🧁','muf-fin'],['cookie','🍪','cook-ie'],['giraffe','🦒','gi-raffe'],['scissors','✂','scis-sors'],
 ['banana','🍌','ba-na-na'],['umbrella','☂','um-brel-la'],['tomato','🍅','to-ma-to'],['elephant','🐘','el-e-phant'],['envelope','✉','en-ve-lope'],['potato','🥔','po-ta-to'],['strawberry','🍓','straw-ber-ry'],['pineapple','🍍','pine-ap-ple'],['computer','💻','com-pu-ter'],['bicycle','🚲','bi-cy-cle'],['telephone','📞','tel-e-phone'],
 ['watermelon','🍉','wa-ter-mel-on'],['helicopter','🚁','hel-i-cop-ter'],['avocado','🥑','av-o-ca-do'],['television','📺','tel-e-vi-sion']],
 ru:[['кот','🐱','кот'],['дом','🏠','дом'],['сыр','🧀','сыр'],['сок','🧃','сок'],['нос','👃','нос'],['лев','🦁','лев'],['мяч','⚽','мяч'],['шар','🎈','шар'],['торт','🎂','торт'],['гриб','🍄','гриб'],['слон','🐘','слон'],['ключ','🔑','ключ'],['флаг','🚩','флаг'],['мёд','🍯','мёд'],['волк','🐺','волк'],['ёж','🦔','ёж'],['хлеб','🍞','хлеб'],
 ['лиса','🦊','ли-са'],['рыба','🐟','ры-ба'],['роза','🌹','ро-за'],['вода','💧','во-да'],['утка','🦆','ут-ка'],['книга','📖','кни-га'],['лимон','🍋','ли-мон'],['банан','🍌','ба-нан'],['ложка','🥄','лож-ка'],['ёлка','🌲','ёл-ка'],['звезда','⭐','звез-да'],['зонтик','☂','зон-тик'],['арбуз','🍉','ар-буз'],['груша','🍐','гру-ша'],['жираф','🦒','жи-раф'],['заяц','🐇','за-яц'],['пчела','🐝','пче-ла'],['цветок','🌸','цве-ток'],['медведь','🐻','мед-ведь'],
 ['молоко','🥛','мо-ло-ко'],['ракета','🚀','ра-ке-та'],['машина','🚗','ма-ши-на'],['корова','🐄','ко-ро-ва'],['собака','🐶','со-ба-ка'],['яблоко','🍎','яб-ло-ко'],['облако','☁','об-ла-ко'],['подарок','🎁','по-да-рок'],['дерево','🌳','де-ре-во'],['курица','🐔','ку-ри-ца'],['самолёт','✈','са-мо-лёт'],['огурец','🥒','о-гу-рец'],['помидор','🍅','по-ми-дор'],['карандаш','✏','ка-ран-даш'],['апельсин','🍊','а-пель-син'],['вертолёт','🚁','вер-то-лёт'],
 ['кукуруза','🌽','ку-ку-ру-за'],['телевизор','📺','те-ле-ви-зор'],['велосипед','🚲','ве-ло-си-пед']],
 uz:[['non','🍞','non'],['sut','🥛','sut'],['tuz','🧂','tuz'],['gul','🌸','gul'],['ot','🐴','ot'],['it','🐶','it'],['uy','🏠','uy'],['qush','🐦','qush'],['sher','🦁','sher'],['choy','🍵','choy'],['nok','🍐','nok'],['fil','🐘','fil'],
 ['olma','🍎','ol-ma'],['asal','🍯','a-sal'],['kitob','📖','ki-tob'],['qalam','✏','qa-lam'],['uzum','🍇','u-zum'],['limon','🍋','li-mon'],['banan','🍌','ba-nan'],['tuxum','🥚','tu-xum'],['sigir','🐄','si-gir'],['tovuq','🐔','to-vuq'],['oʻrdak','🦆','oʻr-dak'],['quyon','🐇','qu-yon'],['tuya','🐫','tu-ya'],['ari','🐝','a-ri'],['yulduz','⭐','yul-duz'],['eshik','🚪','e-shik'],['bayroq','🚩','bay-roq'],['bulut','☁','bu-lut'],['quyosh','☀','qu-yosh'],['mushuk','🐱','mu-shuk'],['baliq','🐟','ba-liq'],['sabzi','🥕','sab-zi'],['kalit','🔑','ka-lit'],['tulki','🦊','tul-ki'],['kirpi','🦔','kir-pi'],['maymun','🐒','may-mun'],
 ['soyabon','☂','so-ya-bon'],['qurbaqa','🐸','qur-ba-qa'],['pomidor','🍅','po-mi-dor'],['apelsin','🍊','a-pel-sin'],['kartoshka','🥔','kar-tosh-ka'],['jirafa','🦒','ji-ra-fa'],
 ['velosiped','🚲','ve-lo-si-ped'],['televizor','📺','te-le-vi-zor']]};
// Rhyme families (words in one family rhyme). UZ list is short and needs a native-speaker check.
const SS_R={en:[[['cat','🐱'],['hat','🎩']],[['fox','🦊'],['box','📦']],[['bee','🐝'],['tree','🌳'],['key','🔑']],[['star','⭐'],['car','🚗'],['jar','🫙']],[['nose','👃'],['rose','🌹']],[['frog','🐸'],['log','🪵'],['dog','🐶']],[['hen','🐔'],['pen','🖊'],['ten','🔟']],[['van','🚐'],['pan','🍳'],['fan','🪭']],[['duck','🦆'],['truck','🚚']],[['boat','⛵'],['coat','🧥']],[['fish','🐟'],['dish','🍽']],[['bear','🐻'],['pear','🍐'],['chair','🪑']],[['book','📖'],['hook','🪝']],[['sock','🧦'],['clock','🕐'],['lock','🔒'],['rock','🪨']],[['train','🚆'],['rain','🌧']],[['flag','🚩'],['bag','👜']],[['bread','🍞'],['bed','🛏']],[['cake','🎂'],['lake','🏞']],[['ball','⚽'],['wall','🧱']],[['egg','🥚'],['leg','🦵']],[['honey','🍯'],['money','💰']],[['door','🚪'],['four','4️⃣']],[['tie','👔'],['pie','🥧']],[['kite','🪁'],['light','💡']]],
 ru:[[['кошка','🐱'],['ложка','🥄']],[['мишка','🐻'],['книжка','📖']],[['ёлка','🌲'],['пчёлка','🐝']],[['сок','🧃'],['носок','🧦'],['замок','🔒'],['цветок','🌸']],[['слон','🐘'],['телефон','📱']],[['звезда','⭐'],['вода','💧']],[['флаг','🚩'],['рюкзак','🎒']],[['ручка','🖊'],['тучка','☁']],[['гайка','🔩'],['майка','🎽']],[['пирог','🥧'],['сапог','👢']],[['банан','🍌'],['диван','🛋']],[['часы','⌚'],['весы','⚖']],[['конь','🐴'],['огонь','🔥']],[['жираф','🦒'],['шкаф','🗄']]],
 uz:[[['gul','🌸'],['pul','💰']],[['tuz','🧂'],['muz','🧊']],[['sher','🦁'],['yer','🌍']],[['tosh','🪨'],['osh','🍛']],[['qoʻl','✋'],['yoʻl','🛣']],[['oy','🌙'],['choy','🍵']],[['tuya','🐫'],['uya','🪺']],[['tish','🦷'],['qish','❄']]]};
const ss_TX={
 steps:{en:'Syllable Steps',uz:'Boʻgʻin qadamlari',ru:'Шаги по слогам',ar:'خطوات المقاطع'},rhyme:{en:'Rhyme Time',uz:'Qofiya',ru:'Рифмы',ar:'القافية'},
 hop:{en:'Hop one stone for each part of the word.',uz:'Soʻzning har bir boʻgʻini uchun bitta toshga sakrang.',ru:'Прыгай на один камень за каждый слог.',ar:'اقفز حجرًا واحدًا لكل مقطع من الكلمة.'},
 hopB:{en:'Hop',uz:'Sakra',ru:'Прыг',ar:'اقفز'},back:{en:'Back',uz:'Orqaga',ru:'Назад',ar:'رجوع'},done:{en:'Done',uz:'Tayyor',ru:'Готово',ar:'تمّ'},
 listen:{en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'},
 good:{en:'Yes! That word has',uz:'Ha! Bu soʻzda',ru:'Да! В этом слове',ar:'نعم! في هذه الكلمة'},
 parts:{en:['part','parts'],uz:['boʻgʻin','boʻgʻin'],ru:['слог','слога','слогов'],ar:['مقطع','مقاطع']},
 again:{en:'Let’s listen together, one stone for each part.',uz:'Keling, birga tinglaymiz: har bir boʻgʻinga bitta tosh.',ru:'Давай послушаем вместе: один камень на каждый слог.',ar:'لنستمع معًا: حجر واحد لكل مقطع.'},
 rq:{en:'Which one rhymes with',uz:'Qaysi biri bilan qofiyadosh:',ru:'Что рифмуется со словом',ar:'أيّها يوافق في القافية كلمة'},
 rhint:{en:'Tap a picture to hear it, then press Check.',uz:'Rasmni bosib tinglang, keyin «Tekshirish»ni bosing.',ru:'Нажми на картинку, чтобы услышать слово, потом «Проверить».',ar:'اضغط على الصورة لتسمعها، ثم اضغط «تحقّق».'},
 check:{en:'Check',uz:'Tekshirish',ru:'Проверить',ar:'تحقّق'},
 rok:{en:'They rhyme!',uz:'Ular qofiyadosh!',ru:'Они рифмуются!',ar:'إنهما متوافقتان في القافية!'},
 rno:{en:'Not that one. Listen to the ends of the words.',uz:'Bu emas. Soʻzlarning oxirini tinglang.',ru:'Не то. Послушай, как кончаются слова.',ar:'ليست هذه. استمع إلى نهايات الكلمات.'},
 winS:{en:'Great hopping!',uz:'Zoʻr sakradingiz!',ru:'Отлично прыгаешь!',ar:'قفز رائع!'},winR:{en:'Rhyme master!',uz:'Qofiya ustasi!',ru:'Мастер рифмы!',ar:'بارع في القافية!'},
 words:{en:'Words:',uz:'Soʻzlar:',ru:'Слова:',ar:'الكلمات:'}};
const ss_LN={en:'English',ru:'Русский',uz:'Oʻzbekcha'};
const ss_parts=(n,o)=>{const l=curLang(),w=o[l]||o.en;if(l==='ru')return n===1?w[0]:n<5?w[1]:w[2];if(l==='uz')return w[0];return n===1?w[0]:w[1]};

G('syllablesteps',{title:'Syllable Steps & Rhyme',subj:'Language',ages:[3,6],langs:'EN · RU · UZ',
 desc:'Hop the camel one stone for each syllable, and find the words that rhyme. Everything is spoken.',
 t4:{en:'Syllable Steps & Rhyme',uz:'Boʻgʻin qadamlari va qofiya',ru:'Шаги по слогам и рифмы',ar:'خطوات المقاطع والقافية'},
 d4:{en:'Hop the camel one stone for each syllable, and find the words that rhyme. Everything is spoken.',uz:'Tuyani har bir boʻgʻin uchun bitta toshga sakrating va qofiyadosh soʻzlarni toping. Hammasi ovoz bilan.',ru:'Веди верблюда по камням: один прыжок на каждый слог. Находи слова, которые рифмуются. Всё озвучено.',ar:'قفّز الجمل حجرًا لكل مقطع، وجد الكلمات المتوافقة في القافية. كل شيء مسموع.'},
 run(ctx){
 css('sscss',`.ssw{max-width:760px;margin:0 auto}.sstabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px}.sstabs button{min-height:48px;padding:0 16px;border-radius:24px;border:1px solid var(--line);background:var(--card);font-weight:800}.sstabs button.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}.sstabs .sp{flex:1}
 .sstabs .lg button{min-height:40px;padding:0 10px;font-size:13px}.sstabs .lg{display:flex;gap:4px}
 .sshead{display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap;margin:6px 0}.sshead .big img.pic{width:110px;height:110px;object-fit:contain}.sshead .big{font-size:84px;line-height:1}.sshead .wd{font-size:30px;font-weight:900}
 .ssriver{position:relative;display:flex;align-items:center;gap:8px;padding:18px 10px;border-radius:24px;background:linear-gradient(#cfe6ef,#9fcbdc);margin:10px 0;overflow:hidden}
 .ssbank{flex:none;width:72px;height:96px;border-radius:18px;background:#E9D9B4;display:grid;place-items:center}.ssbank.far{background:#CFE3C0}.ssbank img.pic{width:56px;height:56px}
 .ssst{flex:1;min-width:0;height:84px;border-radius:50%/40%;border:0;background:radial-gradient(circle at 40% 35%,#D9D4C7,#A59F91);box-shadow:0 5px 0 #7d776b;display:grid;place-items:center;position:relative;font-weight:900;font-size:16px;color:#313B33}
 .ssst.on{background:radial-gradient(circle at 40% 35%,#F6E2A8,#D3B260)}.ssst.lit{outline:4px solid var(--brass);outline-offset:2px}
 .ssst img.pic,.ssbank img.cam{width:60px;height:60px;animation:sshop .35s ease-out}@keyframes sshop{40%{transform:translateY(-22px)}}@media(prefers-reduced-motion:reduce){.ssst img.pic,.ssbank img.cam{animation:none}}
 .ssst span{position:absolute;bottom:-2px;left:0;right:0;font-size:14px}
 .ssbtns{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.ssbtns .btn{min-height:72px;min-width:110px;font-size:20px}.ssbtns .btn.hopb{min-width:160px}
 .ssopts{display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin:12px 0}.sso{width:124px;min-height:132px;border-radius:20px;border:3px solid var(--line);background:var(--card);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:60px;box-shadow:0 3px 0 var(--line)}
 .sso img.pic{width:88px;height:88px;object-fit:contain}.sso b{font-size:16px}.sso.sel{border-color:var(--brass);background:#FFF6E2}.sso.ok{border-color:var(--ok);background:var(--okbg)}.sso.no{border-color:var(--bad);opacity:.5}
 .ssdots{display:flex;gap:6px;justify-content:center;margin:4px 0}.ssdots i{width:12px;height:12px;border-radius:50%;background:var(--line)}.ssdots i.f{background:var(--brass)}
 @media(max-width:420px){.ssbank{width:52px;height:80px}.ssbank img.pic{width:42px;height:42px}.ssst{height:70px}.ssst img.pic{width:46px;height:46px}.sso{width:104px;min-height:116px}.sso img.pic{width:72px;height:72px}}`);
 const p=ctx.p,pre=isPreReader(p),T=o=>L4(o);
 let mode=p.ssMode==='rhyme'?'rhyme':'steps';
 let lg=ctx.fixed?(['en','ru','uz'].includes(ctx.lang)?ctx.lang:'en'):['en','ru','uz'].includes(p.ssLang)?p.ssLang:['ru','uz'].includes(ctx.lang)?ctx.lang:'en';
 let alive=true;const tms=new Set();
 const keep=new Set();
 const later=(f,ms,k)=>{const t=setTimeout(()=>{tms.delete(t);keep.delete(t);if(alive&&ctx.el.isConnected)f()},ms);(k?keep:tms).add(t);return t};
 const clearT=()=>{tms.forEach(clearTimeout);tms.clear()};// pause: stop spoken modelling only; round transitions (keep) still finish
 const ac=new AbortController();addEventListener('llc-pause',clearT,{signal:ac.signal});
 const watch=setInterval(()=>{if(!document.body.contains(ctx.el)){alive=false;clearT();keep.forEach(clearTimeout);ac.abort();clearInterval(watch)}},1500);
 const showWord=!pre;// readers also see the word
 const tabs=()=>`<div class="sstabs"><button data-md="steps" class="${mode==='steps'?'on':''}">${esc(T(ss_TX.steps))}</button><button data-md="rhyme" class="${mode==='rhyme'?'on':''}">${esc(T(ss_TX.rhyme))}</button><span class="sp"></span><span class="lg">${Object.keys(ss_LN).map(k=>`<button data-lg="${k}" class="${k===lg?'on':''}" lang="${k}">${ss_LN[k]}</button>`).join('')}</span></div>`;
 const bindTabs=()=>{$$('[data-md]',ctx.el).forEach(b=>b.onclick=()=>{if(b.dataset.md===mode)return;mode=b.dataset.md;p.ssMode=mode;save();sfx('tap');clearT();go()});
  $$('[data-lg]',ctx.el).forEach(b=>b.onclick=()=>{if(b.dataset.lg===lg)return;lg=b.dataset.lg;p.ssLang=lg;save();sfx('tap');clearT();go()})};
 const sylSay=w=>w[2].split('-').join(lg==='en'?'... ':'... ');
 // ---------------- STEPS ----------------
 let words=[],wi=0,allFirst=true;
 function stepsRound(){const t=tier(ctx,3);const maxS=t===0?2:t===1?3:4;
  const pool=SS_W[lg].filter(w=>w[2].split('-').length<=maxS);const top=pool.filter(w=>w[2].split('-').length>=Math.max(2,maxS-1));
  words=[];for(let i=0;i<3;i++){const src=i===0?pool:top.length?top:pool;let w,g=0;do{w=mwDraw(p.id+':ss:'+lg+maxS+(i?'t':'a'),src,1,x=>x[0])[0];g++}while(g<6&&words.includes(w));words.push(w)}
  wi=0;allFirst=true;stepWord()}
 let W,pos,tries,stones,solved;
 function stepWord(){W=words[wi];pos=0;tries=0;solved=false;const t=tier(ctx,3);stones=t===0?3:t===1?4:5;drawSteps();
  // owner fix: readers hear the word at once (inside the tap, so iPad allows it); pre-readers hear the how-to first
  if(pre){say(T(ss_TX.hop),curLang());later(()=>say(t===0?sylSay(W):W[0],lg),2600)}else say(t===0?sylSay(W):W[0],lg)}
 function drawSteps(lit=-1){if(!alive||!ctx.el.isConnected)return;const syl=W[2].split('-');const cam=pic('🐫','cam');
  ctx.el.innerHTML=`<div class="ssw">${tabs()}
  <p class="prompt" style="text-align:center;margin:4px 0"${langAttr()}>${esc(T(ss_TX.hop))} ${sayBtn(T(ss_TX.hop),curLang(),'')}</p>
  <div class="ssdots">${words.map((_,i)=>`<i class="${i<wi?'f':''}"></i>`).join('')}</div>
  <div class="sshead"><span class="big">${pic(W[1])}</span>${showWord?`<span class="wd" lang="${lg}">${esc(W[0])}</span>`:''}${sayBtn(tier(ctx,3)===0?sylSay(W):W[0],lg,T(ss_TX.listen))}</div>
  <div class="ssriver"><div class="ssbank">${pos===0&&!solved?cam:''}</div>
  ${Array.from({length:stones},(_,i)=>`<button class="ssst ${i<pos?'on':''} ${lit===i?'lit':''}" data-st="${i}" aria-label="${i+1}">${!solved&&pos===i+1?cam:''}${solved&&i<syl.length?`<span lang="${lg}">${esc(syl[i])}</span>`:''}</button>`).join('')}
  <div class="ssbank far">${solved?cam:pic('🌳')}</div></div>
  <div class="ssbtns">${solved?'':`<button class="btn" id="ssbk" ${pos?'':'disabled'}>↩ ${esc(T(ss_TX.back))}</button><button class="btn pri hopb" id="sshp" ${pos<stones?'':'disabled'}>${esc(T(ss_TX.hopB))}</button><button class="btn" id="ssdn" ${pos?'':'disabled'}>✓ ${esc(T(ss_TX.done))}</button>`}</div>
  <div class="fb" id="ssfb" style="text-align:center"></div></div>`;
  bindTabs();if(solved)return;
  const hop=()=>{if(pos>=stones||ctx.busy)return;pos++;sfx('pop');if(tier(ctx,3)===0&&pos<=syl.length)say(syl[pos-1],lg);else say(String(pos),curLang());drawSteps()};
  $('#sshp',ctx.el).onclick=hop;$$('.ssst',ctx.el).forEach(b=>b.onclick=()=>{if(+b.dataset.st===pos)hop()});
  $('#ssbk',ctx.el).onclick=()=>{if(pos>0){pos--;sfx('tap');say(String(pos),curLang());drawSteps()}};
  $('#ssdn',ctx.el).onclick=check}
 function check(){if(ctx.busy)return;const syl=W[2].split('-');
  if(pos===syl.length){solved=true;sfx('good');if(tries)allFirst=false;drawSteps();const fb=$('#ssfb',ctx.el);const msg=`${T(ss_TX.good)} ${syl.length} ${ss_parts(syl.length,ss_TX.parts)}.`;fb.className='fb ok';fb.textContent=msg;
   say(sylSay(W),lg);later(()=>{wi++;if(wi<words.length)return stepWord();ctx.win(T(ss_TX.winS),allFirst,stepsRound,'syllables')},2200,1);return}
  tries++;allFirst=false;if(!pre&&!ctx.gentle)sfx('bad');pos=0;drawSteps();const fb=$('#ssfb',ctx.el);fb.className='fb';fb.textContent=T(ss_TX.again);
  // model: light one stone per syllable while it is spoken
  later(()=>say(T(ss_TX.again),curLang()),100);
  syl.forEach((s,i)=>later(()=>{drawSteps(i);const f=$('#ssfb',ctx.el);if(f)f.textContent=syl.slice(0,i+1).join(' · ');say(s,lg)},2600+i*900));
  later(()=>{drawSteps();if(!pre&&tries>=3){pos=syl.length;check()}},2600+syl.length*900+300,1)}
 // ---------------- RHYME ----------------
 let rq=[],ri=0;
 function rhymeRound(){const fams=SS_R[lg];const t=tier(ctx,3);const nOpt=t===0?2:t===1?3:4;
  const fs=mwDraw(p.id+':ssr:'+lg,fams.map((f,i)=>({i,f})),4,x=>x.i);
  rq=fs.map(({i,f})=>{const [a,b]=shuffle(f);// rhyme by sound, not spelling: compare the last vowel and what follows it (English spelling-alike endings normalised)
   const V=/[aeiouyаеёиоуыэюяʻ]+[^aeiouyаеёиоуыэюяʻ]*$/i,N={en:[[/(ear|are|air|ere|eir)$/,'air'],[/(ay|ai|ei|ey)$/,'ay'],[/(ee|ea|ie)$/,'ee'],[/(oe|ow|oa|o)$/,'oh'],[/(ue|oo|ew|ou)$/,'oo'],[/(igh|ie|y|uy|ye)$/,'eye']]};const end=w=>{let s=w[0].toLowerCase();for(const[re,k]of(N[lg]||[]))if(re.test(s))return k;const m=s.match(V);return m?m[0]:s.slice(-2)};
   const others=shuffle(fams.filter((_,j)=>j!==i).flat().concat(SS_W[lg].filter(w=>!w[2].includes('-')).map(w=>[w[0],w[1]]))).filter(w=>end(w)!==end(a)&&!f.some(x=>x[1]===w[1]));
   const opts=[b];for(const w of others){if(opts.length>=nOpt)break;if(!opts.some(o=>o[1]===w[1]||o[0]===w[0])&&w[1]!==a[1])opts.push(w)}
   return {a,b,opts:shuffle(opts)}});
  ri=0;allFirst=true;rhymeQ()}
 let sel=-1,rtries=0;
 function rhymeQ(){sel=-1;rtries=0;drawRhyme();const q=rq[ri];if(lg===curLang())say(T(ss_TX.rq)+' '+q.a[0]+'?',lg);else{say(T(ss_TX.rq),curLang());later(()=>say(q.a[0],lg),2300)}}
 function drawRhyme(){if(!alive||!ctx.el.isConnected)return;const q=rq[ri];
  ctx.el.innerHTML=`<div class="ssw">${tabs()}
  <div class="ssdots">${rq.map((_,i)=>`<i class="${i<ri?'f':''}"></i>`).join('')}</div>
  <p class="prompt" style="text-align:center;margin:4px 0"><span${langAttr()}>${esc(T(ss_TX.rq))}</span> <b lang="${lg}">${esc(q.a[0])}</b>? ${sayBtn(lg===curLang()?T(ss_TX.rq)+' '+q.a[0]+'?':T(ss_TX.rq),curLang(),'')}</p>
  <div class="sshead"><span class="big">${pic(q.a[1])}</span>${sayBtn(q.a[0],lg,T(ss_TX.listen))}</div>
  <div class="ssopts">${q.opts.map((o,i)=>`<button class="sso ${sel===i?'sel':''}" data-o="${i}" aria-pressed="${sel===i}">${pic(o[1])}${showWord?`<b lang="${lg}">${esc(o[0])}</b>`:''}</button>`).join('')}</div>
  <div class="ssbtns"><button class="btn pri" id="ssck" ${sel<0?'disabled':''}>${esc(T(ss_TX.check))}</button></div>
  <div class="fb" id="ssfb" style="text-align:center"></div>${ri===0&&!pre?`<p class="hint" style="text-align:center"${langAttr()}>${esc(T(ss_TX.rhint))}</p>`:''}</div>`;
  bindTabs();
  $$('.sso',ctx.el).forEach(b=>b.onclick=()=>{if(b.classList.contains('no'))return;sel=+b.dataset.o;sfx('tap');say(q.opts[sel][0],lg);$$('.sso',ctx.el).forEach(x=>{x.classList.toggle('sel',x===b);x.setAttribute('aria-pressed',x===b)});$('#ssck',ctx.el).disabled=false});
  $('#ssck',ctx.el).onclick=()=>{if(sel<0||ctx.busy)return;const o=q.opts[sel],fb=$('#ssfb',ctx.el),btn=$(`.sso[data-o="${sel}"]`,ctx.el);
   if(o===q.b){btn.classList.add('ok');sfx('good');fb.className='fb ok';fb.textContent=`${q.a[0]} · ${q.b[0]} — ${T(ss_TX.rok)}`;say(q.a[0]+', '+q.b[0],lg);if(rtries)allFirst=false;$('#ssck',ctx.el).disabled=true;$$('.sso',ctx.el).forEach(x=>x.disabled=true);
    later(()=>{ri++;if(ri<rq.length)return rhymeQ();ctx.win(T(ss_TX.winR),allFirst,rhymeRound,'rhyme')},1900,1);return}
   rtries++;allFirst=false;btn.classList.remove('sel');btn.classList.add('no');btn.disabled=true;sel=-1;$('#ssck',ctx.el).disabled=true;if(!pre&&!ctx.gentle)sfx('bad');fb.className='fb bad';fb.textContent=T(ss_TX.rno);
   say(T(ss_TX.rno),curLang());later(()=>say(q.a[0],lg),2400);
   if(!pre&&rtries>=2){const k=q.opts.indexOf(q.b);const rb=$(`.sso[data-o="${k}"]`,ctx.el);rb&&rb.classList.add('ok');$$('.sso',ctx.el).forEach(x=>x.disabled=true);
    later(()=>{ri++;if(ri<rq.length)return rhymeQ();ctx.win(T(ss_TX.winR),false,rhymeRound,'rhyme')},2600,1)}}}
 function go(){if(mode==='rhyme')rhymeRound();else stepsRound()}
 go();
}});
