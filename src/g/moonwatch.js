// ================= MOON WATCH (Science, ages 6–12) — wave 2 (science-a) =================
// Phases over a Hijri month. Compliance (FINAL-islamic-compliance B "Moon Watch"): science of the phases only; every moon is drawn
// lit from below (the Sun is below the horizon), so crescents are always horns UP; no claims about local vs global sighting —
// the wording is "Your local masjid announces the new month." No ayat, no hadith.
// Uses tl4/la4/labDir/labAsk from g/circuit.js. Modes: Moon diary (explore) + Challenge (order phases, then questions).
const MW_SYN=29.53;
const mwLit=a=>(1-Math.cos(2*Math.PI*a/MW_SYN))/2;
const MW_PH=[// [max age, name]
 [1,['New moon (hidden)','Yangi oy (koʻrinmaydi)','Новолуние (Луны не видно)','المحاق (القمر غير مرئي)']],
 [3,['New crescent (hilal)','Yangi hilol','Молодой месяц (хиляль)','الهلال']],
 [6.4,['Growing crescent','Oʻsayotgan hilol','Растущий серп','هلال متزايد']],
 [8.4,['First quarter (half moon)','Birinchi chorak (yarim oy)','Первая четверть (половина)','التربيع الأول (نصف القمر)']],
 [13.6,['Growing gibbous','Oʻsayotgan qavariq oy','Растущая Луна, больше половины','الأحدب المتزايد']],
 [15.9,['Full moon','Toʻlin oy','Полнолуние','البدر']],
 [21.1,['Shrinking gibbous','Kamayayotgan qavariq oy','Убывающая Луна, больше половины','الأحدب المتناقص']],
 [23.1,['Last quarter (half moon)','Soʻnggi chorak (yarim oy)','Последняя четверть (половина)','التربيع الأخير (نصف القمر)']],
 [28.6,['Shrinking crescent','Kamayayotgan hilol','Убывающий серп','الهلال المتناقص']],
 [99,['New moon (hidden)','Yangi oy (koʻrinmaydi)','Новолуние (Луны не видно)','المحاق (القمر غير مرئي)']]];
