// content/agebands.js — AGE BANDS (owner request, Dec 22 2026). One place for:
//  1. AGE_BANDS: the seven age bands, how long and how hard reading is in each, and which tools each band gets.
//  2. ACT_AGE: every activity's age range and type. 'L' = learning (language, reading, math, science, history,
//     geography, coding, Quran knowledge). 'P' = play (action games and pure puzzles).
// Rule from the owner: from age 12 up, show at most two play games (Orbit Lab and Sudoku) so time goes to
// reading, language and math. Anything that is too childish or too hard for an age is hidden for that age
// (never deleted). Parents still see everything; a parent's star still shows a hidden activity to that child.
// Sources for every reading number are in /mnt/project-files/afia-kids-sources/age-bands.md and in `src` below.
// Content threads (biographies, sports, careers, stories) write to AGE_BANDS[i].read limits.
const AGE_BANDS=[
 // id, owner's label, first and last age in the band (a boundary age goes to the older band), U.S. grades.
 // read.story = words in one story or one chapter (one sitting). read.total = whole story across chapters.
 // read.passage = a practice/quiz passage. read.sentence = longest sentence we aim for (house rule, not a source).
 // lexile = text difficulty range for the matching grade band. tools = what the reading screen offers this band.
 {id:'b2',label:'2–4',lo:2,hi:3,grades:'Pre-K',mode:'listen',
  read:{story:[30,100],chapters:1,total:[30,100],passage:[0,0],sentence:6,pages:'1 short picture book (up to 10 pages, one line each)'},
  lexile:null,wpm:null,
  tools:['picture','readme'],
  note:'Board-book length: 0–100 words (Write For Kids), no more than 300 (Writer’s Digest). Children listen; they do not read.'},
 {id:'b4',label:'4–6',lo:4,hi:5,grades:'Pre-K–K',mode:'listen+first-words',
  read:{story:[100,300],chapters:1,total:[100,300],passage:[15,40],sentence:8,pages:'a picture book read aloud'},
  lexile:'BR160L–570L (K–1 band, low end)',wpm:null,
  tools:['picture','readme','talk'],
  note:'Picture-book length: 300–800 words is common for a read-aloud (Write For Kids); our app stories are shorter, one sitting.'},
 {id:'b6',label:'6–8',lo:6,hi:7,grades:'1–2',mode:'first-reader',
  read:{story:[300,700],chapters:2,total:[300,1200],passage:[60,200],sentence:10,pages:'2–4 pages'},
  lexile:'BR160L–570L (K–1) to 425L–985L (2–3), low end',wpm:[60,100],
  tools:['picture','readme','talk','words'],
  note:'Early reader: about 500–2,000 words per book (Write For Kids; Writer’s Digest max 2,000). Oral reading 60–100 words a minute (grade 1–2 spring, Hasbrouck & Tindal 2017) × 5–7 minutes.'},
 {id:'b8',label:'8–12',lo:8,hi:11,grades:'3–6',mode:'reader',
  read:{story:[800,1500],chapters:4,total:[2500,6000],passage:[200,450],sentence:16,pages:'3–5 pages a chapter'},
  lexile:'425L–985L (2–3) to 850L–1260L (4–5)',wpm:[112,151],
  tools:['picture','readme','talk','words','chapters','map','questions'],
  note:'Chapter book: about 5,000–15,000 words per book (Write For Kids). Oral 112–146 words a minute (grades 3–5, Hasbrouck & Tindal 2017); silent about 151 in grade 4 (Hayden, Hiebert & Trainin 2019). 8–10 minutes a chapter.'},
 {id:'b12',label:'12–14',lo:12,hi:13,grades:'6–8',mode:'reader',
  read:{story:[1500,2500],chapters:5,total:[6000,12000],passage:[350,600],sentence:22,pages:'6–8 pages a chapter'},
  lexile:'1030L–1470L (6–8)',wpm:[146,238],
  tools:['readme','chapters','words','timeline','map','sources','questions'],
  note:'Middle grade: about 30,000–60,000 words per book (Write For Kids). Rate between 146 (grade 6 oral, Hasbrouck & Tindal 2017) and 238 words a minute (adult silent, Brysbaert 2019). About 10 minutes a chapter.'},
 {id:'b14',label:'14–16',lo:14,hi:15,grades:'9–10',mode:'reader',
  read:{story:[2000,3000],chapters:6,total:[10000,16000],passage:[450,750],sentence:26,pages:'7–10 pages a chapter'},
  lexile:'1205L–1570L (9–10)',wpm:[200,238],
  tools:['readme','chapters','words','timeline','map','sources','questions','discuss'],
  note:'Young adult: 40,000 words and up per book (Write For Kids; 45,000–80,000 Writer’s Digest). Near adult silent rate, 238 words a minute (Brysbaert 2019). 10–13 minutes a chapter.'},
 {id:'b16',label:'16–18',lo:16,hi:18,grades:'11–12',mode:'reader',
  read:{story:[2500,3500],chapters:6,total:[12000,20000],passage:[600,900],sentence:30,pages:'10–12 pages a chapter'},
  lexile:'1295L–1610L (11–college and career ready)',wpm:[238,260],
  tools:['readme','chapters','words','timeline','map','sources','questions','discuss','quotes','essay'],
  note:'Young adult / adult length. Adult silent rate 238 words a minute (Brysbaert 2019). 10–15 minutes a chapter, about 10 book pages at ~250–300 words a page.'}];
