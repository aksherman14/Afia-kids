// content/ladder.js — READING LADDER: two letters → three → four → five → longer → short sentences → longer sentences (EN · UZ · RU · AR).
// Owner request (Dec 25 2026): "alphabet first then 2 letter reading etc". Words with pictures come from the word bank (vocab.js), sorted by how
// many letters they have; the two-letter words that have no picture are listed here. Uzbek oʻ, gʻ, sh, ch and ng count as one letter.
const LAD_TWO={en:['up','go','no','on','in','is','it','we','me','my'],uz:['bu','ha','un','oq','oʻt'],ru:['да','он','мы','ты','на','ус','ум'],ar:['أَخ','مِنْ','فِي','هُوَ','لَا','هَلْ']};
// Arabic sentences with vowel marks for beginner readers (same sentences as Sentence Builder, found by the English line)
const LAD_AR={'The cat drinks milk.':'القِطَّةُ تَشْرَبُ الحَلِيبَ.','Mother reads a book.':'أُمِّي تَقْرَأُ كِتَابًا.','The cow eats grass.':'البَقَرَةُ تَأْكُلُ العُشْبَ.','The dog runs fast.':'الكَلْبُ يَجْرِي بِسُرْعَةٍ.','Father drinks tea.':'أَبِي يَشْرَبُ الشَّايَ.',
 'The bird flies high.':'الطَّائِرُ يَطِيرُ عَالِيًا.','The fish swims slowly.':'السَّمَكَةُ تَسْبَحُ بِبُطْءٍ.','Bees make honey.':'النَّحْلُ يَصْنَعُ العَسَلَ.','I eat an apple.':'أَنَا آكُلُ تُفَّاحَةً.','This balloon is red.':'هَذَا البَالُونُ أَحْمَرُ.',
 'This tree is tall.':'هَذِهِ الشَّجَرَةُ طَوِيلَةٌ.','This house is big.':'هَذَا البَيْتُ كَبِيرٌ.','The camel carries water.':'الجَمَلُ يَحْمِلُ المَاءَ.','The lion is strong.':'الأَسَدُ قَوِيٌّ.','This elephant is big.':'هَذَا الفِيلُ كَبِيرٌ.',
 'The cat sleeps on the bed.':'القِطَّةُ تَنَامُ عَلَى السَّرِيرِ.','The camel walks in the desert.':'الجَمَلُ يَمْشِي فِي الصَّحْرَاءِ.','My sister eats a red apple.':'أُخْتِي تَأْكُلُ تُفَّاحَةً حَمْرَاءَ.','The horse runs in the field.':'الحِصَانُ يَجْرِي فِي الحَقْلِ.',
 'The fox lives in the forest.':'الثَّعْلَبُ يَعِيشُ فِي الغَابَةِ.','Stars shine at night.':'النُّجُومُ تَلْمَعُ فِي اللَّيْلِ.','I drink milk every morning.':'أَنَا أَشْرَبُ الحَلِيبَ كُلَّ صَبَاحٍ.','The bear sleeps in winter.':'الدُّبُّ يَنَامُ فِي الشِّتَاءِ.','Birds sit in the tree.':'الطُّيُورُ تَجْلِسُ عَلَى الشَّجَرَةِ.','Honey is sweet and healthy.':'العَسَلُ حُلْوٌ وَمُفِيدٌ.'};
const LAD_T={n:k=>({en:`${k}-letter words`,uz:`${k} harfli soʻzlar`,ru:`Слова из ${k} букв`,ar:`كلمات من ${k} أحرف`}),
 2:{en:'2-letter words',uz:'2 harfli soʻzlar',ru:'Слова из 2 букв',ar:'كلمات من حرفين'},6:{en:'Longer words',uz:'Uzunroq soʻzlar',ru:'Слова подлиннее',ar:'كلمات أطول'},s1:{en:'Short sentences',uz:'Qisqa gaplar',ru:'Короткие предложения',ar:'جمل قصيرة'},s2:{en:'Longer sentences',uz:'Uzunroq gaplar',ru:'Предложения подлиннее',ar:'جمل أطول'}};
// Arabic has few picture words with six letters or more, so they share the five-letter step
const ladTitle=(l,n)=>l==='ar'&&n===5?{en:'5 letters or more',uz:'5 va undan koʻp harf',ru:'5 букв и больше',ar:'خمسة أحرف أو أكثر'}:LAD_T[n]||LAD_T.n(n);
// letters of a word, with Uzbek letter pairs together and Arabic without its marks
const ladToks=(w,l)=>l==='uz'?w.match(/oʻ|gʻ|sh|ch|ng|[^ʼ]/gi)||[]:[...(l==='ar'?w.replace(/[ً-ْٰ]/g,''):w)];
// the words of one rung: [{w shown, s spoken, k key, pic}]
function ladWords(l,n){const seen=new Set(),out=[];const put=x=>{const t=x.s.toLowerCase();if(!seen.has(t)){seen.add(t);out.push(x)}};
 vocabPick({pic:true}).forEach(v=>{const w=v[l];if(!w||/[\s\-’']/.test(w)||l!=='uz'&&/[A-ZА-Я]/.test(w))return;const c=ladToks(w,l).length;if(l==='ar'&&n>=5?n===5&&c>=5:n>=6?c>=6&&c<=11:c===n)put({w:vocabShow(v,l),s:w,k:v.en,p:v})});
 if(n===2)(LAD_TWO[l]||[]).forEach(w=>put({w,s:w,k:null,p:null}));return out}
// the sentences of one rung: one sentence for each picture
function ladSents(l,step){const seen=new Set(),out=[];SENTENCEBUILDER_S.forEach(r=>{if(r[5]!==step||seen.has(r[0])||!ART[r[0].replace(/\uFE0F/g,'')])return;const w=l==='ar'?LAD_AR[r[1]]:r[{en:1,uz:2,ru:3}[l]];if(!w)return;seen.add(r[0]);out.push({w,s:w,e:r[0]})});return out}
// never offered together: a general word beside a special one, or two sentences that could fit one picture
const LAD_NOT=[['bird','duck','rooster','falcon','turkey','hen','chick'],['flower','rose'],['book','books'],['family','mama','papa'],['💧','🐫'],['📚','👩','📖'],['🍵','👴','👵','👨']];
const ladClash=(x,y)=>{const a=x.k||x.e,b=y.k||y.e;return LAD_NOT.some(g=>g.includes(a)&&g.includes(b))};
const LAD_RUNGS=[[2,'w'],[3,'w'],[4,'w'],[5,'w'],[6,'w'],['s1','s',0],['s2','s',1]];
// every word and sentence the ladder can speak (recording list, qa/test_order.js)
function ladLines(){const o=[];['en','uz','ru','ar'].forEach(l=>LAD_RUNGS.forEach(([n,k,st])=>(k==='w'?ladWords(l,n):ladSents(l,st)).forEach(x=>o.push([l,x.s]))));return o}