const mwName=a=>la4(MW_PH.find(x=>a<x[0])[1]);
const mwAge=d=>d+.3;// evening of Hijri day d
const MW_T={
 diary:['Moon diary','Oy kundaligi','Дневник Луны','مذكرات القمر'],chal:['Challenge','Sinov','Задание','التحدّي'],
 howD:['Slide through the month, or press Play, and watch the Moon change.','Oy boʻylab suring yoki «Boshlash»ni bosing va Oyning oʻzgarishini kuzating.','Листай дни месяца или нажми «Пуск» и смотри, как меняется Луна.','حرّك المؤشر عبر أيام الشهر أو اضغط «تشغيل»، وشاهد القمر يتغيّر.'],
 day:n=>[`Day ${n} of the Hijri month`,`Hijriy oyning ${n}-kuni`,`${n}-й день месяца по хиджре`,`اليوم ${n} من الشهر الهجري`],
 eve:['Evening, after sunset','Kechqurun, quyosh botgandan keyin','Вечер, после заката','المساء، بعد الغروب'],dawn:['Before dawn','Tong otishidan oldin','Перед рассветом','قبل الفجر'],
 lit:n=>[`Lit part we see: ${n}%`,`Koʻrinadigan yorugʻ qismi: ${n}%`,`Видимая освещённая часть: ${n}%`,`الجزء المضيء الذي نراه: ${n}%`],
 play:['Play','Boshlash','Пуск','تشغيل'],stop:['Pause','Pauza','Пауза','إيقاف'],
 west:['West','Gʻarb','Запад','الغرب'],east:['East','Sharq','Восток','الشرق'],
 hid:['The Moon is too close to the Sun to see.','Oy Quyoshga juda yaqin, koʻrinmaydi.','Луна слишком близко к Солнцу, её не видно.','القمر قريب جدًا من الشمس فلا يُرى.'],
 masjid:['Your local masjid announces the new month.','Yangi oyni mahallangizdagi masjid eʼlon qiladi.','О начале нового месяца объявляет ваша местная мечеть.','يُعلن مسجدك المحلي بداية الشهر الجديد.'],
 tips:[['The Moon makes no light of its own. It reflects sunlight, and the lit side always faces the Sun.','Oy oʻzi nur chiqarmaydi. U quyosh nurini qaytaradi, yorugʻ tomoni doim Quyoshga qaragan.','Луна не светится сама. Она отражает солнечный свет, и её светлая сторона всегда обращена к Солнцу.','لا يُصدر القمر ضوءًا من نفسه، بل يعكس ضوء الشمس، وجانبه المضيء يواجه الشمس دائمًا.'],
  ['Each evening the Moon is a little further east and sets about 50 minutes later.','Har kuni kechqurun Oy biroz sharqroqda boʻladi va taxminan 50 daqiqa kechroq botadi.','Каждый вечер Луна немного восточнее и заходит примерно на 50 минут позже.','في كل مساء يكون القمر أبعد قليلًا نحو الشرق، ويغيب متأخرًا نحو خمسين دقيقة.'],
  ['From one new crescent to the next takes about 29½ days, so a Hijri month has 29 or 30 days.','Bir yangi hiloldan keyingisigacha taxminan 29,5 kun oʻtadi, shuning uchun hijriy oy 29 yoki 30 kun.','От одного молодого месяца до следующего — около 29,5 суток, поэтому месяц по хиджре длится 29 или 30 дней.','من هلال إلى الهلال الذي يليه نحو تسعة وعشرين يومًا ونصف، لذلك يكون الشهر الهجري ٢٩ أو ٣٠ يومًا.'],
  ['After the full moon, the Moon rises later each night, so you see it late at night and before dawn while it shrinks.','Toʻlin oydan keyin Oy har kecha kechroq chiqadi, shuning uchun kamayayotganda uni kechasi va tong oldidan koʻrasiz.','После полнолуния Луна восходит всё позже, поэтому убывающую Луну видно поздно ночью и перед рассветом.','بعد البدر يطلع القمر متأخرًا كل ليلة، فتراه وهو يتناقص في آخر الليل وقبل الفجر.']],
 howC:['Put the moons in order through the month, starting with the new crescent. Tap a card to place it; tap it again to take it back.','Oylarni oy boʻyicha tartiblang, yangi hiloldan boshlang. Kartani joylash uchun bosing; qaytarish uchun yana bosing.','Расставь Луны по порядку месяца, начиная с молодого месяца. Нажми на карточку, чтобы поставить её; нажми ещё раз, чтобы убрать.','رتّب الأقمار بحسب أيام الشهر بدءًا من الهلال. اضغط على البطاقة لوضعها، واضغط مرة أخرى لإرجاعها.'],
 check:['Check order','Tartibni tekshirish','Проверить порядок','تحقّق من الترتيب'],
 ordOk:['Yes! That is the Moon’s month.','Ha! Oyning oyi aynan shunday.','Да! Так Луна проходит свой месяц.','نعم! هكذا يمرّ القمر في شهره.'],
 ordNo:(a,b)=>[`${a} of ${b} are in the right place. The wrong ones went back — try again!`,`${b} tadan ${a} tasi joyida. Notoʻgʻrilari qaytdi — yana urinib koʻring!`,`${a} из ${b} на месте. Неверные вернулись — попробуй ещё!`,`${a} من ${b} في المكان الصحيح. عادت الخاطئة — حاول مرة أخرى!`],
 next:['Next','Keyingisi','Дальше','التالي'],
 win:['Moon watcher! Well done.','Oy kuzatuvchisi! Barakalla.','Наблюдатель Луны! Молодец.','راصد القمر! أحسنت.'],lose:['Good watching! Let’s look at the Moon again.','Yaxshi kuzatdingiz! Oyga yana qaraymiz.','Хорошие наблюдения! Посмотрим на Луну ещё раз.','رصد جيد! لننظر إلى القمر مرة أخرى.'],
 ok:['Correct!','Toʻgʻri!','Верно!','صحيح!'],no:['Not quite. The answer is:','Unchalik emas. Javob:','Не совсем. Ответ:','ليس تمامًا. الجواب:'],
 res:['Finish','Tugatish','Завершить','إنهاء'],
 fact:['Muslim astronomers such as al-Battani (about 1,100 years ago) measured the Moon’s month and the year very precisely, so people could plan the months ahead.','Al-Battoniy kabi musulmon astronomlar (taxminan 1100 yil oldin) Oy oyi va yil uzunligini juda aniq oʻlchagan, shunda odamlar oylarni oldindan rejalashtira olgan.','Мусульманские астрономы, например аль-Баттани (около 1100 лет назад), очень точно измерили длину лунного месяца и года, чтобы люди могли планировать месяцы заранее.','قاس الفلكيون المسلمون مثل البتّاني (قبل نحو ألف ومئة سنة) طول الشهر القمري والسنة بدقة كبيرة، ليتمكّن الناس من التخطيط للشهور مسبقًا.']};
