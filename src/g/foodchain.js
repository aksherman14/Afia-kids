// ---------- Food Chain (g/foodchain.js) — data: content/order.js (FOOD_CHAINS, FC_N, FC_ROLE, FC_HAB, fcHint, ORDER_CAPTIONS) ----------
// Uses ordUI / oChoice / oPic / oChips from g/timeline.js. Animals only as closed-eye stickers via pic() (oPic). No pigs, no chase/blood scenes: arrows only.
// "Energy" wording only for grade 3+ (band ≥1). Band 0 says "who eats what".
const FCX={
 mix:{en:'Mix',uz:'Aralash',ru:'Вперемешку',ar:'منوّع'},build:{en:'Build the chain',uz:'Zanjir tuzish',ru:'Собери цепь',ar:'ابنِ السلسلة'},
 missing:{en:'Missing link',uz:'Yetishmayotgan halqa',ru:'Пропущенное звено',ar:'الحلقة الناقصة'},odd:{en:'Odd one out',uz:'Ortiqchasini top',ru:'Лишний',ar:'الغريب'},
 roles:{en:'Who am I?',uz:'Men kimman?',ru:'Кто я?',ar:'من أنا؟'},web:{en:'Food web',uz:'Oziq toʻri',ru:'Пищевая сеть',ar:'الشبكة الغذائية'},energy:{en:'Energy pyramid',uz:'Energiya piramidasi',ru:'Пирамида энергии',ar:'هرم الطاقة'},
 dmix:{en:'A different kind of puzzle each round.',uz:'Har raundda boshqa turdagi topshiriq.',ru:'Каждый раунд — новый вид задания.',ar:'نوع مختلف من الألغاز في كل جولة.'},
 dbuild:{en:'Put the cards in order: the plant first, then who eats it.',uz:'Kartalarni tartiblang: avval oʻsimlik, keyin uni yeydigan.',ru:'Расставь карточки: сначала растение, потом тот, кто его ест.',ar:'رتّب البطاقات: النبات أولًا، ثم من يأكله.'},
 dmissing:{en:'One card in the chain is missing. Pick the one that fits.',uz:'Zanjirda bitta karta yoʻq. Mosini tanlang.',ru:'В цепи не хватает одной карточки. Выбери подходящую.',ar:'بطاقة واحدة ناقصة من السلسلة. اختر المناسبة.'},
 dodd:{en:'One animal does not live here. Find it.',uz:'Bitta hayvon bu yerda yashamaydi. Uni toping.',ru:'Одно животное здесь не живёт. Найди его.',ar:'حيوان واحد لا يعيش هنا. جِده.'},
 droles:{en:'Give each card its job: producer, consumer or decomposer.',uz:'Har bir kartaga vazifasini bering: ishlab chiqaruvchi, isteʼmolchi yoki parchalovchi.',ru:'Назови роль каждой карточки: продуцент, консумент или редуцент.',ar:'أعطِ كل بطاقة دورها: منتج أو مستهلك أو محلِّل.'},
 dweb:{en:'Read a web of arrows and answer: who eats whom, and what if one disappears?',uz:'Strelkalar toʻrini oʻqing: kim kimni yeydi, biri yoʻqolsa nima boʻladi?',ru:'Читай сеть стрелок: кто кого ест и что будет, если кто-то исчезнет?',ar:'اقرأ شبكة الأسهم: من يأكل من، وماذا يحدث لو اختفى أحدها؟'},
 denergy:{en:'Only about 1/10 of the energy goes up each level. Work out how much is left.',uz:'Har bosqichga energiyaning taxminan 1/10 qismi oʻtadi. Qancha qolishini hisoblang.',ru:'На каждый уровень переходит лишь около 1/10 энергии. Посчитай, сколько останется.',ar:'ينتقل نحو 1/10 فقط من الطاقة إلى كل مستوى. احسب كم يبقى.'},
 p0:{en:'Who eats what? Put them in order: first the plant, then who eats it.',uz:'Kim nimani yeydi? Tartiblang: avval oʻsimlik, keyin uni yeydigan.',ru:'Кто кого ест? Расставь по порядку: сначала растение, потом тот, кто его ест.',ar:'من يأكل ماذا؟ رتّبها: النبات أولًا، ثم من يأكله.'},
 p1:{en:'Build the food chain: where does the energy go next?',uz:'Oziq zanjirini tuzing: energiya keyin qayerga oʻtadi?',ru:'Собери пищевую цепь: куда дальше переходит энергия?',ar:'ابنِ السلسلة الغذائية: إلى أين تنتقل الطاقة بعد ذلك؟'},
 sun0:{en:'helps plants grow',uz:'oʻsimliklarni oʻstiradi',ru:'помогает растениям расти',ar:'يساعد النباتات على النمو'},
 sunHint0:{en:'Plants grow in the sunlight. Start with the plant.',uz:'Oʻsimliklar quyosh nurida oʻsadi. Oʻsimlikdan boshlang.',ru:'Растения растут на солнце. Начни с растения.',ar:'تنمو النباتات في ضوء الشمس. ابدأ بالنبات.'},
 cap0:{en:'Each arrow points to the one that eats it.',uz:'Har bir strelka uni yeydigan tomonga koʻrsatadi.',ru:'Каждая стрелка указывает на того, кто ест.',ar:'كل سهم يشير إلى من يأكله.'},
 capD:{en:'Decomposers break down dead plants and animals and return nutrients to the soil, so new plants can grow.',uz:'Parchalovchilar oʻlgan oʻsimlik va hayvonlarni parchalab, oziq moddalarni tuproqqa qaytaradi — yangi oʻsimliklar oʻsadi.',ru:'Редуценты разлагают мёртвые растения и животных и возвращают питательные вещества в почву, чтобы росли новые растения.',ar:'تُحلّل المحلّلات النباتات والحيوانات الميتة وتعيد المغذّيات إلى التربة لتنمو نباتات جديدة.'},
 jahiz:{en:'Over 1,100 years ago, the scholar al-Jahiz described food chains in his Book of Animals (Kitab al-Hayawan).',uz:'1100 yildan ortiq oldin olim al-Johiz «Hayvonlar kitobi»da oziq zanjirlarini tasvirlagan.',ru:'Более 1100 лет назад учёный аль-Джахиз описал пищевые цепи в «Книге о животных».',ar:'قبل أكثر من ألف ومئة سنة وصف العالِم الجاحظ السلاسل الغذائية في «كتاب الحيوان».'},
 win0:{en:'Yes! You know who eats what!',uz:'Ha! Kim nimani yeyishini bilasiz!',ru:'Да! Ты знаешь, кто кого ест!',ar:'نعم! أنت تعرف من يأكل ماذا!'},win1:{en:'Energy flows from the Sun!',uz:'Energiya Quyoshdan oqib keladi!',ru:'Энергия идёт от Солнца!',ar:'الطاقة تنتقل من الشمس!'},
 mP:{en:'Which one is missing from the chain?',uz:'Zanjirda qaysi biri yetishmayapti?',ru:'Кого не хватает в цепи?',ar:'ما الناقص في السلسلة؟'},
 mPlant:{en:'Not this one. Which plant grows in the sunlight?',uz:'Bu emas. Qaysi oʻsimlik quyoshda oʻsadi?',ru:'Не этот. Какое растение растёт на солнце?',ar:'ليس هذا. أيّ نبات ينمو في ضوء الشمس؟'},
 mWho:a=>({en:`Not this one. Who eats the ${a}?`,uz:`Bu emas. ${a}ni kim yeydi?`,ru:`Не этот. Кто ест: ${a}?`,ar:`ليس هذا. من يأكل ${a}؟`}),
 oP:h=>({en:`Which one does not belong in this ${h} food chain?`,uz:`Qaysi biri bu «${h}» oziq zanjiriga tegishli emas?`,ru:`Кто лишний в этой пищевой цепи (${h})?`,ar:`ما الذي لا ينتمي إلى هذه السلسلة الغذائية (${h})؟`}),
 oNo:(x,h)=>({en:`${x} does live here. Look for the one that does not live in the ${h}.`,uz:`${x} shu yerda yashaydi. «${h}»da yashamaydiganini toping.`,ru:`${x} здесь живёт. Найди того, кто не живёт здесь (${h}).`,ar:`${x} يعيش هنا. ابحث عمّا لا يعيش في ${h}.`}),
 oYes:(x,h)=>({en:`Right! ${x} does not live in the ${h}.`,uz:`Toʻgʻri! ${x} «${h}»da yashamaydi.`,ru:`Верно! ${x} не живёт здесь (${h}).`,ar:`صحيح! ${x} لا يعيش في ${h}.`}),
 rP:{en:'Tap a card, then tap its role. Then press Submit.',uz:'Kartani bosing, soʻng uning rolini bosing. Keyin «Javob berish»ni bosing.',ru:'Нажми на карточку, затем на её роль. Потом нажми «Ответить».',ar:'اضغط على البطاقة، ثم على دورها، ثم اضغط «أرسل».'},
 rAll:{en:'Give every card a role first.',uz:'Avval har bir kartaga rol bering.',ru:'Сначала назначь роль каждой карточке.',ar:'أعطِ كل بطاقة دورًا أولًا.'},
 rOk:(ok,n)=>({en:`${ok} of ${n} roles are right. Change the red ones.`,uz:`${n} tadan ${ok} tasi toʻgʻri. Qizillarini oʻzgartiring.`,ru:`${ok} из ${n} ролей верны. Измени красные.`,ar:`${ok} من ${n} أدوار صحيحة. غيّر الحمراء.`}),
 rWin:{en:'You know every role in the chain!',uz:'Zanjirdagi har bir rolni bilasiz!',ru:'Ты знаешь все роли в цепи!',ar:'أنت تعرف كل الأدوار في السلسلة!'},
 consumer:{en:'Consumer',uz:'Isteʼmolchi',ru:'Консумент',ar:'مستهلك'},
 rTip:{en:'Producers make food from sunlight. Consumers eat other living things. Decomposers break down dead things.',uz:'Ishlab chiqaruvchilar quyosh nuridan oziq yaratadi. Isteʼmolchilar boshqa jonzotlarni yeydi. Parchalovchilar oʻlik narsalarni parchalaydi.',ru:'Продуценты создают пищу из солнечного света. Консументы едят других. Редуценты разлагают мёртвое.',ar:'المنتِجات تصنع الغذاء من ضوء الشمس، والمستهلكات تأكل كائنات أخرى، والمحلّلات تحلّل الكائنات الميتة.'},
 wIf:(x,y)=>({en:`If all the ${x} disappeared, what would happen to the number of ${y}?`,uz:`Agar barcha ${x} yoʻqolsa, ${y} soni nima boʻladi?`,ru:`Если исчезнут все (${x}), что будет с числом (${y})?`,ar:`إذا اختفى كل ${x}، ماذا يحدث لعدد ${y}؟`}),
 wEats:x=>({en:`Look at the web. Which one eats the ${x}?`,uz:`Toʻrga qarang. ${x}ni qaysi biri yeydi?`,ru:`Посмотри на сеть. Кто ест: ${x}?`,ar:`انظر إلى الشبكة. من يأكل ${x}؟`}),
 more:{en:'More',uz:'Koʻpayadi',ru:'Станет больше',ar:'يزداد'},fewer:{en:'Fewer',uz:'Kamayadi',ru:'Станет меньше',ar:'يقلّ'},same:{en:'About the same',uz:'Deyarli oʻzgarmaydi',ru:'Почти не изменится',ar:'يبقى تقريبًا كما هو'},
 wFew:y=>({en:`The ${y} would lose their only food in this web, so there would be fewer of them.`,uz:`${y} bu toʻrdagi yagona oziqidan ayriladi, shuning uchun ular kamayadi.`,ru:`${y} потеряют единственную пищу в этой сети, поэтому их станет меньше.`,ar:`سيفقد ${y} غذاءهم الوحيد في هذه الشبكة، فيقلّ عددهم.`}),
 wMore:y=>({en:`Nothing in this web would be eating the ${y}, so at first there would be more of them.`,uz:`Bu toʻrda ${y}ni hech kim yemaydi, shuning uchun avvaliga ular koʻpayadi.`,ru:`В этой сети никто не будет есть ${y}, поэтому сначала их станет больше.`,ar:`لن يأكل أحد في هذه الشبكة ${y}، فيزداد عددهم في البداية.`}),
 wIfH:y=>({en:`Not quite. Look at the arrows that touch the ${y}: what does it eat, and who eats it?`,uz:`Unchalik emas. ${y}ga tegib turgan strelkalarga qarang: u nimani yeydi va uni kim yeydi?`,ru:`Не совсем. Посмотри на стрелки у (${y}): что он ест и кто ест его?`,ar:`ليس تمامًا. انظر إلى الأسهم المتصلة بـ${y}: ماذا يأكل، ومن يأكله؟`}),
 wEatsH:x=>({en:`Not quite. Find the ${x} and follow the arrow that leaves it: it points to the one that eats it.`,uz:`Unchalik emas. ${x}ni toping va undan chiqadigan strelkaga ergashing: u uni yeydiganga koʻrsatadi.`,ru:`Не совсем. Найди (${x}) и иди по стрелке от него: она указывает на того, кто его ест.`,ar:`ليس تمامًا. جِد ${x} واتبع السهم الخارج منه: إنه يشير إلى من يأكله.`}),
 wWin:{en:'You can read a food web!',uz:'Oziq toʻrini oʻqiy olasiz!',ru:'Ты умеешь читать пищевую сеть!',ar:'أنت تستطيع قراءة الشبكة الغذائية!'},
 wCap:{en:'Arrows show who is eaten by whom: energy moves along each arrow.',uz:'Strelkalar kim kim tomonidan yeyilishini koʻrsatadi: energiya har bir strelka boʻylab oʻtadi.',ru:'Стрелки показывают, кого кто ест: энергия идёт по каждой стрелке.',ar:'تبيّن الأسهم من يُؤكل ومن يأكله: تنتقل الطاقة على كل سهم.'},
 fields:{en:'Fields and farms',uz:'Dala va fermalar',ru:'Поля и фермы',ar:'الحقول والمزارع'},
 eP:(v,x)=>({en:`The plants hold ${v} units of energy. Only about 1 part in 10 passes up to each next level. How much reaches the ${x}?`,uz:`Oʻsimliklarda ${v} birlik energiya bor. Har bir keyingi bosqichga taxminan 10 dan 1 qismi oʻtadi. ${x}ga qancha yetib boradi?`,ru:`В растениях ${v} единиц энергии. На каждый следующий уровень переходит лишь около 1/10. Сколько достанется (${x})?`,ar:`في النباتات ${v} وحدة طاقة. ينتقل نحو جزء واحد من عشرة فقط إلى كل مستوى تالٍ. كم يصل إلى ${x}؟`}),
 eTip:{en:'Each level uses most of its energy to live, move and keep warm — only about 10% is passed on. That is why there are fewer top predators.',uz:'Har bir bosqich energiyaning koʻp qismini yashash, harakat va isinish uchun sarflaydi — faqat 10% ga yaqini oʻtadi. Shuning uchun yirik yirtqichlar kam.',ru:'Каждый уровень тратит бо́льшую часть энергии на жизнь, движение и тепло — дальше переходит лишь около 10%. Поэтому высших хищников мало.',ar:'يستهلك كل مستوى معظم طاقته في العيش والحركة والدفء، ولا ينتقل إلا نحو 10%. لذلك تقلّ المفترسات في القمّة.'},
 eWin:{en:'You understand the energy pyramid!',uz:'Energiya piramidasini tushunasiz!',ru:'Ты понял пирамиду энергии!',ar:'لقد فهمت هرم الطاقة!'},units:{en:'units',uz:'birlik',ru:'ед.',ar:'وحدة'}};
