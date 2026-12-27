// ================= QURAN READER & LISTENING (Al Quran Cloud text, Islamic Network audio) =================
// Recitation audio = real reciters only (same sources as before). The basmala before a surah is the same reciter's 1:1 file. Never TTS.
const QAPI='https://api.alquran.cloud/v1',QAUD='https://cdn.islamic.network/quran/audio/128/';
const RECITERS={'ar.alafasy':'Mishary Alafasy','ar.husary':'Mahmoud Al-Husary','ar.mahermuaiqly':'Maher Al-Muaiqly'};// verse-by-verse audio editions listed by api.alquran.cloud (format=audio)
const TRANS={none:'No translation',en:'en.sahih',ru:'ru.kuliev',uz:'uz.sodik'};
const TRNAME={en:'Sahih International',ru:'Эльмир Кулиев',uz:'Muhammad Sodiq Muhammad Yusuf'};
const SURAH_AR='الفاتحة|البقرة|آل عمران|النساء|المائدة|الأنعام|الأعراف|الأنفال|التوبة|يونس|هود|يوسف|الرعد|إبراهيم|الحجر|النحل|الإسراء|الكهف|مريم|طه|الأنبياء|الحج|المؤمنون|النور|الفرقان|الشعراء|النمل|القصص|العنكبوت|الروم|لقمان|السجدة|الأحزاب|سبأ|فاطر|يس|الصافات|ص|الزمر|غافر|فصلت|الشورى|الزخرف|الدخان|الجاثية|الأحقاف|محمد|الفتح|الحجرات|ق|الذاريات|الطور|النجم|القمر|الرحمن|الواقعة|الحديد|المجادلة|الحشر|الممتحنة|الصف|الجمعة|المنافقون|التغابن|الطلاق|التحريم|الملك|القلم|الحاقة|المعارج|نوح|الجن|المزمل|المدثر|القيامة|الإنسان|المرسلات|النبأ|النازعات|عبس|التكوير|الانفطار|المطففين|الانشقاق|البروج|الطارق|الأعلى|الغاشية|الفجر|البلد|الشمس|الليل|الضحى|الشرح|التين|العلق|القدر|البينة|الزلزلة|العاديات|القارعة|التكاثر|العصر|الهمزة|الفيل|قريش|الماعون|الكوثر|الكافرون|النصر|المسد|الإخلاص|الفلق|الناس'.split('|');
const RD_ALIAS={1:'fatiha|opening',2:'baqara|cow',3:'ali imran|aal imran|imran',17:'bani israil|isra',36:'yaseen|yasin|yaasin',40:'mumin|ghafir',41:'ha mim sajdah|fussilat',55:'rahman',56:'waqia',62:'jumua|juma',67:'tabarak|mulk',76:'dahr|insan',78:'amma|naba',94:'inshirah|alam nashrah|sharh',108:'kausar|kauthar|kawsar',111:'lahab|tabbat',112:'tawhid|tawheed|ikhlas',113:'falaq',114:'nas'};
// fold spellings: case, diacritics, hyphens, double letters, ee/oo, final h; Arabic harakat and alif forms
const rdNorm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ًͯ-ْٰـ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[^a-z0-9ء-ي]/g,'').replace(/ee/g,'i').replace(/oo|ou/g,'u').replace(/(.)\1+/g,'$1').replace(/h$/,'');
function rdSurahHit(s,q){q=String(q||'').trim();if(!q)return true;if(/^\d+$/.test(q))return String(s.n)===q;const qn=rdNorm(q);if(!qn)return true;return [s.name,s.alt,SURAH_AR[s.n-1],...(RD_ALIAS[s.n]||'').split('|')].some(x=>x&&rdNorm(x).includes(qn))}
const RDT={
 title:{en:'Read & listen',uz:'Oʻqish va tinglash',ru:'Читать и слушать',ar:'اقرأ واستمع'},
 kidsub:{en:'Your surahs, chosen by your parent.',uz:'Ota-onang tanlagan suralar.',ru:'Твои суры, выбранные родителем.',ar:'سورك التي اختارها والداك.'},
 sub:{en:'Choose a surah to read and listen.',uz:'Oʻqish va tinglash uchun surani tanlang.',ru:'Выберите суру, чтобы читать и слушать.',ar:'اختر سورة لتقرأها وتستمع إليها.'},
 recBy:{en:'Reciter',uz:'Qori',ru:'Чтец',ar:'القارئ'},
 search:{en:'Search: name, number or Arabic',uz:'Qidirish: nomi, raqami yoki arabcha',ru:'Поиск: название, номер или по-арабски',ar:'ابحث بالاسم أو الرقم'},
 amma:{en:'Juz ʿAmma',uz:'Amma porasi',ru:'Джуз Амма',ar:'جزء عمّ'},
 all:{en:'All surahs',uz:'Barcha suralar',ru:'Все суры',ar:'كل السور'},
 saved:{en:'Saved offline',uz:'Oflayn saqlangan',ru:'Сохранено офлайн',ar:'محفوظة دون إنترنت'},
 cont:{en:'Continue',uz:'Davom etish',ru:'Продолжить',ar:'تابع'},
 ayah:{en:'Ayah',uz:'Oyat',ru:'Аят',ar:'آية'},
 ayahs:{en:'ayahs',uz:'oyat',ru:'аятов',ar:'آيات'},verses:{en:'verses',uz:'oyat',ru:'аятов',ar:'آيات'},
 none:{en:'No surahs here.',uz:'Bu yerda sura yoʻq.',ru:'Здесь нет сур.',ar:'لا توجد سور هنا.'},
 off:{en:'Quran isn’t turned on for this profile yet. Ask a parent.',uz:'Bu profil uchun Qurʼon hali yoqilmagan. Ota-onangdan soʻra.',ru:'Коран для этого профиля пока не включён. Спроси родителей.',ar:'لم يُفعَّل القرآن لهذا الملف بعد. اسأل والديك.'},
 notyours:{en:'This surah isn’t on your list yet. Ask a parent to add it.',uz:'Bu sura hali roʻyxatingda yoʻq. Ota-onangdan qoʻshib berishini soʻra.',ru:'Этой суры пока нет в твоём списке. Попроси родителей добавить её.',ar:'هذه السورة ليست في قائمتك بعد. اطلب من والديك إضافتها.'},
 prev:{en:'Previous surah',uz:'Oldingi sura',ru:'Предыдущая сура',ar:'السورة السابقة'},
 next:{en:'Next surah',uz:'Keyingi sura',ru:'Следующая сура',ar:'السورة التالية'},
 end:{en:'End of the surah',uz:'Sura oxiri',ru:'Конец суры',ar:'نهاية السورة'},
 done:{en:'Surah complete — Mashaʼ Allah',uz:'Sura tugadi — Mashaalloh',ru:'Сура завершена — Машаллах',ar:'تمّت السورة — ما شاء الله'},
 again:{en:'Listen again',uz:'Yana tinglash',ru:'Слушать снова',ar:'استمع مرة أخرى'},
 list:{en:'Surah list',uz:'Suralar roʻyxati',ru:'Список сур',ar:'قائمة السور'},
 loading:{en:'Loading…',uz:'Yuklanmoqda…',ru:'Загрузка…',ar:'جارٍ التحميل…'},
 loadErr:{en:'The Quran text and recitation need an internet connection the first time. Connect once, open the surah, and it will be saved for offline reading.',uz:'Qurʼon matni va tilovati birinchi marta internet orqali yuklanadi. Bir marta ulanib, surani oching — keyin oflayn ham ochiladi.',ru:'Текст Корана и чтение в первый раз загружаются из интернета. Подключитесь один раз и откройте суру — потом она будет доступна офлайн.',ar:'يحتاج نص القرآن والتلاوة إلى الإنترنت في المرة الأولى. اتصل مرة وافتح السورة لتُحفظ للقراءة دون إنترنت.'},
 retry:{en:'Retry',uz:'Qayta urinish',ru:'Повторить',ar:'أعد المحاولة'},
 playErr:{en:'Couldn’t play — check the internet connection or download the audio first.',uz:'Ijro boʻlmadi — internetni tekshiring yoki audioni oldin yuklab oling.',ru:'Не удалось воспроизвести — проверьте интернет или скачайте аудио заранее.',ar:'تعذّر التشغيل — تحقّق من الإنترنت أو نزّل الصوت أولاً.'},
 tapHint:{en:'Tap an ayah to listen from there.',uz:'Oʻsha joydan tinglash uchun oyatga bosing.',ru:'Нажмите на аят, чтобы слушать с него.',ar:'اضغط على آية لتستمع منها.'},
 tapHintMem:{en:'Tap a hidden ayah to show it, tap again to listen.',uz:'Yashirin oyatni koʻrish uchun bosing, tinglash uchun yana bosing.',ru:'Нажмите на скрытый аят, чтобы увидеть, ещё раз — чтобы слушать.',ar:'اضغط على الآية المخفية لإظهارها، ثم اضغط مرة أخرى للاستماع.'},
 more:{en:'More',uz:'Yana',ru:'Ещё',ar:'المزيد'},
 reciter:{en:'Reciter',uz:'Qori',ru:'Чтец',ar:'القارئ'},
 translation:{en:'Translation',uz:'Tarjima',ru:'Перевод',ar:'الترجمة'},
 noTr:{en:'None',uz:'Yoʻq',ru:'Без перевода',ar:'بدون'},
 size:{en:'Text size',uz:'Matn oʻlchami',ru:'Размер текста',ar:'حجم الخط'},
 repeat:{en:'Repeat each ayah',uz:'Har oyatni takrorlash',ru:'Повтор каждого аята',ar:'تكرار كل آية'},
 memo:{en:'Memorize mode (hide the Arabic)',uz:'Yodlash rejimi (arabchani yashirish)',ru:'Режим заучивания (скрыть арабский)',ar:'وضع الحفظ (إخفاء النص)'},
 range:{en:'Repeat a range (for memorizing)',uz:'Oraliqni takrorlash (yodlash uchun)',ru:'Повтор отрывка (для заучивания)',ar:'تكرار مقطع (للحفظ)'},
 from:{en:'From ayah',uz:'Oyatdan',ru:'С аята',ar:'من آية'},
 to:{en:'To ayah',uz:'Oyatgacha',ru:'По аят',ar:'إلى آية'},
 times:{en:'Times',uz:'Marta',ru:'Раз',ar:'مرات'},
 gap:{en:'Pause after each ayah',uz:'Har oyatdan keyin pauza',ru:'Пауза после аята',ar:'توقف بعد كل آية'},
 sec:{en:'s',uz:'s',ru:'с',ar:'ث'},
 rangeOn:{en:'Start range',uz:'Oraliqni boshlash',ru:'Начать отрывок',ar:'ابدأ المقطع'},
 rangeOff:{en:'Stop range',uz:'Oraliqni toʻxtatish',ru:'Остановить отрывок',ar:'أوقف المقطع'},
 rangeDone:{en:'Range finished — Mashaʼ Allah',uz:'Oraliq tugadi — Mashaalloh',ru:'Отрывок завершён — Машаллах',ar:'انتهى المقطع — ما شاء الله'},
 auto:{en:'Continue to the next surah automatically',uz:'Keyingi suraga avtomatik oʻtish',ru:'Автоматически переходить к следующей суре',ar:'الانتقال تلقائياً إلى السورة التالية'},
 goto:{en:'Go to ayah',uz:'Oyatga oʻtish',ru:'Перейти к аяту',ar:'انتقل إلى آية'},
 sleep:{en:'Bedtime sleep timer',uz:'Uyqu taymeri',ru:'Таймер сна',ar:'مؤقّت النوم'},
 sleepOff:{en:'Off',uz:'Oʻchiq',ru:'Выкл.',ar:'إيقاف'},
 min:{en:'min',uz:'daq',ru:'мин',ar:'د'},
 sleepAt:{en:'Stops after the ayah playing at',uz:'Shu vaqtdagi oyatdan keyin toʻxtaydi:',ru:'Остановится после аята в',ar:'يتوقف بعد الآية عند'},
 sleepDone:{en:'Sleep timer: recitation stopped. Good night.',uz:'Uyqu taymeri: tilovat toʻxtadi. Xayrli tun.',ru:'Таймер сна: чтение остановлено. Спокойной ночи.',ar:'مؤقّت النوم: توقّفت التلاوة. تصبح على خير.'},
 dl:{en:'Download this surah’s audio for offline',uz:'Bu suraning audiosini oflayn uchun yuklab olish',ru:'Скачать аудио суры для офлайна',ar:'نزّل صوت السورة للاستماع دون إنترنت'},
 dlDel:{en:'Delete offline audio',uz:'Oflayn audioni oʻchirish',ru:'Удалить офлайн-аудио',ar:'احذف الصوت المحفوظ'},
 dlOk:{en:'Ready offline ✓',uz:'Oflayn tayyor ✓',ru:'Готово для офлайна ✓',ar:'جاهزة دون إنترنت ✓'},
 dlPart:{en:'saved — some files failed.',uz:'saqlandi — baʼzi fayllar yuklanmadi.',ru:'сохранено — часть файлов не загрузилась.',ar:'حُفظت — تعذّر تنزيل بعض الملفات.'},
 dlApp:{en:'Offline download works in the installed app',uz:'Oflayn yuklash oʻrnatilgan ilovada ishlaydi',ru:'Скачивание работает в установленном приложении',ar:'التنزيل يعمل في التطبيق المثبّت'},
 dlGone:{en:'Offline audio deleted',uz:'Oflayn audio oʻchirildi',ru:'Офлайн-аудио удалено',ar:'حُذف الصوت المحفوظ'},
 credit:{en:'Text: Tanzil (Uthmani) via Al Quran Cloud · Audio: Islamic Network',uz:'Matn: Tanzil (Usmoniy), Al Quran Cloud · Audio: Islamic Network',ru:'Текст: Tanzil (Усмани), Al Quran Cloud · Аудио: Islamic Network',ar:'النص: تنزيل (الرسم العثماني) عبر Al Quran Cloud · الصوت: Islamic Network'},
 trBy:{en:'Translation:',uz:'Tarjima:',ru:'Перевод:',ar:'الترجمة:'},
 play:{en:'Play',uz:'Ijro',ru:'Играть',ar:'تشغيل'},pause:{en:'Pause',uz:'Pauza',ru:'Пауза',ar:'إيقاف مؤقت'},
 pAy:{en:'Previous ayah',uz:'Oldingi oyat',ru:'Предыдущий аят',ar:'الآية السابقة'},nAy:{en:'Next ayah',uz:'Keyingi oyat',ru:'Следующий аят',ar:'الآية التالية'}};