// Questions. Each: q (fn → {q,opts,r,ex,a?,dawn?}) built from the current scene; t = first tier.
const MW_Q=[
 {t:0,id:'grow',mk(){const w=Math.random()<.5,d=w?pick([3,4,5,8,9,10,11,12]):pick([17,18,19,20,23,24,25]);return{a:mwAge(d),
  q:['Look at the Moon this month. Is it growing or shrinking?','Bu oyda Oyga qarang. U oʻsyaptimi yoki kamayyaptimi?','Посмотри на Луну. Она растёт или убывает?','انظر إلى القمر. هل هو يتزايد أم يتناقص؟'],
  o:[['Growing (waxing)','Oʻsyapti','Растёт','يتزايد'],['Shrinking (waning)','Kamayyapti','Убывает','يتناقص']],r:w?0:1,
  ex:w?['Seen in the evening sky, before the full moon: it is growing.','Kechki osmonda, toʻlin oydan oldin koʻrinadi: u oʻsyapti.','Видна вечером, до полнолуния: Луна растёт.','يُرى في سماء المساء قبل البدر: إنه يتزايد.']:['Seen before dawn, after the full moon: it is shrinking.','Tong oldidan, toʻlin oydan keyin koʻrinadi: u kamayyapti.','Видна перед рассветом, после полнолуния: Луна убывает.','يُرى قبل الفجر بعد البدر: إنه يتناقص.']}}},
 {t:0,id:'name',mk(){const d=pick([2,7,14]);return{a:mwAge(d),q:['What is this Moon called?','Bu Oy qanday ataladi?','Как называется такая Луна?','ماذا يُسمّى هذا القمر؟'],
  o:[MW_PH[1][1],MW_PH[3][1],MW_PH[5][1]],r:d===2?0:d===7?1:2,ex:MW_T.tips[0]}}},
 {t:0,id:'shine',mk(){return{q:['Why does the Moon shine?','Oy nega yorugʻ?','Почему Луна светит?','لماذا يضيء القمر؟'],o:[['It reflects light from the Sun','U Quyosh nurini qaytaradi','Она отражает свет Солнца','يعكس ضوء الشمس'],['It makes its own light like a lamp','U chiroq kabi oʻzi nur chiqaradi','Она сама светится, как лампа','يصنع ضوءه بنفسه مثل المصباح'],['It is on fire','U yonmoqda','Она горит','إنه يحترق']],r:0,ex:MW_T.tips[0]}}},
 {t:1,id:'day',mk(){const ds=[2,7,14,22],d=pick(ds);const op=shuffle(ds.filter(x=>x!==d)).slice(0,2).concat(d).sort((x,y)=>x-y);return{a:mwAge(d),
  q:['About which day of the Hijri month is it?','Hijriy oyning taxminan nechanchi kuni?','Примерно какой это день месяца по хиджре?','في أيّ يوم من الشهر الهجري تقريبًا نحن؟'],
  o:op.map(x=>[`Day ${x}`,`${x}-kun`,`${x}-й день`,`اليوم ${x}`]),r:op.indexOf(d),ex:[`It is the ${la4(MW_PH.find(x=>mwAge(d)<x[0])[1])}.`,`Bu: ${la4(MW_PH.find(x=>mwAge(d)<x[0])[1])}.`,`Это: ${la4(MW_PH.find(x=>mwAge(d)<x[0])[1])}.`,`هذا: ${la4(MW_PH.find(x=>mwAge(d)<x[0])[1])}.`]}}},
 {t:1,id:'where',mk(){return{a:mwAge(1),q:['Where should you look for the new crescent (hilal)?','Yangi hilolni qayerdan izlash kerak?','Где искать молодой месяц (хиляль)?','أين تبحث عن الهلال الجديد؟'],
  o:[['Low in the west, just after sunset','Gʻarbda, past joyda, quyosh botgandan keyin','Низко на западе, сразу после заката','منخفضًا في الغرب بعد الغروب مباشرة'],['High overhead at midnight','Yarim tunda tepada','Высоко над головой в полночь','عاليًا فوق الرأس عند منتصف الليل'],['In the east at noon','Peshinda sharqda','На востоке в полдень','في الشرق عند الظهر']],r:0,
  ex:['The new crescent is close to the Sun, so it sets soon after the Sun, low in the west.','Yangi hilol Quyoshga yaqin, shuning uchun Quyoshdan keyin tez orada gʻarbda botadi.','Молодой месяц близко к Солнцу и заходит вскоре после него, низко на западе.','الهلال الجديد قريب من الشمس، فيغيب بعدها بقليل منخفضًا في الغرب.']}}},
 {t:1,id:'len',mk(){return{q:['Why does a Hijri month have 29 or 30 days?','Nega hijriy oy 29 yoki 30 kun?','Почему месяц по хиджре длится 29 или 30 дней?','لماذا يكون الشهر الهجري ٢٩ أو ٣٠ يومًا؟'],
  o:[['The Moon takes about 29½ days to go through all its phases','Oy barcha koʻrinishlaridan taxminan 29,5 kunda oʻtadi','Луна проходит все фазы примерно за 29,5 суток','يمرّ القمر بكل أطواره في نحو ٢٩ يومًا ونصف'],['The Earth spins once every 30 days','Yer 30 kunda bir marta aylanadi','Земля делает один оборот за 30 дней','تدور الأرض حول نفسها مرة كل ٣٠ يومًا'],['The Sun goes around the Moon','Quyosh Oy atrofida aylanadi','Солнце вращается вокруг Луны','تدور الشمس حول القمر']],r:0,ex:MW_T.tips[2]}}},
 {t:1,id:'full',mk(){return{a:mwAge(14),q:['Around which days of the month is the full moon?','Toʻlin oy oyning qaysi kunlariga toʻgʻri keladi?','На какие дни месяца приходится полнолуние?','في أيّ أيام الشهر يكون البدر تقريبًا؟'],
  o:[['Days 13–15','13–15-kunlar','13–15-й дни','الأيام ١٣–١٥'],['Days 1–2','1–2-kunlar','1–2-й дни','اليومان ١–٢'],['Days 28–29','28–29-kunlar','28–29-й дни','اليومان ٢٨–٢٩']],r:0,
  ex:['Halfway through the month the Moon is opposite the Sun, so we see its whole lit face.','Oy oʻrtasida Oy Quyoshning qarama-qarshi tomonida boʻladi va biz uning butun yorugʻ yuzini koʻramiz.','В середине месяца Луна напротив Солнца, и мы видим всю её освещённую сторону.','في منتصف الشهر يكون القمر مقابل الشمس، فنرى وجهه المضيء كاملًا.']}}},
 {t:2,id:'seen',mk(){return{a:mwAge(.9),q:['It is the evening of the 29th. After sunset, the thin new crescent is seen low in the west. What happens?','Oyning 29-kuni kechqurun. Quyosh botgach, gʻarbda ingichka yangi hilol koʻrindi. Nima boʻladi?','Вечер 29-го дня. После заката низко на западе увидели тонкий молодой месяц. Что дальше?','إنه مساء اليوم التاسع والعشرين، وبعد الغروب رُئي الهلال الرقيق منخفضًا في الغرب. ماذا يحدث؟'],
  o:[['A new month begins: tonight is its first night','Yangi oy boshlanadi: bu kecha uning birinchi kechasi','Начинается новый месяц: эта ночь — его первая','يبدأ شهر جديد: الليلة هي أول لياليه'],['This month goes on to day 30','Bu oy 30-kungacha davom etadi','Месяц продолжается до 30-го дня','يستمرّ هذا الشهر إلى اليوم الثلاثين'],['This month goes on to day 31','Bu oy 31-kungacha davom etadi','Месяц продолжается до 31-го дня','يستمرّ هذا الشهر إلى اليوم الحادي والثلاثين']],r:0,ex:MW_T.masjid}}},
 {t:2,id:'unseen',mk(){return{a:mwAge(29),cloud:1,q:['It is the evening of the 29th. The new crescent is not seen (it is too thin, or clouds cover the sky). How many days will this month have?','Oyning 29-kuni kechqurun. Yangi hilol koʻrinmadi (juda ingichka yoki bulut bor). Bu oy necha kun boʻladi?','Вечер 29-го дня. Молодой месяц не увидели (он слишком тонкий или небо в облаках). Сколько дней будет в этом месяце?','إنه مساء اليوم التاسع والعشرين، ولم يُرَ الهلال (رقيق جدًا أو غطّت الغيوم السماء). كم يومًا يكون هذا الشهر؟'],
  o:[['30 days','30 kun','30 дней','٣٠ يومًا'],['29 days','29 kun','29 дней','٢٩ يومًا'],['31 days','31 kun','31 день','٣١ يومًا']],r:0,ex:[`A Hijri month is never more than 30 days, so it completes 30 days. ${MW_T.masjid[0]}`,`Hijriy oy hech qachon 30 kundan oshmaydi, shuning uchun 30 kun toʻladi. ${MW_T.masjid[1]}`,`Месяц по хиджре не бывает длиннее 30 дней, поэтому он завершает 30 дней. ${MW_T.masjid[2]}`,`لا يزيد الشهر الهجري على ثلاثين يومًا، فيُكمَل ثلاثين. ${MW_T.masjid[3]}`]}}},
 {t:2,id:'year',mk(){return{q:['About how many days are in 12 Hijri months?','12 hijriy oyda taxminan necha kun bor?','Примерно сколько дней в 12 месяцах по хиджре?','كم يومًا تقريبًا في اثني عشر شهرًا هجريًا؟'],o:[['354','354','354','٣٥٤'],['365','365','365','٣٦٥'],['300','300','300','٣٠٠']],r:0,
  ex:['12 × 29½ ≈ 354 days: about 11 days shorter than the solar year, so Ramadan comes about 11 days earlier each year.','12 × 29,5 ≈ 354 kun: quyosh yilidan taxminan 11 kun qisqa, shuning uchun Ramazon har yili taxminan 11 kun oldinroq keladi.','12 × 29,5 ≈ 354 дня: примерно на 11 дней короче солнечного года, поэтому Рамадан каждый год наступает примерно на 11 дней раньше.','١٢ × ٢٩٫٥ ≈ ٣٥٤ يومًا: أقصر من السنة الشمسية بنحو ١١ يومًا، لذلك يأتي رمضان أبكر بنحو ١١ يومًا كل سنة.']}}},
 {t:2,id:'later',mk(){return{a:mwAge(18),q:['After the full moon, when is the shrinking Moon easiest to see?','Toʻlin oydan keyin kamayayotgan Oyni qachon koʻrish oson?','Когда после полнолуния легче всего увидеть убывающую Луну?','بعد البدر، متى يسهل رؤية القمر المتناقص؟'],
  o:[['Late at night and before dawn','Kechasi kech va tong oldidan','Поздно ночью и перед рассветом','في آخر الليل وقبل الفجر'],['Just after sunset in the west','Quyosh botgach gʻarbda','Сразу после заката на западе','بعد الغروب مباشرة في الغرب'],['Only at noon','Faqat peshinda','Только в полдень','عند الظهر فقط']],r:0,ex:MW_T.tips[3]}}}];