const FC_DESC=[{en:'Who eats what? Put the plants and animals in order.',uz:'Kim nimani yeydi? Oʻsimlik va hayvonlarni tartiblang.',ru:'Кто кого ест? Расставь растения и животных по порядку.',ar:'من يأكل ماذا؟ رتّب النباتات والحيوانات.'},
 {en:'Build food chains with producers, consumers and decomposers, and see how energy passes from the Sun.',uz:'Ishlab chiqaruvchi, isteʼmolchi va parchalovchilardan oziq zanjirlarini tuzing — energiya Quyoshdan qanday oʻtishini koʻring.',ru:'Собирай пищевые цепи из продуцентов, консументов и редуцентов и смотри, как энергия идёт от Солнца.',ar:'ابنِ سلاسل غذائية من منتِجات ومستهلكات ومحلّلات، وشاهد انتقال الطاقة من الشمس.'},
 {en:'Food chains, food webs and the energy pyramid.',uz:'Oziq zanjirlari, oziq toʻrlari va energiya piramidasi.',ru:'Пищевые цепи, пищевые сети и пирамида энергии.',ar:'السلاسل الغذائية والشبكات الغذائية وهرم الطاقة.'}];
const FC_BG={field:'#F3EBD3',savanna:'#F4E2C4',forest:'#E1EAD9',garden:'#F2E4E1',farm:'#F1E6D2',pond:'#DDEBEB',meadow:'#E6EED8',desert:'#F5E6C8'};
// Broad real-world diets: a wrong option in Missing link must never also be a true answer (e.g. a wolf also eats rabbits).
const FC_DIET={rabbit:'grass leaves flowers corn seeds shrubs',sheep:'grass leaves flowers corn seeds shrubs',zebra:'grass leaves',deer:'grass leaves flowers corn seeds shrubs',giraffe:'leaves flowers shrubs',cow:'grass corn leaves seeds shrubs',horse:'grass corn leaves seeds shrubs',camel:'shrubs leaves grass seeds',elephant:'grass leaves shrubs flowers',
 hen:'corn seeds grass bee flowers leaves',duck:'algae seeds smallfish tadpole corn grass leaves',bird:'seeds corn bee flowers',bee:'flowers',beeeater:'bee',falcon:'bird beeeater duck hen rabbit',eagle:'rabbit bird beeeater duck hen smallfish bigfish',
 fox:'rabbit hen duck bird beeeater smallfish tadpole bee',wolf:'rabbit sheep deer hen duck bird fox',lion:'zebra giraffe cow sheep horse camel deer rabbit',bear:'smallfish bigfish bee deer sheep rabbit corn seeds flowers grass leaves',smallfish:'algae tadpole',bigfish:'smallfish tadpole',tadpole:'algae'};