// Tool keys (what each band's reading screen may show): picture = big picture per page · readme = a recorded Read me
// (never the device voice) · talk = one talk-about-it question for a grown-up · words = new words before reading ·
// chapters = chapter tabs · map = map of the places · questions = check questions after · timeline = dates in order ·
// sources = where the facts come from · discuss = open questions · quotes = short source quotes · essay = a writing prompt.
const AGE_BAND_SRC=[
 'Idaho State Dept. of Education, “Quantitative Measures Ranges for Text Complexity Grade Bands” (July 2023), Lexile and ATOS ranges by grade band: https://sde.idaho.gov/academic/ela-literacy/files/general/Quantitative-Measures-Ranges-APFV.pdf',
 'Hasbrouck, J. & Tindal, G. (2017). An update to compiled ORF norms (Tech. Rep. 1702). Behavioral Research and Teaching, University of Oregon. Chart: https://www.readingrockets.org/topics/fluency/articles/fluency-norms-chart-2017-update',
 'Hayden, E., Hiebert, E. H. & Trainin, G. (2019). Patterns of silent reading rate and comprehension as a function of developmental status, genre, and text position. Reading Psychology 40: 731–767. https://textproject.org/wp-content/uploads/papers/Hiebert-2019-Patterns-of-silent-reading-rate.pdf',
 'Brysbaert, M. (2019). How many words do we read per minute? A review and meta-analysis of reading rate. Journal of Memory and Language 109. Summary: https://www.bps.org.uk/research-digest/most-comprehensive-review-date-finds-average-persons-reading-speed-slower',
 'Bard, J. “Children’s Book Word Count by Age Group”, Write For Kids (2026): https://writeforkids.online/childrens-book-word-counts-by-age-group/',
 'Klems, B. A. “Defining Picture Books, Middle Grade, and Young Adult”, Writer’s Digest (2009): https://writersdigest.com/writing-for-kids/defining-picture-books-middle-grade-and-young-adult'];
