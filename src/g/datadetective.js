// ---------- Data Detective (pictograms → bar charts → line graphs → averages) ----------
const DATADETECTIVE_T={
 d_pict:{en:'Each picture stands for some items. Read the key, then count.',uz:'Har bir rasm bir nechta narsani bildiradi. Kalitni oʻqing, keyin sanang.',ru:'Каждая картинка означает несколько штук. Прочитай ключ и посчитай.',ar:'كل صورة تمثل عددًا من الأشياء. اقرأ المفتاح ثم عُدّ.'},
 d_bar:{en:'Build the bar chart from the table, then answer questions about it.',uz:'Jadval asosida ustunli diagramma tuzing, keyin savollarga javob bering.',ru:'Построй столбчатую диаграмму по таблице и ответь на вопросы.',ar:'ابنِ المخطط بالأعمدة من الجدول، ثم أجب عن الأسئلة.'},
 d_line:{en:'Read how something changes over time: when it went up, down, or was highest.',uz:'Narsa vaqt oʻtishi bilan qanday oʻzgarishini oʻqing: qachon oshdi, kamaydi yoki eng yuqori boʻldi.',ru:'Читай, как что-то меняется со временем: когда росло, падало или было выше всего.',ar:'اقرأ كيف يتغير شيء مع الوقت: متى ارتفع أو انخفض أو كان في أعلاه.'},
 d_avg:{en:'Find the mean, median, mode and range of a small set of numbers.',uz:'Kichik sonlar toʻplamining oʻrta qiymati, medianasi, modasi va oraligʻini toping.',ru:'Найди среднее, медиану, моду и размах небольшого набора чисел.',ar:'أوجد المتوسط والوسيط والمنوال والمدى لمجموعة صغيرة من الأعداد.'},
 m_pict:{en:'Pictograms',uz:'Piktogrammalar',ru:'Пиктограммы',ar:'المخططات بالصور'},m_bar:{en:'Bar charts',uz:'Ustunli diagrammalar',ru:'Столбчатые диаграммы',ar:'الأعمدة البيانية'},
 m_line:{en:'Line graphs',uz:'Chiziqli grafiklar',ru:'Линейные графики',ar:'الخطوط البيانية'},m_avg:{en:'Averages',uz:'Oʻrtacha qiymatlar',ru:'Средние',ar:'المتوسطات'},
 listen:{en:'Listen',uz:'Tingla',ru:'Слушать',ar:'استمع'},check:{en:'Check my chart',uz:'Diagrammani tekshir',ru:'Проверить диаграмму',ar:'تحقّق من مخططي'},
 key:{en:'Key:',uz:'Kalit:',ru:'Ключ:',ar:'المفتاح:'},
 build:{en:'Build the bar chart from the table. Tap or drag in each column to set the bar.',uz:'Jadvaldan ustunli diagramma tuzing. Har bir ustunda bosing yoki suring.',ru:'Построй столбчатую диаграмму по таблице. Нажми или проведи в каждом столбце.',ar:'ابنِ المخطط بالأعمدة من الجدول. اضغط أو اسحب في كل عمود لتضبط العمود.'},
 bWrong:{en:'Some bars do not match the table yet (they are marked). Look again!',uz:'Baʼzi ustunlar hali jadvalga mos emas (belgilangan). Yana qarang!',ru:'Некоторые столбцы ещё не совпадают с таблицей (они отмечены). Посмотри снова!',ar:'بعض الأعمدة لا تطابق الجدول بعد (مُعلَّمة). انظر مرة أخرى!'},
 bOk:{en:'Your chart matches the table! Now answer the questions.',uz:'Diagrammangiz jadvalga mos! Endi savollarga javob bering.',ru:'Диаграмма совпадает с таблицей! Теперь ответь на вопросы.',ar:'مخططك يطابق الجدول! أجب الآن عن الأسئلة.'},
 tally:{en:'Tally',uz:'Chiziqcha',ru:'Подсчёт',ar:'العلامات'},num:{en:'Number',uz:'Soni',ru:'Число',ar:'العدد'},
 title:{en:'Data Detective',uz:'Maʼlumot izquvari',ru:'Детектив данных',ar:'محقق البيانات'},
 // themes
 fruit:{en:'Favourite fruit at iftar',uz:'Iftordagi sevimli meva',ru:'Любимый фрукт на ифтаре',ar:'الفاكهة المفضلة عند الإفطار'},
 drink:{en:'Favourite drink at breakfast',uz:'Nonushtadagi sevimli ichimlik',ru:'Любимый напиток на завтрак',ar:'المشروب المفضل في الفطور'},
 books:{en:'Books read this month',uz:'Bu oy oʻqilgan kitoblar',ru:'Прочитано книг за месяц',ar:'الكتب المقروءة هذا الشهر'},
 trees:{en:'Trees planted by each class',uz:'Har bir sinf ekkan daraxtlar',ru:'Деревья, посаженные каждым классом',ar:'الأشجار التي زرعها كل صف'},
 flowers:{en:'Flowers in each garden bed',uz:'Har bir gulzordagi gullar',ru:'Цветы на каждой клумбе',ar:'الأزهار في كل حوض'},
 walk:{en:'Kilometres walked each day',uz:'Har kuni yurilgan kilometr',ru:'Километры, пройденные за день',ar:'الكيلومترات المقطوعة مشيًا كل يوم'},
 plant:{en:'Height of a bean plant (cm), week by week',uz:'Loviya oʻsimligining boʻyi (sm), haftama-hafta',ru:'Высота фасоли (см) по неделям',ar:'طول نبتة الفاصولياء (سم) أسبوعًا بعد أسبوع'},
 temp:{en:'Temperature (°C) during one day',uz:'Bir kun davomida harorat (°C)',ru:'Температура (°C) в течение дня',ar:'درجة الحرارة (°م) خلال يوم واحد'},
 pages:{en:'Pages read each day',uz:'Har kuni oʻqilgan sahifalar',ru:'Страниц прочитано за день',ar:'الصفحات المقروءة كل يوم'},
 a_dates:{en:'Dates eaten at iftar by {n} children',uz:'{n} bola iftorda yegan xurmolar',ru:'Финики, съеденные на ифтаре ({n} детей)',ar:'التمرات التي أكلها {n} أطفال عند الإفطار'},
 a_mins:{en:'Minutes spent reading by {n} children',uz:'{n} bola kitob oʻqishga sarflagan daqiqalar',ru:'Минуты чтения ({n} детей)',ar:'دقائق القراءة عند {n} أطفال'},
 a_seed:{en:'Heights of {n} seedlings (cm)',uz:'{n} ta koʻchat boʻyi (sm)',ru:'Высота {n} ростков (см)',ar:'أطوال {n} شتلات (سم)'},
 a_goals:{en:'Goals scored in {n} football games',uz:'{n} ta futbol oʻyinida urilgan gollar',ru:'Голы в {n} футбольных матчах',ar:'الأهداف في {n} مباريات كرة قدم'},
 a_steps:{en:'Laps of the park run by {n} friends',uz:'{n} doʻst bogʻda yugurgan aylanalar',ru:'Круги по парку у {n} друзей',ar:'اللفّات التي ركضها {n} أصدقاء في الحديقة'},
 c:{'🍎':{en:'Apples',uz:'Olma',ru:'Яблоки',ar:'تفاح'},'🌴':{en:'Dates',uz:'Xurmo',ru:'Финики',ar:'تمر'},'🍇':{en:'Grapes',uz:'Uzum',ru:'Виноград',ar:'عنب'},'🍊':{en:'Oranges',uz:'Apelsin',ru:'Апельсины',ar:'برتقال'},'🍌':{en:'Bananas',uz:'Banan',ru:'Бананы',ar:'موز'},'🍉':{en:'Watermelon',uz:'Tarvuz',ru:'Арбуз',ar:'بطيخ'},
  '🥛':{en:'Milk',uz:'Sut',ru:'Молоко',ar:'حليب'},'🧃':{en:'Juice',uz:'Sharbat',ru:'Сок',ar:'عصير'},'🍵':{en:'Tea',uz:'Choy',ru:'Чай',ar:'شاي'},'💧':{en:'Water',uz:'Suv',ru:'Вода',ar:'ماء'}},
 cls:{en:'Class {x}',uz:'{x}-sinf',ru:'Класс {x}',ar:'الصف {x}'},bed:{en:'Bed {x}',uz:'{x}-gulzor',ru:'Клумба {x}',ar:'الحوض {x}'},
 days:[{en:'Mon',uz:'Du',ru:'Пн',ar:'الإثنين'},{en:'Tue',uz:'Se',ru:'Вт',ar:'الثلاثاء'},{en:'Wed',uz:'Chor',ru:'Ср',ar:'الأربعاء'},{en:'Thu',uz:'Pay',ru:'Чт',ar:'الخميس'},{en:'Fri',uz:'Ju',ru:'Пт',ar:'الجمعة'},{en:'Sat',uz:'Sha',ru:'Сб',ar:'السبت'},{en:'Sun',uz:'Yak',ru:'Вс',ar:'الأحد'}],
 wk:{en:'Wk {n}',uz:'{n}-h.',ru:'Нед {n}',ar:'أ{n}'},
 // questions
 qHow:{en:'How many for {c}?',uz:'{c} uchun nechta?',ru:'Сколько у «{c}»?',ar:'كم العدد عند {c}؟'},
 qHowB:{en:'What is the value for {c}?',uz:'{c} uchun qiymat qancha?',ru:'Какое значение у «{c}»?',ar:'ما القيمة عند {c}؟'},
 qMost:{en:'Which has the most?',uz:'Qaysi biri eng koʻp?',ru:'У чего больше всего?',ar:'أيّها الأكثر؟'},qLeast:{en:'Which has the fewest?',uz:'Qaysi biri eng kam?',ru:'У чего меньше всего?',ar:'أيّها الأقل؟'},
 qMore:{en:'How many more for {a} than for {b}?',uz:'{a} {b} dan nechta koʻp?',ru:'На сколько у «{a}» больше, чем у «{b}»?',ar:'كم يزيد {a} على {b}؟'},
 qTot:{en:'What is the total of all the values?',uz:'Barcha qiymatlar yigʻindisi qancha?',ru:'Какова сумма всех значений?',ar:'ما مجموع كل القيم؟'},
 qOver:{en:'How many bars are higher than {n}?',uz:'Nechta ustun {n} dan baland?',ru:'Сколько столбцов выше {n}?',ar:'كم عمودًا أعلى من {n}؟'},
 qDay:{en:'What was the value on {d}?',uz:'{d} kuni qiymat qancha edi?',ru:'Какое значение было в {d}?',ar:'كم كانت القيمة في {d}؟'},
 qHigh:{en:'When was the value highest?',uz:'Qiymat qachon eng yuqori boʻldi?',ru:'Когда значение было самым высоким?',ar:'متى كانت القيمة الأعلى؟'},
 qLow:{en:'When was the value lowest?',uz:'Qiymat qachon eng past boʻldi?',ru:'Когда значение было самым низким?',ar:'متى كانت القيمة الأدنى؟'},
 qChg:{en:'By how much did the value change from {a} to {b}?',uz:'{a} dan {b} gacha qiymat qanchaga oʻzgardi?',ru:'На сколько изменилось значение с {a} по {b}?',ar:'بكم تغيّرت القيمة من {a} إلى {b}؟'},
 qBigUp:{en:'Between which two neighbouring points was the biggest rise?',uz:'Qaysi ikki qoʻshni nuqta orasida eng katta oʻsish boʻldi?',ru:'Между какими соседними точками был самый большой рост?',ar:'بين أي نقطتين متجاورتين كان أكبر ارتفاع؟'},
 qMode:{en:'What is the mode (the most common value)?',uz:'Moda (eng koʻp uchraydigan qiymat) nechaga teng?',ru:'Какова мода (самое частое значение)?',ar:'ما المنوال (القيمة الأكثر تكرارًا)؟'},
 qRange:{en:'What is the range (biggest − smallest)?',uz:'Qamrov (eng katta − eng kichik) nechaga teng?',ru:'Каков размах (наибольшее − наименьшее)?',ar:'ما المدى (الأكبر − الأصغر)؟'},
 qMed:{en:'What is the median (the middle value when in order)?',uz:'Mediana (tartiblanganda oʻrtadagi qiymat) nechaga teng?',ru:'Какова медиана (среднее по порядку значение)?',ar:'ما الوسيط (القيمة الوسطى بعد الترتيب)؟'},
 qMean:{en:'What is the mean (add them all, then share equally)?',uz:'Oʻrta arifmetik (hammasini qoʻshib, teng boʻling) nechaga teng?',ru:'Каково среднее (сложи всё и раздели поровну)?',ar:'ما الوسط الحسابي (اجمعها كلها ثم وزّعها بالتساوي)؟'},
 qMiss:{en:'The mean of these {n} numbers is {m}. What is the missing number?',uz:'Shu {n} ta sonning oʻrta arifmetigi {m}. Yetishmayotgan son qaysi?',ru:'Среднее этих {n} чисел равно {m}. Какое число пропущено?',ar:'الوسط الحسابي لهذه الأعداد الـ{n} هو {m}. ما العدد الناقص؟'},
 qOut:{en:'One value is much bigger than the rest. Which average describes a typical value best?',uz:'Bitta qiymat boshqalaridan ancha katta. Odatiy qiymatni qaysi oʻrtacha yaxshiroq koʻrsatadi?',ru:'Одно значение намного больше остальных. Какое среднее лучше описывает типичное значение?',ar:'قيمة واحدة أكبر بكثير من البقية. أي متوسط يصف القيمة المعتادة أفضل؟'},
 oMean:{en:'The mean',uz:'Oʻrta arifmetik',ru:'Среднее арифметическое',ar:'الوسط الحسابي'},oMed:{en:'The median',uz:'Mediana',ru:'Медиана',ar:'الوسيط'},oRange:{en:'The range',uz:'Qamrov',ru:'Размах',ar:'المدى'},
 exOut:{en:'The median ignores how big the extreme value is, so it stays near the typical values. The mean is pulled up by the big value.',uz:'Mediana chetdagi qiymat qanchalik katta ekaniga qaramaydi, shuning uchun odatiy qiymatlarga yaqin qoladi. Oʻrta arifmetikni katta qiymat yuqoriga tortadi.',ru:'Медиана не зависит от величины крайнего значения, поэтому остаётся рядом с типичными. Среднее арифметическое тянет вверх большое значение.',ar:'الوسيط لا يتأثر بحجم القيمة المتطرفة فيبقى قريبًا من القيم المعتادة، أما الوسط الحسابي فترفعه القيمة الكبيرة.'},
 qMis:{en:'Both charts show the same data. Why does chart B make the difference look much bigger?',uz:'Ikkala diagramma bir xil maʼlumotni koʻrsatadi. Nega B diagramma farqni ancha katta qilib koʻrsatadi?',ru:'Обе диаграммы показывают одни данные. Почему на диаграмме B разница кажется намного больше?',ar:'المخططان يعرضان البيانات نفسها. لماذا يُظهر المخطط B الفرق أكبر بكثير؟'},
 oAxis:{en:'Its axis does not start at 0',uz:'Uning oʻqi 0 dan boshlanmaydi',ru:'Его ось начинается не с 0',ar:'محوره لا يبدأ من 0'},oMoreD:{en:'It has more data',uz:'Unda maʼlumot koʻproq',ru:'В нём больше данных',ar:'فيه بيانات أكثر'},
 oWide:{en:'Its bars are wider',uz:'Ustunlari kengroq',ru:'Его столбцы шире',ar:'أعمدته أعرض'},oNew:{en:'The numbers are different',uz:'Sonlar boshqacha',ru:'Числа другие',ar:'الأعداد مختلفة'},
 exMis:{en:'Chart B starts its axis at {s}, so small differences look huge. Always check where the axis starts!',uz:'B diagramma oʻqi {s} dan boshlanadi, shuning uchun kichik farqlar ulkan koʻrinadi. Oʻq qayerdan boshlanishini doim tekshiring!',ru:'Ось диаграммы B начинается с {s}, поэтому маленькие различия кажутся огромными. Всегда смотри, откуда начинается ось!',ar:'يبدأ محور المخطط B من {s}، فتبدو الفروق الصغيرة ضخمة. تحقّق دائمًا من بداية المحور!'},
 exVal:{en:'Read across from the top of the bar to the scale.',uz:'Ustun tepasidan shkalaga qarab oʻqing.',ru:'Посмотри от верха столбца на шкалу.',ar:'اقرأ من أعلى العمود أفقيًا إلى المقياس.'},
 exPic:{en:'Each picture is worth {k}. Count the pictures and multiply.',uz:'Har bir rasm {k} ga teng. Rasmlarni sanab, koʻpaytiring.',ru:'Каждая картинка — это {k}. Посчитай картинки и умножь.',ar:'كل صورة تساوي {k}. عُدّ الصور واضرب.'},
 exMore:{en:'{a} − {b} = {d}.',uz:'{a} − {b} = {d}.',ru:'{a} − {b} = {d}.',ar:'{a} − {b} = {d}.'},
 exTot:{en:'Add them: {s} = {t}.',uz:'Qoʻshing: {s} = {t}.',ru:'Сложи: {s} = {t}.',ar:'اجمعها: {s} = {t}.'},
 exSort:{en:'In order: {s}.',uz:'Tartib bilan: {s}.',ru:'По порядку: {s}.',ar:'بالترتيب: {s}.'},
 exMean:{en:'Total {t} ÷ {n} = {m}.',uz:'Jami {t} ÷ {n} = {m}.',ru:'Сумма {t} ÷ {n} = {m}.',ar:'المجموع {t} ÷ {n} = {m}.'},
 exMiss:{en:'The total must be {m} × {n} = {t}. The others add to {s}, so the missing number is {t} − {s} = {x}.',uz:'Jami {m} × {n} = {t} boʻlishi kerak. Qolganlari {s}, demak yetishmayotgani {t} − {s} = {x}.',ru:'Сумма должна быть {m} × {n} = {t}. Остальные дают {s}, значит пропущено {t} − {s} = {x}.',ar:'يجب أن يكون المجموع {m} × {n} = {t}. والبقية مجموعها {s}، فالناقص {t} − {s} = {x}.'},
 chartA:{en:'Chart A',uz:'A diagramma',ru:'Диаграмма A',ar:'المخطط A'},chartB:{en:'Chart B',uz:'B diagramma',ru:'Диаграмма B',ar:'المخطط B'},
 howPict:{en:'Read the pictures and the key, then answer.',uz:'Rasmlar va kalitni oʻqing, soʻng javob bering.',ru:'Посмотри на картинки и ключ, затем ответь.',ar:'اقرأ الصور والمفتاح ثم أجب.'}
};
const datadetective_t=(k,v={})=>L4(DATADETECTIVE_T[k]).replace(/\{(\w+)\}/g,(_,x)=>v[x]!=null?v[x]:'');
G('datadetective',{title:'Data Detective',subj:'Math',ages:[6,14],desc:'Read pictograms, bar charts and line graphs, then find the mean and median.',
 t4:{en:'Data Detective',uz:'Maʼlumot izquvari',ru:'Детектив данных',ar:'محقق البيانات'},
 d4:{en:'Read pictograms, bar charts and line graphs, then find the mean and median.',uz:'Piktogramma, ustunli diagramma va grafiklarni oʻqing, keyin oʻrtacha va medianani toping.',ru:'Читай пиктограммы, диаграммы и графики, находи среднее и медиану.',ar:'اقرأ المخططات بالصور والأعمدة والخطوط، ثم جد الوسط والوسيط.'},
 run(ctx){
 css('ddcss',`.ddm{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:0 0 8px}.ddm button{min-height:44px;padding:0 14px;border-radius:22px;border:1px solid var(--line);background:var(--card);font-weight:700}.ddm button.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
 .ddc{max-width:520px;margin:6px auto 10px;padding:10px;border:1px solid var(--line);border-radius:16px;background:var(--card)}.ddc h4{margin:0 0 6px;text-align:center;font-size:15px}
 .ddc svg{width:100%;height:auto;display:block;touch-action:none;user-select:none;-webkit-user-select:none}
 .ddpr{display:grid;grid-template-columns:auto 1fr;gap:6px 10px;align-items:center}.ddpr .lb{display:flex;align-items:center;gap:6px;font-weight:700;font-size:14px;white-space:nowrap}.ddpr .lb .pic{width:26px;height:26px}
 .ddpr .ic{display:flex;flex-wrap:wrap;gap:2px}.ddpr .ic span{width:28px;height:28px;display:inline-block;overflow:hidden}.ddpr .ic span.h{width:14px}.ddpr .ic .pic{width:28px;height:28px;max-width:none}
 .ddkey{text-align:center;font-weight:800;margin-top:8px;display:flex;align-items:center;justify-content:center;gap:4px}.ddkey .pic{width:24px;height:24px}
 .ddtb{border-collapse:collapse;margin:6px auto;font-weight:700}.ddtb td,.ddtb th{border:1px solid var(--line);padding:5px 10px;text-align:center}.ddtb .pic{width:22px;height:22px;vertical-align:middle}.ddtb .tl{letter-spacing:1px;font-family:monospace;font-size:16px}
 .ddnums{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;direction:ltr}.ddnums b{min-width:40px;padding:6px 8px;border-radius:10px;background:var(--soft);text-align:center;font-size:18px}.ddnums b.q{background:transparent;border:2px dashed var(--brass)}
 .ddtwo{display:grid;grid-template-columns:1fr 1fr;gap:8px}.ddtwo .ddc{margin:0}`);
 const p=ctx.p,lang=curLang(),age=p.age!=null?+p.age:(p.grade!=null?p.grade+6:9);
 const ar=lang==='ar'?' dir="rtl" lang="ar"':'';
 const MODES=[['pict',6,9],['bar',6,14],['line',8,14],['avg',10,14]].filter(m=>(age>=m[1]||ctx.lvl>=10*(m[1]-age))&&age<=m[2]).map(m=>m[0]);
 if(!MODES.length)MODES.push('bar');
 p.gm=p.gm||{};let mode=MODES.includes(p.gm.datadetective)?p.gm.datadetective:(age>=12&&MODES.includes('avg')?'avg':age>=9&&MODES.includes('line')?'bar':MODES[0]);
 const T=n=>tier(ctx,n);
 const COL=['#9C7B45','#4E7A5A','#3F6E8C','#B0613E','#6A5A8C','#7C8A3E'];
 const NAMES=['Amina','Yusuf','Maryam','Bilal','Zaynab','Hamza','Safiya','Idris'];
 const nm=n=>String(n).replace('.',lang==='ru'||lang==='uz'?',':'.');
 const uniq=(ans,cands)=>{const s=[ans];cands.forEach(c=>{if(s.length<4&&c!=null&&!s.some(x=>String(x)===String(c))&&(typeof c!=='number'||c>=0))s.push(c)});let g=1;while(s.length<4&&typeof ans==='number'){const v=ans+g*(g%2?1:-1)*Math.ceil(g/2);if(v>=0&&!s.includes(v))s.push(v);g++}return shuffle(s)};
 const Q=(q,ans,cands,ex,skill)=>{const o=uniq(ans,cands);return{q,o:o.map(x=>typeof x==='number'?nm(x):String(x)),r:o.findIndex(x=>String(x)===String(ans)),ex,lang,gen:true,skill}};
 // ---- data sets ----
 function catSet(t,maxV,stepV){const th=pick(['fruit','drink','books','trees','flowers'].filter(x=>x!=='drink'||ART['🧃']));let cats;
  const n=t===0?4:rnd(4,5);
  if(th==='fruit')cats=shuffle(['🍎','🌴','🍇','🍊','🍌','🍉'].filter(e=>ART[e])).slice(0,n).map(e=>({e,l:L4(DATADETECTIVE_T.c[e])}));
  else if(th==='drink')cats=['🥛','🧃','🍵','💧'].filter(e=>ART[e]).map(e=>({e,l:L4(DATADETECTIVE_T.c[e])}));
  else if(th==='books')cats=shuffle(NAMES).slice(0,n).map(x=>({e:'📖',l:x}));
  else if(th==='trees')cats='ABCDE'.slice(0,n).split('').map(x=>({e:'🌳',l:datadetective_t('cls',{x})}));
  else cats='ABCDE'.slice(0,n).split('').map(x=>({e:'🌸',l:datadetective_t('bed',{x})}));
  let vals;let g=0;do{vals=cats.map(()=>stepV*rnd(1,Math.floor(maxV/stepV)))}while(g++<50&&new Set(vals).size<vals.length);
  return{th,title:datadetective_t(th),cats,vals}}
 function lineSet(t){const th=pick(['walk','plant','temp','pages']);let labels,vals;const half=t===2&&th==='walk';
  if(th==='plant'){labels=[1,2,3,4,5,6,7].map(n=>datadetective_t('wk',{n}));let v=rnd(1,3);vals=labels.map((_,i)=>i?(v+=rnd(0,t?4:2)):v)}
  else if(th==='temp'){labels=['6:00','9:00','12:00','15:00','18:00','21:00'];const pk=rnd(2,3),base=rnd(8,18);vals=labels.map((_,i)=>base+Math.max(0,(pk-Math.abs(i-pk)))*rnd(2,t?5:3)+(i>pk?-rnd(0,2):0))}
  else{labels=DATADETECTIVE_T.days.map(d=>L4(d));vals=labels.map(()=>th==='pages'?rnd(2,t?30:12):(half?rnd(2,16)/2:rnd(1,t?12:8)))}
  return{th,title:datadetective_t(th),labels,vals}}
 // ---- drawing ----
 const href=e=>ART[e]?`art/stk-${ART[e]}.webp`:'';
 function niceMax(v,step){return Math.ceil(v/step)*step}
 function barSVG(S,{step,label,editable,vals=S.vals,y0=0,max,wrong=[]}){const W=360,H=250,L=38,B=56,top=14,n=S.cats.length,cw=(W-L-8)/n;max=max||niceMax(Math.max(...S.vals)+(editable?step:0),label);
  const py=v=>H-B-(v-y0)/(max-y0)*(H-B-top);let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(S.title)}" class="ddsvg">`;
  for(let v=y0;v<=max+1e-9;v+=step){const lab=Math.abs((v-y0)%label)<1e-9;s+=`<line x1="${L}" x2="${W-6}" y1="${py(v)}" y2="${py(v)}" stroke="currentColor" stroke-opacity="${lab?.25:.1}"/>${lab?`<text x="${L-6}" y="${py(v)+4}" font-size="11" text-anchor="end" fill="currentColor">${nm(v)}</text>`:''}`}
  S.cats.forEach((c,i)=>{const x=L+i*cw+cw*.18,w=cw*.64,v=vals[i];if(v>y0)s+=`<rect x="${x}" y="${py(v)}" width="${w}" height="${py(y0)-py(v)}" rx="3" fill="${COL[i%COL.length]}" ${wrong.includes(i)?'stroke="#B33" stroke-width="3" stroke-dasharray="5 3"':''}/>`;
   if(editable)s+=`<rect class="ddcol" data-i="${i}" x="${L+i*cw}" y="${top-6}" width="${cw}" height="${H-B-top+6}" fill="transparent"/>`;
   const hx=href(c.e);s+=hx&&S.th!=='books'?`<image href="${hx}" x="${L+i*cw+cw/2-12}" y="${H-B+4}" width="24" height="24"/>`:'';
   s+=`<text x="${L+i*cw+cw/2}" y="${H-B+(hx&&S.th!=='books'?42:18)}" font-size="${n>4?10:11}" font-weight="700" text-anchor="middle" fill="currentColor">${esc(c.l.length>11?c.l.slice(0,10)+'…':c.l)}</text>`});
  s+=`<line x1="${L}" x2="${L}" y1="${top-4}" y2="${H-B}" stroke="currentColor"/><line x1="${L}" x2="${W-6}" y1="${H-B}" y2="${H-B}" stroke="currentColor"/></svg>`;return{svg:s,max,py,L,cw,H,B,top}}
 function lineSVG(S,step,label){const W=360,H=230,L=38,B=34,top=12,n=S.labels.length,max=niceMax(Math.max(...S.vals),label),min=0,dx=(W-L-40)/(n-1);
  const py=v=>H-B-(v-min)/(max-min)*(H-B-top),px=i=>L+10+i*dx;let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(S.title)}">`;
  for(let v=min;v<=max+1e-9;v+=step){const lab=Math.abs(v%label)<1e-9;s+=`<line x1="${L}" x2="${W-6}" y1="${py(v)}" y2="${py(v)}" stroke="currentColor" stroke-opacity="${lab?.25:.1}"/>${lab?`<text x="${L-6}" y="${py(v)+4}" font-size="11" text-anchor="end" fill="currentColor">${nm(v)}</text>`:''}`}
  S.labels.forEach((l,i)=>{s+=`<line x1="${px(i)}" x2="${px(i)}" y1="${top}" y2="${H-B}" stroke="currentColor" stroke-opacity=".08"/><text x="${px(i)}" y="${H-B+16}" font-size="${lang==='ar'?8:10}" font-weight="700" text-anchor="middle" fill="currentColor">${esc(l)}</text>`});
  s+=`<polyline points="${S.vals.map((v,i)=>px(i)+','+py(v)).join(' ')}" fill="none" stroke="${COL[2]}" stroke-width="3" stroke-linejoin="round"/>${S.vals.map((v,i)=>`<circle cx="${px(i)}" cy="${py(v)}" r="5" fill="${COL[0]}"/>`).join('')}`;
  s+=`<line x1="${L}" x2="${L}" y1="${top}" y2="${H-B}" stroke="currentColor"/><line x1="${L}" x2="${W-6}" y1="${H-B}" y2="${H-B}" stroke="currentColor"/></svg>`;return s}
 function pictHTML(S,k){return `<div class="ddpr">${S.cats.map((c,i)=>{const n=S.vals[i]/k,full=Math.floor(n),half=n-full>0;return `<div class="lb">${S.th==='books'?'':pic(c.e)}<span>${esc(c.l)}</span></div><div class="ic">${Array(full).fill(`<span>${pic(c.e)}</span>`).join('')}${half?`<span class="h">${pic(c.e)}</span>`:''}</div>`}).join('')}</div>
  <div class="ddkey"><span${ar}>${esc(datadetective_t('key'))}</span> ${pic(S.cats[0].e)} = ${k}</div>`}
 const card=(title,inner)=>`<div class="ddc"><h4${ar}>${esc(title)}</h4>${inner}</div>`;
 // ---- question builders ----
 function catQs(S,t,ex){const v=S.vals,c=S.cats.map(x=>x.l),n=v.length,qs=[];const iMax=v.indexOf(Math.max(...v)),iMin=v.indexOf(Math.min(...v));
  const i=rnd(0,n-1);qs.push(Q(datadetective_t(S.kind==='pict'?'qHow':'qHowB',{c:c[i]}),v[i],[v[i]+S.step,v[i]-S.step,v[(i+1)%n]],ex,'reading charts'));
  qs.push(Math.random()<.6?Q(datadetective_t('qMost'),c[iMax],shuffle(c.filter((_,j)=>j!==iMax)),'', 'reading charts'):Q(datadetective_t('qLeast'),c[iMin],shuffle(c.filter((_,j)=>j!==iMin)),'','reading charts'));
  let a=rnd(0,n-1),b=rnd(0,n-1),g=0;while((a===b||v[a]===v[b])&&g++<30){a=rnd(0,n-1);b=rnd(0,n-1)}if(v[a]<v[b])[a,b]=[b,a];
  const tot=v.reduce((x,y)=>x+y,0);
  if(t===0)qs.push(Q(datadetective_t('qMore',{a:c[a],b:c[b]}),v[a]-v[b],[v[a]+v[b],v[a],v[a]-v[b]+S.step],datadetective_t('exMore',{a:v[a],b:v[b],d:v[a]-v[b]}),'comparing data'));
  else qs.push(pick([Q(datadetective_t('qMore',{a:c[a],b:c[b]}),v[a]-v[b],[v[a]+v[b],v[a],v[a]-v[b]+S.step],datadetective_t('exMore',{a:v[a],b:v[b],d:v[a]-v[b]}),'comparing data'),
   Q(datadetective_t('qTot'),tot,[tot+S.step,tot-S.step,tot+2*S.step],datadetective_t('exTot',{s:v.join(' + '),t:tot}),'adding data'),
   (()=>{const th=v[rnd(0,n-1)];const k=v.filter(x=>x>th).length;return Q(datadetective_t('qOver',{n:th}),k,[k+1,k-1,n],'','reading charts')})()]));
  return qs}
 function lineQs(S,t){const v=S.vals,l=S.labels,n=v.length,qs=[];const i=rnd(0,n-1);
  qs.push(Q(datadetective_t('qDay',{d:l[i]}),v[i],[v[i]+1,v[i]-1,v[(i+1)%n]],datadetective_t('exVal'),'line graphs'));
  const hi=v.indexOf(Math.max(...v)),lo=v.indexOf(Math.min(...v));
  qs.push(Math.random()<.5||t===0?Q(datadetective_t('qHigh'),l[hi],shuffle(l.filter((_,j)=>j!==hi&&v[j]!==v[hi])),'','line graphs'):Q(datadetective_t('qLow'),l[lo],shuffle(l.filter((_,j)=>j!==lo&&v[j]!==v[lo])),'','line graphs'));
  let a=rnd(0,n-2),b=rnd(a+1,n-1),g=0;while(v[a]===v[b]&&g++<20){a=rnd(0,n-2);b=rnd(a+1,n-1)}
  const d=+Math.abs(v[b]-v[a]).toFixed(1);
  if(t<2)qs.push(Q(datadetective_t('qChg',{a:l[a],b:l[b]}),d,[v[b],v[a],+(d+1).toFixed(1),v[a]+v[b]],datadetective_t('exMore',{a:nm(Math.max(v[a],v[b])),b:nm(Math.min(v[a],v[b])),d:nm(d)}),'line graphs'));
  else{const ups=v.slice(1).map((x,j)=>x-v[j]);const m=Math.max(...ups);if(m>0&&ups.filter(x=>x===m).length===1){const j=ups.indexOf(m),pr=j=>`${l[j]} → ${l[j+1]}`;
    qs.push(Q(datadetective_t('qBigUp'),pr(j),shuffle(ups.map((_,k)=>k).filter(k=>k!==j)).slice(0,3).map(pr),'', 'line graphs'))}
   else{const tot=+v.reduce((x,y)=>x+y,0).toFixed(1);qs.push(Q(datadetective_t('qTot'),tot,[tot+1,tot-2,tot+5],datadetective_t('exTot',{s:v.map(nm).join(' + '),t:nm(tot)}),'line graphs'))}}
  return qs}
 const ATH=['a_dates','a_mins','a_seed','a_goals','a_steps'];
 function avgSet(t){const n=t===0?pick([5,7]):pick([5,6,7,8]),th=pick(ATH),hi={a_dates:9,a_mins:40,a_seed:20,a_goals:6,a_steps:12}[th];let v;
  for(let g=0;g<200;g++){v=Array.from({length:n},()=>rnd(th==='a_goals'?0:1,hi));if(t===0){const m=pick(v);v[rnd(0,n-1)]=m;v[rnd(0,n-1)]=m}
   const cnt={};v.forEach(x=>cnt[x]=(cnt[x]||0)+1);const top=Math.max(...Object.values(cnt));const modes=Object.keys(cnt).filter(k=>cnt[k]===top);
   const sum=v.reduce((a,b)=>a+b,0);if(t===0&&(modes.length!==1||top<2))continue;if(t>=1&&sum%n)continue;break}
  return{th,n,v,title:datadetective_t(th,{n})}}
 function numsHTML(v,q){return `<div class="ddnums">${v.map((x,i)=>i===q?'<b class="q">?</b>':`<b>${nm(x)}</b>`).join('')}</div>`}
 function dotPlot(v){const lo=Math.min(...v),hi=Math.max(...v),W=360,H=110,L=20,R=W-20,span=Math.max(1,hi-lo),px=x=>L+(x-lo)/span*(R-L),cnt={};let s=`<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">`;
  const stepL=span>20?5:span>10?2:1;for(let x=lo;x<=hi;x++){if((x-lo)%stepL===0||x===hi)s+=`<text x="${px(x)}" y="${H-4}" font-size="10" text-anchor="middle" fill="currentColor">${x}</text>`}
  v.forEach(x=>{cnt[x]=(cnt[x]||0)+1;s+=`<circle cx="${px(x)}" cy="${H-24-(cnt[x]-1)*13}" r="5.5" fill="${COL[1]}"/>`});return s+`<line x1="${L-8}" x2="${R+8}" y1="${H-16}" y2="${H-16}" stroke="currentColor"/></svg>`}
 function avgQs(S,t){const v=S.v,n=v.length,s=[...v].sort((a,b)=>a-b),sum=v.reduce((a,b)=>a+b,0),med=n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2,rg=s[n-1]-s[0];
  const cnt={};v.forEach(x=>cnt[x]=(cnt[x]||0)+1);const md=+Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0];const so=datadetective_t('exSort',{s:s.join(', ')});
  const pre=card(S.title,numsHTML(v)+dotPlot(v));const qs=[];
  const qMed=Q(datadetective_t('qMed'),med,[+(sum/n).toFixed(1),v[Math.floor(n/2)],s[Math.floor(n/2)]+1,md],so,'median'),qRg=Q(datadetective_t('qRange'),rg,[s[n-1],s[0]+s[n-1],rg+1],so,'range');
  if(t===0){qs.push(Q(datadetective_t('qMode'),md,[s[n-1],med,s[0]],so,'mode'),qMed,qRg)}
  else{const m=sum/n;qs.push(Q(datadetective_t('qMean'),m,[med,m+1,m-1,Math.round(sum/(n-1))],datadetective_t('exMean',{t:sum,n,m}),'mean'),qMed,t===2?missQ(S):qRg)}
  qs.forEach(q=>{if(!q.pre)q.pre=pre});
  if(t===2){if(age>=12&&Math.random()<.6)qs[2]=misQ();else if(Math.random()<.5)qs[1]=outQ(S)}
  return qs}
 function missQ(S){const v=S.v,n=v.length,m=v.reduce((a,b)=>a+b,0)/n,k=rnd(0,n-1),x=v[k],rest=v.reduce((a,b)=>a+b,0)-x;
  return{...Q(datadetective_t('qMiss',{n,m}),x,[m,x+1,x-1,x+n],datadetective_t('exMiss',{m,n,t:m*n,s:rest,x}),'mean'),pre:card(S.title,numsHTML(v,k))}}
 function outQ(S){const v=[...S.v];v[0]=Math.max(...v)*4+rnd(5,15);const o=[datadetective_t('oMed'),datadetective_t('oMean'),datadetective_t('oRange')];const sh=shuffle(o);
  return{q:datadetective_t('qOut'),o:sh,r:sh.indexOf(o[0]),ex:datadetective_t('exOut'),lang,gen:true,skill:'averages',pre:card(S.title,numsHTML(v)+dotPlot(v))}}
 function misQ(){const S=catSet(1,10,1);S.vals=S.cats.map(()=>rnd(46,54));const st=40;
  const A=barSVG(S,{step:10,label:10,max:60}).svg,B=barSVG(S,{step:2,label:4,y0:st,max:56}).svg;const o=[datadetective_t('oAxis'),datadetective_t('oMoreD'),datadetective_t('oWide'),datadetective_t('oNew')];const sh=shuffle(o);
  return{q:datadetective_t('qMis'),o:sh,r:sh.indexOf(o[0]),ex:datadetective_t('exMis',{s:st}),lang,gen:true,skill:'misleading graphs',pre:`<div class="ddtwo">${card(datadetective_t('chartA'),A)}${card(datadetective_t('chartB'),B)}</div>`}}
 // ---- rounds ----
 function bar(){return `<div class="ddm">${mxModeBar(MODES.map(m=>[m,DATADETECTIVE_T['m_'+m],DATADETECTIVE_T['d_'+m]]),mode)}</div>`}
 function bindBar(){mxBindModes(ctx.el,m=>{mode=m;p.gm.datadetective=mode;save();round()})}
 function ask(items){// mode chips stay above the quiz
  quizRun(ctx,{items,title:datadetective_t('title')+' · '+datadetective_t('m_'+mode),skill:'data',onDone:()=>round()});
  const h=document.createElement('div');h.innerHTML=bar();ctx.el.prepend(h.firstChild);bindBar()}
 function round(){if(!ctx.el.isConnected)return;const t=T(3);
  if(mode==='pict'){const k=t===2?2:1,S=catSet(t,t===0?6:t===1?10:16,1);S.kind='pict';S.step=1;
   const pre=card(S.title,pictHTML(S,k));const it=catQs(S,t,datadetective_t('exPic',{k}));it.forEach(q=>q.pre=pre);return ask(it)}
  if(mode==='bar'){const step=[1,2,5][t],label=[1,2,10][t],S=catSet(t,[8,20,50][t],step);S.kind='bar';S.step=step;return build(S,step,label,t)}
  if(mode==='line'){const S=lineSet(t);const mx=Math.max(...S.vals),step=mx>20?5:mx>10?2:1,label=mx>20?10:step*(t?2:1);const pre=card(S.title,lineSVG(S,step,label));const it=lineQs(S,t);it.forEach(q=>q.pre=pre);return ask(it)}
  const S=avgSet(t);return ask(avgQs(S,t))}
 // build-the-chart step (tap/drag each column to the value in the table)
 function build(S,step,label,t){const cur=S.cats.map(()=>0);let first=true,wrong=[];
  const max=niceMax(Math.max(...S.vals)+step,label);
  const table=`<table class="ddtb"${ar}><tr>${S.cats.map(c=>`<th>${S.th==='books'?'':pic(c.e)} ${esc(c.l)}</th>`).join('')}</tr><tr>${S.vals.map(v=>`<td class="${t===0?'tl':''}">${t===0?tallyStr(v):nm(v)}</td>`).join('')}</tr></table>`;
  function draw(){ctx.el.innerHTML=`${bar()}<div class="row" style="justify-content:center;gap:8px;align-items:center"><p class="prompt" style="margin:4px 0"${ar}>${esc(datadetective_t('build'))}</p>${sayBtn(datadetective_t('build'),lang,esc(datadetective_t('listen')))}</div>
   ${card(S.title,table)}<div class="ddc" id="ddb">${barSVG(S,{step,label,editable:true,vals:cur,max,wrong}).svg}</div>
   <div class="row" style="justify-content:center"><button class="btn pri" id="ddck">${esc(datadetective_t('check'))}</button></div><div class="fb" id="ddfb" style="text-align:center"${ar}></div>`;bindBar();bindEdit();$('#ddck',ctx.el).onclick=check}
  function redraw(){const box=$('#ddb',ctx.el);if(box)box.innerHTML=barSVG(S,{step,label,editable:true,vals:cur,max,wrong}).svg}
  function bindEdit(){const box=$('#ddb',ctx.el);if(!box)return;const G0=barSVG(S,{step,label,editable:true,vals:cur,max});let dragI=null,pid=null;
   const setFrom=e=>{const svg=$('svg',box),m=svg&&svg.getScreenCTM();if(!m)return;const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const q=pt.matrixTransform(m.inverse());
    const i=dragI!=null?dragI:Math.floor((q.x-G0.L)/G0.cw);if(i<0||i>=cur.length)return;dragI=i;
    const v=Math.max(0,Math.min(max,Math.round((G0.H-G0.B-q.y)/(G0.H-G0.B-G0.top)*max/step)*step));if(v!==cur[i]){cur[i]=v;wrong=wrong.filter(x=>x!==i);sfx('tap');redraw()}};
   box.style.touchAction='none';
   box.onpointerdown=e=>{if(ctx.busy)return;e.preventDefault();dragI=null;pid=e.pointerId;try{box.setPointerCapture(pid)}catch(_){}setFrom(e)};
   box.onpointermove=e=>{if(pid===e.pointerId&&dragI!=null)setFrom(e)};
   box.onpointerup=box.onpointercancel=()=>{pid=null;dragI=null}}
  function check(){wrong=cur.map((v,i)=>v===S.vals[i]?-1:i).filter(i=>i>=0);
   if(wrong.length){first=false;sfx('bad');redraw();const f=$('#ddfb',ctx.el);f.className='fb bad';f.textContent=datadetective_t('bWrong');autoSay(datadetective_t('bWrong'),lang);return}
   sfx('good');ctx.task(first,'bar charts',{star:false});const f=$('#ddfb',ctx.el);f.className='fb ok';f.textContent=datadetective_t('bOk');
   setTimeout(()=>{if(!ctx.el.isConnected)return;const pre=card(S.title,barSVG(S,{step,label}).svg);const it=catQs(S,t,datadetective_t('exVal'));it.forEach(q=>q.pre=pre);ask(it)},900)}
  draw();autoSay(datadetective_t('build'),lang)}
 function tallyStr(v){return Array(Math.floor(v/5)).fill('<s>||||</s>').join(' ')+(v%5?' '+'|'.repeat(v%5):'')}
 round();
}});
