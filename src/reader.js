// ================= QURAN READER & LISTENING (Al Quran Cloud text, Islamic Network audio) =================
// Recitation audio = real reciters only (same sources as before). The basmala before a surah is the same reciter's 1:1 file. Never TTS.
const QAPI='https://api.alquran.cloud/v1',QAUD='https://cdn.islamic.network/quran/audio/128/';
const RECITERS={'ar.alafasy':'Mishary Alafasy','ar.husary':'Mahmoud Khalil Al-Husary'};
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
 ayahs:{en:'ayahs',uz:'oyat',ru:'аятов',ar:'آيات'},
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
function rdState(p){p.rd=p.rd||{};const d=p.rd;if(!d.tr)d.tr=p.lang==='uz'?'uz':p.lang==='ru'?'ru':p.lang==='ar'?'none':'en';if(!RECITERS[d.rec])d.rec='ar.alafasy';d.fs=d.fs||30;d.rep=d.rep||1;d.mem=!!d.mem;d.rng=d.rng||{a:1,b:3,t:3,gap:0,on:false};return d}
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
css('rdcss',`.rd-ay{padding:14px 4px;border-bottom:1px solid var(--line);scroll-margin-top:140px;cursor:pointer;border-radius:14px}.rd-ay.cur{background:color-mix(in srgb,var(--brass) 12%,transparent)}.rd-ay:focus-visible{outline:3px solid var(--brass)}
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
.rq-ar{font-family:Amiri,"Noto Naskh Arabic",serif;font-size:clamp(22px,6.6vw,34px);line-height:2;margin:0 0 10px;color:var(--ink)}.rq-tr{font-family:var(--afia-serif);font-size:21px;line-height:1.35;margin:0;color:var(--ink)}
.rq{padding-bottom:90px}.rq .rd-bar{position:fixed;top:auto;left:50%;transform:translateX(-50%);bottom:calc(max(10px,env(safe-area-inset-bottom)) + 86px);width:min(500px,calc(100vw - 28px));z-index:25;display:flex;align-items:center;gap:4px;padding:10px 10px 10px 16px;border-radius:var(--afia-radius);margin:0}
.rq .rd-bar .btn{min-height:42px;min-width:42px;padding:0;border-radius:12px}.rq .rd-bar .rd-big{min-width:48px}.rq .rd-bar #rstop{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
.rq-pl{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px}.rq-pl b{font-family:var(--afia-serif);font-size:19px}.rq-prog{height:6px;border-radius:3px;background:var(--line);overflow:hidden}.rq-prog i{display:block;height:100%;width:0;background:var(--pri);border-radius:3px;transition:width .3s}
.rq-pl .rd-pos{all:unset;cursor:pointer;font-size:12px;color:var(--mut)}
.rq-nav{justify-content:center;margin:4px 0 12px}.rq-listen #ays,.rq-listen #rhint,.rq-listen #rend{display:none}
.rd-list .qrow{width:100%;border:0;border-bottom:1px solid var(--line);background:none;text-align:left;min-height:56px}.rd-list .ar{font-family:Amiri,"Noto Naskh Arabic",serif;font-size:22px;color:var(--brass);margin-inline-start:auto;padding:0 8px}`);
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
 let data=null,cur=(prm.i!=null?+prm.i:(ui.pos&&ui.pos.n===n?ui.pos.i:0))||0,repLeft=ui.rep,playing=false,bas=false,stopAfter=false,rLeft=0,sleepAt=0,gapT=null,dlBusy=false;
 const au=RD_AU||(RD_AU=new Audio());au.preload='auto';try{au.pause()}catch(e){}
 const trSel=k=>ui.tr===k?'selected':'';
 if(prm.md)ui.md=prm.md;ui.md=ui.md==='listen'?'listen':'read';
 const RL={read:{en:'Read',uz:'Oʻqish',ru:'Читать',ar:'اقرأ'},listen:{en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'},surah:{en:'Surah',uz:'Sura',ru:'Сура',ar:'سورة'},stop:{en:'Stop',uz:'Toʻxtatish',ru:'Стоп',ar:'إيقاف'}};
 const ORN='<svg viewBox="0 0 40 40" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.4"><path d="M20 4l4.6 11.4L36 20l-11.4 4.6L20 36l-4.6-11.4L4 20l11.4-4.6z"/><path d="M20 9l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><circle cx="20" cy="20" r="3"/></g></svg>';
 app.innerHTML=`<div class="rq ${ui.md==='listen'?'rq-listen':''}" id="rqw"><div class="rq-head"><h1>${S0.name}</h1><p class="rq-sub"><span>${L4(RL.surah)} ${n} · ${S0.ay} ${rdT('ayahs')}</span></p></div>
 <div class="seg2" id="rmd" role="tablist"><button data-md="read" role="tab" class="${ui.md==='read'?'on':''}">${AIC.book}${L4(RL.read)}</button><button data-md="listen" role="tab" class="${ui.md==='listen'?'on':''}">${AIC.headph}${L4(RL.listen)}</button></div>
 <label class="dd" style="margin:12px 0 16px"><span class="di">${AIC.mic}</span><select id="rr2" aria-label="${esc(rdT('reciter'))}">${Object.entries(RECITERS).map(([k,v])=>`<option value="${k}" ${ui.rec===k?'selected':''}>${v}</option>`).join('')}</select></label>
 <div class="rq-card" id="rqc"><span class="orn ot">${ORN}</span><p class="rq-ar" id="rqa" lang="ar" dir="rtl"><span class="rd-arn">${SURAH_AR[n-1]}</span></p><p class="rq-tr" id="rqt"></p><span class="orn ob">${ORN}</span></div>
 <div class="rd-bar"><div class="rq-pl"><b>${S0.name}</b><div class="rq-prog"><i id="rqp"></i></div><button class="rd-pos" id="pos"></button></div><button class="btn" id="pv" aria-label="${esc(rdT('pAy'))}">${RICO.prev}</button><button class="btn pri rd-big" id="pp" aria-label="${esc(rdT('play'))}">${RICO.play}</button><button class="btn" id="nx" aria-label="${esc(rdT('nAy'))}">${RICO.next}</button><button class="btn" id="rstop" aria-label="${esc(L4(RL.stop))}"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg></button><button class="btn" id="st" aria-label="${esc(rdT('more'))}" aria-expanded="false">${RICO.more}</button></div>
 <div class="row rq-nav">${prevN?`<button class="btn sm" data-go="${prevN}" aria-label="${esc(rdT('prev'))}">‹ ${SURAHS[prevN-1].name}</button>`:''}<button class="btn sm" id="rlist2">${rdT('list')}</button>${nextN?`<button class="btn sm" data-go="${nextN}" aria-label="${esc(rdT('next'))}">${SURAHS[nextN-1].name} ›</button>`:''}</div>
 <div class="card rd-set" id="rset" style="display:none;margin-bottom:10px"><div class="grid2">
  <div><label for="rgo">${rdT('goto')}</label><input type="number" id="rgo" min="1" max="${S0.ay}" inputmode="numeric" placeholder="1–${S0.ay}"></div>
  <div><label>${rdT('repeat')}</label><div class="seg" id="rrep">${[1,2,3,5].map(k=>`<button data-rep="${k}" class="${ui.rep===k?'on':''}">×${k}</button>`).join('')}</div></div>
  <div><label for="rr">${rdT('reciter')}</label><select id="rr">${Object.entries(RECITERS).map(([k,v])=>`<option value="${k}" ${ui.rec===k?'selected':''}>${v}</option>`).join('')}</select></div>
  <div><label for="rt">${rdT('translation')}</label><select id="rt"><option value="none" ${trSel('none')}>${rdT('noTr')}</option><option value="en" ${trSel('en')}>English (Sahih International)</option><option value="ru" ${trSel('ru')}>Русский (Кулиев)</option><option value="uz" ${trSel('uz')}>Oʻzbekcha (Muhammad Sodiq Muhammad Yusuf)</option></select></div>
  <div><label for="fs">${rdT('size')}</label><input type="range" id="fs" min="22" max="44" value="${ui.fs}"></div>
  <div><label for="rsl">${rdT('sleep')}</label><select id="rsl"><option value="0">${rdT('sleepOff')}</option>${[10,20,30,45].map(m=>`<option value="${m}">${m} ${rdT('min')}</option>`).join('')}</select><small class="muted" id="rsls"></small></div></div>
  <label class="chk" style="margin-top:10px"><input type="checkbox" id="rmem" ${ui.mem?'checked':''}> ${rdT('memo')}</label>
  <label class="chk"><input type="checkbox" id="rauto" ${ui.auto?'checked':''}> ${rdT('auto')}</label>
  <div style="margin-top:10px"><label>${rdT('range')}</label><div class="rd-rng"><div><small>${rdT('from')}</small><input type="number" id="ra" min="1" max="${S0.ay}" value="${Math.min(ui.rng.a,S0.ay)}"></div><div><small>${rdT('to')}</small><input type="number" id="rb" min="1" max="${S0.ay}" value="${Math.min(ui.rng.b,S0.ay)}"></div><div><small>${rdT('times')}</small><select id="rx">${[1,3,5,10].map(k=>`<option ${ui.rng.t===k?'selected':''}>${k}</option>`).join('')}</select></div><div><small>${rdT('gap')}</small><select id="rg">${[0,2,3,5].map(k=>`<option value="${k}" ${ui.rng.gap===k?'selected':''}>${k} ${rdT('sec')}</option>`).join('')}</select></div></div>
  <button class="btn sm ${ui.rng.on?'':'pri'}" id="rgo2" style="margin-top:8px">${ui.rng.on?rdT('rangeOff'):rdT('rangeOn')}</button></div>
  <div class="row" style="margin-top:12px"><button class="btn sm" id="dl">${rdT('dl')}</button><button class="btn sm" id="dld" ${rdOff().includes(ui.rec+':'+n)?'':'hidden'}>${rdT('dlDel')}</button><span class="small muted" id="dls"></span></div>
  <p class="small muted" style="margin:10px 0 0">${rdT('credit')}</p></div>
 <p class="small muted" id="rhint" style="margin:0 0 6px">${ui.mem?rdT('tapHintMem'):rdT('tapHint')}${ui.tr!=='none'?' · '+rdT('trBy')+' '+TRNAME[ui.tr]:''}</p>
 <div id="ays"><p class="muted">${rdT('loading')}</p></div>
 <div class="card rd-end" id="rend"><b>${rdT('end')}</b><div class="row" style="margin-top:10px">${prevN?`<button class="btn" data-go="${prevN}">‹ ${rdT('prev')}</button>`:''}<button class="btn" id="ragain">${rdT('again')}</button>${nextN?`<button class="btn pri" data-go="${nextN}">${rdT('next')} ›</button>`:''}</div><div class="row" style="margin-top:8px"><button class="btn sm" id="rlist">${rdT('list')}</button></div></div></div>`;
 const hint=()=>{$('#rhint').textContent=(ui.mem?rdT('tapHintMem'):rdT('tapHint'))+(ui.tr!=='none'?' · '+rdT('trBy')+' '+TRNAME[ui.tr]:'')};
 const ays=$('#ays');ays.style.setProperty('--qfs',ui.fs+'px');
 const len=()=>data?data[0].ayahs.length:S0.ay;
 const url=i=>QAUD+ui.rec+'/'+data[0].ayahs[i].number+'.mp3',basUrl=()=>QAUD+ui.rec+'/1.mp3';
 const setPP=()=>{const b=$('#pp');if(!b)return;b.innerHTML=playing?RICO.pause:RICO.play;b.setAttribute('aria-label',rdT(playing?'pause':'play'))};
 const mark=()=>{$$('.rd-ay',ays).forEach((e,i)=>e.classList.toggle('cur',i===cur));const bs=$('.rd-bs',ays);if(bs)bs.classList.toggle('cur',bas);if($('#pos'))$('#pos').textContent=`${rdT('ayah')} ${cur+1}/${S0.ay}${ui.rng.on?' · ⟲ '+ui.rng.a+'–'+ui.rng.b:''}`
  const qa=$('#rqa');if(qa&&data){const A=data[0].ayahs[cur];qa.textContent=String(A?A.text:'').replace(/^\uFEFF/,'');const T=data[1]&&data[1].ayahs[cur];$('#rqt').textContent=T?T.text:'';$('#rqt').hidden=!T}
  const pb=$('#rqp');if(pb)pb.style.width=Math.round(cur/S0.ay*100)+'%'};
 const media=()=>{try{if('mediaSession'in navigator&&window.MediaMetadata){navigator.mediaSession.metadata=new MediaMetadata({title:`${S0.name} · ${cur+1}`,artist:RECITERS[ui.rec],album:'Quran'});navigator.mediaSession.setActionHandler('play',()=>toggle());navigator.mediaSession.setActionHandler('pause',()=>toggle());navigator.mediaSession.setActionHandler('previoustrack',()=>{if(data&&cur>0)playAt(cur-1)});navigator.mediaSession.setActionHandler('nexttrack',()=>{if(data&&cur<len()-1)playAt(cur+1)})}}catch(e){}};
 const halt=()=>{clearTimeout(gapT);try{au.pause()}catch(e){}playing=false;stopAfter=false;if(ACTIVE&&ACTIVE.kind==='quran')ACTIVE=null;setPP()};
 const fail=()=>{clearTimeout(gapT);toast(rdT('playErr'));playing=false;bas=false;if(ACTIVE&&ACTIVE.kind==='quran')ACTIVE=null;setPP()};
 const go1=()=>au.play().then(()=>{playing=true;ACTIVE={kind:'quran',listen:true};setPP();media()}).catch(fail);
 const blocked=()=>kid?blockReason(p,'quran'):null;
 function startAyah(i){clearTimeout(gapT);cur=i;repLeft=ui.rep;bas=i===0&&hasBas;ui.pos={n,i};save();mark();const el=$$('.rd-ay',ays)[i];if(el)el.scrollIntoView({block:'center',behavior:'smooth'});au.src=bas?basUrl():url(i);go1()}
 function playAt(i){if(!data)return;const why=blocked();if(why){halt();timesUp(why);return}stopAfter=false;if(ui.rng.on){if(i<ui.rng.a-1||i>ui.rng.b-1)i=ui.rng.a-1;if(!rLeft)rLeft=ui.rng.t}startAyah(i)}
 function toggle(){if(!data)return;if(playing){halt();return}if(au.src&&au.currentTime>0&&!au.ended){const why=blocked();if(why){timesUp(why);return}go1()}else playAt(cur)}
 function finish(){halt();const r=rec(p);r.quran.sessions++;if(!r.quran.surahs.includes(n))r.quran.surahs.push(n);ui.pos={n,i:0};save();toast(rdT('done'));
  if(ui.auto&&nextN){go('reader',{n:nextN,play:1},false);return}const e=$('#rend');if(e)e.scrollIntoView({block:'center',behavior:'smooth'})}
 const ctl={stop(now){if(now||!playing){halt();return}stopAfter=true}};RD_CTL=ctl;
 au.onerror=()=>{if(RD_CTL===ctl&&playing)fail()};
 au.onended=()=>{if(RD_CTL!==ctl||!playing)return;
  if(bas){bas=false;mark();au.src=url(cur);go1();return}
  const why=blocked(),slept=sleepAt&&Date.now()>=sleepAt;
  if(stopAfter||why||slept){halt();if(slept){sleepAt=0;toast(rdT('sleepDone'));const s=$('#rsl');if(s)s.value='0';const ss=$('#rsls');if(ss)ss.textContent=''}if(why)timesUp(why);return}
  if(repLeft>1){repLeft--;au.currentTime=0;go1();return}
  if(ui.rng.on){const a=ui.rng.a-1,b=Math.min(ui.rng.b,len())-1;let nx=cur+1;if(cur>=b){rLeft--;if(rLeft<=0){rLeft=0;halt();toast(rdT('rangeDone'));return}nx=a}
   const g=(ui.rng.gap||0)*1000;if(g){playing=true;gapT=setTimeout(()=>{if(RD_CTL===ctl&&playing)startAyah(nx)},g)}else startAyah(nx);return}
  if(cur<len()-1)startAyah(cur+1);else finish()};
 $('#pp').onclick=toggle;
 au.ontimeupdate=()=>{const pb=$('#rqp');if(pb&&au.duration&&!bas)pb.style.width=Math.min(100,(cur+au.currentTime/au.duration)/S0.ay*100)+'%'};
 $('#rstop').onclick=()=>{halt();try{au.currentTime=0}catch(e){}mark()};
 $$('[data-md]',app).forEach(b=>b.onclick=()=>{ui.md=b.dataset.md;save();$$('[data-md]',app).forEach(x=>x.classList.toggle('on',x===b));$('#rqw').classList.toggle('rq-listen',ui.md==='listen');if(ui.md==='listen'&&!playing)toggle()});
 $('#rr2').onchange=e=>{const r=$('#rr');r.value=e.target.value;r.onchange({target:r})};
 $('#rlist2').onclick=()=>{halt();go('reader',{},false)};
 $('#pv').onclick=()=>{if(data&&cur>0)playAt(cur-1)};$('#nx').onclick=()=>{if(data&&cur<len()-1)playAt(cur+1)};
 const panel=show=>{const s=$('#rset');const on=show!=null?show:s.style.display==='none';s.style.display=on?'':'none';$('#st').setAttribute('aria-expanded',on)};
 $('#st').onclick=()=>panel();$('#pos').onclick=()=>{panel(true);setTimeout(()=>{const g=$('#rgo');if(g)g.focus()},50)};
 $('#rgo').onchange=e=>{const v=Math.round(+e.target.value);if(v>=1&&v<=S0.ay&&data){if(playing)playAt(v-1);else{cur=v-1;ui.pos={n,i:cur};save();mark();const el=$$('.rd-ay',ays)[cur];if(el)el.scrollIntoView({block:'center'})}panel(false)}};
 $$('[data-rep]',app).forEach(b=>b.onclick=()=>{ui.rep=+b.dataset.rep;repLeft=ui.rep;save();$$('[data-rep]',app).forEach(x=>x.classList.toggle('on',x===b))});
 $('#rmem').onchange=e=>{ui.mem=e.target.checked;save();$$('.rd-ay .rd-main',ays).forEach(x=>x.classList.toggle('hide',ui.mem));hint()};
 $('#rauto').onchange=e=>{ui.auto=e.target.checked;save()};
 const rngRead=()=>{let a=Math.round(+$('#ra').value)||1,b=Math.round(+$('#rb').value)||a;a=Math.max(1,Math.min(S0.ay,a));b=Math.max(a,Math.min(S0.ay,b));$('#ra').value=a;$('#rb').value=b;ui.rng.a=a;ui.rng.b=b;ui.rng.t=+$('#rx').value;ui.rng.gap=+$('#rg').value;save()};
 ['#ra','#rb','#rx','#rg'].forEach(s=>$(s).onchange=()=>{rngRead();rLeft=ui.rng.on?ui.rng.t:0;mark()});
 $('#rgo2').onclick=()=>{rngRead();ui.rng.on=!ui.rng.on;rLeft=0;save();const b=$('#rgo2');b.textContent=ui.rng.on?rdT('rangeOff'):rdT('rangeOn');b.classList.toggle('pri',!ui.rng.on);mark();if(ui.rng.on){panel(false);playAt(ui.rng.a-1)}};
 $('#rr').onchange=e=>{ui.rec=e.target.value;if($('#rr2'))$('#rr2').value=ui.rec;save();$('#dld').hidden=!rdOff().includes(ui.rec+':'+n);if(playing)startAyah(cur)};
 $('#rt').onchange=e=>{ui.tr=e.target.value;save();hint();load()};
 $('#fs').oninput=e=>{ui.fs=+e.target.value;ays.style.setProperty('--qfs',ui.fs+'px')};$('#fs').onchange=()=>save();
 $('#rsl').onchange=e=>{const m=+e.target.value;sleepAt=m?Date.now()+m*60000:0;$('#rsls').textContent=m?' '+rdT('sleepAt')+' '+new Date(sleepAt).toTimeString().slice(0,5):''};
 $$('[data-go]',app).forEach(b=>b.onclick=()=>{halt();go('reader',{n:+b.dataset.go},false)});
 $('#ragain').onclick=()=>{rLeft=0;playAt(ui.rng.on?ui.rng.a-1:0)};$('#rlist').onclick=()=>{halt();go('reader',{},false)};
 // offline download: honest counts + retry of failed files
 const dlRun=async files=>{if(dlBusy)return;if(!('caches'in window)){toast(rdT('dlApp'));return}dlBusy=true;const c=await caches.open('llc-quran-audio');const bad=[];let k=0;const st=$('#dls');
  for(const f of files){try{await c.add(f)}catch(e){bad.push(f)}k++;if(st)st.textContent=`${k}/${files.length}`}
  dlBusy=false;const ok=files.length-bad.length;if(!st||!st.isConnected)return;
  if(!bad.length){rdOffSet(ui.rec+':'+n,true);st.textContent=rdT('dlOk');$('#dld').hidden=false}
  else{rdOffSet(ui.rec+':'+n,false);st.innerHTML=`${ok}/${files.length} ${rdT('dlPart')} <button class="btn sm" id="dlr">${rdT('retry')}</button>`;$('#dlr').onclick=()=>dlRun(bad)}};
 $('#dl').onclick=()=>{if(!data)return;const f=data[0].ayahs.map((_,i)=>url(i));if(hasBas)f.unshift(basUrl());dlRun(f)};
 $('#dld').onclick=async()=>{if(!data||!('caches'in window))return;try{const c=await caches.open('llc-quran-audio');for(let i=0;i<data[0].ayahs.length;i++)await c.delete(url(i))}catch(e){}rdOffSet(ui.rec+':'+n,false);$('#dld').hidden=true;$('#dls').textContent='';toast(rdT('dlGone'))};
 const obs=setInterval(()=>{if(!ays.isConnected){clearInterval(obs);clearTimeout(gapT);if(RD_CTL===ctl){RD_CTL=null;try{au.pause()}catch(e){}}}},500);
 async function load(){ays.innerHTML=`<p class="muted">${rdT('loading')}</p>`;try{data=await qFetch(n,ui.tr)}catch(e){data=null;ays.innerHTML=`<div class="empty">${rdT('loadErr')}<br><button class="btn pri" id="rtry" style="margin-top:12px">${rdT('retry')}</button></div>`;$('#rtry').onclick=load;return}
  if(!ays.isConnected)return;const ar=data[0].ayahs,tr=data[1]?data[1].ayahs:null;if(cur>=ar.length)cur=0;
  ays.innerHTML=ar.map((a,i)=>{let t=String(a.text).replace(/^﻿/,''),bs='';if(i===0&&hasBas){const w=t.split(' ');if(w[0].startsWith('بِسْمِ')&&w.length>4){bs=w.slice(0,4).join(' ');t=w.slice(4).join(' ')}}
   return `${bs?`<p class="rd-ar rd-bs" lang="ar" dir="rtl">${esc(bs)}</p>`:''}<div class="rd-ay" data-i="${i}" tabindex="0" role="button" aria-label="${esc(rdT('ayah')+' '+a.numberInSurah)}"><p class="rd-ar rd-main ${ui.mem?'hide':''}" lang="ar" dir="rtl">${esc(t)}<span class="rd-num">${a.numberInSurah}</span></p>${tr?`<p class="rd-tr">${esc(tr[i].text)}</p>`:''}</div>`}).join('');
  $$('.rd-ay',ays).forEach(e=>{const h=()=>{const m=$('.rd-main',e);if(m&&m.classList.contains('hide')){m.classList.remove('hide');return}playAt(+e.dataset.i)};e.onclick=h;e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();h()}}});
  mark();if(cur>0){const el=$$('.rd-ay',ays)[cur];if(el)el.scrollIntoView({block:'center'})}
  if(prm.play)playAt(0)}
 load();
};
