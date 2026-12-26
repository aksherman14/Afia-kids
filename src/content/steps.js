// content/steps.js — LEARNING ORDER (owner request, Dec 25 2026: "list each item in logical order, meaning alphabet first then 2 letter reading").
// One place for the order of every section. Each section is a list of steps; each step is a list of activity ids, first to last.
// Rule: what a child needs first comes first (prerequisite), then easier before harder, then younger before older.
// Sections with no learning order of their own (Action) go from the easiest game to the hardest.
// core.js reads these for the category pages and the language rooms; applyLearningOrder() (called in polish.js, after every activity is
// registered) also puts ACT itself in this order, so approvals, missions, the school catalog and "next activity" all agree.
// Saved progress is keyed by activity id, never by position, so changing an order here never touches a child's progress.
// A new activity must get a place here: qa/test_order.js fails if one is missing.
const ST4=(en,uz,ru,ar)=>({en,uz,ru,ar});
const SEC_STEPS={
 'Little ones':[
  [ST4('Tap, look and listen','Bosing, qarang, tinglang','Нажимай, смотри, слушай','المس وانظر واستمع'),['tiny','guidedtoybox','beepaths']],
  [ST4('Match and sort','Moslang va saralang','Подбирай и сортируй','طابق ورتّب'),['bigpuzzles','shadowmatch','tidybaskets']],
  [ST4('Count and put in order','Sanang va tartiblang','Считай и ставь по порядку','عُدّ ورتّب بالتسلسل'),['feedcamel','whatnext','datepalmpath']],
  [ST4('First words and letters','Ilk soʻzlar va harflar','Первые слова и буквы','الكلمات والحروف الأولى'),['huntogether','soundgarden','firstletter']]],
 Language:[
  [ST4('Letters','Harflar','Буквы','الحروف'),['letters']],
  [ST4('First reading','Ilk oʻqish','Первое чтение','القراءة الأولى'),['syllablesteps','soundblender','teachfriend','talkletters','readladder']],
  [ST4('Words','Soʻzlar','Слова','الكلمات'),['memory','wordhunt','flashcards']],
  [ST4('Spelling','Imlo','Правописание','الإملاء'),['spelling','minicrossword','dailyword']],
  [ST4('Sentences and how words work','Gaplar va soʻz tuzilishi','Предложения и устройство слов','الجمل وبناء الكلمات'),['sentencebuilder','wordsorter','wordroots']]],
 Reading:[
  [ST4('Sentences','Gaplar','Предложения','الجمل'),['readmatch']],
  [ST4('Short passages','Qisqa matnlar','Короткие тексты','نصوص قصيرة'),['readpractice','readexped']],
  [ST4('Read closely','Diqqat bilan oʻqing','Читай внимательно','اقرأ بتمعّن'),['gapreader','speedladder','evidencehunter']],
  [ST4('Check yourself','Oʻzingizni tekshiring','Проверь себя','اختبر نفسك'),['storycheck','quizreading','review']],
  [ST4('Read about jobs','Kasblar haqida oʻqing','Читай о профессиях','اقرأ عن المهن'),['careers']]],
 Math:[
  [ST4('Numbers and counting','Sonlar va sanash','Числа и счёт','الأعداد والعدّ'),['peekcount','tenframe','trails','estimationjar']],
  [ST4('Add and take away','Qoʻshish va ayirish','Сложение и вычитание','الجمع والطرح'),['beadsnakes','rocket','cagesums']],
  [ST4('Time and equal parts','Vaqt va teng qismlar','Время и равные части','الوقت والأجزاء المتساوية'),['clock','bakery']],
  [ST4('Multiply, divide and area','Koʻpaytirish, boʻlish va yuza','Умножение, деление и площадь','الضرب والقسمة والمساحة'),['tables','factstudio','gardenplots','makenumber']],
  [ST4('Equations, data and graphs','Tenglamalar, maʼlumotlar va grafiklar','Уравнения, данные и графики','المعادلات والبيانات والرسوم'),['balance','balancepuzzles','datadetective','linerider']],
  [ST4('Practice for your grade','Sinfingiz uchun mashq','Тренировка для твоего класса','تدريب لصفّك'),['mathpractice','quizmath']]],
 Logic:[
  [ST4('Sort and see patterns','Saralang va naqshni toping','Сортируй и находи закономерности','صنّف واكتشف النمط'),['sortit','patterns']],
  [ST4('Turn, slide and fit','Aylantiring, suring, joylang','Поворачивай, двигай, складывай','أدِر وحرّك وركّب'),['shapebuilder','rollmazes','garage']],
  [ST4('Plan ahead','Oldindan oʻylang','Думай наперёд','خطّط مسبقًا'),['hanoi','lanternswitch']],
  [ST4('Use the clues','Ishoralardan foydalaning','Используй подсказки','استعمل الأدلة'),['codebreaker','sudoku','picturegrid','cluedetective','islandbridges']]],
 Science:[
  [ST4('Try it and see','Sinab koʻring','Попробуй и узнай','جرّب ولاحظ'),['sinkfloat','littlelab']],
  [ST4('Living things','Tirik mavjudotlar','Живая природа','الكائنات الحية'),['plantlab','foodchain','bodybuilder']],
  [ST4('Water and sky','Suv va osmon','Вода и небо','الماء والسماء'),['watercycle','moonwatch']],
  [ST4('Electricity, light and motion','Elektr, yorugʻlik va harakat','Электричество, свет и движение','الكهرباء والضوء والحركة'),['circuit','mirrors','pendulumlab']],
  [ST4('Atoms','Atomlar','Атомы','الذرات'),['buildatom','balanceequation']],
  [ST4('Check yourself','Oʻzingizni tekshiring','Проверь себя','اختبر نفسك'),['quizscience']]],
 History:[
  [ST4('Long ago and today','Oʻtmish va bugun','Давно и сейчас','قديمًا واليوم'),['thennow']],
  [ST4('Months and events in order','Oylar va voqealar tartibi','Месяцы и события по порядку','الشهور والأحداث بالترتيب'),['hijri','timeline']],
  [ST4('People and sources','Shaxslar va manbalar','Люди и источники','الأشخاص والمصادر'),['whoami','historydetective']]],
 Geography:[
  [ST4('Read a map','Xaritani oʻqish','Читаем карту','اقرأ الخريطة'),['treasuremap']],
  [ST4('Countries and places','Davlatlar va joylar','Страны и места','الدول والأماكن'),['countrypuzzle','worldmap']],
  [ST4('Travel','Sayohat','Путешествия','السفر'),['packtrip','ibnbattuta']]],
 Money:[
  [ST4('Know your coins','Tangalarni bilish','Знай монеты','تعرّف على النقود'),['coinjars']],
  [ST4('Buy, sell and give','Olish, sotish va ulashish','Покупай, продавай, делись','اشترِ وبِع وتصدّق'),['market']]],
 Coding:[
  [ST4('First commands','Ilk buyruqlar','Первые команды','الأوامر الأولى'),['pathbuilder','camel']],
  [ST4('Build with code','Kod bilan yarating','Создавай с кодом','ابنِ بالبرمجة'),['makerstudio','patternturtle']],
  [ST4('How computers think','Kompyuter qanday oʻylaydi','Как думает компьютер','كيف يفكّر الحاسوب'),['binarylanterns','algorithmbazaar','cipherlab']]],
 Action:[[ST4('Easiest first','Osonidan boshlab','От простого к сложному','من الأسهل إلى الأصعب'),['lettercatch','redlantern','stack','snake','familypaddle','umar','merge','gaterunner','archery','girihbreaker','orbitlab']]]
};
// Every language room uses the same road: letters, first reading, words, sentences, how the language works, then checks.
// An activity appears only in the rooms it teaches (core.js inRoom), so a step with nothing in it for a room is skipped.
const ROOM_STEPS=[
 [ST4('Letters','Harflar','Буквы','الحروف'),['letters','languages','signs','firstletter']],
 [ST4('First reading','Ilk oʻqish','Первое чтение','القراءة الأولى'),['syllablesteps','soundblender','readladder','qaida']],
 [ST4('Words','Soʻzlar','Слова','الكلمات'),['listentap','memory','wordhunt','wordgarden','flashcards']],
 [ST4('Spelling','Imlo','Правописание','الإملاء'),['spelling','minicrossword','dailyword']],
 [ST4('Phrases and sentences','Iboralar va gaplar','Фразы и предложения','العبارات والجمل'),['phrasebuilder','sentencebuilder','conversationcorner']],
 [ST4('How the language works','Til qanday tuzilgan','Как устроен язык','كيف تعمل اللغة'),['wordsorter','arabicpath','wordroots','loanword']],
 [ST4('Words of the Quran','Qurʼon soʻzlari','Слова Корана','كلمات القرآن'),['quranicwords','surahdetective']],
 [ST4('Check yourself','Oʻzingizni tekshiring','Проверь себя','اختبر نفسك'),['quizlang']]
];
// Categories: learning first, letters before reading, action games last (home page, approvals, missions).
const SUBJ_LEARN=['Little ones','Language','Reading','Math','Logic','Science','World languages','History','Geography','Money','Coding','Action'];
// from age 8 (owner review, Dec 22): reading, language and math first
const SUBJ_LEARN8=['Language','Reading','Math','Science','World languages','History','Geography','Money','Coding','Logic','Action','Little ones'];
// Surahs in the order children usually memorize them: Al-Fatihah, then from An-Nas back to An-Naba, then the rest in mushaf order.
// Used only where a parent picks or a child reviews surahs; the Quran reader itself always keeps the mushaf order.
const surahLearnRank=n=>{n=+n;return n===1?0:n>=78?115-n:100+n};
// steps(list of [id,act]) → [{t,items}] in order; anything without a place comes last, in one step of its own, so nothing is ever lost
function stepGroups(defs,items){const by=new Map(items),used=new Set();const out=[];
 (defs||[]).forEach(([t,ids])=>{const xs=ids.filter(id=>by.has(id)).map(id=>{used.add(id);return[id,by.get(id)]});if(xs.length)out.push({t,items:xs})});
 const rest=items.filter(([id])=>!used.has(id));if(rest.length)out.push({t:ST4('More','Yana','Ещё','المزيد'),items:rest});return out}
