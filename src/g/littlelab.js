// ---------- 10. Little Lab (Science, ages 5–9) — research concept #10 (P3), reworked as guided discovery ----------
// Each experiment opens with a wonder question and a goal → predict → try at least two set-ups and watch → answer →
// a one-line explanation → the result fills the child's nature notebook (on the device).
// Unguided discovery tested worse than teaching (#47), so every step has a prompt (#48 #114 #59 #56). Accurate science only.
G('littlelab',{title:'Little Lab',subj:'Science',ages:[5,9],
 desc:'Wonder, guess, test and find out: melting ice, magnets, mixing colours, shadows, steam and seeds.',
 t4:{en:'Little Lab',uz:'Kichik laboratoriya',ru:'Маленькая лаборатория',ar:'المختبر الصغير'},
 d4:{en:'Wonder, guess, test and find out: melting ice, magnets, mixing colours, shadows, steam and seeds.',uz:'Qiziqing, taxmin qiling, sinang va bilib oling: muz erishi, magnitlar, ranglarni aralashtirish, soyalar, bugʻ va urugʻlar.',ru:'Удивляйся, угадывай, проверяй и узнавай: тающий лёд, магниты, смешивание красок, тени, пар и семена.',ar:'تساءل وخمّن وجرّب واكتشف: ذوبان الجليد، والمغناطيس، وخلط الألوان، والظلال، والبخار، والبذور.'},
 how:{en:'Read the wonder question. Guess what will happen. Then try at least two ways and watch. Answer the question, and the result goes in your nature notebook.',uz:'Qiziqarli savolni oʻqing. Nima boʻlishini taxmin qiling. Soʻng kamida ikki usulni sinab, kuzating. Savolga javob bering, natija tabiat daftaringizga yoziladi.',ru:'Прочитай вопрос. Угадай, что будет. Потом попробуй хотя бы два способа и понаблюдай. Ответь на вопрос, и результат попадёт в твой дневник природы.',ar:'اقرأ سؤال التعجّب. خمّن ماذا سيحدث. ثم جرّب طريقتين على الأقل وشاهد. أجب عن السؤال، فتُكتب النتيجة في دفتر الطبيعة.'},
 run(ctx){K14.css();
 css('llcss',`.ll .viz{width:min(88vw,340px);height:170px;margin:6px auto;display:block;background:#FFFDF6;border:2px solid var(--line);border-radius:16px}
  .ll .opts{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:8px 0}.ll .opts button{min-height:56px;min-width:110px;border-radius:14px;font-weight:800}
  .ll .opts button.tried{border-color:var(--ok);background:var(--okbg)}.ll .opts button.on{box-shadow:0 0 0 3px var(--brass)}.ll .opts button:disabled{opacity:.35}
  .ll .lnote{background:#FFF8E6;border:2px solid #E2C98F;border-radius:14px;padding:8px 12px;max-width:520px;margin:8px auto;text-align:start}
  .ll .lnote li{margin:3px 0}.ll .llsteps{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:4px 0 2px;padding:0;list-style:none}.ll .llsteps li{padding:4px 10px;border-radius:999px;border:2px solid var(--line);font-size:13px;font-weight:800;color:var(--mut)}.ll .llsteps li.on{border-color:var(--brass);color:var(--ink);background:var(--soft)}.ll .llsteps li.dn{border-color:var(--ok);background:var(--okbg);color:var(--ink)}.ll .llst{font-weight:800;color:var(--mut);font-size:14px}`);
 const A=(en,uz,ru,ar)=>({en,uz,ru,ar});
 const T={
  guess:A('First, guess! What do you think?','Avval taxmin qiling! Sizningcha qanday?','Сначала угадай! Как ты думаешь?','خمّن أولًا! ما رأيك؟'),
  test:A('Now test it. Try at least two ways.','Endi sinab koʻring. Kamida ikki usulni sinang.','Теперь проверь. Попробуй хотя бы два способа.','الآن جرّب. جرّب طريقتين على الأقل.'),
  tryMore:A('Try one more way first, so you can compare.','Solishtirish uchun avval yana bir usulni sinang.','Сначала попробуй ещё один способ, чтобы сравнить.','جرّب طريقة أخرى أولًا حتى تقارن.'),
  ready:A('I can answer now','Endi javob bera olaman','Теперь могу ответить','أستطيع الإجابة الآن'),
  yourGuess:A('Your guess was: {g}.','Taxminingiz: {g}.','Твоя догадка: {g}.','تخمينك كان: {g}.'),
  guessOk:A('Your guess was right!','Taxminingiz toʻgʻri chiqdi!','Твоя догадка оказалась верной!','كان تخمينك صحيحًا!'),
  guessNo:A('Scientists often guess wrong. Testing is how we find out!','Olimlar ham koʻpincha xato taxmin qiladi. Sinash orqali bilib olamiz!','Учёные тоже часто ошибаются в догадках. Мы узнаём, проверяя!','العلماء كثيرًا ما يخطئون في التخمين. بالتجربة نعرف!'),
  wrongA:A('Look at the picture: this is what that one did. Try another answer.','Rasmga qarang: oʻsha bilan shunday boʻldi. Boshqa javobni tanlang.','Посмотри на картинку: вот что получилось с этим. Выбери другой ответ.','انظر إلى الصورة: هذا ما حدث مع ذلك. جرّب إجابة أخرى.'),
  book:A('My nature notebook','Mening tabiat daftarim','Мой дневник природы','دفتر الطبيعة الخاص بي'),
  added:A('Added to your nature notebook!','Tabiat daftaringizga yozildi!','Записано в дневник природы!','أُضيف إلى دفتر الطبيعة!'),
  s1:A('1 Guess','1 Taxmin','1 Угадай','١ خمّن'),s2:A('2 Test','2 Sinash','2 Проверь','٢ جرّب'),s3:A('3 Answer','3 Javob','3 Ответь','٣ أجب'),
  win:A('You found out like a real scientist!','Haqiqiy olimdek bilib oldingiz!','Ты всё выяснил, как настоящий учёный!','اكتشفت مثل عالم حقيقي!'),
 };
 const E=[
  {id:'ice',lv:0,q:A('Can you make the ice melt faster?','Muzni tezroq eritish mumkinmi?','Можно ли растопить лёд быстрее?','هل تستطيع أن تذيب الجليد أسرع؟'),
   o:{sun:A('In the sun','Quyoshda','На солнце','في الشمس'),shade:A('In the shade','Soyada','В тени','في الظل'),frz:A('In the freezer','Muzlatkichda','В морозилке','في المجمّد')},r:'sun',
   ask:A('Where did the ice melt fastest?','Muz qayerda eng tez eridi?','Где лёд растаял быстрее всего?','أين ذاب الجليد أسرع؟'),
   ex:A('Heat makes ice melt. The sun gives the most heat, so that ice turned to water first.','Issiqlik muzni eritadi. Quyosh eng koʻp issiqlik beradi, shuning uchun oʻsha muz birinchi boʻlib suvga aylandi.','Тепло растапливает лёд. Солнце даёт больше всего тепла, поэтому этот лёд первым превратился в воду.','الحرارة تذيب الجليد. الشمس تعطي أكبر قدر من الحرارة، لذلك تحوّل ذلك الجليد إلى ماء أولًا.'),
   viz(k){const m=k==='sun'?.85:k==='shade'?.4:0;return `<circle cx="290" cy="35" r="${k==='sun'?24:0}" fill="#F2B84B"/><rect x="${150-40*(1-m)}" y="${70+50*m}" width="${80*(1-m)+10}" height="${60*(1-m)+6}" rx="8" fill="#BFE3F2" stroke="#7FB2D9" stroke-width="3"/><ellipse cx="155" cy="140" rx="${20+70*m}" ry="${4+8*m}" fill="#7FB2D9" opacity=".6"/>${k==='frz'?'<text x="20" y="40" font-size="26">❄</text>':''}`}},
  {id:'mag',lv:0,q:A('What will a magnet pick up?','Magnit nimani tortadi?','Что притянет магнит?','ماذا سيلتقط المغناطيس؟'),
   o:{clip:A('Paper clip','Qogʻoz qisqich','Скрепка','مشبك ورق'),wood:A('Wooden spoon','Yogʻoch qoshiq','Деревянная ложка','ملعقة خشبية'),plas:A('Plastic button','Plastmassa tugma','Пластмассовая пуговица','زر بلاستيكي'),paper:A('Paper','Qogʻoz','Бумага','ورق')},r:'clip',
   ask:A('Which one did the magnet pick up?','Magnit qaysi birini tortdi?','Что притянул магнит?','أيّها التقط المغناطيس؟'),
   ex:A('Magnets pull things made of iron or steel. The paper clip is steel. Wood, plastic and paper are not pulled.','Magnit temir yoki poʻlatdan yasalgan narsalarni tortadi. Qisqich poʻlatdan. Yogʻoch, plastmassa va qogʻoz tortilmaydi.','Магнит притягивает вещи из железа или стали. Скрепка стальная. Дерево, пластмасса и бумага не притягиваются.','المغناطيس يجذب الأشياء المصنوعة من الحديد أو الفولاذ. المشبك من الفولاذ. الخشب والبلاستيك والورق لا تنجذب.'),
   viz(k){const up=k==='clip';const shape={clip:'<path d="M0 0 h30 a8 8 0 0 1 0 16 h-26 a6 6 0 0 1 0 -12 h22" fill="none" stroke="#777" stroke-width="3"/>',wood:'<ellipse cx="10" cy="6" rx="10" ry="7" fill="#B07A45"/><rect x="18" y="3" width="34" height="6" rx="3" fill="#B07A45"/>',plas:'<circle cx="12" cy="8" r="11" fill="#2E7DAF"/><circle cx="8" cy="6" r="2" fill="#fff"/><circle cx="16" cy="10" r="2" fill="#fff"/>',paper:'<rect x="0" y="0" width="34" height="24" fill="#fff" stroke="#bbb"/>'}[k];
    return `<path d="M130 20 v40 a30 30 0 0 0 60 0 v-40 h-18 v40 a12 12 0 0 1 -24 0 v-40z" fill="#C8553D"/><rect x="130" y="20" width="18" height="12" fill="#ccc"/><rect x="172" y="20" width="18" height="12" fill="#ccc"/><g transform="translate(145,${up?96:136})">${shape}</g><line x1="20" y1="158" x2="320" y2="158" stroke="#9C7B45" stroke-width="3"/>`}},
  {id:'mix',lv:0,q:A('Can you make green paint?','Yashil boʻyoq yasay olasizmi?','Можно ли получить зелёную краску?','هل تستطيع أن تصنع طلاءً أخضر؟'),
   o:{ry:A('Red + yellow','Qizil + sariq','Красная + жёлтая','أحمر + أصفر'),yb:A('Yellow + blue','Sariq + koʻk','Жёлтая + синяя','أصفر + أزرق'),rb:A('Red + blue','Qizil + koʻk','Красная + синяя','أحمر + أزرق')},r:'yb',
   ask:A('Which two colours made green?','Qaysi ikki rang yashil hosil qildi?','Какие две краски дали зелёный?','أيّ لونين صنعا الأخضر؟'),
   ex:A('Yellow and blue paint mix to make green. Red and yellow make orange. Red and blue make purple.','Sariq va koʻk boʻyoq aralashsa, yashil boʻladi. Qizil va sariq — toʻq sariq. Qizil va koʻk — binafsha.','Жёлтая и синяя краски дают зелёную. Красная и жёлтая — оранжевую. Красная и синяя — фиолетовую.','الأصفر والأزرق يصنعان الأخضر. الأحمر والأصفر يصنعان البرتقالي. الأحمر والأزرق يصنعان البنفسجي.'),
   viz(k){const c={ry:['#C8553D','#E2B33C','#E07B2B'],yb:['#E2B33C','#2E7DAF','#4F8A4B'],rb:['#C8553D','#2E7DAF','#7B4FA0']}[k];return `<circle cx="80" cy="60" r="30" fill="${c[0]}"/><circle cx="260" cy="60" r="30" fill="${c[1]}"/><text x="160" y="70" font-size="30" text-anchor="middle">+</text><ellipse cx="170" cy="130" rx="60" ry="22" fill="${c[2]}"/>`}},
  {id:'shadow',lv:1,q:A('How can you make a shadow bigger?','Soyani qanday kattalashtirish mumkin?','Как сделать тень больше?','كيف تجعل الظل أكبر؟'),
   o:{near:A('Lamp near the toy','Chiroq oʻyinchoqqa yaqin','Лампа близко к игрушке','المصباح قريب من اللعبة'),mid:A('Lamp in the middle','Chiroq oʻrtada','Лампа посередине','المصباح في الوسط'),far:A('Lamp far away','Chiroq uzoqda','Лампа далеко','المصباح بعيد')},r:'near',
   ask:A('Which made the biggest shadow?','Qaysi biri eng katta soya hosil qildi?','Где получилась самая большая тень?','أيّها صنع أكبر ظل؟'),
   ex:A('When the light is close, the toy blocks more of it, so the shadow on the wall is bigger.','Chiroq yaqin boʻlsa, oʻyinchoq yorugʻlikning koʻproq qismini toʻsadi, shuning uchun devordagi soya kattaroq.','Когда свет близко, игрушка загораживает больше света, и тень на стене больше.','عندما يكون الضوء قريبًا تحجب اللعبة جزءًا أكبر منه، فيكون الظل على الجدار أكبر.'),
   viz(k){const lx={near:110,mid:70,far:25}[k],h={near:120,mid:75,far:48}[k];return `<rect x="300" y="10" width="12" height="150" fill="#D6CBB5"/><circle cx="${lx}" cy="85" r="12" fill="#F2B84B"/><rect x="150" y="70" width="14" height="30" rx="4" fill="#4F8A4B"/><rect x="${300-12}" y="${85-h/2}" width="12" height="${h}" fill="#444" opacity=".7"/>`}},
  {id:'steam',lv:1,q:A('How do we make steam from water?','Suvdan qanday qilib bugʻ hosil qilamiz?','Как получить пар из воды?','كيف نصنع البخار من الماء؟'),
   o:{heat:A('Heat it on the stove','Plitada isitish','Нагреть на плите','سخّنه على الموقد'),cool:A('Put it in the freezer','Muzlatkichga qoʻyish','Поставить в морозилку','ضعه في المجمّد'),wait:A('Leave it on the table','Stol ustida qoldirish','Оставить на столе','اتركه على الطاولة')},r:'heat',
   ask:A('What made steam?','Nima bugʻ hosil qildi?','Что дало пар?','ما الذي صنع البخار؟'),
   ex:A('Heating water turns it into steam, a gas. Cooling water turns it into ice, a solid. A grown-up always handles hot water.','Suvni isitsak, u bugʻga — gazga aylanadi. Sovutsak, muzga — qattiq jismga aylanadi. Issiq suvni doim kattalar ushlaydi.','При нагревании вода превращается в пар — газ. При охлаждении — в лёд, твёрдое тело. С горячей водой всегда обращается взрослый.','تسخين الماء يحوّله إلى بخار، أي غاز. وتبريده يحوّله إلى جليد، أي صلب. الكبار فقط يتعاملون مع الماء الساخن.'),
   viz(k){return `<rect x="120" y="80" width="100" height="50" rx="6" fill="#9AA5AE"/><rect x="128" y="88" width="84" height="20" fill="${k==='cool'?'#DDF0F8':'#7FB2D9'}"/>${k==='heat'?'<path d="M140 150 q10 -16 20 0 q10 -16 20 0 q10 -16 20 0" fill="#E07B2B"/><path d="M150 70 q-10 -15 0 -30 q10 -15 0 -30 M175 70 q-10 -15 0 -30 q10 -15 0 -30 M200 70 q-10 -15 0 -30" stroke="#BBB" stroke-width="5" fill="none" stroke-linecap="round"/>':''}${k==='cool'?'<text x="240" y="60" font-size="30">❄</text>':''}`}},
  {id:'seed',lv:2,q:A('What does a seed need to grow?','Urugʻ oʻsishi uchun nima kerak?','Что нужно семени, чтобы расти?','ماذا تحتاج البذرة لتنمو؟'),
   o:{wl:A('Water and light','Suv va yorugʻlik','Вода и свет','ماء وضوء'),nw:A('Light, no water','Yorugʻlik, suvsiz','Свет без воды','ضوء بلا ماء'),dark:A('Water, in the dark','Suv, qorongʻida','Вода в темноте','ماء في الظلام')},r:'wl',
   ask:A('Which seed grew into a healthy green plant?','Qaysi urugʻ sogʻlom yashil oʻsimlik boʻlib oʻsdi?','Какое семя выросло в здоровое зелёное растение?','أيّ بذرة نمت نبتة خضراء صحية؟'),
   ex:A('Seeds need water to start growing, and green plants need light to make their food.','Urugʻ oʻsishni boshlashi uchun suv kerak, yashil oʻsimlik esa oʻz ozuqasini tayyorlashi uchun yorugʻlikka muhtoj.','Семени нужна вода, чтобы начать расти, а зелёному растению нужен свет, чтобы делать себе пищу.','البذور تحتاج الماء لتبدأ النمو، والنباتات الخضراء تحتاج الضوء لتصنع غذاءها.'),
   viz(k){const g=k==='wl'?1:k==='dark'?.6:.05;return `<rect x="130" y="110" width="80" height="45" rx="6" fill="#B07A45"/>${k==='dark'?'<rect x="0" y="0" width="340" height="170" fill="#333" opacity=".35"/>':'<circle cx="300" cy="30" r="18" fill="#F2B84B"/>'}<line x1="170" y1="110" x2="170" y2="${110-70*g}" stroke="${k==='dark'?'#C9C27A':'#4F8A4B'}" stroke-width="5"/>${g>.5?`<ellipse cx="${152}" cy="${110-60*g}" rx="16" ry="7" fill="${k==='dark'?'#D8CF8A':'#5E9E4F'}"/><ellipse cx="188" cy="${110-70*g}" rx="16" ry="7" fill="${k==='dark'?'#D8CF8A':'#5E9E4F'}"/>`:''}${k==='nw'?'<circle cx="170" cy="112" r="5" fill="#6E4B26"/>':''}`}},
 ];
 const t=(k,o)=>K14.t(T,k,o);const p=ctx.p,age=K14.age(p),LF=K14.life(ctx),LA=langAttr();
 p.k14=p.k14||{};const NB=p.k14.lab=p.k14.lab||[];
 let ex,guess,tried,bad,stage,miss=0;
 function round(){LF.stop();ctx.busy=false;const tr=tier(ctx,3);const pool=E.filter(e=>e.lv<=tr);const notYet=pool.filter(e=>!NB.includes(e.id));ex=K14.pick(notYet.length?notYet:pool);
  guess=null;tried={};bad=new Set();stage='guess';miss=0;draw();autoSay(L4(ex.q))}
 const notebook=()=>NB.length?`<div class="lnote"${LA}><b>${esc(t('book'))}</b><ul>${NB.map(id=>{const e=E.find(x=>x.id===id);return e?`<li>${esc(L4(e.ex).split('. ')[0])}.</li>`:''}).join('')}</ul></div>`:'';
 function draw(show){const el=ctx.el;const ks=Object.keys(ex.o);
  el.innerHTML=`<div class="k14 ll"><p class="prompt"${LA}>🔍 ${esc(L4(ex.q))}</p>
  <ol class="llsteps"${LA}>${['guess','test','ask'].map((k,i)=>{const at=['guess','test','ask','done'].indexOf(stage);return `<li class="${i===at?'on':i<at?'dn':''}">${i<at?'✓ ':''}${esc(t('s'+(i+1)))}</li>`}).join('')}</ol>
  <svg class="viz" viewBox="0 0 340 170" aria-hidden="true">${show?ex.viz(show):'<text x="170" y="108" font-size="64" font-weight="800" text-anchor="middle" fill="#D6CBB5">?</text>'}</svg>
  <p class="llst"${LA}>${esc(stage==='guess'?t('guess'):stage==='test'?t('test'):L4(ex.ask))}</p>
  <div class="opts" id="llo">${ks.map(k=>`<button class="btn ${tried[k]&&stage==='test'?'tried':''} ${guess===k&&stage==='guess'?'on':''}" data-k="${k}" ${stage==='ask'&&bad.has(k)?'disabled':''}${LA}>${esc(L4(ex.o[k]))}</button>`).join('')}</div>
  ${stage==='test'?`<div class="k14bar"><button class="btn pri" id="llr"${LA}>${esc(t('ready'))}</button></div>`:''}
  <div class="fb" id="fb" aria-live="polite"${LA}></div>${notebook()}</div>`;
  $$('#llo button',el).forEach(b=>b.onclick=()=>{const k=b.dataset.k;
   if(stage==='guess'){guess=k;sfx('tap');stage='test';draw();K14.fb(el,t('yourGuess',{g:L4(ex.o[k])}));return}
   if(stage==='test'){tried[k]=1;sfx('whoosh');draw(k);return}
   if(k===ex.r){sfx('good');const first=!bad.size;if(!NB.includes(ex.id)){NB.push(ex.id);save()}
    K14.review(p,ctx.id,L4(ex.ask),ks.map(x=>L4(ex.o[x])),ks.indexOf(ex.r),first,L4(ex.ex),'science');
    try{logQ(p,{act:ctx.id,q:'Lab '+ex.id,given:k,correct:ex.r,ok:true,first})}catch(e){}
    stage='done';draw(ex.r);$$('#llo button',el).forEach(x=>x.disabled=true);
    K14.fb(el,(guess===ex.r?t('guessOk'):t('guessNo'))+' '+L4(ex.ex)+' '+t('added'));
    const nb=document.createElement('div');nb.className='k14bar';nb.innerHTML=`<button class="btn pri"${LA}>${esc(K14.t({},'next'))} →</button>`;$('.k14',el).insertBefore(nb,$('.lnote',el)||null);
    $('button',nb).onclick=()=>ctx.win(t('win'),first,round,'science');return}
   miss++;bad.add(k);sfx('tap');draw(k);K14.fb(el,t('wrongA'),1)});
  if($('#llr'))$('#llr').onclick=()=>{if(Object.keys(tried).length<2){K14.fb(el,t('tryMore'),1);return}stage='ask';draw();autoSay(L4(ex.ask))}}
 round();
}});
