// qa/qaida_recordings.js — writes reviews/qaida/recordings.md: every clip the Qaida path needs from a qualified reciter.
// Run: NODE_PATH=<dir with jsdom> node qa/qaida_recordings.js
const fs=require('fs'),path=require('path');const {JSDOM}=require('jsdom');const R=path.join(__dirname,'..');const rd=f=>fs.readFileSync(path.join(R,f),'utf8');
const w=new JSDOM('<!doctype html><body></body>',{runScripts:'outside-only'}).window;
w.eval(`var ACT={};const G=(id,o)=>ACT[id]={...o};const P=()=>null,SES={};const L4=o=>o&&o.en||'';`+rd('src/content/qaida.js')+rd('src/content/qaida_words.js')+rd('src/g/qaida.js')+`;window.X={QD_L,QD_LET,QD_WORDS,QD_MUQ,QD_SURAH,qdSyl,qdId,QD_DL,qdSay,QD_MAKH,QD_MUQL}`);
const {QD_L,QD_LET,QD_WORDS,QD_MUQ,QD_SURAH,qdSyl,qdId,QD_DL,qdSay}=w.X;
const rows=[],seen=new Set();const add=(id,ar,how,where)=>{if(seen.has(id)){const r=rows.find(x=>x[0]===id);if(!r[3].includes(where))r[3]+=', '+where;return}seen.add(id);rows.push([id,ar,how,where])};
QD_LET.forEach(x=>add(qdId.n(x[0]),x[0],`Say the letter’s name: ${x[1]}`,'Lessons 1–2'));
QD_MUQ.forEach(m=>add(qdId.m(m),m[0],`Read as in the mushaf, letter names (${QD_SURAH[m[1]]} ${m[1]}:${m[2]})`,'Lesson 3'));
for(const L of QD_L){if(L.dr)for(const x of QD_DL)for(const k of L.dr)for(const [s,pat] of qdSyl[k](x[0]))add(qdId.s(s),s,`Drill syllable: “${qdSay(x[0],pat)}”`,'Lesson '+L.n);
 (QD_WORDS[L.n]||[]).forEach(q=>add(qdId.w(q),q[0],`Quran word, ${QD_SURAH[q[1]]} ${q[1]}:${q[2]} (word ${q[3]})`,'Lesson '+L.n))}
const md=`# Noorani Qaida path: recordings needed (${rows.length} clips)

Status: **none recorded yet.** The app plays nothing until a clip is added; it never falls back to the device voice.

## For the reciter
- A qualified reciter with ijazah in **Hafs ʿan ʿĀṣim** (male or female voice, as the owner decides). No music, no effects.
- Read slowly and clearly, the way you would for a child learning the Qaida. One clip per line below.
- Single Quran words: read each word on its own, the way a Qaida teacher drills it. **To confirm with the scholar before recording:**
  whether words that end in tanween or a vowel are read as written (continuing) or with the stopping form.
- Drill syllables (بَ بِ بُ …) are Afia Kids’ own drills, not Quran text.
- File: mono MP3, 44.1 kHz, about −16 LUFS, under 3 seconds, trimmed silence, named \`<id>.mp3\`, placed in \`audio/\`.
- A signed release is needed that lets Afia Kids use and distribute the recordings offline.
- After adding files, list their ids in \`QD_REC\` in \`src/content/qaida.js\`.

| id | Arabic | how to read | used in |
|---|---|---|---|
${rows.map(r=>`| \`${r[0]}\` | ${r[1]} | ${r[2]} | ${r[3]} |`).join('\n')}
`;
fs.mkdirSync(path.join(R,'reviews/qaida'),{recursive:true});fs.writeFileSync(path.join(R,'reviews/qaida/recordings.md'),md);// every Arabic string the path shows, for qa/qaida_render_check.py
const T='\u0640',forms=[];QD_LET.forEach(([l,,j])=>{if(l==='ء'){forms.push([l,l,'iso']);return}forms.push([l,l,'iso']);if(j){forms.push([l,l+T,'init'],[l,T+l+T,'medi'])}forms.push([l,T+l,'fina'])});
const strings={letters:QD_LET.map(x=>x[0]),forms,rows:rows.map(r=>r[1]),extra:['هِۦ','هُۥ',...w.X.QD_MAKH.map(x=>x[1]),...w.X.QD_MUQL]};
fs.writeFileSync(path.join(R,'qa/qaida_strings.json'),JSON.stringify(strings,null,0));console.log('wrote',rows.length,'clips');
