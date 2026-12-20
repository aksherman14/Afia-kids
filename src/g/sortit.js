// Sort It! — classification for ages 2–6: two/three baskets by one rule, odd one out, then a two-circle Venn.
// Owner fix: 2–3 food / not food and big / small only; 4–5 colours and kinds; Venn from 5. Drinks and salt are not "food" items; every
// picture fits exactly one basket (near kinds such as fruit/food are never asked together). Tap a basket to hear its name.
// Stickers only (closed-eye animals via pic()); no Quran/Kaaba/masjid/tasbih/rug stickers; no buzzer (wrong items slide back).
const sortit_W=(en,uz,ru,ar)=>({en,uz,ru,ar});
// [emoji, kind, colour or '' (= not used for colour rules), name]
const sortit_ITEMS=[
 ['🍎','fruit','red',sortit_W('apple','olma','яблоко','تفاحة')],['🍌','fruit','yellow',sortit_W('banana','banan','банан','موزة')],['🍇','fruit','',sortit_W('grapes','uzum','виноград','عنب')],
 ['🍊','fruit','orange',sortit_W('orange','apelsin','апельсин','برتقالة')],['🍋','fruit','yellow',sortit_W('lemon','limon','лимон','ليمونة')],['🍉','fruit','',sortit_W('watermelon','tarvuz','арбуз','بطيخة')],['🌴','fruit','brown',sortit_W('dates','xurmo','финики','تمر')],
 ['🐱','animal','',sortit_W('cat','mushuk','кошка','قطة')],['🐶','animal','',sortit_W('dog','kuchukcha','собака','كلب')],['🐇','animal','white',sortit_W('rabbit','quyon','кролик','أرنب')],
 ['🐴','animal','brown',sortit_W('horse','ot','лошадь','حصان')],['🐑','animal','white',sortit_W('sheep','qoʻy','овца','خروف')],['🐄','animal','',sortit_W('cow','sigir','корова','بقرة')],
 ['🐔','animal','',sortit_W('hen','tovuq','курица','دجاجة')],['🦆','animal','',sortit_W('duck','oʻrdak','утка','بطة')],['🦁','animal','',sortit_W('lion','sher','лев','أسد')],
 ['🐒','animal','brown',sortit_W('monkey','maymun','обезьяна','قرد')],['🦓','animal','',sortit_W('zebra','zebra','зебра','حمار وحشي')],['🐘','animal','',sortit_W('elephant','fil','слон','فيل')],
 ['🦒','animal','',sortit_W('giraffe','jirafa','жираф','زرافة')],['🐻','animal','brown',sortit_W('bear','ayiq','медведь','دب')],['🦊','animal','orange',sortit_W('fox','tulki','лиса','ثعلب')],
 ['🦌','animal','brown',sortit_W('deer','bugʻu','олень','أيل')],['🐫','animal','',sortit_W('camel','tuya','верблюд','جمل')],['🐟','animal','',sortit_W('fish','baliq','рыба','سمكة')],
 ['🐦','animal','',sortit_W('bird','qush','птица','عصفور')],['🐝','animal','yellow',sortit_W('bee','ari','пчела','نحلة')],['🐤','animal','yellow',sortit_W('chick','joʻja','цыплёнок','كتكوت')],['🐸','animal','green',sortit_W('frog','qurbaqa','лягушка','ضفدع')],
 ['🍞','food','',sortit_W('bread','non','лепёшка','خبز')],['🧀','food','yellow',sortit_W('cheese','pishloq','сыр','جبن')],['🥚','food','',sortit_W('egg','tuxum','яйцо','بيضة')],
 ['🍦','food','',sortit_W('ice cream','muzqaymoq','мороженое','بوظة')],['🥛','drink','white',sortit_W('milk','sut','молоко','حليب')],['🎂','food','',sortit_W('cake','tort','торт','كعكة')],
 ['🌽','food','yellow',sortit_W('corn','makkajoʻxori','кукуруза','ذرة')],['🍯','food','',sortit_W('honey','asal','мёд','عسل')],['🍵','drink','',sortit_W('tea','choy','чай','شاي')],
 ['⚽','toy','',sortit_W('ball','toʻp','мяч','كرة')],['🪁','toy','',sortit_W('kite','varrak','воздушный змей','طائرة ورقية')],['🪀','toy','green',sortit_W('yo-yo','yo-yo','йо-йо','يويو')],['🎈','toy','red',sortit_W('balloon','shar','шарик','بالون')],
 ['🚐','go','white',sortit_W('van','furgon','фургон','حافلة صغيرة')],['🚆','go','',sortit_W('train','poyezd','поезд','قطار')],['✈','go','white',sortit_W('plane','samolyot','самолёт','طائرة')],
 ['🌳','plant','green',sortit_W('tree','daraxt','дерево','شجرة')],['🌲','plant','green',sortit_W('fir tree','archa','ёлка','شجرة صنوبر')],['🌸','plant','',sortit_W('flower','gul','цветок','زهرة')],['🌹','plant','red',sortit_W('rose','atirgul','роза','وردة')],
 ['🏠','thing','',sortit_W('house','uy','дом','بيت')],['🚪','thing','brown',sortit_W('door','eshik','дверь','باب')],['🧱','thing','red',sortit_W('brick','gʻisht','кирпич','طوبة')],
 ['📖','thing','green',sortit_W('book','kitob','книга','كتاب')],['✏','thing','yellow',sortit_W('pencil','qalam','карандаш','قلم')],['☂','thing','',sortit_W('umbrella','soyabon','зонт','مظلة')],
 ['📦','thing','brown',sortit_W('box','quti','коробка','صندوق')],['🎁','thing','green',sortit_W('gift','sovgʻa','подарок','هدية')],['✉','thing','',sortit_W('envelope','konvert','конверт','ظرف')],
 ['🍴','thing','',sortit_W('fork','vilka','вилка','شوكة')],['👛','thing','green',sortit_W('purse','hamyon','кошелёк','محفظة')],['👑','thing','yellow',sortit_W('crown','toj','корона','تاج')],
 ['🚩','thing','red',sortit_W('flag','bayroq','флажок','علم')],['🏮','thing','',sortit_W('lantern','fonus','фонарь','فانوس')],['⭐','thing','yellow',sortit_W('star','yulduz','звезда','نجمة')],['☁','thing','white',sortit_W('cloud','bulut','облако','غيمة')]];
