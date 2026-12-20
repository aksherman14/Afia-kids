G('patterns',{title:'Pattern Builder',subj:'Logic',desc:'Spot the rule and continue the pattern — shapes, numbers, mosque tiles and grids.',run(ctx){
 css('pcss',`.pnm{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:0 0 8px}.pnm .chip{min-height:40px;font-size:14px;max-width:none}.pnmd{text-align:center;font-size:14px;color:var(--mut);margin:0 auto 8px;max-width:520px}.pnm .chip.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
 .pnp{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;text-align:center}.pnp .prompt{margin:6px 0}
 .pseq{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;margin:12px 0}.ps{width:58px;height:58px;border-radius:12px;display:grid;place-items:center;background:var(--soft);font-weight:800;font-size:20px;position:relative}.ps.e{border:2px dashed var(--brass);background:transparent}
 .ps.u{outline:3px solid var(--brass);outline-offset:2px}.ps.wide{width:auto;min-width:58px;padding:0 10px}.big .ps{width:84px;height:84px}.big .ps .pic,.big .popt .pic{width:64px;height:64px}
 .pobj .pic{width:42px;height:42px}.ps svg{display:block}.ps .lb{position:absolute;bottom:-18px;left:0;right:0;font-size:11px;font-weight:700;white-space:nowrap;text-align:center}
 .popts{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:8px auto;max-width:560px}.popt{min-height:64px;min-width:72px;padding:8px 12px;border-radius:16px;border:2px solid var(--line);background:var(--card);font-weight:800;font-size:20px;display:flex;align-items:center;justify-content:center;gap:3px;flex-wrap:wrap;box-shadow:0 3px 0 var(--line)}
 .popt.on{border-color:var(--brass);box-shadow:0 0 0 3px color-mix(in srgb,var(--brass) 30%,transparent)}.popt.ok{border-color:var(--ok);background:var(--okbg)}.popt.bad{border-color:var(--bad);background:var(--badbg)}.big .popt{min-height:96px;min-width:96px}
 .mat{display:grid;grid-template-columns:repeat(3,78px);gap:6px;justify-content:center;margin:12px auto}.mat div{height:78px;border-radius:12px;background:var(--soft);display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:2px;padding:4px}.mat .q{border:2px dashed var(--brass);background:transparent;font-size:28px;font-weight:800}
 .tg{display:grid;gap:3px;justify-content:center;margin:10px auto}.tg>*{width:var(--c,52px);height:var(--c,52px);border-radius:6px;padding:0;border:0;background:#F4ECD8;display:block;overflow:hidden}.tg .q{border:2px dashed var(--brass);background:transparent;display:grid;place-items:center;font-weight:800;font-size:22px}
 .tg .ax{outline:2px solid var(--brass)}.tg .on{background:#1F5F8B}.tg .wr{box-shadow:inset 0 0 0 3px #B0413E}.tg.mir{position:relative}
 .tsp{transition:transform .35s}.pnum{display:grid;grid-template-columns:repeat(4,64px);gap:6px;justify-content:center;margin:8px auto}.pnum button{min-height:56px;border-radius:12px;border:2px solid var(--line);background:var(--card);font-weight:800;font-size:20px}
 .pdisp{min-width:120px;min-height:56px;border-radius:12px;border:2px solid var(--brass);display:inline-grid;place-items:center;font-size:24px;font-weight:800;padding:0 12px}
 .pcap{text-align:center;font-weight:700;margin:4px 0}.pgal{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0}.pgal button{padding:4px;border-radius:10px;border:1px solid var(--line);background:var(--card)}
 .pmk{display:grid;gap:2px;justify-content:center;margin:8px auto;touch-action:manipulation}.pmk button{width:var(--c,40px);height:var(--c,40px);border:1px solid var(--line);background:#F4ECD8;padding:0;border-radius:4px;overflow:hidden}
 .pdc{width:84px;height:84px;border-radius:12px;display:grid;place-items:center;text-align:center;font-weight:800;font-size:13px;background:var(--soft);padding:4px}.pdc.fri{box-shadow:inset 0 0 0 3px var(--brass)}`);
 const TX={
  m_mix:{en:'Mix',uz:'Aralash',ru:'Микс',ar:'منوّع'},m_shapes:{en:'Shapes',uz:'Shakllar',ru:'Фигуры',ar:'أشكال'},m_day:{en:'My day',uz:'Mening kunim',ru:'Мой день',ar:'يومي'},m_tiles:{en:'Mosque tiles',uz:'Masjid naqshlari',ru:'Узоры мечети',ar:'زخارف المسجد'},
  m_numbers:{en:'Numbers',uz:'Sonlar',ru:'Числа',ar:'أعداد'},m_grid:{en:'Grid',uz:'Jadval',ru:'Таблица',ar:'شبكة'},m_star:{en:'Build a star',uz:'Yulduz chiz',ru:'Построй звезду',ar:'ارسم نجمة'},m_maker:{en:'Pattern maker',uz:'Naqsh yasash',ru:'Создай узор',ar:'صانع الزخارف'},m_daily:{en:'Daily puzzle',uz:'Kunlik jumboq',ru:'Задача дня',ar:'لغز اليوم'},
  listen:{en:'Listen',uz:'Tingla',ru:'Слушать',ar:'استمع'},check:{en:'Check',uz:'Tekshirish',ru:'Проверить',ar:'تحقّق'},undo:{en:'Undo',uz:'Orqaga',ru:'Отменить',ar:'تراجع'},
  q_b1:{en:'What comes next? Fill the empty space.',uz:'Keyin nima keladi? Boʻsh joyni toʻldir.',ru:'Что дальше? Заполни пустое место.',ar:'ماذا يأتي بعد ذلك؟ املأ المكان الفارغ.'},
  q_bn:{en:'What comes next? Fill the {n} empty spaces.',uz:'Keyin nima keladi? {n} ta boʻsh joyni toʻldir.',ru:'Что дальше? Заполни пустые места ({n}).',ar:'ماذا يأتي بعد ذلك؟ املأ الأماكن الفارغة ({n}).'},
  q_num:{en:'What number comes next?',uz:'Keyin qaysi son keladi?',ru:'Какое число следующее?',ar:'ما العدد التالي؟'},q_free:{en:'Type the number that comes next.',uz:'Keyingi sonni yoz.',ru:'Набери следующее число.',ar:'اكتب العدد التالي.'},
  q_let:{en:'What letter comes next?',uz:'Keyin qaysi harf keladi?',ru:'Какая буква следующая?',ar:'ما الحرف التالي؟'},q_hij:{en:'These are Hijri month numbers. Which month number comes next?',uz:'Bular hijriy oylar raqamlari. Keyingi oy raqami qaysi?',ru:'Это номера месяцев хиджры. Какой номер следующий?',ar:'هذه أرقام الأشهر الهجرية. ما رقم الشهر التالي؟'},
  q_grid:{en:'Which tile completes the grid?',uz:'Qaysi katak jadvalni toʻldiradi?',ru:'Какая плитка дополняет таблицу?',ar:'أي بلاطة تُكمل الشبكة؟'},
  q_tile1:{en:'Which tile comes next?',uz:'Keyin qaysi naqsh keladi?',ru:'Какая плитка следующая?',ar:'أي بلاطة تأتي بعد ذلك؟'},
  q_rot:{en:'Tap the empty tile to turn it until it fits the pattern. Then press Check.',uz:'Oxirgi naqshni bosib aylantir, toki u naqshga mos kelsin. Keyin Tekshirishni bos.',ru:'Нажимай на последнюю плитку, чтобы повернуть её, пока она не подойдёт к узору. Потом нажми «Проверить».',ar:'اضغط على البلاطة الأخيرة لتدويرها حتى تناسب النمط، ثم اضغط تحقّق.'},
  q_mir:{en:'Make the other half a mirror image. Tap the squares.',uz:'Ikkinchi yarmini koʻzgudagi aksidek qil. Kataklarni bos.',ru:'Сделай вторую половину зеркальной. Нажимай на клетки.',ar:'اجعل النصف الآخر صورة مرآة. اضغط على المربعات.'},
  q_tess:{en:'Which tile is missing from the pattern?',uz:'Naqshda qaysi katak yetishmayapti?',ru:'Какой плитки не хватает в узоре?',ar:'أي بلاطة ناقصة من النمط؟'},
  q_ord:{en:'In one full turn, how many times does this tile look exactly the same as at the start? Try the Spin button.',uz:'Bir toʻliq aylanishda bu naqsh necha marta avvalgidek koʻrinadi? Aylantirish tugmasini sinab koʻr.',ru:'Сколько раз за полный оборот эта плитка выглядит так же, как в начале? Попробуй кнопку «Крутить».',ar:'كم مرة تبدو هذه البلاطة كما هي في دورة كاملة؟ جرّب زر التدوير.'},
  q_sal:{en:'Which time of day comes next?',uz:'Kunning qaysi vaqti keyin keladi?',ru:'Какое время дня наступает дальше?',ar:'أي وقت من اليوم يأتي بعد ذلك؟'},q_dday:{en:'Which day comes next?',uz:'Keyin qaysi kun keladi?',ru:'Какой день следующий?',ar:'أي يوم يأتي بعد ذلك؟'},q_dgrow:{en:'What comes next as the plant grows?',uz:'Oʻsimlik oʻsganda keyin nima boʻladi?',ru:'Что будет дальше, когда растение растёт?',ar:'ماذا يأتي بعد ذلك عندما تنمو النبتة؟'},
  q_mid:{en:'What is missing?',uz:'Nima yetishmayapti?',ru:'Чего не хватает?',ar:'ما الناقص؟'},
  st1:{en:'Use the compass: tap to draw a circle.',uz:'Pargardan foydalan: doira chizish uchun bos.',ru:'Возьми циркуль: нажми, чтобы нарисовать круг.',ar:'استخدم الفرجار: اضغط لترسم دائرة.'},
  st2:{en:'Use the straightedge: tap to draw a {s} inside the circle.',uz:'Chizgʻichdan foydalan: doira ichida {s} chizish uchun bos.',ru:'Возьми линейку: нажми, чтобы нарисовать {s} в круге.',ar:'استخدم المسطرة: اضغط لترسم {s} داخل الدائرة.'},
  st3:{en:'Tap Turn to turn a second {s}. Stop when you see a {p}-point star, then press Done.',uz:'Ikkinchi {s}ni aylantirish uchun Burish tugmasini bos. {p} burchakli yulduz koʻringanda toʻxta va Tayyorni bos.',ru:'Нажимай «Повернуть», чтобы повернуть второй {s}. Остановись, когда увидишь {p}-конечную звезду, и нажми «Готово».',ar:'اضغط تدوير لتدوير {s} ثانٍ. توقّف عندما ترى نجمة بـ{p} رؤوس ثم اضغط تمّ.'},
  sq:{en:'square',uz:'kvadrat',ru:'квадрат',ar:'مربعًا'},tri:{en:'triangle',uz:'uchburchak',ru:'треугольник',ar:'مثلثًا'},
  stp:{en:'How many points does your star have?',uz:'Yulduzingning nechta uchi bor?',ru:'Сколько лучей у твоей звезды?',ar:'كم رأسًا لنجمتك؟'},std:{en:'What is the smallest turn (in degrees) that made the star?',uz:'Yulduz hosil qilgan eng kichik burilish necha gradus?',ru:'Какой самый маленький поворот (в градусах) дал звезду?',ar:'ما أصغر دوران (بالدرجات) صنع النجمة؟'},
  notyet:{en:'Not a star yet — keep turning.',uz:'Hali yulduz emas — aylantirishda davom et.',ru:'Пока не звезда — поворачивай дальше.',ar:'ليست نجمة بعد — تابع التدوير.'},
  turn:{en:'Turn ↻',uz:'Burish ↻',ru:'Повернуть ↻',ar:'تدوير ↻'},done:{en:'Done',uz:'Tayyor',ru:'Готово',ar:'تمّ'},draw:{en:'Draw',uz:'Chiz',ru:'Рисовать',ar:'ارسم'},spin:{en:'Spin',uz:'Aylantirish',ru:'Крутить',ar:'تدوير'},
  w_build:{en:'Pattern complete!',uz:'Naqsh tayyor!',ru:'Узор готов!',ar:'اكتمل النمط!'},w_num:{en:'You found the rule: {r}',uz:'Qoidani topding: {r}',ru:'Ты нашёл правило: {r}',ar:'وجدتَ القاعدة: {r}'},
  w_grid:{en:'Grid complete!',uz:'Jadval toʻldi!',ru:'Таблица готова!',ar:'اكتملت الشبكة!'},w_day:{en:'Well done — you know the order!',uz:'Barakalla — tartibni bilasan!',ru:'Молодец — ты знаешь порядок!',ar:'أحسنت — أنت تعرف الترتيب!'},
  w_tile:{en:'Beautiful tile pattern! Craftsmen in Isfahan, Samarkand and Fez drew star patterns like these with only a compass and a straightedge.',uz:'Chiroyli naqsh! Isfahon, Samarqand va Fas ustalari bunday yulduz naqshlarni faqat pargar va chizgʻich bilan chizishgan.',ru:'Красивый узор! Мастера Исфахана, Самарканда и Феса рисовали такие звёздные узоры только циркулем и линейкой.',ar:'زخرفة جميلة! رسم الحرفيون في أصفهان وسمرقند وفاس مثل هذه النجوم بالفرجار والمسطرة فقط.'},
  w_star:{en:'You built a star with a compass and a straightedge — just like the craftsmen of Isfahan, Samarkand and Fez!',uz:'Yulduzni pargar va chizgʻich bilan chizding — xuddi Isfahon, Samarqand va Fas ustalari kabi!',ru:'Ты построил звезду циркулем и линейкой — как мастера Исфахана, Самарканда и Феса!',ar:'بنيتَ نجمة بالفرجار والمسطرة — مثل حرفيي أصفهان وسمرقند وفاس!'},
  w_daily:{en:'Today’s family puzzle solved!',uz:'Bugungi oilaviy jumboq yechildi!',ru:'Семейная задача дня решена!',ar:'حُلّ لغز العائلة اليوم!'},
  again:{en:'Solved again — today’s star is already yours. Ask your family to try it too!',uz:'Yana yechding — bugungi yulduz allaqachon seniki. Oilangdan ham sinab koʻrishni soʻra!',ru:'Снова решено — звезда дня уже твоя. Предложи семье тоже попробовать!',ar:'حُلّ مرة أخرى — نجمة اليوم لك. اطلب من عائلتك أن تجرّبه أيضًا!'},
  look:{en:'Not quite — look at how the pattern repeats.',uz:'Unchalik emas — naqsh qanday takrorlanishiga qara.',ru:'Не совсем — посмотри, как повторяется узор.',ar:'ليس تمامًا — انظر كيف يتكرر النمط.'},
  unit:{en:'Hint: the pattern repeats every {n}. Look at the glowing part.',uz:'Yordam: naqsh har {n} tada takrorlanadi. Yongan qismga qara.',ru:'Подсказка: узор повторяется каждые {n}. Посмотри на подсвеченную часть.',ar:'تلميح: يتكرر النمط كل {n}. انظر إلى الجزء المضيء.'},
  h_num:{en:'Look at how each number changes.',uz:'Har bir son qanday oʻzgarishiga qara.',ru:'Посмотри, как меняется каждое число.',ar:'انظر كيف يتغير كل عدد.'},h_rule:{en:'Hint: {r}.',uz:'Yordam: {r}.',ru:'Подсказка: {r}.',ar:'تلميح: {r}.'},
  h_grid:{en:'Look across each row, then down each column.',uz:'Har bir qatorga, soʻng har bir ustunga qara.',ru:'Посмотри на каждую строку, потом на каждый столбец.',ar:'انظر إلى كل صف ثم إلى كل عمود.'},
  h_grid2:{en:'Hint: every row keeps one thing the same, and every column keeps another thing the same.',uz:'Yordam: har bir qatorda bir narsa, har bir ustunda boshqa narsa bir xil qoladi.',ru:'Подсказка: в каждой строке одно свойство одинаковое, а в каждом столбце — другое.',ar:'تلميح: كل صف يحافظ على شيء واحد، وكل عمود يحافظ على شيء آخر.'},
  h_tile:{en:'Look at the tiles that repeat.',uz:'Takrorlanadigan naqshlarga qara.',ru:'Посмотри, какие плитки повторяются.',ar:'انظر إلى البلاطات المتكررة.'},h_mir:{en:'Some squares don’t match yet — look at the red edges.',uz:'Ba’zi kataklar hali mos emas — qizil chetlarga qara.',ru:'Некоторые клетки ещё не совпадают — посмотри на красные рамки.',ar:'بعض المربعات لا تتطابق بعد — انظر إلى الحواف الحمراء.'},
  h_rot:{en:'Look at which way the leaf points in the tiles before.',uz:'Oldingi naqshlarda barg qaysi tomonga qaraganiga e’tibor ber.',ru:'Посмотри, куда смотрит лист на предыдущих плитках.',ar:'انظر إلى اتجاه الورقة في البلاطات السابقة.'},
  h_ord:{en:'Tap Spin and count how many times it looks the same before it is back to the start.',uz:'Aylantirishni bos va boshiga qaytguncha necha marta bir xil koʻrinishini sana.',ru:'Нажимай «Крутить» и считай, сколько раз она выглядит так же, пока не вернётся в начало.',ar:'اضغط تدوير وعُدّ كم مرة تبدو كما هي قبل أن تعود إلى البداية.'},
  h_day:{en:'Think about what happens first, then next.',uz:'Avval nima boʻlishini, keyin nima boʻlishini oʻyla.',ru:'Подумай, что бывает сначала, а что потом.',ar:'فكّر ماذا يحدث أولًا ثم بعده.'},
  soft:{en:'Let’s try another one!',uz:'Boshqasini sinab koʻramiz!',ru:'Попробуем другой!',ar:'لنجرّب غيره!'},
  mk_tip:{en:'Pick a tile and a colour, then tap the squares. Tap a tile again to turn it.',uz:'Naqsh va rang tanla, keyin kataklarni bos. Aylantirish uchun yana bos.',ru:'Выбери плитку и цвет, потом нажимай на клетки. Нажми ещё раз, чтобы повернуть.',ar:'اختر بلاطة ولونًا ثم اضغط على المربعات. اضغط مرة أخرى للتدوير.'},
  mk_mir:{en:'Mirror',uz:'Koʻzgu',ru:'Зеркало',ar:'مرآة'},mk_rep:{en:'Repeat',uz:'Takrorlash',ru:'Повторить',ar:'كرّر'},mk_clr:{en:'Clear',uz:'Tozalash',ru:'Очистить',ar:'امسح'},mk_save:{en:'Save',uz:'Saqlash',ru:'Сохранить',ar:'احفظ'},mk_er:{en:'Eraser',uz:'Oʻchirgich',ru:'Ластик',ar:'ممحاة'},
  mk_mine:{en:'My patterns',uz:'Mening naqshlarim',ru:'Мои узоры',ar:'زخارفي'},mk_saved:{en:'Saved to My patterns!',uz:'Mening naqshlarimga saqlandi!',ru:'Сохранено в «Мои узоры»!',ar:'حُفظت في زخارفي!'},
  ea:{en:'Arabic numerals: ٠ = 0, ١ = 1, ٢ = 2, ٣ = 3, ٤ = 4, ٥ = 5, ٦ = 6, ٧ = 7, ٨ = 8, ٩ = 9',uz:'Arab raqamlari: ٠ = 0, ١ = 1, ٢ = 2, ٣ = 3, ٤ = 4, ٥ = 5, ٦ = 6, ٧ = 7, ٨ = 8, ٩ = 9',ru:'Арабские цифры: ٠ = 0, ١ = 1, ٢ = 2, ٣ = 3, ٤ = 4, ٥ = 5, ٦ = 6, ٧ = 7, ٨ = 8, ٩ = 9',ar:'الأرقام: ٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩'},
  r_add:{en:'add {k} each time',uz:'har safar {k} qoʻsh',ru:'прибавляй {k} каждый раз',ar:'أضف {k} في كل مرة'},r_sub:{en:'subtract {k} each time',uz:'har safar {k} ayir',ru:'вычитай {k} каждый раз',ar:'اطرح {k} في كل مرة'},
  r_mul:{en:'multiply by {k} each time',uz:'har safar {k} ga koʻpaytir',ru:'умножай на {k} каждый раз',ar:'اضرب في {k} في كل مرة'},r_half:{en:'halve each time',uz:'har safar ikkiga boʻl',ru:'дели пополам каждый раз',ar:'اقسم على 2 في كل مرة'},
  r_alt:{en:'add {a}, then add {b}, again and again',uz:'navbat bilan {a} va {b} qoʻsh',ru:'прибавляй по очереди {a} и {b}',ar:'أضف {a} ثم {b} بالتناوب'},
  r_tas:{en:'a tasbih has 33 beads in 3 groups of 11 — count by 11',uz:'tasbehda 33 ta munchoq bor, 11 tadan 3 guruh — 11 tadan sana',ru:'на тасбихе 33 бусины, 3 группы по 11 — считай по 11',ar:'في المسبحة 33 حبة في 3 مجموعات من 11 — عُدّ بالأحد عشر'},
  r_sq:{en:'square numbers: n × n',uz:'kvadrat sonlar: n × n',ru:'квадраты чисел: n × n',ar:'الأعداد المربعة: n × n'},r_cube:{en:'cube numbers: n × n × n',uz:'kub sonlar: n × n × n',ru:'кубы чисел: n × n × n',ar:'الأعداد المكعبة: n × n × n'},
  r_grow:{en:'add one more each time (+{a}, +{b}, +{c}…)',uz:'har safar bittaga koʻproq qoʻsh (+{a}, +{b}, +{c}…)',ru:'каждый раз прибавляй на 1 больше (+{a}, +{b}, +{c}…)',ar:'أضف واحدًا أكثر في كل مرة (+{a}، +{b}، +{c}…)'},
  r_d1:{en:'double, then add 1',uz:'ikki baravar qil, keyin 1 qoʻsh',ru:'удвой и прибавь 1',ar:'ضاعف ثم أضف 1'},r_fib:{en:'each number is the sum of the two before it',uz:'har bir son oldingi ikkitasining yigʻindisi',ru:'каждое число — сумма двух предыдущих',ar:'كل عدد هو مجموع العددين السابقين'},
  r_pr:{en:'prime numbers (divisible only by 1 and themselves)',uz:'tub sonlar (faqat 1 ga va oʻziga boʻlinadi)',ru:'простые числа (делятся только на 1 и на себя)',ar:'الأعداد الأولية (تقبل القسمة على 1 وعلى نفسها فقط)'},
  r_two:{en:'multiply by {a}, then add {b}',uz:'{a} ga koʻpaytir, keyin {b} qoʻsh',ru:'умножь на {a}, потом прибавь {b}',ar:'اضرب في {a} ثم أضف {b}'},r_twom:{en:'multiply by {a}, then subtract {b}',uz:'{a} ga koʻpaytir, keyin {b} ayir',ru:'умножь на {a}, потом вычти {b}',ar:'اضرب في {a} ثم اطرح {b}'},
  r_dd:{en:'the differences grow by {k} each time',uz:'ayirmalar har safar {k} ga oshadi',ru:'разности растут на {k} каждый раз',ar:'الفروق تزداد بمقدار {k} في كل مرة'},
  r_let:{en:'skip one more letter each time',uz:'har safar bitta koʻproq harfni oʻtkazib yubor',ru:'каждый раз пропускай на одну букву больше',ar:'تخطَّ حرفًا إضافيًا في كل مرة'},r_letk:{en:'jump {k} letters each time',uz:'har safar {k} harf oldinga sakra',ru:'прыгай на {k} буквы каждый раз',ar:'اقفز {k} أحرف في كل مرة'},
  r_hij:{en:'every {k} month(s) in the Hijri year',uz:'hijriy yilda har {k} oyda',ru:'через каждые {k} мес. в году хиджры',ar:'كل {k} شهر في السنة الهجرية'},
  sh_c:{en:'circle',uz:'doira',ru:'круг',ar:'دائرة'},sh_s:{en:'square',uz:'kvadrat',ru:'квадрат',ar:'مربع'},sh_t:{en:'triangle',uz:'uchburchak',ru:'треугольник',ar:'مثلث'},sh_d:{en:'diamond',uz:'romb',ru:'ромб',ar:'معيّن'},
  big:{en:'big',uz:'katta',ru:'большой',ar:'كبير'},small:{en:'small',uz:'kichik',ru:'маленький',ar:'صغير'},
  c0:{en:'red',uz:'qizil',ru:'красный',ar:'أحمر'},c1:{en:'blue',uz:'koʻk',ru:'синий',ar:'أزرق'},c2:{en:'gold',uz:'sariq',ru:'жёлтый',ar:'ذهبي'},c3:{en:'green',uz:'yashil',ru:'зелёный',ar:'أخضر'},
  o_star:{en:'star',uz:'yulduz',ru:'звезда',ar:'نجمة'},o_lantern:{en:'lantern',uz:'fonus',ru:'фонарь',ar:'فانوس'},o_dates:{en:'dates',uz:'xurmo',ru:'финики',ar:'تمر'},o_apple:{en:'apple',uz:'olma',ru:'яблоко',ar:'تفاحة'},o_balloon:{en:'balloon',uz:'shar',ru:'шарик',ar:'بالون'},o_kite:{en:'kite',uz:'varrak',ru:'воздушный змей',ar:'طائرة ورقية'},
  t_fajr:{en:'dawn',uz:'tong',ru:'рассвет',ar:'الصباح الباكر'},t_dhuhr:{en:'midday',uz:'tush',ru:'полдень',ar:'الظهيرة'},t_asr:{en:'afternoon',uz:'tushdan keyin',ru:'после полудня',ar:'بعد الظهر'},t_maghrib:{en:'sunset',uz:'kun botishi',ru:'закат',ar:'الغروب'},t_isha:{en:'night',uz:'tun',ru:'ночь',ar:'الليل'},
  pr_fajr:{en:'Fajr',uz:'Bomdod',ru:'Фаджр',ar:'الفجر'},pr_dhuhr:{en:'Dhuhr',uz:'Peshin',ru:'Зухр',ar:'الظهر'},pr_asr:{en:'Asr',uz:'Asr',ru:'Аср',ar:'العصر'},pr_maghrib:{en:'Maghrib',uz:'Shom',ru:'Магриб',ar:'المغرب'},pr_isha:{en:'Isha',uz:'Xufton',ru:'Иша',ar:'العشاء'},
  sal_note:{en:'Our five daily prayers follow the sun: Fajr at dawn, Dhuhr at midday, Asr in the afternoon, Maghrib at sunset, Isha at night.',uz:'Besh vaqt namoz quyoshga qarab: Bomdod tongda, Peshin tushda, Asr ikkindida, Shom kun botganda, Xufton tunda.',ru:'Пять ежедневных молитв идут за солнцем: Фаджр на рассвете, Зухр в полдень, Аср после полудня, Магриб на закате, Иша ночью.',ar:'صلواتنا الخمس تتبع الشمس: الفجر عند الفجر، والظهر عند الظهيرة، والعصر بعد الظهر، والمغرب عند الغروب، والعشاء في الليل.'},
  d0:{en:'Monday',uz:'Dushanba',ru:'Понедельник',ar:'الاثنين'},d1:{en:'Tuesday',uz:'Seshanba',ru:'Вторник',ar:'الثلاثاء'},d2:{en:'Wednesday',uz:'Chorshanba',ru:'Среда',ar:'الأربعاء'},d3:{en:'Thursday',uz:'Payshanba',ru:'Четверг',ar:'الخميس'},
  d4:{en:'Friday (Jumuʿah)',uz:'Juma',ru:'Пятница (Джума)',ar:'الجمعة'},d5:{en:'Saturday',uz:'Shanba',ru:'Суббота',ar:'السبت'},d6:{en:'Sunday',uz:'Yakshanba',ru:'Воскресенье',ar:'الأحد'},
  g0:{en:'seed',uz:'urugʻ',ru:'семечко',ar:'بذرة'},g1:{en:'sprout',uz:'nihol',ru:'росток',ar:'برعم'},g2:{en:'young plant',uz:'yosh oʻsimlik',ru:'молодое растение',ar:'نبتة صغيرة'},g3:{en:'date palm',uz:'xurmo daraxti',ru:'финиковая пальма',ar:'نخلة'}};
 const t=(k,v={})=>L4(TX[k]).replace(/\{(\w+)\}/g,(_,x)=>v[x]);
 const p=ctx.p,lang=curLang(),pre=isPreReader(p),age=p.age!=null?p.age:(p.grade!=null?p.grade+6:8),ar=lang==='ar'?' dir="rtl" lang="ar"':'';
 const tiny=age<=4||(pre&&ctx.lvl<=5);
 let R=Math.random;const ri=(a,b)=>a+Math.floor(R()*(b-a+1)),rp=a=>a[Math.floor(R()*a.length)],rs=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const rng=s=>()=>{s=s+0x6D2B79F5|0;let x=Math.imul(s^s>>>15,1|s);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296};
 const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h|0};
 const speak=s=>{if(!p.muted)say(s,lang)};
 const MODES=[['mix',0],['shapes',0],['day',0,9],['tiles',5],['numbers',6],['grid',7],['star',8],['maker',0],['daily',5]].filter(m=>age>=m[1]&&age<=(m[2]||99)&&!(m[0]==='numbers'&&pre)).map(m=>m[0]);
 let mode=MODES.includes(p.ptMode)?p.ptMode:'mix',tries=0,cur='',daily=false;
 // ---------- drawing ----------
 const SH={c:'<circle cx="20" cy="20" r="15"/>',s:'<rect x="6" y="6" width="28" height="28" rx="4"/>',t:'<path d="M20 5l16 29H4z"/>',d:'<path d="M20 3l17 17-17 17L3 20z"/>'};
 const COLS=['#B0413E','#3F6E8C','#C99A3B','#5B8A57'];
 const shp=(k,i,sz=40,fill=true)=>`<svg viewBox="0 0 40 40" width="${sz}" height="${sz}" fill="${fill?COLS[i]:'none'}" stroke="${COLS[i]}" stroke-width="3">${SH[k]}</svg>`;
 const OBJ=[['⭐','star'],['🏮','lantern'],['🌴','dates'],['🍎','apple'],['🎈','balloon'],['🪁','kite']];
 const TC=['#1F5F8B','#2A8C82','#C99A3B','#B0563B'],BG='#F4ECD8';
 const poly=(n,r,a0=-90,cx=50)=>[...Array(n)].map((_,i)=>{const a=(a0+i*360/n)*Math.PI/180;return(cx+r*Math.cos(a)).toFixed(1)+','+(cx+r*Math.sin(a)).toFixed(1)}).join(' ');
 const TL={khatam:c=>`<g fill="${c}"><rect x="20" y="20" width="60" height="60"/><rect x="20" y="20" width="60" height="60" transform="rotate(45 50 50)"/></g><circle cx="50" cy="50" r="13" fill="${BG}"/><polygon points="${poly(8,8,-90)}" fill="${c}"/>`,
  six:c=>`<g fill="${c}"><polygon points="${poly(3,42,-90)}"/><polygon points="${poly(3,42,90)}"/></g><polygon points="${poly(6,14,-90)}" fill="${BG}"/>`,
  octx:c=>`<polygon points="${poly(8,30,-67.5)}" fill="${c}"/><polygon points="${poly(8,16,-67.5)}" fill="${BG}"/><g fill="${c}" opacity=".75"><path d="M0 0h18v8H8v10H0z"/><path d="M100 0H82v8h10v10h8z"/><path d="M0 100h18v-8H8V82H0z"/><path d="M100 100H82v-8h10V82h8z"/></g>`,
  bow:c=>`<path d="M12 28L50 44 88 28V72L50 56 12 72z" fill="${c}"/><path d="M28 42L50 50 72 42V58L50 50 28 58z" fill="${BG}" opacity=".6"/>`,
  leaf:c=>`<path d="M18 84C22 50 46 22 84 16 80 52 56 80 18 84z" fill="${c}"/><path d="M18 84C38 62 56 42 76 24" stroke="${BG}" stroke-width="4" fill="none"/><path d="M14 88c-2-6 0-10 4-4" stroke="${c}" stroke-width="5" fill="none"/>`,
  plain:c=>`<rect x="10" y="10" width="80" height="80" rx="8" fill="${c}"/>`};
 const TKEYS=['khatam','six','octx','bow','leaf'];
 const tile=(id,ci,rot=0,sz=52,bg=true)=>`<svg viewBox="0 0 100 100" width="${sz}" height="${sz}" style="display:block">${bg?`<rect width="100" height="100" fill="${BG}"/>`:''}<g transform="rotate(${rot} 50 50)">${TL[id](TC[ci])}</g></svg>`;
 const ea=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
 // ---------- screen helpers ----------
 const MD={mix:{en:'A different kind of pattern each round, picked for your level.',uz:'Har raundda darajangizga mos boshqa xil naqsh.',ru:'Каждый раунд — другой узор под твой уровень.',ar:'نوع مختلف من الأنماط كل جولة، حسب مستواك.'},
  shapes:{en:'Colours and shapes repeat. Tap what comes next.',uz:'Ranglar va shakllar takrorlanadi. Keyingisini bosing.',ru:'Цвета и фигуры повторяются. Нажми, что дальше.',ar:'ألوان وأشكال تتكرر. اضغط ما يأتي بعدها.'},
  day:{en:'Things that repeat in real life: times of day, days of the week, a growing plant.',uz:'Hayotda takrorlanadigan narsalar: kun vaqtlari, hafta kunlari, oʻsayotgan oʻsimlik.',ru:'То, что повторяется в жизни: время суток, дни недели, растущее растение.',ar:'أشياء تتكرر في الحياة: أوقات اليوم وأيام الأسبوع ونبتة تكبر.'},
  tiles:{en:'Mosque tile patterns: find the missing tile, turn a tile, or mirror a half.',uz:'Masjid naqshlari: yetishmayotgan plitkani toping, buring yoki oyna qiling.',ru:'Узоры мечети: найди плитку, поверни её или отрази половину.',ar:'زخارف المسجد: جد البلاطة الناقصة أو أدرها أو اعكس النصف.'},
  numbers:{en:'Find the jump between numbers (like +2 or ×2) and keep going.',uz:'Sonlar orasidagi sakrashni toping (+2 yoki ×2) va davom eting.',ru:'Найди шаг между числами (например +2 или ×2) и продолжи.',ar:'جد القفزة بين الأعداد (مثل +2 أو ×2) وتابع.'},
  grid:{en:'Each row follows a rule. Pick the tile that completes the grid.',uz:'Har bir qator qoidaga boʻysunadi. Jadvalni toʻldiruvchi plitkani tanlang.',ru:'Каждый ряд подчиняется правилу. Выбери плитку, которая завершает сетку.',ar:'كل صف يتبع قاعدة. اختر البلاطة التي تكمل الشبكة.'},
  star:{en:'Turn and repeat one piece to build an eight-point star.',uz:'Bitta boʻlakni burib, takrorlab sakkiz qirrali yulduz quring.',ru:'Поворачивай и повторяй одну деталь, чтобы собрать восьмиконечную звезду.',ar:'أدر قطعة واحدة وكررها لتبني نجمة ثمانية.'},
  maker:{en:'Make your own repeating pattern. There is no wrong answer.',uz:'Oʻz takroriy naqshingizni yarating. Xato javob yoʻq.',ru:'Создай свой повторяющийся узор. Неправильных ответов нет.',ar:'اصنع نمطك المتكرر. لا يوجد جواب خاطئ.'},
  daily:{en:'One pattern puzzle a day for the whole family.',uz:'Butun oila uchun kuniga bitta naqsh jumbogʻi.',ru:'Одна задача с узором в день для всей семьи.',ar:'لغز نمط واحد يوميًا لكل العائلة.'}};
 const MORE={en:'More games',uz:'Boshqa oʻyinlar',ru:'Ещё игры',ar:'ألعاب أخرى'};let moreOpen=false;
 // at most 3 age-fit modes + "More games"; the rest fold away
 const MAIN=(age<=5||pre?['mix','shapes','day']:age<=9?['mix','shapes','numbers']:['mix','numbers','grid']).filter(m=>MODES.includes(m)),EXTRA=pre?[]:MODES.filter(m=>!MAIN.includes(m));// pre-readers: 3 picture-led modes, no extra text
 if(pre&&MAIN.length&&!MAIN.includes(mode))mode='mix';
 const modeBar=()=>{if(MODES.length<2)return'';if(EXTRA.includes(mode))moreOpen=true;const chip=m=>`<button class="chip ${m===mode?'on':''}" data-m="${m}" aria-pressed="${m===mode}">${esc(t('m_'+m))}</button>`;
  return `<div class="pnm">${MAIN.map(chip).join('')}${EXTRA.length?`<button class="chip" id="pmore" aria-expanded="${moreOpen}">${esc(L4(MORE))} ${moreOpen?'▴':'▾'}</button>`:''}</div>${moreOpen&&EXTRA.length?`<div class="pnm">${EXTRA.map(chip).join('')}</div>`:''}${pre?'':`<p class="pnmd"${ar}>${esc(L4(MD[mode]||MD.mix))}</p>`}`};
 function bindBar(){$$('[data-m]',ctx.el).forEach(b=>b.onclick=()=>{mode=b.dataset.m;p.ptMode=mode;save();sfx('tap');round()});
  if($('#pmore'))$('#pmore').onclick=()=>{moreOpen=!moreOpen;sfx('tap');const old=[...ctx.el.querySelectorAll(':scope > .pnm, :scope > .pnmd')];if(!old.length)return;const box=document.createElement('div');box.innerHTML=modeBar();old[0].replaceWith(...box.childNodes);old.slice(1).forEach(x=>x.remove());bindBar()}}
 function screen(q,body,cls='',quiet=false){cur=q;ctx.el.innerHTML=`${modeBar()}<div class="pnp"><p class="prompt"${ar}>${esc(q)}</p>${sayBtn(q,lang,esc(t('listen')))}</div><div class="${cls}">${body}<div id="pch"></div></div><div class="fb" id="fb" style="text-align:center"${ar}></div>`;
  bindBar();if(pre&&!quiet)speak(q)}
 const fb=(m,c='')=>{const f=$('#fb');if(f){f.className='fb '+c;f.textContent=m}};
 const shake=b=>{if(!b)return;b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');b.addEventListener('animationend',()=>b.classList.remove('shake'),{once:true})};
 function miss(h1,h2,el){tries++;if(pre){sfx('tap');const m=tries>1&&h2?h2:t('soft');fb(m);speak(m);return}sfx('bad');shake(el);fb(tries>1&&h2?h2:h1,'bad')}
 function win(msg,skill){sfx('good');if(daily){daily=false;const r=rec(p),dk=dayKey(p);if(r.ptDaily===dk){fb(t('again'),'ok');ctx.play(skill);return}r.ptDaily=dk;save();msg=t('w_daily')+' '+msg}ctx.win(msg,tries===0,round,skill)}
 // options: tap = speak + select, Check = grade
 function choose(items,ai,{names,onWin,h1,h2,big}={}){const box=$('#pch'),ord=rs(items.map((_,i)=>i));let sel=null;
  box.innerHTML=`<div class="popts ${big?'big':''}">${ord.map(i=>`<button class="popt" data-i="${i}" aria-label="${esc(names?names[i]:'')}">${items[i]}</button>`).join('')}</div><div class="row" style="justify-content:center;margin-top:8px"><button class="btn pri" id="pck" disabled style="min-width:140px;min-height:${pre?72:48}px">${esc(t('check'))}</button></div>`;
  $$('.popt',box).forEach(b=>b.onclick=()=>{sel=+b.dataset.i;$$('.popt',box).forEach(x=>{x.classList.toggle('on',x===b);x.classList.remove('bad')});sfx('tap');if(names&&names[sel]!=null)speak(String(names[sel]));$('#pck').disabled=false});
  $('#pck').onclick=()=>{if(sel==null)return;const b=$(`.popt[data-i="${sel}"]`,box);if(sel===ai){b.classList.add('ok');$('#pck').disabled=true;onWin()}else{b.classList.add('bad');miss(h1||t('look'),h2,b)}}}
 // ---------- round picker ----------
 function round(){tries=0;daily=false;R=Math.random;let m=mode;
  if(m==='mix'){const L=ctx.L,ok=x=>MODES.includes(x);const pool=age<=4?['shapes','shapes','day']:L===0?['shapes','shapes','day','tiles','numbers']:L===1?['shapes','numbers','numbers','tiles','day','grid']:L===2?['numbers','grid','tiles','shapes','star']:['numbers','numbers','grid','tiles','star'];m=pick(pool.filter(ok))||'shapes'}
  ({shapes:build,day:dayseq,tiles:tiles,numbers:numbers,grid:matrix,star:star,maker:maker,daily:dailyP})[m]()}
 // ---------- Shapes (build) ----------
 function build(){const d=tiny?-1:Math.min(11,ctx.L*2+tier(ctx,5));
  const blanks=tiny?1:d<1?1:d<3?2:3;
  const U=tiny?(ctx.lvl>=10?['AB','AAB','ABB']:['AB']):d<2?['AB','AAB','ABB']:d<4?['AB','AAB','ABB','ABC','AABB']:d<6?['ABC','AABB','ABCD','ABAC','ABCB']:['ABCD','AABC','ABCCB','AABBC','ABAC'];
  const u=rp(U),syms=[...new Set(u)];let tok={},extra=null;
  const nm=(k,c,big)=>lang==='ar'?t('sh_'+k):`${big==null?'':t(big?'big':'small')+' '}${t('c'+c)} ${t('sh_'+k)}`;
  if(tiny){const o=rs(OBJ);syms.forEach((s,i)=>tok[s]={h:big=>`<span class="pobj">${pic(o[i][0])}</span>`,n:t('o_'+o[i][1])})}
  else{const keys=rs(Object.keys(SH)),cols=rs([0,1,2,3]),sizeR=d>=5&&R()<.5;
   syms.forEach((s,i)=>{const j=sizeR?i>>1:i,big=sizeR?i%2===0:null,k=keys[j],c=cols[j];tok[s]={h:(sz=40)=>shp(k,c,big===false?Math.round(sz*.55):sz),n:nm(k,c,big)}});
   if(d>=3){const j=sizeR?2:syms.length;if(j<4){const k=keys[j],c=cols[j];extra={h:(sz=40)=>shp(k,c,sz),n:nm(k,c,null)}}}}
  const shown=u.length*2+(d>=4?1:0),seq=[...Array(shown)].map((_,i)=>u[i%u.length]),want=[...Array(blanks)].map((_,i)=>u[(shown+i)%u.length]);
  const choices=rs([...syms,...(extra?['X']:[])]);if(extra)tok.X=extra;const fill=Array(blanks).fill(null);
  screen(blanks>1?t('q_bn',{n:blanks}):t('q_b1'),`<div class="pseq ${tiny?'big':''}" id="psq"></div><div class="popts ${tiny?'big':''}">${choices.map(x=>`<button class="popt" data-x="${x}" aria-label="${esc(tok[x].n)}">${tok[x].h(tiny?64:40)}</button>`).join('')}</div>
   <div class="row" style="justify-content:center"><button class="btn sm" id="pun">${esc(t('undo'))}</button></div>`);
  const sz=tiny?64:40;
  const drawSeq=()=>{$('#psq').innerHTML=seq.map((x,i)=>`<div class="ps ${tries>1&&i<u.length?'u':''}">${tok[x].h(sz)}</div>`).join('')+fill.map((x,i)=>`<div class="ps e" data-b="${i}">${x?tok[x].h(sz):''}</div>`).join('')};drawSeq();
  $$('[data-x]',ctx.el).forEach(b=>b.onclick=()=>{if(ctx.busy)return;const i=fill.indexOf(null);if(i<0)return;fill[i]=b.dataset.x;sfx('tap');speak(tok[b.dataset.x].n);drawSeq();
   if(!fill.includes(null)){const w=fill.findIndex((x,j)=>x!==want[j]);if(w<0)return win(t('w_build'),'patterns');fill[w]=null;
    const msg=tries>=1?t('unit',{n:u.length}):t('look');miss(t('look'),t('unit',{n:u.length}));drawSeq();shake($(`[data-b="${w}"]`,ctx.el));if(!pre)fb(msg,'bad')}});
  $('#pun').onclick=()=>{for(let i=fill.length-1;i>=0;i--)if(fill[i]){fill[i]=null;break}sfx('whoosh');drawSeq()}}
 // ---------- Numbers ----------
 function numbers(){const L=ctx.L,T=tier(ctx,3),top=Math.min(3,L+(T===2?1:0)),lvl=R()<.7?top:ri(0,top);const sc=1+T;
  const GN=[[()=>{const k=ri(1,3+sc),a=ri(0,10);return{seq:[0,1,2,3,4].map(i=>a+k*i),r:['r_add',{k}]}},()=>{const k=rp([2,5,10]),a=k*ri(0,3);return{seq:[0,1,2,3,4].map(i=>a+k*i),r:['r_add',{k}]}},()=>{const k=ri(1,3),a=k*5+ri(5,10);return{seq:[0,1,2,3,4].map(i=>a-k*i),r:['r_sub',{k}]}},()=>R()<.5?{seq:[11,22,33],r:['r_tas',{}],tas:1}:{seq:[33,22,11,0],r:['r_sub',{k:11}],tas:1}],
   [()=>{const k=ri(2,6+2*sc),a=ri(1,20);return{seq:[0,1,2,3,4].map(i=>a+k*i),r:['r_add',{k}]}},()=>{const k=ri(2,5+sc),a=k*ri(6,10)+ri(0,9);return{seq:[0,1,2,3,4].map(i=>a-k*i),r:['r_sub',{k}]}},()=>{const a=ri(1,5);return{seq:[0,1,2,3,4].map(i=>a*2**i),r:['r_mul',{k:2}],alt:1}},
    ()=>{const a=ri(1,9),x=ri(1,4),y=ri(x+1,6);const s=[];let v=a;for(let i=0;i<6;i++){s.push(v);v+=i%2?y:x}return{seq:s,r:['r_alt',{a:x,b:y}]}},()=>({seq:[11,22,33],r:['r_tas',{}],tas:1}),()=>typeof HIJRI!=='undefined'?hijri():{seq:[3,6,9,12,15],r:['r_add',{k:3}]}],
   [()=>{const a=ri(1,4);return{seq:[0,1,2,3,4].map(i=>a*3**i),r:['r_mul',{k:3}],alt:1}},()=>{const n=ri(1,4+sc);return{seq:[0,1,2,3,4].map(i=>(n+i)**2),r:['r_sq',{}]}},()=>{const a=ri(1,10),s=ri(1,4);const q=[a];for(let i=0;i<4;i++)q.push(q[i]+s+i);return{seq:q,r:['r_grow',{a:s,b:s+1,c:s+2}]}},
    ()=>{const a=ri(1,6);const q=[a];for(let i=0;i<4;i++)q.push(q[i]*2+1);return{seq:q,r:['r_d1',{}],alt:1}},()=>{const a=ri(1,5),b=ri(a,a+5);const q=[a,b];for(let i=0;i<4;i++)q.push(q[i]+q[i+1]);return{seq:q,r:['r_fib',{}]}},()=>{const a=ri(2,5)*16*ri(1,2);return{seq:[0,1,2,3,4].map(i=>a/2**i),r:['r_half',{}]}},()=>typeof HIJRI!=='undefined'?hijri(2):{seq:[1,3,5,7,9],r:['r_add',{k:2}]}],
   [()=>{const P=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97];const s=ri(0,P.length-6);return{seq:P.slice(s,s+6),r:['r_pr',{}],pr:1}},()=>{const n=ri(1,4);return{seq:[0,1,2,3,4].map(i=>(n+i)**3),r:['r_cube',{}]}},()=>{const a=ri(1,5)*rp([1,-1]);return{seq:[0,1,2,3,4,5].map(i=>a*(-2)**i),r:['r_mul',{k:-2}],alt:1}},
    ()=>{const a=rp([2,3]),b=rp([1,-1,2,3,-2]),s=ri(1,4);const q=[s];for(let i=0;i<4;i++)q.push(q[i]*a+b);return{seq:q,r:[b<0?'r_twom':'r_two',{a,b:Math.abs(b)}],alt:1}},
    ()=>{const k=ri(1,3+T),d0=ri(1,5),a=ri(0,20);const q=[a];let d=d0;for(let i=0;i<5;i++){q.push(q[i]+d);d+=k}return{seq:q,r:['r_dd',{k}]}},
    ()=>{const s=ri(0,4),g=R()<.5;const q=[s];let st=g?1:ri(2,4);for(let i=0;i<4;i++){q.push(q[i]+st);if(g)st++}return q[4]<26?{seq:q.map(x=>String.fromCharCode(65+x)),r:g?['r_let',{}]:['r_letk',{k:st}],let:1}:{seq:[1,4,9,16,25],r:['r_sq',{}]}}]];
  const g=rp(GN[lvl])();let seq=g.seq,ans=seq.pop();const rule=t(g.r[0],g.r[1]);
  const free=!g.let&&!g.hij&&L>=3&&T>=1&&R()<.5;const useEA=!g.let&&!g.hij&&age>=7&&lang==='ar'&&R()<.5;const fm=x=>useEA?ea(x):x;
  const q=g.let?t('q_let'):g.hij?t('q_hij'):free?t('q_free'):t('q_num');
  const cells=seq.map((x,i)=>`<div class="ps wide">${g.hij?`<span>${fm(x)}</span><span class="lb">${esc(HIJRI[x-1])}</span>`:esc(fm(x))}</div>`).join('');
  const tas=g.tas?`<div style="text-align:center">${tasbih()}</div>`:'';
  screen(q,`${tas}<div class="pseq" style="margin-bottom:22px">${cells}<div class="ps e wide">?</div></div>${useEA?`<p class="pcap" dir="auto">${esc(t('ea'))}</p>`:''}`);
  const hint2=t('h_rule',{r:rule}),onWin=()=>win(t('w_num',{r:rule}),'number patterns');
  if(free)return numpad(ans,onWin,hint2);
  let opts;
  if(g.let){const c=ans.charCodeAt(0);opts=rs([...new Set([c-1,c+1,c+2,c-2].filter(x=>x>=65&&x<=90))]).slice(0,3).map(x=>String.fromCharCode(x))}
  else{const n=seq.length,st=seq[n-1]-seq[n-2],pool=[ans+1,ans-1,ans+2,ans-2,ans+st,ans-st,seq[n-1]+st,ans*2,g.pr?ans+2:ans+10,g.alt?seq[n-1]+st:ans+3];opts=rs([...new Set(pool)].filter(x=>x!==ans&&Number.isFinite(x)&&(x>=0||ans<0||seq.some(v=>v<0)))).slice(0,3)}
  const all=[ans,...opts];choose(all.map(x=>esc(fm(x))),0,{names:all.map(String),onWin,h1:t('h_num'),h2:hint2})}
 function hijri(step=1){const s=ri(0,12-4*step-1),k=step;const q=[0,1,2,3,4].map(i=>s+i*k+1);return{seq:q,r:['r_hij',{k}],hij:1}}
 const tasbih=()=>`<svg viewBox="0 0 220 60" width="220" height="60" aria-hidden="true">${[...Array(33)].map((_,i)=>`<circle cx="${8+i*6.2}" cy="${30+Math.sin(i/5.2)*8}" r="${(i+1)%11===0?5:3}" fill="${(i+1)%11===0?'#C99A3B':'#8A6440'}"/>`).join('')}</svg>`;
 function numpad(ans,onWin,hint2){let v='';const box=$('#pch');
  const dr=()=>{box.innerHTML=`<div style="text-align:center;margin:6px"><span class="pdisp">${esc(v)||'&nbsp;'}</span></div><div class="pnum">${['1','2','3','4','5','6','7','8','9','−','0','⌫'].map(k=>`<button data-k="${k}">${k}</button>`).join('')}</div><div class="row" style="justify-content:center"><button class="btn pri" id="pck">${esc(t('check'))}</button></div>`;
   $$('[data-k]',box).forEach(b=>b.onclick=()=>{const k=b.dataset.k;sfx('tap');if(k==='⌫')v=v.slice(0,-1);else if(k==='−')v=v.startsWith('-')?v.slice(1):'-'+v;else if(v.replace('-','').length<7)v+=k;dr()});
   $('#pck').onclick=()=>{if(v===''||v==='-')return;if(+v===ans)onWin();else{miss(t('h_num'),hint2,$('.pdisp',box));v='';setTimeout(()=>{if($('.pdisp',box))$('.pdisp',box).textContent=' '},0)}}};dr()}
 // ---------- Grid (matrix) ----------
 function matrix(){const L=ctx.L,T=tier(ctx,5);const V={k:rs(['c','s','t','d']).slice(0,3),n:rs([1,2,3]),c:rs([0,1,2,3]).slice(0,3),z:rs([15,20,25])};
  const vary=rs(['k','n','c','z']);const ra=vary[0],ca=vary[1],dg=L>=3&&T>=2?vary[2]:null;
  const base={k:rp(['c','s','t','d']),n:rp([1,2]),c:ri(0,3),z:20,f:true};
  const cell=(r,c)=>{const o={...base};o[ra]=V[ra][r];o[ca]=V[ca][c];if(dg)o[dg]=V[dg][(r+c)%3];return o};
  const key=o=>[o.k,o.n,o.c,o.z,o.f].join('|');const draw=o=>{let h='';for(let i=0;i<o.n;i++)h+=shp(o.k,o.c,o.z,o.f);return h};
  const gap=(T===0&&L<3)?[2,2]:[ri(0,2),ri(0,2)];const ans=cell(...gap);
  const cand=[];const alt=(a,v)=>{const o={...ans};o[a]=v;return o};
  for(const a of[ra,ca,dg].filter(Boolean))for(const v of V[a])if(v!==ans[a])cand.push(alt(a,v));
  cand.push(alt('f',!ans.f));const others={k:['c','s','t','d'],n:[1,2,3],c:[0,1,2,3],z:[15,20,25]};for(const a of['k','n','c','z'])if(![ra,ca,dg].includes(a))cand.push(alt(a,rp(others[a].filter(v=>v!==ans[a]))));
  const seen=new Set([key(ans)]),wr=[];for(const o of rs(cand)){if(!seen.has(key(o))){seen.add(key(o));wr.push(o)}if(wr.length===3)break}
  screen(t('q_grid'),`<div class="mat">${[0,1,2].flatMap(r=>[0,1,2].map(c=>r===gap[0]&&c===gap[1]?'<div class="q">?</div>':`<div>${draw(cell(r,c))}</div>`)).join('')}</div>`);
  const all=[ans,...wr];choose(all.map(draw),0,{onWin:()=>win(dg?t('w_grid')+' ★':t('w_grid'),'visual patterns'),h1:t('h_grid'),h2:t('h_grid2')})}
 // ---------- Mosque tiles ----------
 function tiles(forceC){const T=tier(ctx,5)+(ctx.L>=1?1:0)+(ctx.L>=2?1:0);const un=[1];if(!tiny&&age>=5){if(T>=1)un.push(2);if(T>=2)un.push(3);if(T>=3)un.push(4)}if(age>=9&&!pre)un.push(5);
  const c=forceC||rp(un);({1:tRow,2:tRot,3:tMir,4:tTess,5:tOrd})[c]()}
 const tok=()=>({id:rp(TKEYS.filter(x=>x!=='leaf')),c:ri(0,3),r:0});const tkey=o=>o.id+o.c+o.r;
 function uniqToks(n){const s=new Set(),o=[];while(o.length<n){const x=tok();if(!s.has(tkey(x))){s.add(tkey(x));o.push(x)}}return o}
 function tRow(){const u=tiny?'AB':rp(age<7?['AB','ABB','AAB']:['AB','ABC','ABB','AABB','ABAC']),syms=[...new Set(u)],tk=uniqToks(syms.length+2),M={};syms.forEach((s,i)=>M[s]=tk[i]);
  const shown=u.length*2,seq=[...Array(shown)].map((_,i)=>M[u[i%u.length]]),ans=M[u[shown%u.length]];const sz=tiny?72:52;
  screen(t('q_tile1'),`<div class="pseq">${seq.map(o=>`<div class="ps" style="width:${sz}px;height:${sz}px;background:none">${tile(o.id,o.c,0,sz)}</div>`).join('')}<div class="ps e" style="width:${sz}px;height:${sz}px">?</div></div>`);
  const wr=rs(tk.filter(x=>x!==ans)).slice(0,tiny?1:2);const all=[ans,...wr];choose(all.map(o=>tile(o.id,o.c,0,tiny?80:56)),0,{big:tiny,onWin:()=>win(t('w_tile'),'visual patterns'),h1:t('h_tile')})}
 function tRot(){const st=tier(ctx,5)>=3||age>=10?45:90,unit=rp(st===45?[[0,45],[0,45,90],[0,90,180,270]]:[[0,90],[0,180],[0,90,180,270]]),ci=ri(0,3),shown=unit.length*2,want=unit[shown%unit.length];
  let r=(want+st*ri(1,360/st-1))%360;const sz=56;
  screen(t('q_rot'),`<div class="pseq">${[...Array(shown)].map((_,i)=>`<div class="ps" style="width:${sz}px;height:${sz}px;background:none">${tile('leaf',ci,unit[i%unit.length],sz)}</div>`).join('')}<button class="ps e" id="prt" style="width:${sz+8}px;height:${sz+8}px;padding:0" aria-label="${esc(t('turn'))}"><span class="tsp" style="display:block">${tile('leaf',ci,0,sz)}</span></button></div>`);
  const sp=$('#prt .tsp');let shown_r=r;sp.style.transform=`rotate(${r}deg)`;
  $('#prt').onclick=()=>{r=(r+st)%360;shown_r+=st;sp.style.transform=`rotate(${shown_r}deg)`;sfx('tap')};
  $('#pch').innerHTML=`<div class="row" style="justify-content:center"><button class="btn pri" id="pck" style="min-width:140px">${esc(t('check'))}</button></div>`;
  $('#pck').onclick=()=>{if(r===want)win(t('w_tile'),'visual patterns');else miss(t('h_rot'),t('h_rot'),$('#prt'))}}
 function tMir(){const n=tier(ctx,5)>=3&&age>=9?6:4,vert=!(age>=9&&R()<.4),half=n/2,ci=ri(0,3);const on=new Set();
  const given=[];for(let r=0;r<n;r++)for(let c=0;c<n;c++){const inG=vert?c<half:r<half;if(inG&&R()<.45)given.push(r*n+c)}if(given.length<2)given.push(0,n+1);const G0=new Set(given);
  const mirror=i=>{const r=Math.floor(i/n),c=i%n;return vert?r*n+(n-1-c):(n-1-r)*n+c};const target=new Set([...G0].map(mirror));
  const cs=n===6?42:52;
  screen(t('q_mir'),`<div class="tg" id="pmg" style="grid-template-columns:repeat(${n},var(--c));--c:${cs}px"></div>`);
  const dr=(bad=new Set())=>{$('#pmg').innerHTML=[...Array(n*n)].map((_,i)=>{const r=Math.floor(i/n),c=i%n,inG=vert?c<half:r<half;const f=inG?G0.has(i):on.has(i);
   const edge=vert?(c===half-1?'border-right:3px solid var(--brass)':''):(r===half-1?'border-bottom:3px solid var(--brass)':'');
   return inG?`<div style="${edge}">${f?tile('khatam',ci,0,cs):''}</div>`:`<button data-i="${i}" class="${bad.has(i)?'wr':''}" aria-pressed="${f}" style="${edge}">${f?tile('khatam',ci,0,cs):''}</button>`}).join('');
   $$('#pmg [data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;on.has(i)?on.delete(i):on.add(i);sfx('tap');dr()})};dr();
  $('#pch').innerHTML=`<div class="row" style="justify-content:center"><button class="btn pri" id="pck" style="min-width:140px">${esc(t('check'))}</button></div>`;
  $('#pck').onclick=()=>{const bad=new Set();for(let i=0;i<n*n;i++){const r=Math.floor(i/n),c=i%n,inG=vert?c<half:r<half;if(!inG&&on.has(i)!==target.has(i))bad.add(i)}if(!bad.size)win(t('w_tile'),'symmetry');else{miss(t('h_mir'),t('h_mir'),$('#pmg'));dr(bad)}}}
 function tTess(seeded){const T=tier(ctx,5),hard=seeded||T>=3||ctx.L>=2;const tk=uniqToks(hard?4:2);if(hard&&R()<.5&&tk[0].id!=='khatam')tk[3]={...tk[0],r:45};
  const B=hard?[[tk[0],tk[1]],[tk[2],tk[3]]]:[[tk[0],tk[1]],[tk[1],tk[0]]];const n=4,gi=ri(0,15),gr=Math.floor(gi/4),gc=gi%4,ans=B[gr%2][gc%2];const cs=54;
  screen(t('q_tess'),`<div class="tg" style="grid-template-columns:repeat(4,var(--c));--c:${cs}px">${[...Array(16)].map((_,i)=>{const r=Math.floor(i/4),c=i%4,o=B[r%2][c%2];return i===gi?'<div class="q">?</div>':`<div>${tile(o.id,o.c,o.r,cs)}</div>`}).join('')}</div>`);
  const cand=[{...ans,c:(ans.c+1+ri(0,2))%4},{...ans,id:rp(TKEYS.filter(x=>x!==ans.id&&x!=='leaf'))},...tk.filter(x=>tkey(x)!==tkey(ans))];if(ans.id!=='khatam')cand.push({...ans,r:ans.r?0:45});
  const s=new Set([tkey(ans)]),wr=[];for(const o of rs(cand))if(!s.has(tkey(o))&&wr.length<3){s.add(tkey(o));wr.push(o)}
  const all=[ans,...wr];choose(all.map(o=>tile(o.id,o.c,o.r,56)),0,{onWin:()=>win(t('w_tile'),'visual patterns'),h1:t('h_tile'),h2:t('h_tile')})}
 function tOrd(){const S=rs([['khatam',8],['six',6],['octx',4],['bow',2]]),[id,ans]=S[0],ci=ri(0,3);let rot=0;
  screen(t('q_ord'),`<div style="display:grid;place-items:center"><div class="tsp" id="pspin" style="width:150px;height:150px">${tile(id,ci,0,150,false)}</div><button class="btn sm" id="psb" style="margin-top:8px">${esc(t('spin'))} ↻ 15°</button></div>`);
  $('#psb').onclick=()=>{rot+=15;$('#pspin').style.transform=`rotate(${rot}deg)`;sfx('tap')};
  const all=[ans,...[1,2,3,4,6,8].filter(x=>x!==ans).sort(()=>R()-.5).slice(0,3)];choose(all.map(String),0,{names:all.map(String),onWin:()=>win(t('w_tile'),'symmetry'),h1:t('h_ord'),h2:t('h_ord')})}
 // ---------- Build-a-Star ----------
 function star(){const T=tier(ctx,5),tri=T>=3&&R()<.5,shape=tri?t('tri'):t('sq'),pts=tri?6:8,need=tri?60:45,per=tri?120:90,st=T>=2||age>=11?15:need;let step=0,ang=0;
  const fig=(a,col,ok)=>`<g fill="${ok?TC[0]:'none'}" fill-opacity="${ok?.85:0}" stroke="${col}" stroke-width="3">${tri?`<polygon points="${poly(3,70,-90,100)}" transform="rotate(${a} 100 100)"/>`:`<rect x="50.5" y="50.5" width="99" height="99" transform="rotate(${a} 100 100)"/>`}</g>`;
  const svg=()=>{const ok=step>=3&&ang%per===need;return `<svg viewBox="0 0 200 200" width="220" height="220" style="display:block;margin:0 auto">${step>=1?'<circle cx="100" cy="100" r="70" fill="none" stroke="#8A6440" stroke-width="2" stroke-dasharray="4 4"/><circle cx="100" cy="100" r="2.5" fill="#8A6440"/>':''}${step>=2?fig(0,TC[0],ok):''}${step>=3?fig(ang,TC[2],ok):''}${ok?`<circle cx="100" cy="100" r="${tri?28:32}" fill="${BG}"/>`:''}</svg>`};
  const q=()=>step===0?t('st1'):step===1?t('st2',{s:shape}):t('st3',{s:shape,p:pts});
  const dr=()=>{screen(q(),`<div id="pstar">${svg()}</div>`,'',step===1);const box=$('#pch');
   if(step<2){box.innerHTML=`<div class="row" style="justify-content:center"><button class="btn pri" id="pdw" style="min-width:160px;min-height:56px">${esc(t('draw'))}</button></div>`;$('#pdw').onclick=()=>{step++;sfx('whoosh');if(step===2){step=3;ang=0}dr()}}
   else{box.innerHTML=`<div class="row" style="justify-content:center"><button class="btn" id="ptn" style="min-height:56px">${esc(t('turn'))} ${st}°</button><button class="btn pri" id="pdn" style="min-height:56px">${esc(t('done'))}</button></div>`;
    $('#ptn').onclick=()=>{ang=(ang+st)%360;sfx('tap');$('#pstar').innerHTML=svg()};
    $('#pdn').onclick=()=>{if(ang%per!==need){miss(t('notyet'),t('notyet'),$('#pstar'));return}sfx('good');ask()}}};
  const ask=()=>{const deg=T>=2||age>=10;const qq=deg?t('std'):t('stp');const ans=deg?need:pts;const pool=deg?[30,45,60,90,120]:[4,5,6,8,10,12];
   screen(qq,`<div id="pstar">${svg()}</div>`);const all=[ans,...rs(pool.filter(x=>x!==ans)).slice(0,3)];choose(all.map(String),0,{names:all.map(String),onWin:()=>win(t('w_star'),'geometry'),h1:t('look')})};
  dr()}
 // ---------- My day (daily-life sequences) ----------
 const SAL=['fajr','dhuhr','asr','maghrib','isha'];
 function sky(i,sz=72){const sk=['#3B4A7A','#9CCBEA','#BFD9E8','#E89A5B','#1E2A4A'][i],sx=[50,50,72,50,0][i],sy=[78,18,40,70,0][i];
  return `<svg viewBox="0 0 100 100" width="${sz}" height="${sz}" style="display:block;border-radius:10px">${i===0?'<defs><linearGradient id="pfj" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E3B66"/><stop offset="1" stop-color="#E8A27A"/></linearGradient></defs><rect width="100" height="100" fill="url(#pfj)"/>':`<rect width="100" height="100" fill="${sk}"/>`}
  ${i===4?`<circle cx="60" cy="32" r="14" fill="#F4E3A0"/><circle cx="60" cy="24" r="13" fill="${sk}"/><circle cx="25" cy="22" r="1.6" fill="#fff"/><circle cx="38" cy="45" r="1.3" fill="#fff"/><circle cx="82" cy="58" r="1.5" fill="#fff"/>`:`<circle cx="${sx}" cy="${sy}" r="${i===0?10:11}" fill="${i===3?'#F6C04E':'#FFD45A'}" ${i===0?'opacity=".7"':''}/>`}
  <rect y="74" width="100" height="26" fill="${i===4?'#2B3524':'#7E9A5A'}"/>${i===2?'<rect x="26" y="52" width="3" height="22" fill="#5B4630"/><path d="M29 74L8 74" stroke="#4C5E36" stroke-width="3"/>':''}</svg>`}
 function grow(i,sz=72){return `<svg viewBox="0 0 100 100" width="${sz}" height="${sz}" style="display:block;border-radius:10px"><rect width="100" height="100" fill="#DCEAF2"/><rect y="78" width="100" height="22" fill="#8B6A45"/>
  ${i===0?'<ellipse cx="50" cy="84" rx="7" ry="4.5" fill="#5B3A1E"/>':i===1?'<path d="M50 80V62" stroke="#4E7A3A" stroke-width="3"/><path d="M50 66c-8-2-12-8-12-12 6 0 11 4 12 12zM50 64c4-8 9-11 14-11-1 6-6 10-14 11z" fill="#6FA04E"/>':
   i===2?'<path d="M50 80V36" stroke="#4E7A3A" stroke-width="4"/><path d="M50 60c-12-2-18-10-18-16 9 0 16 6 18 16zM50 52c6-11 13-15 20-15-1 8-9 14-20 15zM50 42c-6-6-8-12-6-16 6 3 8 9 6 16z" fill="#6FA04E"/>':
   '<path d="M50 80C49 60 51 44 50 28" stroke="#7A5634" stroke-width="7"/><g fill="#4F8A3E"><path d="M50 28c-14-6-26-2-34 8 12-4 22-4 34-8z"/><path d="M50 28c14-6 26-2 34 8-12-4-22-4-34-8z"/><path d="M50 28c-8-10-20-14-30-12 10 4 20 8 30 12z"/><path d="M50 28c8-10 20-14 30-12-10 4-20 8-30 12z"/><path d="M50 28c-2-10 2-18 6-22 0 8-2 15-6 22z"/></g><g fill="#A2522A"><circle cx="44" cy="36" r="3"/><circle cx="48" cy="38" r="3"/><circle cx="54" cy="37" r="3"/><circle cx="57" cy="34" r="3"/></g>'}</svg>`}
 function dayseq(){const kind=rp(tiny?['grow','sal','grow']:['sal','day','grow','day']);const mid=!tiny&&tier(ctx,5)>=2&&R()<.5;let items,ai,q,names,cards,gap,pickW;
  if(kind==='sal'){const n=tiny?3:ri(3,5),s=ri(0,5-n);items=SAL.slice(s,s+n).map((x,j)=>s+j);gap=mid?ri(1,n-1):n-1;q=t('q_sal');
   cards=items.map((ix,j)=>j===gap?`<div class="ps e" style="width:84px;height:84px">?</div>`:`<div class="ps" style="width:84px;height:84px;background:none">${sky(ix,78)}<span class="lb">${esc(t('pr_'+SAL[ix]))}</span></div>`);
   const an=items[gap],wr=rs([0,1,2,3,4].filter(x=>x!==an)).slice(0,tiny?1:2);const all=[an,...wr];
   screen(q,`<div class="pseq big" style="margin-bottom:24px">${cards.join('')}</div>`);
   return choose(all.map(ix=>`<div style="display:grid;justify-items:center;gap:2px">${sky(ix,72)}<span style="font-size:13px;font-weight:800">${esc(t('pr_'+SAL[ix]))}</span><span style="font-size:12px">${esc(t('t_'+SAL[ix]))}</span></div>`),0,{big:true,names:all.map(ix=>t('pr_'+SAL[ix])+', '+t('t_'+SAL[ix])),onWin:()=>win(t('w_day')+' '+t('sal_note'),'sequencing'),h1:t('h_day')})}
  if(kind==='grow'){const s=0,n=4;gap=mid?ri(1,3):tiny?ri(1,3):3;q=t('q_dgrow');
   cards=[0,1,2,3].map(j=>j===gap?`<div class="ps e" style="width:84px;height:84px">?</div>`:`<div class="ps" style="width:84px;height:84px;background:none">${grow(j,78)}</div>`);
   screen(q,`<div class="pseq big">${cards.join('')}</div>`);const wr=rs([0,1,2,3].filter(x=>x!==gap)).slice(0,tiny?1:2),all=[gap,...wr];
   return choose(all.map(j=>grow(j,80)),0,{big:true,names:all.map(j=>t('g'+j)),onWin:()=>win(t('w_day'),'sequencing'),h1:t('h_day')})}
  const n=4,s=ri(0,6);items=[0,1,2,3].map(j=>(s+j)%7);gap=mid?ri(1,3):3;q=t('q_dday');const an=items[gap];
  cards=items.map((d,j)=>j===gap?`<div class="pdc" style="border:2px dashed var(--brass);background:none">?</div>`:`<button class="pdc ${d===4?'fri':''}" data-sd="${d}"${ar}>${esc(t('d'+d))}</button>`);
  screen(q,`<div class="pseq">${cards.join('')}</div>`);$$('[data-sd]',ctx.el).forEach(b=>b.onclick=()=>speak(t('d'+b.dataset.sd)));
  const wr=rs([0,1,2,3,4,5,6].filter(x=>x!==an&&x!==4&&!items.includes(x))).slice(0,2);const all=[an,...wr];
  choose(all.map(d=>`<span class="pdc ${d===4?'fri':''}" style="background:none"${ar}>${esc(t('d'+d))}</span>`),0,{names:all.map(d=>t('d'+d)),onWin:()=>win(t('w_day'),'sequencing'),h1:t('h_day')})}
 // ---------- Pattern Maker (free play) ----------
 function maker(){const W=8,H=4,cells=Array(W*H).fill(null),cs=Math.min(44,Math.floor((Math.min(innerWidth,640)-40)/W));let br={id:'khatam',c:0},mir=false,er=false;
  const MK=[...TKEYS,'plain'];
  let mq=false;const dr=()=>{screen(t('mk_tip'),`<div class="pmk" id="pmk" style="grid-template-columns:repeat(${W},var(--c));--c:${cs}px">${cells.map((x,i)=>`<button data-i="${i}" aria-label="${i+1}">${x?tile(x.id,x.c,x.r,cs):''}</button>`).join('')}</div>
   <div class="pnm">${MK.map(id=>`<button class="chip ${!er&&br.id===id?'on':''}" data-t="${id}" style="padding:4px" aria-label="${id}">${tile(id,br.c,0,30)}</button>`).join('')}<button class="chip ${er?'on':''}" id="per">${esc(t('mk_er'))}</button></div>
   <div class="pnm">${TC.map((c,i)=>`<button class="chip ${br.c===i?'on':''}" data-c="${i}" style="width:44px;padding:0;background:${c};border:3px solid ${br.c===i?'var(--ink,#000)':c}" aria-label="colour ${i+1}"></button>`).join('')}</div>
   <div class="row" style="justify-content:center;flex-wrap:wrap;gap:6px"><button class="btn sm ${mir?'pri':''}" id="pmi">${esc(t('mk_mir'))}</button><button class="btn sm" id="prp">${esc(t('mk_rep'))}</button><button class="btn sm" id="pcl">${esc(t('mk_clr'))}</button><button class="btn sm pri" id="psv">${esc(t('mk_save'))}</button></div>
   ${(p.ptGallery||[]).length?`<h3 style="text-align:center;margin:12px 0 0">${esc(t('mk_mine'))}</h3><div class="pgal">${p.ptGallery.map((g,j)=>`<button data-g="${j}">${thumb(g)}</button>`).join('')}</div>`:''}`,'',mq);mq=true;
   $$('#pmk [data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;const put=j=>{if(er)cells[j]=null;else if(cells[j]&&cells[j].id===br.id&&cells[j].c===br.c)cells[j]={...cells[j],r:(cells[j].r+90)%360};else cells[j]={id:br.id,c:br.c,r:0}};put(i);if(mir){const r=Math.floor(i/W),c=i%W,m=r*W+(W-1-c);if(m!==i)cells[m]=cells[i]?{...cells[i],r:(360-cells[i].r)%360}:null}sfx('tap');dr()});
   $$('[data-t]',ctx.el).forEach(b=>b.onclick=()=>{br.id=b.dataset.t;er=false;dr()});$$('[data-c]',ctx.el).forEach(b=>b.onclick=()=>{br.c=+b.dataset.c;er=false;dr()});
   $('#per').onclick=()=>{er=!er;dr()};$('#pmi').onclick=()=>{mir=!mir;dr()};$('#pcl').onclick=()=>{cells.fill(null);sfx('whoosh');dr()};
   $('#prp').onclick=()=>{let w=0;for(let i=0;i<W*H;i++)if(cells[i])w=Math.max(w,i%W+1);if(!w)return;w=Math.min(w,W/2);for(let r=0;r<H;r++)for(let c=w;c<W;c++)cells[r*W+c]=cells[r*W+c%w];sfx('whoosh');dr()};
   $('#psv').onclick=()=>{if(!cells.some(Boolean))return;p.ptGallery=[cells.map(x=>x?[MK.indexOf(x.id),x.c,x.r/90]:0),...(p.ptGallery||[])].slice(0,12);save();ctx.play('patterns');sfx('good');dr();fb(t('mk_saved'),'ok')};
   $$('[data-g]',ctx.el).forEach(b=>b.onclick=()=>{const g=p.ptGallery[+b.dataset.g];g.forEach((x,i)=>cells[i]=x?{id:MK[x[0]],c:x[1],r:x[2]*90}:null);dr()})};
  const thumb=g=>`<div style="display:grid;grid-template-columns:repeat(${W},10px);gap:0">${g.map(x=>x?tile(MK[x[0]],x[1],x[2]*90,10):'<span style="width:10px;height:10px;background:#F4ECD8;display:block"></span>').join('')}</div>`;
  dr()}
 // ---------- Daily family puzzle (same for everyone today) ----------
 function dailyP(){const dk=dayKey(p);R=rng(hash('patterns'+dk));daily=true;tries=0;tTess(true);R=Math.random;daily=true}
 round();
}});