const ageBandOf=age=>{const a=+age;if(!(a>=0))return null;return AGE_BANDS.find(b=>a>=b.lo&&a<=b.hi)||(a<2?AGE_BANDS[0]:AGE_BANDS[AGE_BANDS.length-1])};
// Reading limits for a profile (falls back to grade when no age is set: age ≈ grade + 6).
const readLimitsFor=p=>{const a=p&&p.age!=null?+p.age:(p&&p.grade!=null?+p.grade+6:8);const b=ageBandOf(a);return b?{band:b.id,label:b.label,...b.read,lexile:b.lexile,tools:b.tools}:null};
// Max play games shown from age 12 up (owner: "keep one or two, even zero").
const TEEN_PLAY_MAX=2;
// id: [type, first age, last age]
const ACT_AGE={
 // Action
 snake:['P',5,9],archery:['P',6,11],stack:['P',4,8],merge:['P',6,10],gaterunner:['P',6,10],lettercatch:['P',3,7],redlantern:['P',4,8],
 orbitlab:['P',10,18],girihbreaker:['P',8,11],familypaddle:['P',5,10],umar:['P',5,10],
 // Coding (real computing ideas)
 camel:['L',6,10],pathbuilder:['L',5,8],binarylanterns:['L',7,13],makerstudio:['L',8,13],patternturtle:['L',9,16],algorithmbazaar:['L',9,16],cipherlab:['L',10,18],
 // Geography
 packtrip:['L',6,9],treasuremap:['L',6,11],countrypuzzle:['L',6,11],ibnbattuta:['L',8,13],worldmap:['L',6,18],
 // History
 thennow:['L',4,7],hijri:['L',6,18],timeline:['L',7,18],whoami:['L',8,13],historydetective:['L',12,18],
 // Language
 letters:['L',3,8],syllablesteps:['L',3,6],memory:['P',3,8],soundblender:['L',4,7],teachfriend:['L',4,7],talkletters:['L',5,8],spelling:['L',5,11],wordhunt:['L',5,11],
 sentencebuilder:['L',6,11],wordsorter:['L',7,11],minicrossword:['P',7,11],dailyword:['P',9,11],wordroots:['L',9,18],
 // Little ones
 beepaths:['P',2,4],shadowmatch:['P',2,5],tidybaskets:['P',2,5],bigpuzzles:['P',2,5],soundgarden:['P',2,5],guidedtoybox:['P',2,5],tiny:['P',2,5],
 huntogether:['L',2,6],feedcamel:['P',3,5],whatnext:['L',3,6],datepalmpath:['P',4,6],firstletter:['L',4,6],
 // Logic (puzzles)
 sortit:['P',2,6],patterns:['P',4,8],shapebuilder:['P',4,10],rollmazes:['P',5,9],garage:['P',6,11],codebreaker:['P',6,11],hanoi:['P',7,11],
 picturegrid:['P',7,11],lanternswitch:['P',7,11],cluedetective:['P',8,11],islandbridges:['P',9,11],sudoku:['P',7,18],
 // Board and brain games (owner request, Dec 24): play type, so they stop at 11 and the 12+ limit of two play games holds
 lightecho:['P',4,10],fourrow:['P',5,11],checkers:['P',6,11],dotsboxes:['P',6,11],mancala:['P',6,11],chess:['P',7,11],reversi:['P',7,11],
 // Math
 peekcount:['L',2,5],tenframe:['L',2,7],trails:['L',4,8],beadsnakes:['L',5,8],rocket:['L',5,10],estimationjar:['L',5,10],clock:['L',5,10],
 bakery:['L',6,10],balance:['L',6,11],gardenplots:['L',7,11],tables:['L',7,11],factstudio:['L',8,11],cagesums:['P',7,11],
 datadetective:['L',8,13],balancepuzzles:['L',8,13],makenumber:['L',8,18],linerider:['L',11,18],mathpractice:['L',5,18],quizmath:['L',5,18],
 // Money
 coinjars:['L',3,6],market:['L',6,11],silkroad:['P',8,11],
 // Reading
 readmatch:['L',5,7],readexped:['L',8,11],gapreader:['L',8,14],speedladder:['L',8,18],evidencehunter:['L',11,18],
 readpractice:['L',6,18],quizreading:['L',6,18],review:['L',6,18],storycheck:['L',6,18],careers:['L',4,18],
 // Science
 sinkfloat:['L',2,6],littlelab:['L',5,9],watercycle:['L',5,10],foodchain:['L',6,11],plantlab:['L',6,11],moonwatch:['L',6,11],bodybuilder:['L',6,11],
 circuit:['L',7,13],mirrors:['L',8,14],pendulumlab:['L',10,18],buildatom:['L',11,18],balanceequation:['L',13,18],quizscience:['L',5,18],
 // World languages
 listentap:['L',2,6],languages:['L',4,18],signs:['L',4,18],wordgarden:['L',6,11],quizlang:['L',6,18],phrasebuilder:['L',8,13],
 surahdetective:['L',7,18],quranicwords:['L',8,18],loanword:['L',10,18],conversationcorner:['L',10,15],
 // Quran tab
 quizquran:['L',4,18],
 qaida:['L',5,18]};// Noorani Qaida (integration thread, Dec 23): same range as the activity; it stays hidden from children until its sign-offs
// Story levels in the Read tab (stories.js, prophets.js): which bands read which level.
// little = bands 2–4, 4–6, 6–8 · young = 8–12 · older = 12–14, 14–16, 16–18. From 12 up only 'older' is shown,
// so teens never see the first-reader versions (a parent can still change the level in the child's settings).
const STORY_LEVEL_BANDS={little:['b2','b4','b6'],young:['b8'],older:['b12','b14','b16']};