// groups: acc = "put the X …" form, nom = label / list form, gen = "for X" form, pred = "all the others are X"
const sortit_G={
 fruit:{acc:sortit_W('fruit','mevalarni','фрукты','الفواكه'),nom:sortit_W('fruit','mevalar','фрукты','الفواكه'),gen:sortit_W('fruit','mevalar','фруктов','للفواكه'),pred:sortit_W('fruit','meva','фрукты','فواكه')},
 animal:{acc:sortit_W('animals','hayvonlarni','животных','الحيوانات'),nom:sortit_W('animals','hayvonlar','животные','الحيوانات'),gen:sortit_W('animals','hayvonlar','животных','للحيوانات'),pred:sortit_W('animals','hayvon','животные','حيوانات')},
 food:{acc:sortit_W('food','taomlarni','еду','الأطعمة'),nom:sortit_W('food','taomlar','еда','الأطعمة'),gen:sortit_W('food','taomlar','еды','للأطعمة'),pred:sortit_W('food','taom','еда','أطعمة')},
 toy:{acc:sortit_W('toys','oʻyinchoqlarni','игрушки','الألعاب'),nom:sortit_W('toys','oʻyinchoqlar','игрушки','الألعاب'),gen:sortit_W('toys','oʻyinchoqlar','игрушек','للألعاب'),pred:sortit_W('toys','oʻyinchoq','игрушки','ألعاب')},
 go:{acc:sortit_W('things that go','transportni','транспорт','المركبات'),nom:sortit_W('things that go','transport','транспорт','المركبات'),gen:sortit_W('things that go','transport','транспорта','للمركبات'),pred:sortit_W('things that go','transport','транспорт','مركبات')},
 plant:{acc:sortit_W('plants','oʻsimliklarni','растения','النباتات'),nom:sortit_W('plants','oʻsimliklar','растения','النباتات'),gen:sortit_W('plants','oʻsimliklar','растений','للنباتات'),pred:sortit_W('plants','oʻsimlik','растения','نباتات')},
 eat:{acc:sortit_W('food','ovqatlarni','еду','الطعام'),nom:sortit_W('food','ovqat','еда','طعام'),gen:sortit_W('food','ovqat','еды','للطعام'),pred:sortit_W('food','ovqat','еда','طعام')},
 noteat:{acc:sortit_W('things we do not eat','yeyilmaydigan narsalarni','то, что не едят','ما لا يُؤكل'),nom:sortit_W('not food','ovqat emas','не еда','ليس طعامًا'),gen:sortit_W('things we do not eat','yeyilmaydigan narsalar','несъедобного','لما لا يُؤكل'),pred:sortit_W('not food','ovqat emas','не еда','ليس طعامًا')},
 big:{acc:sortit_W('big ones','kattalarini','большие','الكبيرة'),nom:sortit_W('big','katta','большие','كبير'),gen:sortit_W('big ones','kattalar','больших','للكبيرة'),pred:sortit_W('big','katta','большие','كبيرة'),sz:1},
 small:{acc:sortit_W('small ones','kichiklarini','маленькие','الصغيرة'),nom:sortit_W('small','kichik','маленькие','صغير'),gen:sortit_W('small ones','kichiklar','маленьких','للصغيرة'),pred:sortit_W('small','kichik','маленькие','صغيرة'),sz:0},
 red:{acc:sortit_W('red ones','qizillarni','красные','الحمراء'),nom:sortit_W('red','qizil','красные','حمراء'),gen:sortit_W('red things','qizillar','красных','للأشياء الحمراء'),pred:sortit_W('red','qizil','красные','حمراء'),hex:'#D8423A'},
 yellow:{acc:sortit_W('yellow ones','sariqlarni','жёлтые','الصفراء'),nom:sortit_W('yellow','sariq','жёлтые','صفراء'),gen:sortit_W('yellow things','sariqlar','жёлтых','للأشياء الصفراء'),pred:sortit_W('yellow','sariq','жёлтые','صفراء'),hex:'#F2C230'},
 green:{acc:sortit_W('green ones','yashillarni','зелёные','الخضراء'),nom:sortit_W('green','yashil','зелёные','خضراء'),gen:sortit_W('green things','yashillar','зелёных','للأشياء الخضراء'),pred:sortit_W('green','yashil','зелёные','خضراء'),hex:'#3F8A4A'},
 white:{acc:sortit_W('white ones','oqlarni','белые','البيضاء'),nom:sortit_W('white','oq','белые','بيضاء'),gen:sortit_W('white things','oqlar','белых','للأشياء البيضاء'),pred:sortit_W('white','oq','белые','بيضاء'),hex:'#FFFFFF'},
 brown:{acc:sortit_W('brown ones','jigarranglarni','коричневые','البنية'),nom:sortit_W('brown','jigarrang','коричневые','بنية'),gen:sortit_W('brown things','jigarranglar','коричневых','للأشياء البنية'),pred:sortit_W('brown','jigarrang','коричневые','بنية'),hex:'#8A5A32'}};