const rdT=k=>L4(RDT[k]);
const RICO={play:'<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',pause:'<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>',
 prev:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 5h2v14H6zM19 5v14L9 12z" fill="currentColor"/></svg>',next:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M16 5h2v14h-2zM5 5v14l10-7z" fill="currentColor"/></svg>',
 more:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="5" cy="12" r="2" fill="currentColor"/><circle cx="12" cy="12" r="2" fill="currentColor"/><circle cx="19" cy="12" r="2" fill="currentColor"/></svg>'};
async function qFetch(n,tr){const eds=['quran-uthmani'];if(tr&&tr!=='none')eds.push(TRANS[tr]);const key='llc-q-'+n+'-'+tr;
 try{const r=await fetch(`${QAPI}/surah/${n}/editions/${eds.join(',')}`);if(!r.ok)throw 0;const j=await r.json();try{localStorage.setItem(key,JSON.stringify(j.data))}catch(e){}return j.data}
 catch(e){try{const c=localStorage.getItem(key);if(c)return JSON.parse(c)}catch(_){}throw e}}
// per-profile reader settings + resume position
function rdState(p){p.rd=p.rd||{};const d=p.rd;if(!TRNAME[d.trl])d.trl=TRNAME[d.tr]?d.tr:TRNAME[p.lang]?p.lang:'en';if(typeof d.trOn!=='boolean')d.trOn=d.tr?d.tr!=='none':p.lang!=='ar';d.tr=rdTr(d);if(!RECITERS[d.rec])d.rec='ar.alafasy';d.fs=d.fs||30;d.rep=d.rep||1;if(!(d.rx>=0&&d.rx<=5))d.rx=Math.max(0,Math.min(5,d.rep-1));d.rx=d.rx|0;d.pm=d.pm==='surah'?'surah':'ayah';d.vw=d.vw==='one'?'one':'list';d.mem=!!d.mem;d.rng=d.rng||{a:1,b:3,t:3,gap:0,on:false};return d}
const rdOff=()=>{try{return JSON.parse(localStorage.getItem('llc-qoff')||'[]')}catch(e){return[]}};
const rdOffSet=(k,on)=>{let a=rdOff().filter(x=>x!==k);if(on)a.push(k);try{localStorage.setItem('llc-qoff',JSON.stringify(a))}catch(e){}};
// approved surahs = the child's Quran list (p.quran). Until a parent chooses, a child with an empty list gets Al-Fatihah + the last 10 surahs.
const Q_DEF=[1,105,106,107,108,109,110,111,112,113,114];
function qDefaults(p){if(!p||p.role!=='child'||p.qSet)return;p.quran=p.quran||{};if(!Object.keys(p.quran).length)Q_DEF.forEach(n=>p.quran[n]={st:'learning',done:0,step:0,due:null});p.qSet=true;save()}
function rdAllowed(p){if(!p||p.role!=='child'||SES.parent)return null;qDefaults(p);return [...new Set([1,...Object.keys(p.quran||{}).map(Number)])].sort((a,b)=>a-b)}
// shared audio + controller, so core can stop recitation when time is up (finishes the current ayah first)
let RD_AU=null,RD_CTL=null;
function stopQuranAudio(now){if(RD_CTL)RD_CTL.stop(!!now);else if(RD_AU&&now)RD_AU.pause()}
try{window.stopQuranAudio=stopQuranAudio}catch(e){}
['timesup','llc-timesup','llc:timesup'].forEach(ev=>addEventListener(ev,()=>stopQuranAudio(false)));
css('rdcss',`.rd-ay{padding:14px 4px;border-bottom:1px solid var(--line);scroll-margin:100px 0 150px;cursor:pointer;border-radius:14px}.rd-ay.cur{background:color-mix(in srgb,var(--brass) 12%,transparent)}.rd-ay:focus-visible{outline:3px solid var(--brass)}
.rd-ar{font-family:Amiri,"Noto Naskh Arabic","Geeza Pro","Arabic Typesetting",serif;direction:rtl;text-align:right;font-size:var(--qfs,30px);line-height:2.1;margin:0}.rd-ar.hide{filter:blur(9px)}.rd-bs{text-align:center;font-size:.85em}.rd-bs.cur{color:var(--brass)}
.rd-num{display:inline-grid;place-items:center;min-width:34px;height:34px;border-radius:50%;border:2px solid var(--brass);font-size:15px;margin:0 8px;font-family:"Nunito Sans",sans-serif;direction:ltr;vertical-align:middle}
.rd-tr{font-size:16px;color:var(--mut);margin:6px 0 0}@media(min-width:760px){.rd-tr{font-size:17px}}
.rd-bar{position:sticky;top:64px;z-index:6;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:8px;box-shadow:var(--sh);display:flex;flex-wrap:nowrap;gap:6px;align-items:center;margin-bottom:10px}
.rd-bar .btn{min-height:48px;min-width:48px;padding:0 10px;display:inline-grid;place-items:center}.rd-bar .rd-big{min-width:64px}.rd-bar .rd-pos{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:15px}
@media(min-width:760px){.rd-bar .btn{min-height:56px;min-width:56px}}
.rd-head{display:flex;align-items:center;gap:8px;justify-content:space-between}.rd-head h1{margin:0}.rd-arn{font-family:Amiri,"Noto Naskh Arabic",serif;font-size:26px;color:var(--brass)}
.rd-end{text-align:center;margin:16px 0}.rd-end .row{justify-content:center}
.rd-set .grid2{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,220px),1fr));gap:10px}.rd-set label{font-weight:800}.rd-rng{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.rd-rng input,.rd-rng select{min-width:0;width:100%}
.rq-head{text-align:center;margin:0 0 14px}.rq-head h1{margin:0;font-size:46px}.rq-sub{display:flex;align-items:center;gap:12px;margin:4px 0 0;font-family:var(--afia-serif);font-size:20px;color:var(--brasst)}.rq-sub::before,.rq-sub::after{content:'';flex:1;height:1px;background:var(--brass);opacity:.6}
.rq-card{position:relative;margin:26px 4px 20px;padding:40px 22px 36px;text-align:center;background:var(--card);border:1.5px solid var(--brass);border-radius:48px;box-shadow:inset 0 0 0 6px var(--card),inset 0 0 0 7px color-mix(in srgb,var(--brass) 55%,transparent)}
.rq-card .orn{position:absolute;left:50%;width:40px;height:40px;transform:translateX(-50%);color:var(--brass);background:var(--bg);border-radius:50%}.rq-card .ot{top:-21px}.rq-card .ob{bottom:-21px}.rq-card .orn svg{width:40px;height:40px}
.rq-ar{font-family:Amiri,"Noto Naskh Arabic",serif;font-size:clamp(22px,6.6vw,34px);line-height:2;margin:0 0 10px;color:var(--ink)}.rq-one .rq-ar{font-size:var(--qfs,30px)}.rq-tr{font-family:var(--afia-serif);font-size:21px;line-height:1.35;margin:0;color:var(--ink)}
.rq{padding-bottom:90px}.rq .rd-bar{position:fixed;top:auto;left:50%;transform:translateX(-50%);bottom:calc(max(10px,env(safe-area-inset-bottom)) + 86px);width:min(500px,calc(100vw - 28px));z-index:25;display:flex;align-items:center;gap:4px;padding:10px 10px 10px 16px;border-radius:var(--afia-radius);margin:0}
.rq .rd-bar .btn{min-height:42px;min-width:42px;padding:0;border-radius:12px}.rq .rd-bar .rd-big{min-width:48px}.rq .rd-bar #rstop{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
.rq-pl{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px}.rq-pl b{font-family:var(--afia-serif);font-size:19px}.rq-prog{height:6px;border-radius:3px;background:var(--line);overflow:hidden}.rq-prog i{display:block;height:100%;width:0;background:var(--pri);border-radius:3px;transition:width .3s}
.rq-pl .rd-pos{all:unset;cursor:pointer;font-size:12px;color:var(--mut)}
.rq-nav{justify-content:center;margin:4px 0 12px}
/* two views of a surah (ui.vw, kept per profile): the whole list, or one ayah at a time in the card. While loading, only the list area shows (its message or Retry). */
.rq:not(.rq-one) .rq-card,.rq-wait .rq-card{display:none}.rq-one:not(.rq-wait) #ays,.rq-one #rend{display:none}
.rq-card{scroll-margin-top:100px;cursor:pointer}.rq-card:focus-visible{outline:3px solid var(--brass);outline-offset:3px}.rq-ar.hide{filter:blur(9px)}
.rq-bs{font-family:Amiri,"Noto Naskh Arabic",serif;font-size:22px;line-height:1.8;margin:0 0 6px;color:var(--ink)}.rq-bs.cur{color:var(--brass)}
.rq-ar1{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 10px;margin-bottom:10px}
.rq-vw{display:inline-flex;flex:none;border:1px solid var(--line);border-radius:14px;background:var(--card);overflow:hidden}.rq-vw button{display:flex;align-items:center;gap:6px;min-height:46px;padding:0 12px;border:0;background:transparent;color:var(--ink);font:700 14px/1.1 var(--afia-sans);white-space:nowrap;cursor:pointer}.rq-vw button svg{width:18px;height:18px;flex:none}.rq-vw button.on{background:var(--pri);color:var(--onpri);border-radius:13px}.rq-vw button:focus-visible{outline:3px solid var(--brass);outline-offset:-3px}
.rd-list .qrow{width:100%;border:0;border-bottom:1px solid var(--line);background:none;text-align:left;min-height:56px}.rd-list .ar{font-family:Amiri,"Noto Naskh Arabic",serif;font-size:22px;color:var(--brass);margin-inline-start:auto;padding:0 8px}`);
const RL={read:{en:'Read',uz:'Oʻqish',ru:'Читать',ar:'اقرأ'},listen:{en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'},surah:{en:'Surah',uz:'Sura',ru:'Сура',ar:'سورة'},stop:{en:'Stop',uz:'Toʻxtatish',ru:'Стоп',ar:'إيقاف'}};
// Quran control bar + Quran Settings (labels in the 4 app languages)
const QB={bar:{en:'Quran controls',uz:'Qurʼon boshqaruvi',ru:'Управление Кораном',ar:'أزرار القرآن'},
 rep:{en:'Repeat',uz:'Takror',ru:'Повтор',ar:'تكرار'},prev:{en:'Previous',uz:'Oldingi',ru:'Назад',ar:'السابق'},next:{en:'Next',uz:'Keyingi',ru:'Далее',ar:'التالي'},
 play:{en:'Play',uz:'Ijro',ru:'Пуск',ar:'تشغيل'},stop:{en:'Stop',uz:'Toʻxtat',ru:'Стоп',ar:'إيقاف'},set:{en:'Settings',uz:'Sozlamalar',ru:'Настройки',ar:'الإعدادات'},
 qs:{en:'Quran Settings',uz:'Qurʼon sozlamalari',ru:'Настройки Корана',ar:'إعدادات القرآن'},pm:{en:'Playback mode',uz:'Ijro rejimi',ru:'Режим воспроизведения',ar:'وضع التشغيل'},
 pmA:{en:'Ayah by ayah',uz:'Oyatma-oyat',ru:'По одному аяту',ar:'آية آية'},pmS:{en:'Full surah',uz:'Butun sura',ru:'Вся сура',ar:'السورة كاملة'},
 trl:{en:'Translation language',uz:'Tarjima tili',ru:'Язык перевода',ar:'لغة الترجمة'},trOn:{en:'Show translation',uz:'Tarjimani koʻrsatish',ru:'Показывать перевод',ar:'إظهار الترجمة'},
 vw:{en:'Show ayahs',uz:'Oyatlarni koʻrsatish',ru:'Показ аятов',ar:'عرض الآيات'},vwL:{en:'List',uz:'Roʻyxat',ru:'Списком',ar:'قائمة'},vwO:{en:'One by one',uz:'Birma-bir',ru:'По одному',ar:'آية آية'},
 repA:{en:'Repeat ayah',uz:'Oyatni takrorlash',ru:'Повтор аята',ar:'تكرار الآية'},
 of:(a,b)=>({en:`Ayah ${a} of ${b}`,uz:`${b} tadan ${a}-oyat`,ru:`Аят ${a} из ${b}`,ar:`الآية ${a} من ${b}`})};
const TRLANG={en:'English',uz:'Oʻzbekcha',ru:'Русский'};
const QI=(d,f)=>`<svg viewBox="0 0 24 24" fill="${f?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const QIC={rep:QI('<path d="M17 2l3 3-3 3M4 11V9a4 4 0 0 1 4-4h16M7 22l-3-3 3-3M20 13v2a4 4 0 0 1-4 4H4"/>'),prev:QI('<path d="M19 12H5M11 6l-6 6 6 6"/>'),next:QI('<path d="M5 12h14M13 6l6 6-6 6"/>'),
 gear:QI('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
 play:QI('<path d="M8.5 5.5v13l10-6.5z"/>',1),stop:QI('<rect x="6.5" y="6.5" width="11" height="11" rx="2"/>',1),pm:QI('<path d="M7 4.5v15l12-7.5z"/>'),list:QI('<path d="M4 6h16M4 12h16M4 18h16"/>'),one:QI('<rect x="4" y="5" width="16" height="14" rx="4"/><path d="M8 12h8"/>'),
 lang:QI('<path d="M3 5h9M7.5 3v2M5 5c.5 3.5 3 6.5 6.5 8M10 5c-.8 3.8-3 6.5-6.5 8.5M13 21l4-9 4 9M14.4 18h5.2"/>')};
const rdTr=d=>d.trOn&&TRNAME[d.trl]?d.trl:'none';
const rdRecOpts=v=>Object.entries(RECITERS).map(([k,l])=>`<option value="${k}" ${v===k?'selected':''}>${l}</option>`).join('');
let RD_SLEEP=0;// bedtime timer (ms timestamp), survives a trip to Quran Settings
css('qbcss',`.qbar{position:fixed;z-index:30;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 10px);transform:translateX(-50%);direction:ltr;display:flex;align-items:flex-end;gap:2px;padding:6px 10px;border-radius:999px;background:var(--card);border:1px solid var(--line);box-shadow:0 8px 28px rgb(46 59 42/.16);width:min(520px,calc(100vw - 20px))}
.qbar button{flex:1;min-width:48px;min-height:58px;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;border:0;border-radius:22px;background:transparent;color:var(--ink);font:600 12px/1.1 var(--afia-sans);padding:4px 2px;cursor:pointer}
.qbar button>svg{width:26px;height:26px}.qbar button:disabled{opacity:.32;cursor:default}.qbar button:focus-visible{outline:3px solid var(--brass)}
.qbar .ql{max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.qbar .qmid{min-width:72px}.qbar .qmid .mc{display:grid;place-items:center;width:64px;height:64px;margin-top:-30px;border-radius:50%;background:var(--pri);color:light-dark(#D4B275,var(--onpri));box-shadow:0 6px 16px rgb(46 59 42/.3),0 0 0 5px var(--card)}.qbar .qmid .mc svg{width:30px;height:30px}
.qbadge{position:absolute;top:2px;left:calc(50% + 5px);min-width:20px;height:20px;padding:0 5px;border-radius:10px;background:var(--pri);color:var(--onpri);font:800 12px/20px var(--afia-sans);box-shadow:0 0 0 2px var(--card)}.qbadge.z{background:var(--soft);color:var(--ink)}
body:has(#qbar) #nav,body:has(#qsp) #nav{display:none!important}
.rq{padding-bottom:calc(128px + env(safe-area-inset-bottom,0px))}.qsp{padding-bottom:calc(30px + env(safe-area-inset-bottom,0px))}
.rq-at{margin:6px 4px 14px}.rq-at #pos{font-family:var(--afia-serif);font-size:20px;color:var(--ink);cursor:pointer}
.rq-at .rq-prog{height:4px;overflow:visible}.rq-at .rq-prog i{position:relative;min-width:6px}.rq-at .rq-prog i::after{content:'';position:absolute;right:-6px;top:-4px;width:12px;height:12px;border-radius:50%;background:var(--pri)}
.qsp .lrow{min-height:68px}.qsp .lrow .li{width:44px;height:44px;border-radius:12px;background:var(--soft);color:var(--ink)}.qsp .lrow .li svg{width:26px;height:26px}
.qsp .qsel{appearance:none;-webkit-appearance:none;border:0;background:transparent url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231F2A1D' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E") no-repeat right 2px center/18px;padding:0 26px 0 4px;min-height:48px;width:auto;flex:0 1 auto;min-width:0;max-width:58%;font-family:var(--afia-serif);font-size:19px;color:var(--ink);text-align:right;text-align-last:right;cursor:pointer}@media(max-width:400px){.qsp .qsel{font-size:17px;max-width:64%}.qsp .lrow{gap:10px;padding:10px 12px}}`);
VIEWS.reader=(app,prm)=>{const p=P();if(!p)return go('who',{},false,true);const ui=rdState(p);
 const kid=p.role==='child'&&!SES.parent;
 if(kid&&!p.quranOK){app.innerHTML=`<div class="empty">${rdT('off')}</div>`;return}
 if(kid&&p.age!=null&&p.age<5&&p.readerOK!==true){app.innerHTML=`<div class="empty"${langAttr()}>${esc(L4({en:'The Quran reader is turned off for this profile. Ask a parent.',uz:'Bu profil uchun Qurʼon oʻquvchisi oʻchirilgan. Ota-onangdan soʻra.',ru:'Чтение Корана для этого профиля выключено. Спроси у родителя.',ar:'قارئ القرآن غير مفعّل لهذا الملف. اسأل أحد والديك.'}))}</div>`;return}
 if(kid&&p.readerOK===false){app.innerHTML=`<div class="empty">${rdT('off')}</div>`;return}
 const allowedS=rdAllowed(p);const okN=n=>!allowedS||allowedS.includes(n);
 if(!prm||!prm.n){const base=SURAHS.filter(s=>okN(s.n));const showTabs=!kid||base.length>8;ui.lt=ui.lt||'all';
  const pos=ui.pos&&okN(ui.pos.n)&&SURAHS[ui.pos.n-1]?ui.pos:null;
  app.innerHTML=`<h1>${rdT('title')}</h1><p class="muted">${kid?rdT('kidsub'):rdT('sub')} ${rdT('recBy')}: ${RECITERS[ui.rec]}.</p>
  ${pos?`<button class="btn pri" id="rcont" style="margin-bottom:10px">${rdT('cont')}: ${SURAHS[pos.n-1].name}, ${rdT('ayah').toLowerCase()} ${pos.i+1}</button>`:''}
  ${showTabs?`<input type="search" id="rq" placeholder="${esc(rdT('search'))}" style="margin-bottom:8px" value="${esc(SES.ui.rdq||'')}"><div class="seg" style="margin-bottom:8px">${[['all',rdT('all')],['amma',rdT('amma')],['off',rdT('saved')]].map(([k,l])=>`<button data-lt="${k}" class="${ui.lt===k?'on':''}">${l}</button>`).join('')}</div>`:''}<div id="rl" class="rd-list"></div>`;
  const dl=()=>{const q=SES.ui.rdq||'',off=rdOff();let list=base.filter(s=>rdSurahHit(s,q));if(ui.lt==='amma')list=list.filter(s=>s.n>=78);if(ui.lt==='off')list=list.filter(s=>off.includes(ui.rec+':'+s.n));
   $('#rl').innerHTML=list.length?list.map(s=>`<button class="qrow" data-n="${s.n}"><span class="qn">${s.n}</span><b>${s.name}${off.includes(ui.rec+':'+s.n)?' <span class="small" title="'+esc(rdT('saved'))+'">✓</span>':''}<br><small class="muted">${s.ay} ${rdT('ayahs')}</small></b><span class="ar" dir="rtl" lang="ar">${SURAH_AR[s.n-1]}</span><span aria-hidden="true">›</span></button>`).join(''):`<div class="empty">${rdT('none')}</div>`;
   $$('[data-n]',app).forEach(b=>b.onclick=()=>go('reader',{n:+b.dataset.n}))};
  if($('#rq'))$('#rq').oninput=e=>{SES.ui.rdq=e.target.value;dl()};
  $$('[data-lt]',app).forEach(b=>b.onclick=()=>{ui.lt=b.dataset.lt;$$('[data-lt]',app).forEach(x=>x.classList.toggle('on',x===b));save();dl()});
  if($('#rcont'))$('#rcont').onclick=()=>go('reader',{n:pos.n,i:pos.i});dl();return}
 const n=+prm.n,S0=SURAHS[n-1];if(!S0)return go('reader',{},false);
 if(!okN(n)){app.innerHTML=`<div class="empty">${rdT('notyours')}<br><button class="btn pri" id="rbk" style="margin-top:12px">${rdT('list')}</button></div>`;$('#rbk').onclick=()=>go('reader',{},false);return}
 const order=allowedS||SURAHS.map(s=>s.n),oi=order.indexOf(n),prevN=oi>0?order[oi-1]:null,nextN=oi>=0&&oi<order.length-1?order[oi+1]:null;
 const hasBas=n!==1&&n!==9;
 // playback state. One shared <audio>; `gen` = play token: every start/stop bumps it, so late events from an older play are ignored (no overlap).
 let data=null,cur=(prm.i!=null?+prm.i:(ui.pos&&ui.pos.n===n?ui.pos.i:0))||0,repLeft=ui.rx,playing=false,bas=false,lo=false,stopAfter=false,rLeft=0,gapT=null,dlBusy=false,gen=0;
 if(cur<0||cur>=S0.ay)cur=0;
 const au=RD_AU||(RD_AU=new Audio());au.preload='auto';try{au.pause()}catch(e){}
 if(prm.md)ui.md=prm.md;ui.md=ui.md==='listen'?'listen':'read';
 const ORN='<svg viewBox="0 0 40 40" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.4"><path d="M20 4l4.6 11.4L36 20l-11.4 4.6L20 36l-4.6-11.4L4 20l11.4-4.6z"/><path d="M20 9l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><circle cx="20" cy="20" r="3"/></g></svg>';
 app.innerHTML=`<div class="rq rq-wait ${ui.md==='listen'?'rq-listen':''} ${ui.vw==='one'?'rq-one':''}" id="rqw"><div class="rq-head"><h1>${S0.name}</h1><p class="rq-sub"><span>${L4(RL.surah)} ${n} · ${S0.ay} ${rdT('verses')}</span></p></div>
 <div class="seg2" id="rmd" role="tablist"><button data-md="read" role="tab" class="${ui.md==='read'?'on':''}">${AIC.book}${L4(RL.read)}</button><button data-md="listen" role="tab" class="${ui.md==='listen'?'on':''}">${AIC.headph}${L4(RL.listen)}</button></div>
 <label class="dd" style="margin:12px 0 16px"><span class="di">${AIC.mic}</span><select id="rr2" aria-label="${esc(rdT('reciter'))}">${rdRecOpts(ui.rec)}</select></label>
 <div class="rq-at"><div class="rq-ar1"><span id="pos" aria-live="polite"></span><div class="rq-vw" id="rvw" role="group" aria-label="${esc(L4(QB.vw))}">${[['list',QB.vwL],['one',QB.vwO]].map(([k,l])=>`<button data-vw="${k}" class="${ui.vw===k?'on':''}" aria-pressed="${ui.vw===k}">${QIC[k]}${esc(L4(l))}</button>`).join('')}</div></div><div class="rq-prog"><i id="rqp"></i></div></div>
 <div class="rq-card" id="rqc" tabindex="0" role="button"><span class="orn ot">${ORN}</span><p class="rq-bs" id="rqb" lang="ar" dir="rtl" hidden></p><p class="rq-ar" id="rqa" lang="ar" dir="rtl"></p><p class="rq-tr" id="rqt" hidden></p><span class="orn ob">${ORN}</span></div>
 <div class="row rq-nav">${prevN?`<button class="btn sm" data-go="${prevN}" aria-label="${esc(rdT('prev'))}">‹ ${SURAHS[prevN-1].name}</button>`:''}<button class="btn sm" id="rlist2">${rdT('list')}</button>${nextN?`<button class="btn sm" data-go="${nextN}" aria-label="${esc(rdT('next'))}">${SURAHS[nextN-1].name} ›</button>`:''}<button class="btn sm" id="st" aria-expanded="false">${rdT('more')}</button></div>
 <div class="card rd-set" id="rset" style="display:none;margin-bottom:10px"><div class="grid2">
  <div><label for="rgo">${rdT('goto')}</label><input type="number" id="rgo" min="1" max="${S0.ay}" inputmode="numeric" placeholder="1–${S0.ay}"></div>
  <div><label for="fs">${rdT('size')}</label><input type="range" id="fs" min="22" max="44" value="${ui.fs}"></div>
  <div><label for="rsl">${rdT('sleep')}</label><select id="rsl"><option value="0">${rdT('sleepOff')}</option>${[10,20,30,45].map(m=>`<option value="${m}">${m} ${rdT('min')}</option>`).join('')}</select><small class="muted" id="rsls"></small></div></div>
  <label class="chk" style="margin-top:10px"><input type="checkbox" id="rmem" ${ui.mem?'checked':''}> ${rdT('memo')}</label>
  <label class="chk"><input type="checkbox" id="rauto" ${ui.auto?'checked':''}> ${rdT('auto')}</label>
  <div style="margin-top:10px"><label>${rdT('range')}</label><div class="rd-rng"><div><small>${rdT('from')}</small><input type="number" id="ra" min="1" max="${S0.ay}" value="${Math.min(ui.rng.a,S0.ay)}"></div><div><small>${rdT('to')}</small><input type="number" id="rb" min="1" max="${S0.ay}" value="${Math.min(ui.rng.b,S0.ay)}"></div><div><small>${rdT('times')}</small><select id="rx">${[1,3,5,10].map(k=>`<option ${ui.rng.t===k?'selected':''}>${k}</option>`).join('')}</select></div><div><small>${rdT('gap')}</small><select id="rg">${[0,2,3,5].map(k=>`<option value="${k}" ${ui.rng.gap===k?'selected':''}>${k} ${rdT('sec')}</option>`).join('')}</select></div></div>
  <button class="btn sm ${ui.rng.on?'':'pri'}" id="rgo2" style="margin-top:8px">${ui.rng.on?rdT('rangeOff'):rdT('rangeOn')}</button></div>
  <div class="row" style="margin-top:12px"><button class="btn sm" id="dl">${rdT('dl')}</button><button class="btn sm" id="dld" ${rdOff().includes(ui.rec+':'+n)?'':'hidden'}>${rdT('dlDel')}</button><span class="small muted" id="dls"></span></div>
  <p class="small muted" style="margin:10px 0 0">${rdT('credit')}</p></div>
 <p class="small muted" id="rhint" style="margin:0 0 6px"></p>
 <div id="ays"><p class="muted">${rdT('loading')}</p></div>
 <div class="card rd-end" id="rend"><b>${rdT('end')}</b><div class="row" style="margin-top:10px">${prevN?`<button class="btn" data-go="${prevN}">‹ ${rdT('prev')}</button>`:''}<button class="btn" id="ragain">${rdT('again')}</button>${nextN?`<button class="btn pri" data-go="${nextN}">${rdT('next')} ›</button>`:''}</div><div class="row" style="margin-top:8px"><button class="btn sm" id="rlist">${rdT('list')}</button></div></div></div>
 <nav class="qbar" id="qbar" aria-label="${esc(L4(QB.bar))}">
  <button id="qrep" aria-label="${esc(L4(QB.rep))}">${QIC.rep}<span class="qbadge" id="qrb"></span><span class="ql">${L4(QB.rep)}</span></button>
  <button id="qpv" aria-label="${esc(rdT('pAy'))}">${QIC.prev}<span class="ql">${L4(QB.prev)}</span></button>
  <button id="pp" class="qmid"><span class="mc">${QIC.play}</span><span class="ql"></span></button>
  <button id="qnx" aria-label="${esc(rdT('nAy'))}">${QIC.next}<span class="ql">${L4(QB.next)}</span></button>
  <button id="qset" aria-label="${esc(L4(QB.qs))}">${QIC.gear}<span class="ql">${L4(QB.set)}</span></button></nav>`;
 $('#nav').hidden=true;// the Quran bar replaces the whole bottom navigation (restored by the next render)
 const hint=()=>{const tr=rdTr(ui);$('#rhint').textContent=(ui.mem?rdT('tapHintMem'):rdT('tapHint'))+(tr!=='none'?' · '+rdT('trBy')+' '+TRNAME[tr]:'')};hint();
 const ays=$('#ays'),rqw=$('#rqw');rqw.style.setProperty('--qfs',ui.fs+'px');
 const len=()=>data?data[0].ayahs.length:S0.ay;
 const url=(i,low)=>QAUD.replace('/128/',low?'/64/':'/128/')+ui.rec+'/'+data[0].ayahs[i].number+'.mp3',basUrl=low=>QAUD.replace('/128/',low?'/64/':'/128/')+ui.rec+'/1.mp3';
 const srcNow=()=>bas?basUrl(lo):url(cur,lo);
 const setPP=()=>{const b=$('#pp');if(!b)return;$('.mc',b).innerHTML=playing?QIC.stop:QIC.play;$('.ql',b).textContent=L4(playing?QB.stop:QB.play);b.setAttribute('aria-label',L4(playing?QB.stop:QB.play));b.classList.toggle('on',playing)};
 const repUI=()=>{const b=$('#qrb');if(b){b.textContent=ui.rx;b.classList.toggle('z',!ui.rx)}const r=$('#qrep');if(r)r.setAttribute('aria-label',L4(QB.rep)+': '+ui.rx)};
 const navUI=()=>{const a=$('#qpv'),b=$('#qnx');if(a)a.disabled=!data||cur<=0;if(b)b.disabled=!data||cur>=len()-1};
 const splitBas=(i,x)=>{const t=String(x||'').replace(/^﻿/,'');if(i===0&&hasBas){const w=t.split(' ');if(w[0].startsWith('بِسْمِ')&&w.length>4)return[w.slice(0,4).join(' '),w.slice(4).join(' ')]}return['',t]};
 let seen=-1;// Memorize mode in the card: the ayah already uncovered
 const mark=()=>{$$('.rd-ay',ays).forEach((e,i)=>e.classList.toggle('cur',i===cur));const bs=$('.rd-bs',ays);if(bs)bs.classList.toggle('cur',bas);
  if($('#pos'))$('#pos').textContent=L4(QB.of(cur+1,S0.ay))+(ui.rng.on?' · ⟲ '+ui.rng.a+'–'+ui.rng.b:'');
  const qa=$('#rqa');if(qa&&data){const A=data[0].ayahs[cur];const[b0,t0]=splitBas(cur,A&&A.text);qa.textContent=t0;if(seen!==cur)seen=-1;qa.classList.toggle('hide',ui.mem&&seen<0);const rb=$('#rqb');rb.textContent=b0;rb.hidden=!b0;rb.classList.toggle('cur',bas);$('#rqc').setAttribute('aria-label',rdT('ayah')+' '+(cur+1));const T=data[1]&&data[1].ayahs[cur];$('#rqt').textContent=T?T.text:'';$('#rqt').hidden=!T}
  const pb=$('#rqp');if(pb)pb.style.width=((cur+1)/S0.ay*100).toFixed(1)+'%';navUI()};
 const media=()=>{try{if('mediaSession'in navigator&&window.MediaMetadata){navigator.mediaSession.metadata=new MediaMetadata({title:`${S0.name} · ${cur+1}`,artist:RECITERS[ui.rec],album:'Quran'});navigator.mediaSession.setActionHandler('play',()=>toggle());navigator.mediaSession.setActionHandler('pause',()=>{if(playing)toggle()});navigator.mediaSession.setActionHandler('previoustrack',()=>step(-1));navigator.mediaSession.setActionHandler('nexttrack',()=>step(1))}}catch(e){}};
 // halt = Stop: cancels the audio and every queued repeat / advance; the selected ayah stays
 const halt=()=>{gen++;clearTimeout(gapT);try{au.pause()}catch(e){}playing=false;stopAfter=false;bas=false;repLeft=ui.rx;if(ACTIVE&&ACTIVE.kind==='quran')ACTIVE=null;setPP();mark()};
 const fail=()=>{halt();toast(rdT('playErr'))};
 const go1=()=>{const g=gen;let pr;try{pr=au.play()}catch(e){pr=Promise.reject(e)}
  Promise.resolve(pr).then(()=>{if(g!==gen)return;ACTIVE={kind:'quran',listen:true};media()}).catch(e=>{if(g!==gen||(e&&e.name==='AbortError'))return;bad(g)})};
 // a reciter file missing at 128 kbps: try the same recording at 64 kbps once, then give up
 const bad=g=>{if(g!==gen||!playing)return;if(!lo){lo=true;gen++;au.src=srcNow();go1();return}fail()};
 const blocked=()=>kid?blockReason(p,'quran'):null;
 const savePos=()=>{ui.pos={n,i:cur};save()};
 const see=smooth=>{const o=smooth?{behavior:'smooth'}:{};if(ui.vw==='list'){const el=$$('.rd-ay',ays)[cur];if(el)el.scrollIntoView({block:'nearest',...o});return}
  const c=$('#rqc');if(!c)return;const b=c.getBoundingClientRect();if(b.top<90||b.bottom>innerHeight-130)c.scrollIntoView({block:'start',...o})};
 function startAyah(i){gen++;clearTimeout(gapT);cur=i;repLeft=ui.rx;bas=i===0&&hasBas;lo=false;savePos();mark();see(true);
  playing=true;setPP();au.src=srcNow();go1()}
 function playAt(i){if(!data)return;const why=blocked();if(why){halt();timesUp(why);return}stopAfter=false;if(ui.rng.on){if(i<ui.rng.a-1||i>ui.rng.b-1)i=ui.rng.a-1;if(!rLeft)rLeft=ui.rng.t}startAyah(i)}
 // Play always starts the selected ayah from the beginning; Stop keeps it selected
 function toggle(){if(!data)return;if(playing){halt();try{au.currentTime=0}catch(e){}return}playAt(cur)}
 // Previous / Next: switch playback if playing, otherwise just select the ayah (repeat counter resets)
 function step(d){if(!data)return;const j=cur+d;if(j<0||j>=len())return;if(playing){playAt(j);return}gen++;cur=j;repLeft=ui.rx;bas=false;savePos();mark();see()}
 function finish(){halt();const r=rec(p);r.quran.sessions++;if(!r.quran.surahs.includes(n))r.quran.surahs.push(n);savePos();toast(rdT('done'));
  if(ui.auto&&ui.pm==='surah'&&nextN){go('reader',{n:nextN,i:0,play:1},false);return}}
 const ctl={stop(now){if(now||!playing){halt();return}stopAfter=true}};RD_CTL=ctl;
 au.onerror=()=>{if(RD_CTL===ctl&&playing)bad(gen)};
 au.onended=()=>{if(RD_CTL!==ctl||!playing)return;
  if(bas){gen++;bas=false;lo=false;mark();au.src=srcNow();go1();return}
  const why=blocked(),slept=RD_SLEEP&&Date.now()>=RD_SLEEP;
  if(stopAfter||why||slept){halt();if(slept){RD_SLEEP=0;toast(rdT('sleepDone'));const s=$('#rsl');if(s)s.value='0';const ss=$('#rsls');if(ss)ss.textContent=''}if(why)timesUp(why);return}
  if(repLeft>0){repLeft--;gen++;try{au.currentTime=0}catch(e){}go1();return}
  if(ui.rng.on){const a=ui.rng.a-1,b=Math.min(ui.rng.b,len())-1;let nx=cur+1;if(cur>=b){rLeft--;if(rLeft<=0){rLeft=0;halt();toast(rdT('rangeDone'));return}nx=a}
   const g=(ui.rng.gap||0)*1000;if(g){const t=++gen;gapT=setTimeout(()=>{if(RD_CTL===ctl&&playing&&t===gen)startAyah(nx)},g)}else startAyah(nx);return}
  if(ui.pm==='surah'){if(cur<len()-1)startAyah(cur+1);else finish();return}
  if(cur>=len()-1){finish();return}
  halt()};// Ayah by ayah: this ayah and its repeats are done; stay here
 au.ontimeupdate=()=>{if(!playing||bas)return;const pb=$('#rqp');if(pb&&au.duration)pb.style.width=Math.min(100,(cur+au.currentTime/au.duration)/S0.ay*100)+'%'};
 $('#pp').onclick=toggle;$('#qpv').onclick=()=>step(-1);$('#qnx').onclick=()=>step(1);
 $('#qrep').onclick=()=>{ui.rx=(ui.rx+1)%6;save();repUI()};
 $('#qset').onclick=()=>{halt();if(CUR&&CUR.v==='reader')CUR.params={...CUR.params,n,i:cur,play:0};go('qset',{n})};
 $$('[data-md]',app).forEach(b=>b.onclick=()=>{ui.md=b.dataset.md;save();$$('[data-md]',app).forEach(x=>x.classList.toggle('on',x===b));$('#rqw').classList.toggle('rq-listen',ui.md==='listen');if(ui.md==='listen'&&!playing)toggle()});
 // List / One by one: only the view changes; the ayah, and the recitation if it is playing, carry on
 $$('[data-vw]',app).forEach(b=>b.onclick=()=>{if(ui.vw===b.dataset.vw)return;ui.vw=b.dataset.vw;save();$$('[data-vw]',app).forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});rqw.classList.toggle('rq-one',ui.vw==='one');mark();if(cur>0||playing)see()});
 {const h=()=>{if(!data)return;if(ui.mem&&seen!==cur){seen=cur;mark();return}playAt(cur)},c=$('#rqc');c.onclick=h;c.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();h()}}}
 $('#rr2').onchange=e=>{if(!RECITERS[e.target.value])return;ui.rec=e.target.value;save();if(playing)halt();$('#dld').hidden=!rdOff().includes(ui.rec+':'+n)};
 $('#rlist2').onclick=()=>{halt();go('reader',{},false)};
 const panel=show=>{const s=$('#rset');const on=show!=null?show:s.style.display==='none';s.style.display=on?'':'none';$('#st').setAttribute('aria-expanded',on)};
 $('#st').onclick=()=>panel();$('#pos').onclick=()=>{panel(true);setTimeout(()=>{const g=$('#rgo');if(g)g.focus()},50)};
 $('#rgo').onchange=e=>{const v=Math.round(+e.target.value);if(v>=1&&v<=S0.ay&&data){if(playing)playAt(v-1);else step(v-1-cur);panel(false)}};
 $('#rmem').onchange=e=>{ui.mem=e.target.checked;save();$$('.rd-ay .rd-main',ays).forEach(x=>x.classList.toggle('hide',ui.mem));seen=-1;mark();hint()};
 $('#rauto').onchange=e=>{ui.auto=e.target.checked;save()};
 const rngRead=()=>{let a=Math.round(+$('#ra').value)||1,b=Math.round(+$('#rb').value)||a;a=Math.max(1,Math.min(S0.ay,a));b=Math.max(a,Math.min(S0.ay,b));$('#ra').value=a;$('#rb').value=b;ui.rng.a=a;ui.rng.b=b;ui.rng.t=+$('#rx').value;ui.rng.gap=+$('#rg').value;save()};
 ['#ra','#rb','#rx','#rg'].forEach(s=>$(s).onchange=()=>{rngRead();rLeft=ui.rng.on?ui.rng.t:0;mark()});
 $('#rgo2').onclick=()=>{rngRead();ui.rng.on=!ui.rng.on;rLeft=0;save();const b=$('#rgo2');b.textContent=ui.rng.on?rdT('rangeOff'):rdT('rangeOn');b.classList.toggle('pri',!ui.rng.on);mark();if(ui.rng.on){panel(false);playAt(ui.rng.a-1)}};
 $('#fs').oninput=e=>{ui.fs=+e.target.value;rqw.style.setProperty('--qfs',ui.fs+'px')};$('#fs').onchange=()=>save();
 const slTxt=()=>{const s=$('#rsls');if(s)s.textContent=RD_SLEEP?' '+rdT('sleepAt')+' '+new Date(RD_SLEEP).toTimeString().slice(0,5):''};
 $('#rsl').onchange=e=>{const m=+e.target.value;RD_SLEEP=m?Date.now()+m*60000:0;slTxt()};slTxt();
 $$('[data-go]',app).forEach(b=>b.onclick=()=>{halt();go('reader',{n:+b.dataset.go,i:0},false)});
 $('#ragain').onclick=()=>{rLeft=0;playAt(ui.rng.on?ui.rng.a-1:0)};$('#rlist').onclick=()=>{halt();go('reader',{},false)};
 // offline download: honest counts + retry of failed files
 const dlRun=async files=>{if(dlBusy)return;if(!('caches'in window)){toast(rdT('dlApp'));return}dlBusy=true;const c=await caches.open('llc-quran-audio');const bad=[];let k=0;const st=$('#dls');
  for(const f of files){try{await c.add(f)}catch(e){bad.push(f)}k++;if(st)st.textContent=`${k}/${files.length}`}
  dlBusy=false;const ok=files.length-bad.length;if(!st||!st.isConnected)return;
  if(!bad.length){rdOffSet(ui.rec+':'+n,true);st.textContent=rdT('dlOk');$('#dld').hidden=false}
  else{rdOffSet(ui.rec+':'+n,false);st.innerHTML=`${ok}/${files.length} ${rdT('dlPart')} <button class="btn sm" id="dlr">${rdT('retry')}</button>`;$('#dlr').onclick=()=>dlRun(bad)}};
 $('#dl').onclick=()=>{if(!data)return;const f=data[0].ayahs.map((_,i)=>url(i));if(hasBas)f.unshift(basUrl());dlRun(f)};
 $('#dld').onclick=async()=>{if(!data||!('caches'in window))return;try{const c=await caches.open('llc-quran-audio');for(let i=0;i<data[0].ayahs.length;i++)await c.delete(url(i))}catch(e){}rdOffSet(ui.rec+':'+n,false);$('#dld').hidden=true;$('#dls').textContent='';toast(rdT('dlGone'))};
 const obs=setInterval(()=>{if(!ays.isConnected){clearInterval(obs);clearTimeout(gapT);if(RD_CTL===ctl){RD_CTL=null;gen++;try{au.pause()}catch(e){}}}},500);
 repUI();setPP();navUI();if($('#pos'))$('#pos').textContent=L4(QB.of(cur+1,S0.ay));
 async function load(){rqw.classList.add('rq-wait');ays.innerHTML=`<p class="muted">${rdT('loading')}</p>`;navUI();try{data=await qFetch(n,rdTr(ui))}catch(e){data=null;ays.innerHTML=`<div class="empty">${rdT('loadErr')}<br><button class="btn pri" id="rtry" style="margin-top:12px">${rdT('retry')}</button></div>`;$('#rtry').onclick=load;return}
  if(!ays.isConnected)return;const ar=data[0].ayahs,tr=data[1]?data[1].ayahs:null;if(cur>=ar.length)cur=0;
  ays.innerHTML=ar.map((a,i)=>{const[bs,t]=splitBas(i,a.text);
   return `${bs?`<p class="rd-ar rd-bs" lang="ar" dir="rtl">${esc(bs)}</p>`:''}<div class="rd-ay" data-i="${i}" tabindex="0" role="button" aria-label="${esc(rdT('ayah')+' '+a.numberInSurah)}"><p class="rd-ar rd-main ${ui.mem?'hide':''}" lang="ar" dir="rtl">${esc(t)}<span class="rd-num">${a.numberInSurah}</span></p>${tr?`<p class="rd-tr">${esc(tr[i].text)}</p>`:''}</div>`}).join('');
  $$('.rd-ay',ays).forEach(e=>{const h=()=>{const m=$('.rd-main',e);if(m&&m.classList.contains('hide')){m.classList.remove('hide');return}playAt(+e.dataset.i)};e.onclick=h;e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();h()}}});
  rqw.classList.remove('rq-wait');mark();if(cur>0&&ui.vw==='list'){const el=$$('.rd-ay',ays)[cur];if(el)el.scrollIntoView({block:'center'})}
  if(prm.play)playAt(cur)}
 load();
};
// ---------- Quran Settings (full page; per-profile, saved on every change) ----------
VIEWS.qset=(app,prm)=>{const p=P();if(!p)return go('who',{},false,true);const ui=rdState(p);stopQuranAudio(true);
 const sel=(id,opts,v)=>`<select id="${id}" class="qsel">${opts.map(([k,l])=>`<option value="${k}" ${String(v)===String(k)?'selected':''}>${esc(l)}</option>`).join('')}</select>`;
 const row=(ic,lab,ctl,f)=>`<label class="lrow" for="${f}"><span class="li">${ic}</span><span class="lt"><b>${esc(lab)}</b></span>${ctl}</label>`;
 app.innerHTML=`<div class="qsp" id="qsp"><h1 class="ttl">${esc(L4(QB.qs))}</h1><div class="lrows">
 ${row(AIC.mic,rdT('reciter'),sel('qsRec',Object.entries(RECITERS),ui.rec),'qsRec')}
 ${row(QIC.list,L4(QB.vw),sel('qsVw',[['list',L4(QB.vwL)],['one',L4(QB.vwO)]],ui.vw),'qsVw')}
 ${row(QIC.pm,L4(QB.pm),sel('qsPm',[['ayah',L4(QB.pmA)],['surah',L4(QB.pmS)]],ui.pm),'qsPm')}
 ${row(QIC.lang,L4(QB.trl),sel('qsTrl',Object.keys(TRNAME).map(k=>[k,TRLANG[k]]),ui.trl),'qsTrl')}
 ${row(AIC.book,L4(QB.trOn),`<input type="checkbox" id="qsTr" ${ui.trOn?'checked':''}>`,'qsTr')}
 ${row(QIC.rep,L4(QB.repA),sel('qsRep',[0,1,2,3,4,5].map(k=>[k,k]),ui.rx),'qsRep')}</div>
 <p class="small muted" style="margin:14px 2px 0">${esc(rdT('credit'))}</p></div>`;
 $('#nav').hidden=true;
 const ch=(id,f)=>$(id).onchange=e=>{f(e.target);ui.tr=rdTr(ui);save()};
 ch('#qsRec',t=>{if(RECITERS[t.value])ui.rec=t.value});ch('#qsVw',t=>ui.vw=t.value==='one'?'one':'list');ch('#qsPm',t=>ui.pm=t.value==='surah'?'surah':'ayah');
 ch('#qsTrl',t=>{if(TRNAME[t.value])ui.trl=t.value});ch('#qsTr',t=>ui.trOn=t.checked);ch('#qsRep',t=>ui.rx=Math.max(0,Math.min(5,+t.value|0)));
};
