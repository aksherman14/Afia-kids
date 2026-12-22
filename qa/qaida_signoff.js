// qa/qaida_signoff.js — writes reviews/qaida/scholar-signoff.md: every rule, example and word in the Qaida path for the
// scholar and the qualified reciter to sign off. Run: NODE_PATH=<dir with jsdom> node qa/qaida_signoff.js
const fs=require('fs'),path=require('path');const {JSDOM}=require('jsdom');const R=path.join(__dirname,'..');const rd=f=>fs.readFileSync(path.join(R,f),'utf8');
const w=new JSDOM('<!doctype html><body></body>',{runScripts:'outside-only'}).window;
w.eval(`var ACT={};const G=(id,o)=>ACT[id]={...o};const P=()=>null,SES={};const L4=o=>o&&o.en||'';`+rd('src/content/qaida.js')+rd('src/content/qaida_words.js')+rd('src/g/qaida.js')+`;window.X={QD_L,QD_LET,QD_WORDS,QD_MUQ,QD_SURAH,QD_MAKH,QD_MAKH_N,QD_MAKH_D}`);
const X=w.X;let n=0;const box=()=>`☐ ${++n}.`;let md=`# Noorani Qaida path: scholar and reciter sign-off list

Afia Kids, Arabic room. Status: **everything below is pending.** Children cannot open the path until the scholar has signed off the
lessons and someone qualified has approved every audio clip (\`QD_REVIEW\` in \`src/content/qaida.js\`). Tick each item, or write the correction next to it.

Method: the lesson order of the Noorani Qaida (Shaykh Noor Muhammad Haqqani), as in the owner’s copy (Noorani Publishing,
Arabic-English, Uthmani script). All explanations below are Afia Kids’ own wording. Quran words come from Juz ʿAmma, in the
Tanzil Uthmani text, each checked letter by letter against the King Fahd Complex text (QuranEnc). They are shown for
reading only; no quiz or game is made from Quran text. Quizzes use Afia Kids’ own letter drills (بَ بِ بُ …).

## A. Decisions for the scholar
${box()} Single Quran words are read on their own in the recordings. Read them as written (continuing, with tanween and final vowels), or with the stopping form?
${box()} Owner’s choice (Dec 22): a letter shown on its own (letter chart, joined-letter table, quizzes) uses Yā with dots (ي). Quran words keep the Mushaf’s own spelling, where final Yā is often without dots (ى), and lessons 1–2 say so in a short note. Please confirm.
${box()} Tanween is shown in the plain form (ـٌ ـٍ ـً) on single words, not the staggered form the mushaf uses before certain letters. Acceptable for single words?
${box()} Lesson titles follow the standard Noorani Qaida order (17 lessons) plus lesson 18, “Where letters come from (makhārij)”. The owner’s edition has 18 lessons; please confirm lesson 18, or name the lesson it should be.
${box()} The Arabic, Uzbek and Russian wording of each rule (below in English) is a translation by Afia Kids. Please check the Arabic; a native speaker checks Uzbek and Russian.

## B. Rules, one per lesson
`;
for(const L of X.QD_L)md+=`${box()} **Lesson ${L.n}: ${L.t.en}** (${L.t.ar}). ${L.d.en}\n`;
md+=`\n## C. Letter names (lesson 1)\n${box()} ${X.QD_LET.map(x=>`${x[0]} ${x[1]}`).join(' · ')}\n\n## D. Where letters come from (lesson 18)\n`;
for(const [id,ls] of X.QD_MAKH)md+=`${box()} **${X.QD_MAKH_N[id].en}**: ${ls}. ${X.QD_MAKH_D[id].en}\n`;
md+=`\n## E. Opening letters of surahs (lesson 3)\n${box()} ${X.QD_MUQ.map(m=>`${m[0]} (${m[1]}:${m[2]})`).join(' · ')}\n\n## F. Quran practice words (${Object.values(X.QD_WORDS).flat().length})\n`;
for(const [L,ws] of Object.entries(X.QD_WORDS))md+=`${box()} **Lesson ${L}** (${X.QD_L[L-1].t.en}): ${ws.map(q=>`${q[0]} (${X.QD_SURAH[q[1]]} ${q[1]}:${q[2]})`).join(' · ')}\n`;
md+=`\n## G. Recordings\n${box()} The audio is made with Azure's voice (owner's choice). The scholar, or a qualified reciter, listens to every clip in \`reviews/qaida/recordings.md\` and approves or rejects it before it is added.\n\nSigned (scholar): ____________________  Date: ________\n\nAudio approved by: ____________________  Date: ________\n`;
fs.writeFileSync(path.join(R,'reviews/qaida/scholar-signoff.md'),md);console.log('items',n);