const fcEats=(a,b)=>!!(FC_DIET[a]&&FC_DIET[a].split(' ').includes(b));
const FC_ST={};
const fcHabKey=c=>Object.keys(FC_HAB).find(k=>FC_HAB[k]===c.hab)||'field';
const fcAll=()=>{const m=new Map();[0,1,2,3].forEach(b=>(FOOD_CHAINS[b]||[]).forEach(c=>{if(!m.has(c.id))m.set(c.id,c)}));return [...m.values()]};

G('foodchain',{title:'Food Chain',subj:'Science',desc:'Build food chains and see who eats what.',run(ctx){
 ordCss();css('fccss',`.fcs{border-radius:20px;padding:10px 8px 14px;background:color-mix(in srgb,var(--hb,#F3EBD3) 55%,var(--card))}.fcs .oi2,.fcs .oopt{background:var(--card)}
 .fcw{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;margin:12px auto;max-width:680px}.fcw>i{font-style:normal;color:var(--brass);font-size:22px;font-weight:900}.fcn{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:72px;max-width:120px;padding:6px;border-radius:14px;background:var(--card);border:2px solid var(--line);font-weight:800;font-size:14px;text-align:center}
 .fcn .opic,.fcn .em{width:48px;height:48px;font-size:36px;line-height:48px}.fcn small{color:var(--mut);font-size:11px;font-weight:700}.fcn.gap{border-style:dashed;border-color:var(--brass);min-height:84px;justify-content:center;font-size:30px;color:var(--brass)}.fcn.sel{border-color:var(--brass);box-shadow:0 0 0 3px color-mix(in srgb,var(--brass) 30%,transparent)}.fcn.ok{border-color:var(--ok);background:var(--okbg)}.fcn.no{border-color:var(--bad);background:var(--badbg)}
 button.fcn{cursor:pointer}.fcn .rtag{margin-top:2px;padding:2px 8px;border-radius:10px;background:var(--soft);font-size:12px;min-height:20px}
 .fcroles{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0}.fcroles .chip{max-width:none}
 .fweb{position:relative;width:100%;max-width:520px;margin:8px auto}.fweb svg{position:absolute;inset:0;width:100%;height:100%}.fweb .wn{position:absolute;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;font-size:11px;font-weight:800;text-align:center;width:84px;line-height:1.1}
 .fweb .wn .opic,.fweb .wn .em{width:40px;height:40px;font-size:30px;line-height:40px;background:var(--card);border-radius:50%;border:2px solid var(--line)}
 .fpyr{display:flex;flex-direction:column-reverse;align-items:center;gap:4px;margin:10px auto;max-width:520px}.fpyr div{display:flex;align-items:center;justify-content:center;gap:8px;min-height:44px;border-radius:10px;background:var(--card);border:2px solid var(--line);font-weight:800;font-size:14px;padding:4px 8px}.fpyr div .opic,.fpyr div .em{width:30px;height:30px;font-size:24px;line-height:30px}.fpyr b{color:var(--brass)}.fpyr .q b{color:var(--bad)}
 .fcfact{max-width:620px;margin:10px auto 0;padding:10px 12px;border-radius:14px;background:var(--soft);font-size:15px;text-align:center}`);
 const lang=curLang(),pre=!!ctx.pre,L=Math.max(0,Math.min(3,ctx.L|0)),speakOn=pre||L<=1,big=pre||(L===0&&tier(ctx,3)===0);
 const st=FC_ST[ctx.p.id]=FC_ST[ctx.p.id]||{seen:[],mode:'mix',k:0,wins:0};
 const nm=x=>{const k=x.k||x;return (FC_N[k]&&(FC_N[k][lang]||FC_N[k].en))||x.t||k};
 const icon=x=>x.p?oPic(x.p):x.k==='decomp'?'<span class="em" aria-hidden="true">🍂</span>':'';
 const roleTxt=r=>L4(FC_ROLE[r]||{});
 const modeList=()=>L===0?['build','missing',...(ctx.lvl>=11?['odd']:[])]:L===1?['build','missing','odd','roles']:['build','roles','web','energy'];
 if(st.mode!=='mix'&&!modeList().includes(st.mode))st.mode='mix';
 const chips=()=>pickModes([{id:'mix',n:FCX.mix,d:FCX.dmix},...modeList().map(id=>({id,n:FCX[id],d:FCX['d'+id]}))],st.mode);
 // Pool by band and level: short chains first; the top third of levels adds the next band's chains. No repeats until the pool is used up.
 const pool=()=>{const t=tier(ctx,3);let p=[...FOOD_CHAINS[L]];
  if(L===0)p=t===0?p.filter(c=>c.items.length===3):t===1?p:p.concat(FOOD_CHAINS[1].filter(c=>c.items.length<=4));
  else if(L===1)p=t===0?p.filter(c=>c.items.length<=4):t===2?p.concat(FOOD_CHAINS[2].slice(0,3)):p;
  else if(L===2&&t===2)p=p.concat(FOOD_CHAINS[3]);
  const m=new Map();p.forEach(c=>m.set(c.id,c));return [...m.values()]};
 const nextChain=(f)=>{let p=pool().filter(f||(()=>true));if(!p.length)p=pool();let fresh=p.filter(c=>!st.seen.includes(c.id));if(!fresh.length){st.seen=st.seen.filter(id=>!p.some(c=>c.id===id));fresh=p}const c=pick(fresh);st.seen.push(c.id);return c};
 const frame=(c,prompt,body)=>{const h=c?fcHabKey(c):null;ctx.el.innerHTML=`${chips()}<div class="fcs" style="--hb:${FC_BG[h]||'#EFE8D9'}">${c?`<p class="oset"${langAttr()}>${esc(L4(c.hab))}</p>`:''}<div class="ohead"><p class="prompt"${langAttr()}>${esc(prompt)}</p>${speakOn?sayBtn(prompt,lang,L4(OX.listen)):''}</div>${body}</div>`;
  $$('[data-mode]',ctx.el).forEach(b=>b.onclick=()=>{st.mode=b.dataset.mode;sfx('tap');round()});ctx.say(prompt)};
 const chainRow=(items,o={})=>`<div class="fcw">${items.map((x,i)=>`${i?'<i aria-hidden="true">→</i>':''}${o.gap===i?'<div class="fcn gap">?</div>':`<div class="fcn">${icon(x)}<span${langAttr()}>${esc(nm(x))}</span>${o.roles&&x.r?`<small${langAttr()}>${esc(roleTxt(x.r))}</small>`:''}</div>`}`).join('')}</div>`;
 const reveal=c=>{const hasD=c.items.some(x=>x.k==='decomp');st.wins++;
  return chainRow(c.items,{roles:L>=1})+`<p class="hint" style="text-align:center"${langAttr()}>${esc(L4(L===0?FCX.cap0:ORDER_CAPTIONS.chain))}</p>${hasD?`<p class="hint" style="text-align:center"${langAttr()}>${esc(L4(FCX.capD))}</p>`:''}${L>=1&&st.wins%3===1?`<div class="fcfact"${langAttr()}>${esc(L4(FCX.jahiz))}</div>`:''}`};
 const winMsg=()=>L4(L===0?FCX.win0:FCX.win1);
 const round=()=>{const ms=modeList();let m=st.mode;if(m==='mix'){m=pre&&st.k===0?'missing':ms[st.k%ms.length];st.k++}({build,missing,odd,roles,web,energy}[m]||build)()};

 // ---- Build the chain: Sun pinned first (not scored); "who eats whom" hint on a wrong check ----
 function build(){const c=nextChain(),sun=c.items[0],rest=c.items.slice(1);let cur;do{cur=shuffle(rest)}while(cur.every((x,i)=>x===rest[i]));let checks=0;
  const prompt=L4(L===0?FCX.p0:FCX.p1);
  frame(c,prompt,`<p class="hint" style="text-align:center"${langAttr()}>${esc(L4(big?OX.tap:OX.drag))}</p><div data-list></div><div class="orow${big?' obig':''}" data-ck><button class="btn pri" id="ck">${esc(L4(OX.checkOrder))}</button></div><div class="fb" id="fb" style="text-align:center"></div><div data-rev></div>`);
  const lab=(x,fixed)=>`${icon(x)}<span class="t"${langAttr()}>${esc(nm(x))}${fixed?`<small class="rl">${esc(L===0?L4(FCX.sun0):roleTxt('source'))}</small>`:''}</span>${speakOn?sayBtn(nm(x),lang,''):''}`;
  const ui=ordUI($('[data-list]',ctx.el),{items:cur,fixed:sun,big,lab,onTap:x=>{if(speakOn)oSay(nm(x),lang)},onChange:()=>{const f=$('#fb');if(f){f.textContent='';f.className='fb'}}});
  $('#ck').onclick=()=>{checks++;const mk=cur.map((x,i)=>x.k===rest[i].k),fb=$('#fb');
   if(mk.every(Boolean)){ui.mark(mk);ui.finish();$('[data-ck]',ctx.el).remove();sfx('good');$('[data-rev]',ctx.el).innerHTML=reveal(c);setTimeout(()=>ctx.win(winMsg(),checks===1,round,'ecosystems'),1500);return}
   ui.mark(mk);const i=mk.findIndex(v=>!v),a=i===0?sun:rest[i-1],b=rest[i];const hint=a.k==='sun'&&L===0?L4(FCX.sunHint0):fcHint(a,b,lang);
   const msg=L4(OX.nOk(mk.filter(Boolean).length,mk.length))+' '+hint;fb.className='fb bad';fb.textContent=msg;ctx.say(hint);if(!ctx.gentle&&!pre)sfx('bad')}}

 // ---- Missing link: one blank, pick from pictures (tap = hear + select, Submit = check) ----
 function missing(){const c=nextChain(),its=c.items,idxs=its.map((x,i)=>i).filter(i=>i>0&&its[i].k!=='decomp');const gi=pick(idxs),ans=its[gi];
  const all=fcAll().flatMap(ch=>ch.items),inChain=new Set(its.map(x=>x.k)),isPlant=ans.r==='producer',seen=new Set();
  const prev=its[gi-1],nxt=its[gi+1]&&its[gi+1].k!=='decomp'?its[gi+1]:null;
  const fits=x=>isPlant?(nxt&&fcEats(nxt.k,x.k)):(fcEats(x.k,prev.k)||(nxt&&fcEats(nxt.k,x.k)));
  const ok1=x=>!inChain.has(x.k)&&x.k!=='sun'&&x.k!=='decomp'&&!seen.has(x.k)&&seen.add(x.k),same=shuffle(all.filter(x=>(isPlant?x.r==='producer':x.r!=='producer')&&!fits(x)&&ok1(x))),other=shuffle(all.filter(x=>(isPlant?x.r!=='producer':x.r==='producer')&&ok1(x)));
  // level 1–10: the wrong options are the other kind (plant vs animal); from level 11 they are the same kind, chosen so none is also a true answer
  const nd=tier(ctx,3)===2?3:2,cands=(tier(ctx,3)===0||pre?other:same.concat(other)).slice(0,nd),opts=shuffle([ans,...cands]),r=opts.indexOf(ans);let tries=0;
  frame(c,L4(FCX.mP),`${chainRow(its,{gap:gi})}<div data-q></div>`);
  oChoice($('[data-q]',ctx.el),{big,r,opts:opts.map(x=>({h:`${icon(x)}<span${langAttr()}>${esc(nm(x))}</span>`,say:speakOn?nm(x):null,lang})),
   onRight:first=>{const f=$('[data-fb]',ctx.el);f.className='fb good';f.innerHTML=reveal(c);setTimeout(()=>ctx.win(winMsg(),first,round,'ecosystems'),1300)},
   onWrong:(s,fb)=>{tries++;const t=isPlant?L4(FCX.mPlant):L4(FCX.mWho(nm(its[gi-1])));fb.className='fb bad';fb.textContent=t;ctx.say(t);if(!ctx.gentle&&!pre)sfx('bad')}})}

 // ---- Odd one out: an animal from a very different habitat got in (water ↔ land/savanna only, so the answer is clear) ----
 function odd(){const c=nextChain(),h=fcHabKey(c),hab=L4(c.hab).toLowerCase(),ks=new Set(c.items.map(x=>x.k));
  const pool2=(h==='pond'?['zebra','giraffe','lion']:['smallfish','bigfish']).filter(k=>!ks.has(k)),ik=pick(pool2),intr=fcAll().flatMap(ch=>ch.items).find(x=>x.k===ik);
  const opts=shuffle([...c.items.filter(x=>x.k!=='sun'&&x.k!=='decomp'),intr]),r=opts.indexOf(intr);
  frame(c,L4(FCX.oP(hab)),`<div data-q></div>`);
  oChoice($('[data-q]',ctx.el),{big,r,opts:opts.map(x=>({h:`${icon(x)}<span${langAttr()}>${esc(nm(x))}</span>`,say:speakOn?nm(x):null,lang})),
   onRight:first=>{const f=$('[data-fb]',ctx.el);f.className='fb good';f.innerHTML=`${esc(L4(FCX.oYes(nm(intr),hab)))}${reveal(c)}`;setTimeout(()=>ctx.win(winMsg(),first,round,'ecosystems'),1500)},
   onWrong:(s,fb)=>{const t=L4(FCX.oNo(nm(opts[s]),hab));fb.className='fb bad';fb.textContent=t;ctx.say(t);if(!ctx.gentle&&!pre)sfx('bad')}})}

 // ---- Who am I? Tag each card with its role (band 1: producer/consumer/decomposer; band 2+: herbivore/omnivore/carnivore too) ----
 function roles(){const c=nextChain(L>=2?(ch=>ch.items.length>=4):null),its=c.items.filter(x=>x.k!=='sun');
  const keys=L===1?['producer','consumer','decomposer']:['producer','herbivore','omnivore','carnivore','decomposer'];
  const want=x=>x.r==='producer'||x.r==='decomposer'?x.r:L===1?'consumer':x.r==='top'?'carnivore':x.r;
  const rName=k=>k==='consumer'?L4(FCX.consumer):roleTxt(k);const got=its.map(()=>null);let sel=0,marks=null,checks=0;
  const draw=()=>{frame(c,L4(FCX.rP),`<div class="fcw"><div class="fcn">${icon(c.items[0])}<span${langAttr()}>${esc(nm(c.items[0]))}</span><small${langAttr()}>${esc(roleTxt('source'))}</small></div>${its.map((x,i)=>`<i aria-hidden="true">→</i><button class="fcn${sel===i?' sel':''}${marks?marks[i]?' ok':' no':''}" data-c="${i}">${icon(x)}<span${langAttr()}>${esc(nm(x))}</span><span class="rtag"${langAttr()}>${got[i]?esc(rName(got[i])):'?'}</span></button>`).join('')}</div>
   <div class="fcroles">${keys.map(k=>`<button class="chip" data-r="${k}"${langAttr()}>${esc(rName(k))}</button>`).join('')}</div><p class="hint" style="text-align:center"${langAttr()}>${esc(L4(FCX.rTip))}</p><div class="orow"><button class="btn pri" id="ck">${esc(L4(OX.submit))}</button></div><div class="fb" id="fb" style="text-align:center"></div>`);
   $$('[data-c]',ctx.el).forEach(b=>b.onclick=()=>{sel=+b.dataset.c;if(speakOn)oSay(nm(its[sel]),lang);sfx('tap');draw()});
   $$('[data-r]',ctx.el).forEach(b=>b.onclick=()=>{if(sel<0)return;got[sel]=b.dataset.r;if(marks)marks[sel]=null;if(speakOn)oSay(rName(b.dataset.r),lang);sfx('tap');const nx=got.findIndex(g=>!g);sel=nx;draw()});
   $('#ck').onclick=()=>{const fb=$('#fb');if(got.some(g=>!g)){fb.className='fb';fb.textContent=L4(FCX.rAll);return}checks++;marks=its.map((x,i)=>got[i]===want(x));const ok=marks.filter(Boolean).length;sel=-1;draw();
    if(ok===its.length){$('#ck').disabled=true;sfx('good');setTimeout(()=>ctx.win(L4(FCX.rWin),checks===1,round,'ecosystems'),1000)}else{const f=$('#fb');f.className='fb bad';f.textContent=L4(FCX.rOk(ok,its.length));if(!ctx.gentle)sfx('bad')}}};
  draw()}

 // ---- Food web (band 2+): a small web from several chains in one habitat; "what if?" and "who eats?" questions ----
 function web(){const WEBS=[{h:['pond'],n:FC_HAB.pond},{h:['savanna'],n:FC_HAB.savanna},{h:['field','farm'],n:FCX.fields}];const w=WEBS[st.k%WEBS.length];
  const chs=fcAll().filter(c=>w.h.includes(fcHabKey(c))),E=new Set(),N=new Map(),lvl={};
  chs.forEach(c=>{const liv=c.items.filter(x=>x.k!=='sun'&&x.k!=='decomp');liv.forEach((x,i)=>{N.set(x.k,x);lvl[x.k]=Math.max(lvl[x.k]||0,i);if(i)E.add(liv[i-1].k+'>'+x.k)})});
  const edges=[...E].map(e=>e.split('>')),prey=k=>edges.filter(e=>e[1]===k).map(e=>e[0]),preds=k=>edges.filter(e=>e[0]===k).map(e=>e[1]);
  const rows=Math.max(...Object.values(lvl))+1,W=360,RH=86,H=rows*RH,pos={};
  for(let r=0;r<rows;r++){const ks=[...N.keys()].filter(k=>lvl[k]===r);ks.forEach((k,i)=>pos[k]={x:Math.round(W*(i+1)/(ks.length+1)),y:Math.round(H-RH/2-r*RH)})}
  const svg=`<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><marker id="fcar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--brass)"/></marker></defs>${edges.map(([a,b])=>{const A=pos[a],B=pos[b],dx=B.x-A.x,dy=B.y-A.y,d=Math.hypot(dx,dy)||1,s=24;return `<line x1="${A.x+dx/d*s}" y1="${A.y+dy/d*s}" x2="${B.x-dx/d*(s+2)}" y2="${B.y-dy/d*(s+2)}" stroke="var(--brass)" stroke-width="2.5" marker-end="url(#fcar)"/>`}).join('')}</svg>`;
  const nodes=[...N.values()].map(x=>`<div class="wn" style="left:${(pos[x.k].x/W*100).toFixed(2)}%;top:${(pos[x.k].y/H*100).toFixed(2)}%">${icon(x)}<span${langAttr()}>${esc(nm(x))}</span></div>`).join('');
  const qs=[];N.forEach((x,k)=>{const p=prey(k),q=preds(k);if(p.length===1)qs.push({t:'if',gone:p[0],ask:k,ans:'fewer'});if(q.length===1&&lvl[k]>0)qs.push({t:'if',gone:q[0],ask:k,ans:'more'});if(q.length)qs.push({t:'eats',x:k})});
  const Q=pick(qs.filter(q=>q.t===(st.k%2?'eats':'if')))||pick(qs);let prompt,opts,r,why='';
  if(Q.t==='if'){prompt=L4(FCX.wIf(nm(Q.gone),nm(Q.ask)));const ks=['more','fewer','same'];opts=ks.map(k=>({h:`<span${langAttr()}>${esc(L4(FCX[k]))}</span>`,say:speakOn?L4(FCX[k]):null,lang}));r=ks.indexOf(Q.ans);why=L4(Q.ans==='fewer'?FCX.wFew(nm(Q.ask)):FCX.wMore(nm(Q.ask)))}
  else{prompt=L4(FCX.wEats(nm(Q.x)));const yes=pick(preds(Q.x)),no=shuffle([...N.keys()].filter(k=>k!==Q.x&&!preds(Q.x).includes(k))).slice(0,2);const os=shuffle([yes,...no]);opts=os.map(k=>({h:`${icon(N.get(k))}<span${langAttr()}>${esc(nm(k))}</span>`,say:speakOn?nm(k):null,lang}));r=os.indexOf(yes)}
  ctx.el.innerHTML='';frame(null,prompt,`<p class="oset"${langAttr()}>${esc(L4(w.n))}</p><div class="fweb" style="aspect-ratio:${W}/${H}">${svg}${nodes}</div><p class="hint" style="text-align:center"${langAttr()}>${esc(L4(FCX.wCap))}</p><div data-q></div>`);
  oChoice($('[data-q]',ctx.el),{r,opts,onRight:first=>{const f=$('[data-fb]',ctx.el);f.className='fb good';f.textContent=why||L4(OX.cont);setTimeout(()=>ctx.win(L4(FCX.wWin),first,round,'ecosystems'),why?2200:900)},
   onWrong:(s,fb)=>{fb.className='fb bad';fb.textContent=L4(Q.t==='if'?FCX.wIfH(nm(Q.ask)):FCX.wEatsH(nm(Q.x)));if(!ctx.gentle)sfx('bad')}})}

 // ---- Energy pyramid (band 2+): the 10% rule ----
 function energy(){const c=nextChain(ch=>ch.items.filter(x=>x.k!=='sun'&&x.k!=='decomp').length>=3),liv=c.items.filter(x=>x.k!=='sun'&&x.k!=='decomp'),t=tier(ctx,3);
  const vals=liv.map((x,i)=>10000/Math.pow(10,i)),qi=Math.min(liv.length-1,[1,2,liv.length-1][t]),v=vals[qi];const fmt=n=>n>=1?Math.round(n).toLocaleString(lang==='ar'?'ar':lang==='ru'?'ru':'en'):String(n);
  const os=shuffle([...new Set([v,v*10,v/10,v*100].filter(n=>n>=1&&n<=100000))].slice(0,4)),r=os.indexOf(v);
  const pyr=`<div class="fpyr">${liv.map((x,i)=>`<div class="${i===qi?'q':''}" style="width:${Math.max(34,100-i*18)}%">${icon(x)}<span${langAttr()}>${esc(nm(x))}</span> · <b>${i===qi?'?':fmt(vals[i])+' '+esc(L4(FCX.units))}</b></div>`).join('')}</div>`;
  frame(c,L4(FCX.eP(fmt(10000),nm(liv[qi]))),`${pyr}<div data-q></div>`);
  oChoice($('[data-q]',ctx.el),{r,opts:os.map(n=>({h:`<b>${fmt(n)}</b>`,say:null})),onRight:first=>{const f=$('[data-fb]',ctx.el);f.className='fb good';f.textContent=L4(FCX.eTip);setTimeout(()=>ctx.win(L4(FCX.eWin),first,round,'ecosystems'),2200)},
   onWrong:(s,fb)=>{fb.className='fb bad';fb.textContent=L4(OX.again)+' '+L4(FCX.eTip);if(!ctx.gentle)sfx('bad')}})}

 round()}});
try{Object.defineProperty(ACT.foodchain,'desc',{configurable:true,enumerable:true,get(){let p=null;try{p=P()}catch(e){}return p?L4(FC_DESC[Math.min(2,bandOf(p.grade))]):'Build food chains and see who eats what.'}})}catch(e){}