const sortit_NEAR={fruit:['food','plant','drink'],food:['fruit','plant','drink'],plant:['fruit','food'],toy:['go','thing'],go:['toy'],animal:[],thing:['toy'],drink:['food','fruit']};
// ages 2–3 (owner fix): only food / not food and big / small (the same picture drawn big or small)
const sortit_NOTFOOD=['⚽','🪁','🪀','🎈','📦','📖','✏','☂','🚪','👑','🎁'];
const sortit_SIZE=['🍎','⚽','🎈','⭐','🍊','🐱','🐟','📦','🌳','🏠','🍌','🎁','🐑','🌸'];

G('sortit',{title:'Sort It!',subj:'Logic',ages:[2,6],desc:'Sort stickers into baskets, find the odd one out, then fill a two-circle Venn diagram.',
 t4:{en:'Sort It!',uz:'Saralab qoʻy!',ru:'Разложи!',ar:'صنِّف!'},
 d4:{en:'Sort stickers into baskets, find the odd one out, then fill a two-circle Venn diagram.',uz:'Rasmlarni savatlarga saralang, ortiqchasini toping, keyin ikki doirali Venn diagrammasini toʻldiring.',ru:'Раскладывай картинки по корзинкам, находи лишнее, а потом заполняй круги Эйлера–Венна.',ar:'صنِّف الصور في السلال، وابحث عن المختلف، ثم املأ مخطط فِن بدائرتين.'},
 run(ctx){
 css('sortitcss',`.sxw{max-width:760px;margin:0 auto;text-align:center;user-select:none;-webkit-user-select:none}
 .sxmodes{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:0 0 8px}.sxmodes button{min-height:52px;display:inline-flex;align-items:center;gap:6px}.sxmodes button.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}.sxmodes svg{width:26px;height:26px}
 .sxq{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;margin:4px 0 10px}.sxq p{margin:0;font-weight:800;font-size:18px;line-height:1.35}
 .sxtray{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;min-height:92px;padding:8px;border-radius:18px;background:var(--soft);margin:0 auto 12px;max-width:640px}
 .sxi{width:84px;height:84px;border-radius:20px;background:var(--card);border:2px solid var(--line);display:grid;place-items:center;touch-action:none;cursor:grab;box-shadow:0 3px 0 var(--line);transition:transform .35s cubic-bezier(.3,1.4,.5,1);position:relative}
 .sxi .pic{width:66px;height:66px;pointer-events:none}.sxi.drag{transition:none;z-index:40;box-shadow:0 14px 28px rgb(0 0 0/.2);cursor:grabbing}.sxi.sel{border-color:var(--brass);box-shadow:0 0 0 4px color-mix(in srgb,var(--brass) 35%,transparent)}
 .sxi.wig{animation:sxw .5s}@keyframes sxw{25%{transform:rotate(-8deg)}75%{transform:rotate(8deg)}}
 .sxbs{display:grid;gap:10px;grid-template-columns:repeat(var(--n),1fr);max-width:680px;margin:0 auto}
 .sxb{min-height:170px;border-radius:22px;border:3px dashed var(--brass);background:var(--card);padding:8px;display:flex;flex-direction:column;align-items:center;gap:6px;cursor:pointer}
 .sxb.hot{background:color-mix(in srgb,var(--brass) 14%,var(--card));border-style:solid}.sxb h4{margin:0;display:flex;align-items:center;gap:6px;font-size:16px}
 .sxb h4 .pic{width:40px;height:40px}.sxsw{width:34px;height:34px;border-radius:50%;border:2px solid rgb(0 0 0/.25);display:inline-block}.sxin{display:flex;flex-wrap:wrap;gap:4px;justify-content:center}.sxin .pic{width:44px;height:44px}
 .sxi.zs .pic{width:28px;height:28px}.sxi.zb .pic{width:74px;height:74px}.sxsz{display:inline-grid;place-items:center;width:40px;height:40px}.sxsz.zs .pic{width:16px!important;height:16px!important}
 .sxno{position:relative;display:inline-block;width:40px;height:40px}.sxno .nosvg{position:absolute;inset:0;width:100%;height:100%;z-index:1;overflow:visible}
 .sxodd{display:grid;grid-template-columns:repeat(var(--n),minmax(0,150px));gap:14px;justify-content:center;margin:10px auto}
 .sxc{aspect-ratio:1;border-radius:24px;background:var(--card);border:3px solid var(--line);display:grid;place-items:center;box-shadow:0 4px 0 var(--line);min-width:84px}.sxc .pic{width:72%;height:72%;pointer-events:none}
 .sxc.ok{border-color:var(--ok);background:var(--okbg)}.sxc.no{animation:sxw .5s;opacity:.55}
 .sxv{position:relative;margin:0 auto;width:min(100%,560px);aspect-ratio:1.45;border-radius:22px;border:3px dashed var(--brass);background:var(--card);cursor:pointer}
 .sxv svg{position:absolute;inset:0;width:100%;height:100%}.sxv .lab{position:absolute;top:4px;display:flex;align-items:center;gap:4px;font-weight:800;font-size:14px;background:var(--card);padding:2px 6px;border-radius:10px}
 .sxv .lab .pic{width:34px;height:34px}.sxv .lab .sxsw{width:24px;height:24px}.sxv .pl{position:absolute;width:13%;aspect-ratio:1;transform:translate(-50%,-50%)}.sxv .pl .pic{width:100%;height:100%}
 .sxv .hint{position:absolute;bottom:4px;font-size:12px;color:var(--mut);font-weight:700}
 @media(max-width:520px){.sxmodes button span{display:none}.sxmodes button{min-width:56px;justify-content:center;padding:0 12px}.sxq p{font-size:16px}.sxi{width:74px;height:74px}.sxi .pic{width:58px;height:58px}.sxb{min-height:140px}.sxin .pic{width:38px;height:38px}.sxtray{gap:8px;min-height:84px}}`);
 const T={
  m_mix:sortit_W('Mix','Aralash','Микс','منوّع'),m_sort:sortit_W('Baskets','Savatlar','Корзинки','السلال'),m_odd:sortit_W('Odd one out','Ortiqchasi','Что лишнее','المختلف'),m_venn:sortit_W('Two circles','Ikki doira','Два круга','دائرتان'),
  s2:sortit_W('Two baskets: {a} and {b}. Put each picture in its basket.','Ikki savat: {a} va {b}. Har bir rasmni oʻz savatiga qoʻy.','Две корзинки: {a} и {b}. Положи каждую картинку в свою корзинку.','سلتان: {a} و{b}. ضع كل صورة في سلتها.'),
  s3:sortit_W('Put each one in the right basket: {a}, {b} or {c}.','Har birini toʻgʻri savatga qoʻy: {a}, {b} yoki {c}.','Положи каждую картинку в свою корзинку: {a}, {b} или {c}.','ضع كل واحد في السلة الصحيحة: {a} أو {b} أو {c}.'),
  how:sortit_W('Drag a picture to a basket, or tap the picture and then the basket.','Rasmni savatga sur yoki avval rasmni, keyin savatni bos.','Перетащи картинку в корзинку или нажми на картинку, а потом на корзинку.','اسحب الصورة إلى السلة، أو اضغط الصورة ثم السلة.'),
  howV:sortit_W('Drag a picture to its place, or tap the picture and then the place.','Rasmni oʻz joyiga sur yoki avval rasmni, keyin joyni bos.','Перетащи картинку на её место или нажми на картинку, а потом на место.','اسحب الصورة إلى مكانها، أو اضغط الصورة ثم المكان.'),
  odd:sortit_W('Which one does not belong? Tap it.','Qaysi biri ortiqcha? Uni bos.','Что здесь лишнее? Нажми на это.','أيّها لا ينتمي إلى المجموعة؟ اضغط عليه.'),
  oddWin:sortit_W('Yes! The others are all {g}.','Ha! Qolganlarining hammasi {g}.','Да! Все остальные — {g}.','نعم! كل البقية {g}.'),
  oddTry:sortit_W('Look again: three of them are alike.','Yana qara: uchtasi bir-biriga oʻxshaydi.','Посмотри ещё раз: три похожи друг на друга.','انظر مرة أخرى: ثلاثة منها متشابهة.'),
  oddTry2:sortit_W('Look again: the others are alike.','Yana qara: qolganlari bir-biriga oʻxshaydi.','Посмотри ещё раз: остальные похожи друг на друга.','انظر مرة أخرى: البقية متشابهة.'),
  venn:sortit_W('This circle is for {a}, that one for {b}. Both? Put it in the middle. Neither? Put it outside.','Bu doira {a} uchun, u doira {b} uchun. Ikkalasi hammi? Oʻrtaga qoʻy. Hech biri emasmi? Tashqariga.','Этот круг — для {a}, тот — для {b}. Подходит в оба? Клади в середину. Ни в один? Клади снаружи.','هذه الدائرة {a}، وتلك {b}. كلاهما؟ ضعه في الوسط. لا هذا ولا ذاك؟ ضعه في الخارج.'),
  out:sortit_W('neither','hech biri','ни то, ни другое','لا هذا ولا ذاك'),
  try:sortit_W('Try another basket.','Boshqa savatni sinab koʻr.','Попробуй другую корзинку.','جرّب سلة أخرى.'),tryV:sortit_W('Try another place.','Boshqa joyni sinab koʻr.','Попробуй другое место.','جرّب مكانًا آخر.'),
  done:sortit_W('All sorted!','Hammasi saralandi!','Всё разложено!','تمّ التصنيف!'),doneV:sortit_W('You filled the two circles!','Ikki doirani toʻldirding!','Ты заполнил два круга!','ملأتَ الدائرتين!'),
  listen:sortit_W('Listen','Tingla','Слушать','استمع')};
 const t=(k,v={})=>L4(T[k]).replace(/\{(\w+)\}/g,(_,x)=>v[x]),lang=curLang(),la=langAttr();
 const p=ctx.p,age=p.age!=null?+p.age:(p.grade!=null?p.grade+6:4),pre=isPreReader(p);
 const step=tier(ctx,5);
 const R=Math.random,pick=a=>a[Math.floor(R()*a.length)],shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const g=(k,f)=>L4(sortit_G[k][f]);
 const speak=s=>{if(!p.muted)say(s,lang)};const nameOf=it=>L4(it[3]);
 const COLS=['red','yellow','green','white','brown'],KINDS=['fruit','animal','toy','go','plant','food'];
 const byKind=k=>sortit_ITEMS.filter(i=>i[1]===k),byCol=c=>sortit_ITEMS.filter(i=>i[2]===c);
 const vennOK=age>=5;
 const MODES=['mix','sort','odd',...(vennOK?['venn']:[])];
 let mode=MODES.includes(p.sortitMode)?p.sortitMode:'mix',rnd=0,cur=null,mistakes=0,sel=null;
 const ICON={mix:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h4l8 10h4M4 17h4l2.5-3M13.5 10L16 7h4M18 5l2 2-2 2M18 15l2 2-2 2"/></svg>',
  sort:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M2 11h9l-1.5 8h-6zM13 11h9l-1.5 8h-6z"/><circle cx="6.5" cy="6" r="2"/><path d="M15.5 4l2 4h-4z"/></svg>',
  odd:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="7" r="3"/><circle cx="18" cy="7" r="3"/><circle cx="6" cy="17" r="3"/><rect x="15" y="14" width="6" height="6"/></svg>',
  venn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="12" r="6.5"/><circle cx="15" cy="12" r="6.5"/></svg>'};
 // ---------- round builders ----------
 function buildYoung(){const useSz=R()<.5,per=step<2?2:3;const items=[];
  if(useSz){shuf(sortit_SIZE).slice(0,per*2).forEach((e,i)=>{const it=sortit_ITEMS.find(x=>x[0]===e);if(it)items.push({it,ans:i<per?'big':'small'})});return{type:'sort',groups:shuf(['big','small']),useSz:true,ex:{},items:shuf(items),placed:[]}}
  const food=shuf(sortit_ITEMS.filter(i=>i[1]==='fruit'||i[1]==='food')),nf=shuf(sortit_ITEMS.filter(i=>sortit_NOTFOOD.includes(i[0])));
  food.slice(0,per).forEach(it=>items.push({it,ans:'eat'}));nf.slice(0,per).forEach(it=>items.push({it,ans:'noteat'}));
  return{type:'sort',groups:['eat','noteat'],ex:{eat:food[per],noteat:nf[per]},items:shuf(items),placed:[]}}
 function buildSort(){if(age<=3)return buildYoung();const three=step>=3&&age>=4,useCol=step>=2&&R()<.5;const k=three?3:2;let groups;
  for(let a=0;a<50;a++){groups=shuf(useCol?COLS:KINDS).slice(0,k);if(useCol||groups.every(x=>groups.every(y=>!sortit_NEAR[x].includes(y))))break}
  const per=three?(step>=4?3:2):(step===0?2:3);
  const items=[];const ex={};groups.forEach(gk=>{const pool=shuf(useCol?byCol(gk):byKind(gk));const take=pool.slice(0,per);ex[gk]=pool[per]||null;take.forEach(it=>items.push({it,ans:gk}))});
  return{type:'sort',groups,useCol,ex,items:shuf(items),placed:[]}}
 function buildOdd(){if(age<=3){const ks=shuf(['fruit','animal','toy']),gk=ks[0],same=shuf(byKind(gk)).slice(0,2),odd=pick(byKind(ks[1]));return{type:'odd',gk,useCol:false,cards:shuf([...same,odd]),odd}}
  const n=step<2&&age<=4?3:4,useCol=step>=2&&R()<.55;let same,odd,gk;
  for(let a=0;a<80;a++){gk=pick(useCol?COLS:KINDS.filter(k=>byKind(k).length>=n-1));const pool=shuf(useCol?byCol(gk):byKind(gk));if(pool.length<n-1)continue;same=pool.slice(0,n-1);
   const others=sortit_ITEMS.filter(i=>useCol?(i[2]&&i[2]!==gk):(i[1]!==gk&&i[1]!=='thing'&&!sortit_NEAR[gk].includes(i[1])));
   // harder colour rounds: the odd one shares a kind with one of the others, so only colour tells it apart
   let o2=others;if(useCol&&step>=4){const kk=new Set(same.map(s=>s[1]));const f=others.filter(i=>kk.has(i[1]));if(f.length)o2=f}
   odd=pick(o2);if(odd)break}
  return{type:'odd',gk,useCol,cards:shuf([...same,odd]),odd}}
 function buildVenn(){const nItems=step<2?5:step<4?6:7;
  for(let a=0;a<200;a++){const c=pick(COLS),k=pick(['fruit','animal','toy','food','plant']);
   const okCol=i=>!!i[2],near=sortit_NEAR[k];
   const both=sortit_ITEMS.filter(i=>i[2]===c&&i[1]===k),onlyC=sortit_ITEMS.filter(i=>i[2]===c&&i[1]!==k&&!near.includes(i[1])),onlyK=sortit_ITEMS.filter(i=>okCol(i)&&i[2]!==c&&i[1]===k),none=sortit_ITEMS.filter(i=>okCol(i)&&i[2]!==c&&i[1]!==k&&!near.includes(i[1]));
   if(!both.length||onlyC.length<2||onlyK.length<1||none.length<2)continue;
   const take=[[both,1],[onlyC,nItems>=6?2:1],[onlyK,nItems>=7?2:1],[none,1]];let left=nItems-take.reduce((s,x)=>s+x[1],0);
   const items=[];const reg=[3,1,2,0];// region bits: 1 = colour circle, 2 = kind circle
   take.forEach(([pool,n],j)=>shuf(pool).slice(0,n).forEach(it=>items.push({it,ans:reg[j]})));
   while(left-->0){const j=Math.floor(R()*4),pool=take[j][0].filter(it=>!items.some(x=>x.it===it));if(pool.length)items.push({it:pick(pool),ans:reg[j]})}
   const kEx=shuf(byKind(k)).find(it=>!items.some(x=>x.it===it))||byKind(k)[0];
   return{type:'venn',c,k,kEx,items:shuf(items),placed:[]}}
  return buildSort()}
 function next(){const m=mode==='mix'?(()=>{const order=['sort','odd',...(vennOK&&(step>=1||age>=6)?['venn']:[])];return order[rnd%order.length]})():mode;rnd++;mistakes=0;sel=null;
  cur=m==='odd'?buildOdd():m==='venn'?buildVenn():buildSort();ctx.el.__st=cur;draw(true)}
 // ---------- drawing ----------
 const bar=()=>`<div class="sxmodes">${MODES.map(m=>`<button class="chip ${m===mode?'on':''}" data-m="${m}" aria-label="${esc(t('m_'+m))}">${ICON[m]}<span${la}>${esc(t('m_'+m))}</span></button>`).join('')}</div>`;
 const head=g2=>`<span class="sxsw" style="background:${sortit_G[g2].hex}"></span>`;
 function prompt(){const c=cur;if(c.type==='odd')return t('odd');
  if(c.type==='venn')return t('venn',{a:g(c.c,'gen'),b:g(c.k,'gen')});
  return c.groups.length===3?t('s3',{a:g(c.groups[0],'nom'),b:g(c.groups[1],'nom'),c:g(c.groups[2],'nom')}):t('s2',{a:g(c.groups[0],'acc'),b:g(c.groups[1],'acc')})}
 function draw(first){const c=cur,q=prompt();let body='';
  if(c.type==='odd')body=`<div class="sxodd" style="--n:${c.cards.length>3&&innerWidth<520?2:c.cards.length}">${c.cards.map((it,i)=>`<button class="sxc" data-o="${i}" aria-label="${esc(nameOf(it))}">${pic(it[0])}</button>`).join('')}</div>`;
  else{const tray=c.items.map((x,i)=>c.placed.includes(i)?'':`<div class="sxi ${sel===i?'sel':''}${c.useSz?(x.ans==='small'?' zs':' zb'):''}" data-i="${i}" role="button" aria-label="${esc(nameOf(x.it))}">${pic(x.it[0])}</div>`).join('');
   body=`<div class="sxtray" id="sxtray">${tray}</div>`;
   if(c.type==='sort')body+=`<div class="sxbs" style="--n:${c.groups.length}">${c.groups.map(gk=>`<div class="sxb" data-b="${gk}"><h4${la}>${c.useCol?head(gk):c.useSz?`<span class="sxsz ${gk==='small'?'zs':''}">${pic('⭐')}</span>`:gk==='noteat'?`<span class="sxno">${pic('🍎')}<svg class="nosvg" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="none" stroke="#fff" stroke-width="8"/><path d="M9 31L31 9" stroke="#fff" stroke-width="8"/><circle cx="20" cy="20" r="16" fill="none" stroke="#9E1F1A" stroke-width="4"/><path d="M9 31L31 9" stroke="#9E1F1A" stroke-width="4"/></svg></span>`:(c.ex[gk]?pic(c.ex[gk][0]):'')}<span>${esc(g(gk,'nom'))}</span></h4><div class="sxin">${c.items.map((x,i)=>c.placed.includes(i)&&x.ans===gk?pic(x.it[0]):'').join('')}</div></div>`).join('')}</div>`;
   else body+=venn()}
  ctx.el.innerHTML=`<div class="sxw">${bar()}<div class="sxq"><p${la}>${esc(q)}</p>${sayBtn(q,lang,esc(t('listen')))}</div>${c.type!=='odd'&&!pre&&first?`<p class="muted small"${la}>${esc(t(c.type==='venn'?'howV':'how'))}</p>`:''}${body}<p class="fb" id="fb"${la}></p></div>`;
  bind();if(first){if(pre)speak(q);if(rnd>1){const r=ctx.el.getBoundingClientRect();if(r.bottom>innerHeight&&r.top>0)ctx.el.scrollIntoView({block:'start',behavior:'smooth'})}}}
 // Venn geometry (fractions of the box): colour circle left, kind circle right
 const VC=[[.36,.53],[.64,.53]],VR=.29,AS=1.45;
 const region=(fx,fy)=>{let r=0;VC.forEach(([cx,cy],j)=>{if(Math.hypot(fx-cx,(fy-cy)/AS)<VR)r|=1<<j});return r};
 const SLOTS={1:[[.2,.38],[.2,.68],[.12,.53],[.27,.53]],2:[[.8,.38],[.8,.68],[.88,.53],[.73,.53]],3:[[.5,.4],[.5,.67],[.5,.53]],0:[[.07,.12],[.93,.12],[.07,.9],[.93,.9],[.5,.93]]};
 function venn(){const c=cur;const cnt={0:0,1:0,2:0,3:0};
  const pl=c.items.map((x,i)=>{if(!c.placed.includes(i))return'';const s=SLOTS[x.ans][cnt[x.ans]++%SLOTS[x.ans].length];return `<div class="pl" style="left:${s[0]*100}%;top:${s[1]*100}%">${pic(x.it[0])}</div>`}).join('');
  return `<div class="sxv" id="sxv"><svg viewBox="0 0 145 100" preserveAspectRatio="none"><ellipse cx="${VC[0][0]*145}" cy="${VC[0][1]*100}" rx="${VR*145}" ry="${VR*145}" fill="${sortit_G[c.c].hex}" fill-opacity=".22" stroke="${c.c==='white'?'#9A9A9A':sortit_G[c.c].hex}" stroke-width="1.2"/><ellipse cx="${VC[1][0]*145}" cy="${VC[1][1]*100}" rx="${VR*145}" ry="${VR*145}" fill="#5B8FB9" fill-opacity=".16" stroke="#3F6E8C" stroke-width="1.2"/></svg>
   <div class="lab" style="left:6px"${la}>${head(c.c)}<span>${esc(g(c.c,'nom'))}</span></div><div class="lab" style="right:6px"${la}>${pic(c.kEx[0])}<span>${esc(g(c.k,'nom'))}</span></div>${pl}</div>`}
 // ---------- input ----------
 function place(i,target,el){const c=cur,x=c.items[i];
  if(target==null){back(el);return}
  if(target===x.ans){c.placed.push(i);sel=null;sfx('pop');speak(nameOf(x.it));draw(false);if(c.placed.length===c.items.length)finish()}
  else{mistakes++;back(el,true);const f=$('#fb',ctx.el);const m=t(c.type==='venn'?'tryV':'try');if(f){f.className='fb';f.textContent=m}if(pre)speak(m)}}
 function back(el,wig){if(!el)return;el.classList.remove('drag');el.style.transform='';if(wig){el.classList.add('wig');setTimeout(()=>el.isConnected&&el.classList.remove('wig'),500)}}
 function finish(){const c=cur;setTimeout(()=>{if(!ctx.el.isConnected||cur!==c)return;ctx.win(t(c.type==='venn'?'doneV':'done'),mistakes===0,next,'classify')},450)}
 function targetAt(x,y){const c=cur;if(c.type==='sort'){const b=$$('.sxb',ctx.el).find(b=>{const r=b.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom});return b?b.dataset.b:null}
  const v=$('#sxv',ctx.el);if(!v)return null;const r=v.getBoundingClientRect();if(x<r.left||x>r.right||y<r.top||y>r.bottom)return null;return region((x-r.left)/r.width,(y-r.top)/r.height)}
 function bind(){
  $$('[data-m]',ctx.el).forEach(b=>b.onclick=()=>{mode=b.dataset.m;p.sortitMode=mode;save();sfx('tap');rnd=0;next()});
  const c=cur;
  if(c.type==='odd'){$$('.sxc',ctx.el).forEach(b=>b.onclick=()=>{if(ctx.busy)return;const it=c.cards[+b.dataset.o];speak(nameOf(it));
    if(it===c.odd){b.classList.add('ok');sfx('good');$$('.sxc',ctx.el).forEach(o=>{if(o!==b)o.classList.add('ok')});setTimeout(()=>{if(ctx.el.isConnected&&cur===c)ctx.win(t('oddWin',{g:g(c.gk,'pred')}),mistakes===0,next,'classify')},500)}
    else{mistakes++;b.classList.remove('no');void b.offsetWidth;b.classList.add('no');const m=t(c.cards.length===4?'oddTry':'oddTry2');const f=$('#fb',ctx.el);if(f)f.textContent=m;if(pre)setTimeout(()=>speak(m),700)}});return}
  // drag or tap-then-target
  $$('.sxi',ctx.el).forEach(el=>{el.onpointerdown=e=>{if(ctx.busy)return;e.preventDefault();const i=+el.dataset.i;const x0=e.clientX,y0=e.clientY;let moved=false;try{el.setPointerCapture(e.pointerId)}catch(_){}
   el.onpointermove=ev=>{const dx=ev.clientX-x0,dy=ev.clientY-y0;if(!moved&&Math.hypot(dx,dy)<8)return;if(!moved){moved=true;el.classList.add('drag');sel=null;$$('.sxi.sel',ctx.el).forEach(s=>s.classList.remove('sel'))}
    el.style.transform=`translate(${dx}px,${dy}px) scale(1.08)`;const tg=targetAt(ev.clientX,ev.clientY);$$('.sxb',ctx.el).forEach(b=>b.classList.toggle('hot',b.dataset.b===tg))};
   el.onpointerup=el.onpointercancel=ev=>{el.onpointermove=el.onpointerup=el.onpointercancel=null;$$('.sxb',ctx.el).forEach(b=>b.classList.remove('hot'));
    if(!moved){sel=sel===i?null:i;sfx('tap');if(sel!=null)speak(nameOf(c.items[i].it));$$('.sxi',ctx.el).forEach(s=>s.classList.toggle('sel',+s.dataset.i===sel));return}
    if(ev.type==='pointercancel'){back(el);return}place(i,targetAt(ev.clientX,ev.clientY),el)}}});
  const tapTarget=(tg)=>{if(sel==null||ctx.busy)return;const el=$(`.sxi[data-i="${sel}"]`,ctx.el);place(sel,tg,el)};
  $$('.sxb',ctx.el).forEach(b=>b.onclick=()=>{if(sel==null){speak(g(b.dataset.b,'nom'));return}tapTarget(b.dataset.b)});
  const v=$('#sxv',ctx.el);if(v)v.onclick=e=>{if(sel==null)return;tapTarget(targetAt(e.clientX,e.clientY))}}
 const onPause=()=>{if(!ctx.el.isConnected){removeEventListener('llc-pause',onPause);return}$$('.sxi.drag',ctx.el).forEach(el=>{el.onpointermove=el.onpointerup=null;back(el)})};
 addEventListener('llc-pause',onPause);
 next();
}});