const flatSteps=(defs,items)=>stepGroups(defs,items).flatMap(g=>g.items);
// put the activity registry itself in learning order (section by section)
function applyLearningOrder(A){const seq=[];SUBJ_LEARN.forEach(s=>(s==='World languages'?ROOM_STEPS:SEC_STEPS[s]||[]).forEach(([,ids])=>ids.forEach(id=>{if(A[id]&&A[id].subj===s&&!seq.includes(id))seq.push(id)})));
 const all=Object.keys(A);const order=[...seq,...all.filter(id=>!seq.includes(id))];const keep=order.map(id=>[id,Object.getOwnPropertyDescriptor(A,id)]);
 all.forEach(id=>delete A[id]);keep.forEach(([id,d])=>Object.defineProperty(A,id,d))}
// Life stories in time order (year of birth, inside each era). A story that is not listed keeps its era and comes after these.
const STORY_SEQ=['prophet','khadijah','abubakr','bilal','nusaybah','aishah','umar','uthman','ali-talib','four-imams','khwarizmi','bukhari','tirmidhi','fatima-fihri','maturidi','biruni','ibnsina','salahuddin','battuta','ulughbeg','fatih','sinan','edhi','ali'];
// Daily duas follow a child's day, from waking up to sleeping; duas for any moment come after.
const DUA_SEQ=['wake','toilet','toiletout','bismillah','forgot','aftereat','leave','masjidin','masjidout','enter','sleep','thanks','sneeze','anger','rain'];
// Little ones cards: pictures and first words, then colours, shapes and counting, then the day, then letters.
const TCARD_SEQ=['bubbles','peek','words','family','body','goodwords','animals','asounds','food','vehicles','colors','shapes','bigsmall','count','sort','myday','abt','stars'];
// Sports and healthy habits, inside each section: what children can start youngest comes first.
const SPORT_SEQ=['walking','running','swimming','riding','wrestling','archery','cycling','football','taekwondo','judo','basketball','races','jumprope','pushups','pullups','handwashing','teeth','plate','water','sleep','rest','sunlight','posture','stretching','screens'];
// Word themes: a child's own world first, then further away.
const THEME_SEQ=['family','body','colours','numbers','home','food','animals','nature','school','travel','polite','deen','masjid','everyday'];
// sort a list in place by a sequence of ids; items that are not listed keep their old order after the listed ones
function sortBySeq(list,seq,id=x=>x.id){const at=new Map(list.map((x,i)=>[x,i])),rk=x=>{const k=seq.indexOf(id(x));return k<0?seq.length:k};list.sort((a,b)=>rk(a)-rk(b)||at.get(a)-at.get(b));return list}