// ---- drawing: every moon lit from below (Sun below the horizon) → crescents horns up ----
function mwDisc(a,R,cx,cy,dim){const f=mwLit(a),ry=R*Math.abs(Math.cos(2*Math.PI*a/MW_SYN));
 const dark=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="#26304A" stroke="#56627F" stroke-width="${R>30?1.5:1}" ${f<.012?'stroke-dasharray="3 3"':''}/>`;
 if(f<.012)return dark;if(f>.985)return dark+`<circle cx="${cx}" cy="${cy}" r="${R}" fill="#F6E7B0"/>`;
 const r1=n=>+n.toFixed(2);
 return dark+`<path d="M${r1(cx-R)} ${cy}A${R} ${R} 0 0 0 ${r1(cx+R)} ${cy}A${R} ${r1(ry)} 0 0 ${f<.5?1:0} ${r1(cx-R)} ${cy}Z" fill="#F6E7B0"${dim?' opacity=".9"':''}/>`}
function mwSky(a,{w=360,h=200,small=false,cloud=false,lbl=true}={}){const dawn=a>15.3&&a<28.9,hor=h*.82,cx=w/2,Rx=w*.44,Ry=h*.66;
 const el=dawn?(MW_SYN-a)*12.19:a*12.19,th=Math.min(180,el)*Math.PI/180;const vis=el>=9&&el<=360-9;
 const mx=dawn?cx+Rx*Math.cos(th):cx-Rx*Math.cos(th),my=hor-Ry*Math.sin(th);const sx=dawn?w*.96:w*.04;const id='mw'+Math.random().toString(36).slice(2,7);
 const R=small?Math.max(9,w*.1):Math.max(14,w*.05);
 const stars=[...Array(small?6:18)].map((_,i)=>`<circle cx="${(i*97+31)%w}" cy="${((i*53)%Math.round(hor*.6))+4}" r="${i%3?0.8:1.3}" fill="#fff" opacity=".7"/>`).join('');
 const ground=`<path d="M0 ${hor}Q${w*.2} ${hor-h*.06} ${w*.38} ${hor}T${w*.72} ${hor-h*.02}T${w} ${hor}V${h}H0Z" fill="#1B2232"/>`+(small?'':`<g fill="#1B2232"><rect x="${w*.62}" y="${hor-h*.2}" width="${w*.02}" height="${h*.2}"/><rect x="${w*.615}" y="${hor-h*.215}" width="${w*.03}" height="${h*.02}"/><path d="M${w*.665} ${hor}v-${h*.07}h${w*.09}v${h*.07}Z"/><path d="M${w*.672} ${hor-h*.07}a${w*.038} ${w*.038} 0 0 1 ${w*.076} 0Z"/><path d="M${w*.12} ${hor}v-${h*.16}" stroke="#1B2232" stroke-width="${w*.012}"/><path d="M${w*.12} ${hor-h*.16}q-${w*.05} 0-${w*.07} ${h*.05}M${w*.12} ${hor-h*.16}q${w*.05} 0 ${w*.07} ${h*.05}M${w*.12} ${hor-h*.16}q-${w*.02}-${h*.05}-${w*.06}-${h*.06}M${w*.12} ${hor-h*.16}q${w*.03}-${h*.05}${w*.06}-${h*.05}" stroke="#1B2232" stroke-width="${w*.008}" fill="none"/></g>`);
 const clouds=cloud?`<g fill="#5B6680" opacity=".95"><ellipse cx="${w*.18}" cy="${hor-h*.12}" rx="${w*.2}" ry="${h*.07}"/><ellipse cx="${w*.34}" cy="${hor-h*.16}" rx="${w*.16}" ry="${h*.07}"/></g>`:'';
 return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${esc(mwName(a))}" style="direction:ltr;display:block;border-radius:${small?10:16}px"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121A33"/><stop offset=".7" stop-color="#2C3A66"/><stop offset="1" stop-color="#5A5A86"/></linearGradient><radialGradient id="${id}g" cx="${sx/w}" cy="1" r=".55"><stop offset="0" stop-color="#F2A65A" stop-opacity=".95"/><stop offset="1" stop-color="#F2A65A" stop-opacity="0"/></radialGradient></defs>
 <rect width="${w}" height="${h}" fill="url(#${id})"/><rect width="${w}" height="${h}" fill="url(#${id}g)"/>${stars}${vis?mwDisc(a,R,+mx.toFixed(1),+my.toFixed(1)):''}${clouds}${ground}
 ${lbl&&!small?`<text x="8" y="${h-8}" fill="#E8E2D0" font-size="12" font-weight="700">${esc(la4(MW_T.west))}</text><text x="${w-8}" y="${h-8}" fill="#E8E2D0" font-size="12" font-weight="700" text-anchor="end">${esc(la4(MW_T.east))}</text>`:''}</svg>`}
