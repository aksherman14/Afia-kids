// qa/qaida_recordings.js — writes reviews/qaida/recordings.md: every audio clip the Qaida path needs, with the exact text
// for Azure's voice (owner's choice, Dec 22 2026). Also writes qa/qaida_strings.json for qa/qaida_render_check.py.
// Optional: OUT=<path> also writes a copy of the list there.
// Run: NODE_PATH=<dir with jsdom> node qa/qaida_recordings.js
const fs=require('fs'),path=require('path');const {JSDOM}=require('jsdom');const R=path.join(__dirname,'..');const rd=f=>fs.readFileSync(path.join(R,f),'utf8');
const w=new JSDOM('<!doctype html><body></body>',{runScripts:'outside-only'}).window;
w.eval(`var ACT={};const G=(id,o)=>ACT[id]={...o};const P=()=>null,SES={};const L4=o=>o&&o.en||'';`+rd('src/content/qaida.js')+rd('src/content/qaida_words.js')+rd('src/g/qaida.js')+`;window.X={QD_LETN,QD_MUQN,QD_L,QD_LET,QD_WORDS,QD_MUQ,QD_SURAH,qdSyl,qdId,QD_DL,qdSay,QD_MAKH,QD_MUQL}`);
const {QD_LETN,QD_MUQN,QD_L,QD_LET,QD_WORDS,QD_MUQ,QD_SURAH,qdSyl,qdId,QD_DL,qdSay}=w.X;
const rows=[],seen=new Set();const add=(id,ar,how,where,tts)=>{if(seen.has(id)){const r=rows.find(x=>x[0]===id);if(!r[3].includes(where))r[3]+=', '+where;return}seen.add(id);rows.push([id,ar,how,where,tts||ar])};
QD_LET.forEach(x=>add(qdId.n(x[0]),x[0],`The letter’s name: ${x[1]}`,'Lessons 1–2',QD_LETN[x[0]]));
QD_MUQ.forEach(m=>add(qdId.m(m),m[0],`Opening letters, each read by its name (${QD_SURAH[m[1]]} ${m[1]}:${m[2]})`,'Lesson 3',[...m[0]].filter(c=>QD_MUQN[c]).map(c=>QD_MUQN[c]).join(' ')));
for(const L of QD_L){if(L.dr)for(const x of QD_DL)for(const k of L.dr)for(const [s,pat] of qdSyl[k](x[0]))add(qdId.s(s),s,`Drill syllable: “${qdSay(x[0],pat)}”`,'Lesson '+L.n);
 (QD_WORDS[L.n]||[]).forEach(q=>add(qdId.w(q),q[0],`Quran word, ${QD_SURAH[q[1]]} ${q[1]}:${q[2]} (word ${q[3]})`,'Lesson '+L.n))}
const md=`# Noorani Qaida path: audio clips needed (${rows.length} clips)

Status: **none made yet.** The app plays nothing until a clip is added; it never uses the phone's own voice.
Owner's choice (Dec 22 2026): every clip is made with **Azure's voice** (free tier only, nothing paid). Before children get the
path, the scholar (or a qualified reciter) listens to every clip and rejects any with a wrong letter, vowel, length or tajweed.

## Settings for Azure
- Locale **ar-SA**, voice **ar-SA-HamedNeural** (or ar-SA-ZariyahNeural if the owner prefers a female voice; keep one voice for all).
- Speak the text in the "say exactly" column. Use SSML \`<prosody rate="-25%">\` so a child can follow. No music or effects.
- Mono MP3, 44.1 kHz (\`audio-48khz-96kbitrate-mono-mp3\` or similar), trimmed silence, saved as \`audio/<id>.mp3\`.
- After the scholar approves a clip, add its id to \`QD_REC\` in \`src/content/qaida.js\`.

## Known risks for the scholar to listen for
- Single syllables (بَ, أَبْ, أَبَّ) and letter names are short; a computer voice may add or drop a vowel, or say the wrong letter.
- Quran words: madd length, ghunnah on نّ and مّ, qalqalah on ق ط ب ج د with sukūn, and heavy letters (خ ص ض غ ط ق ظ).
- Opening letters of surahs: the voice reads the letter names; it cannot hold the long madd of the mushaf reading.
- Whether a single Quran word is read as written or with the stopping form is a scholar decision (sign-off list, item 1).

| id (file name) | shown in the app | say exactly | what it is | used in |
|---|---|---|---|---|
${rows.map(r=>`| \`${r[0]}\` | ${r[1]} | ${r[4]} | ${r[2]} | ${r[3]} |`).join('\n')}
`;
fs.mkdirSync(path.join(R,'reviews/qaida'),{recursive:true});fs.writeFileSync(path.join(R,'reviews/qaida/recordings.md'),md);if(process.env.OUT)fs.writeFileSync(process.env.OUT,md);// every Arabic string the path shows, for qa/qaida_render_check.py
const T='\u0640',forms=[];QD_LET.forEach(([l,,j])=>{if(l==='ء'){forms.push([l,l,'iso']);return}forms.push([l,l,'iso']);if(j){forms.push([l,l+T,'init'],[l,T+l+T,'medi'])}forms.push([l,T+l,'fina'])});
const strings={letters:QD_LET.map(x=>x[0]),forms,rows:rows.map(r=>r[1]),extra:['هِۦ','هُۥ',...w.X.QD_MAKH.map(x=>x[1]),...w.X.QD_MUQL]};
fs.writeFileSync(path.join(R,'qa/qaida_strings.json'),JSON.stringify(strings,null,0));console.log('wrote',rows.length,'clips');