G('moonwatch',{title:'Moon Watch',subj:'Science',ages:[6,12],desc:'Watch the Moon through a Hijri month, put its phases in order and learn why months have 29 or 30 days.',
 t4:{uz:'Oyni kuzatamiz',ru:'Наблюдаем Луну',ar:'راصد القمر'},
 d4:{uz:'Hijriy oy davomida Oyni kuzating, uning koʻrinishlarini tartiblang va nega oylar 29 yoki 30 kun ekanini bilib oling.',ru:'Наблюдай Луну в течение месяца по хиджре, расставь её фазы по порядку и узнай, почему в месяце 29 или 30 дней.',ar:'راقب القمر خلال شهر هجري، ورتّب أطواره، وتعلّم لماذا يكون الشهر ٢٩ أو ٣٠ يومًا.'},
 run(ctx){
 css('mwcss',`.mww{max-width:760px;margin:0 auto}.mwtop{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:12px;align-items:center}@media(max-width:560px){.mwtop{grid-template-columns:minmax(0,1fr)}}
 .mwcard{background:#1A2238;color:#F3EEDD;border-radius:16px;padding:10px;text-align:center}.mwcard b{display:block;font-size:18px}.mwcard small{opacity:.85}
 .mwrange{width:100%;margin:12px 0 4px;accent-color:var(--pri);height:32px}
 .mwslots,.mwpool{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px;margin:8px 0}.mwslots{padding:8px;border:2px dashed var(--line);border-radius:16px;min-height:90px}
 .mwc{border:2px solid var(--line);border-radius:12px;background:var(--card);padding:4px;font-size:11px;font-weight:700;text-align:center;line-height:1.2;color:var(--ink);min-height:44px}.mwc span{display:block;margin-top:3px}.mwc.ok{border-color:var(--ok);background:var(--okbg)}.mwc.no{border-color:var(--bad)}
 .mwslot{border:2px dashed var(--line);border-radius:12px;min-height:84px;display:grid;place-items:center;color:var(--mut);font-weight:800}
 .mwbig .mwc{font-size:14px}.mwbig .mwslots,.mwbig .mwpool{grid-template-columns:repeat(auto-fill,minmax(120px,1fr))}.mwq{max-width:520px;margin:0 auto 10px}`);
 const pre=ctx.pre,lang=curLang(),T=k=>la4(MW_T[k]),rib=tl4('Read it to me','Oʻqib ber','Прочитай мне','اقرأ لي');
 let mode='chal',timer=0;const stop=()=>{clearInterval(timer);timer=0};
 const onP=()=>{stop();if(!ctx.el.isConnected)removeEventListener('llc-pause',onP)};addEventListener('llc-pause',onP);
 const shell=()=>{ctx.el.innerHTML=`<div class="mww ${pre?'mwbig labbig':''}"${labDir()}>${pickModes([{id:'chal',n:MW_T.chal,d:['Put the moon shapes in order through the month, then answer questions.','Oy shakllarini oy davomidagi tartibda joylang, soʻng savollarga javob bering.','Расставь фазы Луны по порядку за месяц, потом ответь на вопросы.','رتّب أشكال القمر خلال الشهر، ثم أجب عن الأسئلة.']},{id:'diary',n:MW_T.diary,d:['Move through the days of the month and watch the moon change.','Oy kunlari boʻylab yuring va Oy qanday oʻzgarishini kuzating.','Листай дни месяца и смотри, как меняется Луна.','تنقّل بين أيام الشهر وشاهد كيف يتغيّر القمر.']}],mode,{attr:'m'})}<div id="mwb"></div></div>`;
  $$('[data-m]',ctx.el).forEach(b=>b.onclick=()=>{stop();mode=b.dataset.m;sfx('tap');shell()});mode==='diary'?diary():challenge()};
 // ---- diary ----
 function diary(){const box=$('#mwb',ctx.el);let d=+(ctx.p.mwDay||1);
  box.innerHTML=`<p class="hint">${esc(T('howD'))}</p><div class="mwtop"><div id="mwsky"></div><div class="mwcard" id="mwcd"></div></div><input type="range" class="mwrange" min="1" max="30" step="1" value="${d}" aria-label="${esc(tl4('Day','Kun','День','اليوم'))}"><div class="row" style="justify-content:center"><button class="btn" id="mwpl">▶ ${esc(T('play'))}</button></div><p class="labcard small" id="mwtip"></p>`;
  const rg=$('.mwrange',box);
  const show=()=>{if(!box.isConnected)return stop();const a=mwAge(d),dawn=a>15.3&&a<28.9;$('#mwsky',box).innerHTML=mwSky(a);
   const hid=mwLit(a)<.012||a*12.19<9||(MW_SYN-a)*12.19<9;
   $('#mwcd',box).innerHTML=`<svg viewBox="0 0 140 140" width="120" height="120" aria-hidden="true">${mwDisc(a,58,70,70)}</svg><b>${esc(mwName(a))}</b><small>${esc(la4(MW_T.day(d)))}</small><br><small>${esc(T(dawn?'dawn':'eve'))}</small>${(ctx.p.age||0)>=8?`<br><small>${esc(la4(MW_T.lit(Math.round(mwLit(a)*100))))}</small>`:''}`;
   const tip=hid?T('hid')+' '+(d>=28||d<=1?T('masjid'):''):la4(MW_T.tips[d<8?0:d<15?1:d<22?3:2]);$('#mwtip',box).textContent=tip;ctx.p.mwDay=d};
  rg.oninput=()=>{d=+rg.value;sfx('tap');show()};rg.onchange=()=>{save();if(pre)say(mwName(mwAge(d)),lang)};
  $('#mwpl',box).onclick=()=>{if(timer){stop();$('#mwpl',box).textContent='▶ '+T('play');return}$('#mwpl',box).textContent='⏸ '+T('stop');timer=setInterval(()=>{if(!box.isConnected)return stop();d=d%30+1;rg.value=d;show()},700)};
  show();ctx.play('science')}
 // ---- challenge ----
 let tasks,ti,score,firsts;
 function challenge(){const t=tier(ctx,3);const n=pre?3:[4,6,8][t]+(t<2&&ctx.lvl%10>5?1:0);
  const days=n<=3?[2,7,14]:n===4?[2,7,11,14]:n===5?[2,5,7,11,14]:n===6?[2,7,11,14,18,22]:n===7?[2,7,11,14,18,22,26]:[2,5,7,11,14,18,22,26];
  const qs=shuffle(MW_Q.filter(q=>q.t<=t&&(t<2||q.t>=1))).slice(0,pre?1:2);if(t===2&&!qs.some(q=>q.t===2))qs[0]=pick(MW_Q.filter(q=>q.t===2));
  tasks=[{k:'order',days},...qs.map(q=>({k:'q',q}))];ti=0;score=0;firsts=0;task()}
 function task(){const box=$('#mwb',ctx.el);if(!box)return;if(ti>=tasks.length)return finish();const tk=tasks[ti];
  const dots=`<div class="sfdots" style="display:flex;gap:6px;justify-content:center;margin-bottom:6px" aria-hidden="true">${tasks.map((_,k)=>`<i style="width:10px;height:10px;border-radius:50%;background:${k<ti?'var(--ok)':k===ti?'var(--pri)':'var(--line)'}"></i>`).join('')}</div>`;
  if(tk.k==='order')return order(box,dots,tk.days);
  const Q=tk.q.mk();box.innerHTML=dots+(Q.a!=null?`<div class="mwq">${mwSky(Q.a,{cloud:Q.cloud})}</div>`:'')+'<div id="mwask"></div>';
  labAsk($('#mwask',box),{q:la4(Q.q),opts:Q.o.map(o=>({t:la4(o)})),onSubmit:k=>{const ok=k===Q.r;if(ok){score++;firsts++;sfx('good')}else if(!ctx.gentle)sfx('bad');
   const ex=la4(Q.ex);$('#mwask',box).insertAdjacentHTML('beforeend',`<div class="fb ${ok?'ok':'bad'}">${esc(ok?T('ok'):T('no')+' '+la4(Q.o[Q.r]))}</div><p class="labcard small">${esc(ex)} ${sayBtn(ex,lang,rib)}</p><div class="row" style="justify-content:center"><button class="btn pri" id="mwn">${esc(ti+1<tasks.length?T('next'):T('res'))}</button></div>`);
   if(pre)say((ok?T('ok'):T('no')+' '+la4(Q.o[Q.r]))+' '+ex,lang);$('#mwn',box).onclick=()=>{ti++;task()}}})}
 function order(box,dots,days){const t=tier(ctx,3);const cards=days.map(d=>({d,a:mwAge(d)}));let pool=shuffle(cards),slots=[],tries=0;
  while(pool.every((c,k)=>c===cards[k])&&cards.length>1)pool=shuffle(cards);
  const card=(c,cls='')=>{const a=c.a,dawn=a>15.3;return `<div class="mwc ${cls}">${mwSky(a,{w:120,h:84,small:true})}<span>${esc(T(dawn?'dawn':'eve'))}</span>${t===0||pre?`<span style="font-weight:600">${esc(mwName(a))}</span>`:''}</div>`};
  const draw=(marks)=>{box.innerHTML=`${dots}<p class="prompt">${esc(T('howC'))} ${sayBtn(T('howC'),lang,rib)}</p><div class="mwslots">${cards.map((_,k)=>slots[k]?`<button class="btn mwb0" data-s="${k}" style="padding:0;border:0;background:none">${card(slots[k],marks?(marks[k]?'ok':'no'):'')}</button>`:`<div class="mwslot">${k+1}</div>`).join('')}</div>
   <div class="mwpool">${pool.map((c,k)=>`<button class="btn" data-p="${k}" style="padding:0;border:0;background:none;min-height:0">${card(c)}</button>`).join('')}</div><div class="row" style="justify-content:center"><button class="btn pri" id="mwck" ${slots.filter(Boolean).length<cards.length?'disabled':''}>${esc(T('check'))}</button></div><div class="fb" id="mwfb"></div>`;
   $$('[data-p]',box).forEach(b=>b.onclick=()=>{const c=pool.splice(+b.dataset.p,1)[0];const k=slots.findIndex(x=>!x);slots[k<0?slots.length:k]=c;sfx('tap');say(mwName(c.a),lang);draw()});
   $$('[data-s]',box).forEach(b=>b.onclick=()=>{const k=+b.dataset.s;pool.push(slots[k]);slots[k]=null;sfx('tap');draw()});
   $('#mwck',box).onclick=()=>{tries++;const m=cards.map((c,k)=>slots[k]===c);if(m.every(Boolean)){if(tries===1){score++;firsts++}else score+=.5;sfx('good');draw(m);$$('[data-s],[data-p],#mwck',box).forEach(x=>x.disabled=true);
     const tip=la4(MW_T.tips[cards.length>5?3:2]);$('#mwfb',box).className='fb ok';$('#mwfb',box).insertAdjacentHTML('afterend',`<p class="labcard small">${esc(T('ordOk'))} ${esc(tip)}</p><div class="row" style="justify-content:center"><button class="btn pri" id="mwn">${esc(T('next'))}</button></div>`);say(T('ordOk'),lang);$('#mwn',box).onclick=()=>{ti++;task()}}
    else{const ok=m.filter(Boolean).length;if(!ctx.gentle&&!pre)sfx('bad');draw(m);const msg=la4(MW_T.ordNo(ok,cards.length));$('#mwfb',box).className='fb bad';$('#mwfb',box).textContent=msg;if(pre)say(msg,lang);
     setTimeout(()=>{if(!box.isConnected)return;cards.forEach((c,k)=>{if(slots[k]&&slots[k]!==c){pool.push(slots[k]);slots[k]=null}});draw();$('#mwfb',box).className='fb bad';$('#mwfb',box).textContent=msg},1300)}}};
  draw();if(pre)say(T('howC'),lang)}
 function finish(){const box=$('#mwb',ctx.el);const n=tasks.length;
  box.innerHTML=`<div style="text-align:center"><svg viewBox="0 0 140 140" width="110" height="110" aria-hidden="true">${mwDisc(3,58,70,70)}</svg><h2>${Math.round(score*10)/10} / ${n}</h2></div>${tier(ctx,3)>=1?`<p class="labcard small">${esc(T('fact'))} ${sayBtn(T('fact'),lang,rib)}</p>`:''}<div class="row" style="justify-content:center"><button class="btn pri" id="mwd">${esc(T('res'))}</button></div>`;
  $('#mwd',box).onclick=()=>{const good=pre||ctx.gentle||score*2>=n;good?ctx.win(T('win'),firsts===n,()=>{mode='chal';shell()},'science'):ctx.lose(T('lose'),()=>{mode='chal';shell()})}}
 shell();
}});
