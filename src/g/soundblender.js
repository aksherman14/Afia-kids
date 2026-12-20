// ================= SOUND BLENDER (wave 2, lang-b; lead-language #4 + spec-methods M2/M8) =================
// Ages 4–7. Tap each sound tile, slide along the line to blend, then pick the picture (or the syllable you made).
// Tracks: EN synthetic phonics (7 sound groups, no songs, no brand name) · RU/UZ syllable-first (Zhukova slider: consonant runs to the vowel)
// · AR letter + haraka (ba bi bu), then voweled everyday words. Reading practice only: no Quranic text, no sacred words.
// Sounds use say(); every string below is a clip key (clipId(lang,text)) so recorded phonemes replace device voice later.
// EN words: [word, emoji, tiles (space-separated), sound group 0..6]. Groups: satpin · ckehrmd · goulfb · ai j oa ie ee or · z w ng v oo · y x ch sh th · qu ou oi ue er ar
const SB_EN=[['pin','📌','p i n',0],['pan','🍳','p a n',0],['tap','🚰','t a p',0],['tin','🥫','t i n',0],
 ['cat','🐱','c a t',1],['hat','🎩','h a t',1],['map','🗺','m a p',1],['cap','🧢','c a p',1],['net','🥅','n e t',1],['pen','🖊','p e n',1],['hen','🐔','h e n',1],['ten','🔟','t e n',1],['red','🟥','r e d',1],['tent','⛺','t e n t',1],['hand','✋','h a n d',1],
 ['dog','🐶','d o g',2],['log','🪵','l o g',2],['sun','☀','s u n',2],['bus','🚌','b u s',2],['mug','☕','m u g',2],['rug','🟫','r u g',2],['hut','🛖','h u t',2],['nut','🥜','n u t',2],['bed','🛏','b e d',2],['bag','👜','b a g',2],['pot','🍲','p o t',2],['frog','🐸','f r o g',2],['drop','💧','d r o p',2],['lamp','🪔','l a m p',2],['gift','🎁','g i f t',2],['flag','🚩','f l a g',2],['tub','🛁','t u b',2],['sock','🧦','s o ck',2],['duck','🦆','d u ck',2],['lock','🔒','l o ck',2],['clock','🕐','c l o ck',2],['rock','🪨','r o ck',2],['salt','🧂','s a l t',2],['milk','🥛','m i l k',2],['fan','🪭','f a n',2],['nest','🪺','n e s t',2],['plug','🔌','p l u g',2],['lemon','🍋','l e m o n',2],
 ['rain','🌧','r ai n',3],['train','🚆','t r ai n',3],['jug','🏺','j u g',3],['jet','✈','j e t',3],['boat','⛵','b oa t',3],['coat','🧥','c oa t',3],['soap','🧼','s oa p',3],['road','🛣','r oa d',3],['pie','🥧','p ie',3],['tie','👔','t ie',3],['bee','🐝','b ee',3],['tree','🌳','t r ee',3],['seed','🌱','s ee d',3],['fork','🍴','f or k',3],['corn','🌽','c or n',3],
 ['web','🕸','w e b',4],['van','🚐','v a n',4],['vest','🦺','v e s t',4],['ring','💍','r i ng',4],['book','📖','b oo k',4],['spoon','🥄','s p oo n',4],['boot','👢','b oo t',4],['wind','💨','w i n d',4],['string','🧵','s t r i ng',4],
 ['box','📦','b o x',5],['fox','🦊','f o x',5],['six','6️⃣','s i x',5],['fish','🐟','f i sh',5],['ship','🚢','sh i p',5],['sheep','🐑','sh ee p',5],['dish','🍽','d i sh',5],['brush','🪥','b r u sh',5],['chick','🐤','ch i ck',5],['chips','🍟','ch i p s',5],['bath','🛁','b a th',5],['three','3️⃣','th r ee',5],['yell','📣','y e ll',5],
 ['star','⭐','s t ar',6],['car','🚗','c ar',6],['jar','🫙','j ar',6],['cart','🛒','c ar t',6],['scarf','🧣','s c ar f',6],['yarn','🧶','y ar n',6],['cloud','☁','c l ou d',6],['coin','🪙','c oi n',6],['oil','🛢','oi l',6],['queen','👑','qu ee n',6],['glue','🧴','g l ue',6],['letter','✉','l e tt er',6]];
// EN sound → what the device voice says (approximate; recorded phonemes wanted — see report "Voice needed")
const SB_PH={s:'sss',a:'aah',t:'tuh',i:'ih',p:'puh',n:'nnn',c:'kuh',k:'kuh',ck:'kuh',e:'eh',h:'huh',r:'rrr',m:'mmm',d:'duh',g:'guh',o:'aw',u:'uh',l:'lll',ll:'lll',f:'fff',b:'buh',
 ai:'ay',j:'juh',oa:'oh',ie:'eye',ee:'ee',or:'or',z:'zzz',w:'wuh',ng:'ng',v:'vvv',oo:'oo',y:'yuh',x:'ks',ch:'ch',sh:'shh',th:'th',qu:'kwuh',ou:'ow',oi:'oy',ue:'oo',er:'er',ar:'ar',tt:'tuh'};
const SB_GRP=['s a t i p n','c k e h r m d','g o u l f b','ai j oa ie ee or','z w ng v oo','y x ch sh th','qu ou oi ue er ar'];
// RU / UZ words split into reading chunks (syllables; a closed syllable shows its last consonant as its own chunk, as in the primers)
const SB_RU=[['ли-са','🦊'],['ры-ба','🐟'],['ру-ка','✋'],['ро-за','🌹'],['во-да','💧'],['ва-за','🏺'],['пи-ла','🪚'],['ко-т','🐱'],['до-м','🏠'],['сы-р','🧀'],['со-к','🧃'],['но-с','👃'],['ле-в','🦁'],['мя-ч','⚽'],['ша-р','🎈'],['мё-д','🍯'],
 ['ут-ка','🦆'],['кни-га','📖'],['ли-мон','🍋'],['ба-нан','🍌'],['лож-ка','🥄'],['вил-ка','🍴'],['чаш-ка','☕'],['ёл-ка','🌲'],['звез-да','⭐'],['зон-тик','☂'],['ар-буз','🍉'],['гру-ша','🍐'],['виш-ня','🍒'],['жи-раф','🦒'],['за-яц','🐇'],['пче-ла','🐝'],['цве-ток','🌸'],['то-р-т','🎂'],['г-ри-б','🍄'],['с-ло-н','🐘'],['к-лю-ч','🔑'],['ф-ла-г','🚩'],
 ['мо-ло-ко','🥛'],['ра-ке-та','🚀'],['ма-ши-на','🚗'],['ко-ро-ва','🐄'],['со-ба-ка','🐶'],['яб-ло-ко','🍎'],['об-ла-ко','☁'],['по-да-рок','🎁'],['де-ре-во','🌳'],['ку-ри-ца','🐔'],['са-мо-лёт','✈'],['о-гу-рец','🥒'],['по-ми-дор','🍅'],['ка-ран-даш','✏'],['а-пель-син','🍊'],['ку-ку-ру-за','🌽'],['те-ле-ви-зор','📺'],['ве-ло-си-пед','🚲'],['вер-то-лёт','🚁']];
const SB_UZ=[['lo-la','🌷'],['no-n','🍞'],['no-k','🍐'],['su-t','🥛'],['tu-z','🧂'],['gu-l','🌸'],['o-t','🐴'],['i-t','🐶'],['fi-l','🐘'],['cho-y','🍵'],['tu-ya','🐫'],['a-ri','🐝'],
 ['ol-ma','🍎'],['a-sal','🍯'],['ki-tob','📖'],['qa-lam','✏'],['u-zum','🍇'],['li-mon','🍋'],['ba-nan','🍌'],['tu-xum','🥚'],['si-gir','🐄'],['to-vuq','🐔'],['oʻr-dak','🦆'],['qu-yon','🐇'],['yul-duz','⭐'],['e-shik','🚪'],['bay-roq','🚩'],['bu-lut','☁'],['qu-yosh','☀'],['mu-shuk','🐱'],['ba-liq','🐟'],['sab-zi','🥕'],['ka-lit','🔑'],['qo-shiq','🥄'],['may-mun','🐒'],['zeb-ra','🦓'],['tul-ki','🦊'],['kir-pi','🦔'],['ol-cha','🍒'],['tar-vuz','🍉'],['qo-vun','🍈'],['qay-chi','✂'],
 ['so-ya-bon','☂'],['qur-ba-qa','🐸'],['po-mi-dor','🍅'],['a-pel-sin','🍊'],['kar-tosh-ka','🥔'],['ve-lo-si-ped','🚲'],['te-le-vi-zor','📺']];
// AR voweled everyday words in reading chunks: 1 = short vowels only · 2 = with sukun · 3 = with long vowels. Native-speaker check pending.
const SB_AR=[['جَ-مَ-لٌ','🐫',1],['أَ-سَ-دٌ','🦁',1],['سَ-مَ-كٌ','🐟',1],['قَ-لَ-مٌ','✏',1],['عَ-سَ-لٌ','🍯',1],['عِ-نَ-بٌ','🍇',1],['عَ-لَ-مٌ','🚩',1],['يَ-دٌ','✋',1],['كُ-رَ-ةٌ','⚽',1],['بَ-قَ-رَ-ةٌ','🐄',1],['شَ-جَ-رَ-ةٌ','🌳',1],
 ['شَمْ-سٌ','☀',2],['كَلْ-بٌ','🐶',2],['تَمْ-رٌ','🌴',2],['خُبْ-زٌ','🍞',2],['بَيْ-تٌ','🏠',2],['نَجْ-مَ-ةٌ','⭐',2],['وَرْ-دَ-ةٌ','🌹',2],['أَرْ-نَ-بٌ','🐇',2],['مِلْ-حٌ','🧂',2],['أَنْ-فٌ','👃',2],['جُبْ-نٌ','🧀',2],['زَهْ-رَ-ةٌ','🌸',2],['نَحْ-لَ-ةٌ','🐝',2],['قِرْ-دٌ','🐒',2],['بَيْ-ضَ-ةٌ','🥚',2],['ثَعْ-لَ-بٌ','🦊',2],
 ['كِ-تَا-بٌ','📖',3],['بَا-بٌ','🚪',3],['فِي-لٌ','🐘',3],['قِ-طَا-رٌ','🚆',3],['حِ-صَا-نٌ','🐴',3],['مَوْ-زٌ','🍌',2],['دِي-كٌ','🐓',3],['زَ-رَا-فَ-ةٌ','🦒',3],['سَ-حَا-بَ-ةٌ','☁',3],['بُرْ-تُ-قَا-لٌ','🍊',3],['مِفْ-تَا-حٌ','🔑',3],['شَا-يٌ','🍵',3],['حَ-لِي-بٌ','🥛',3]];
const SB_ARL=[['ب','b'],['م','m'],['ن','n'],['ل','l'],['ر','r'],['د','d'],['ت','t'],['س','s'],['ك','k'],['ف','f'],['ج','j'],['ق','q'],['ي','y'],['و','w'],['ه','h'],['ز','z'],['ش','sh'],['ح','ḥ'],['خ','kh'],['ع','ʿ'],['غ','gh'],['ص','ṣ'],['ض','ḍ'],['ط','ṭ'],['ظ','ẓ'],['ث','th'],['ذ','dh']];
const SB_HAR=[['َ','a'],['ِ','i'],['ُ','u']];
const SB_RUC='млнрсшвзжкптбдгхфчц'.split(''),SB_RUV='аоуыи'.split('');
const SB_UZC=['n','l','m','s','t','r','b','k','d','q','sh','ch','y','z','g','p','x','f','v','j','h','gʻ'],SB_UZV=['o','a','i','u','e','oʻ'];
const sb_t=o=>L4(o);
const sb_ruC=c=>'млнрсшвзжфх'.includes(c)?c+c+c:c;
const sb_TX={
 tap:{en:'Tap each sound.',uz:'Har bir tovushni bosing.',ru:'Нажми на каждый звук.',ar:'اضغط على كل صوت.'},
 tapS:{en:'Tap each part and listen.',uz:'Har bir boʻgʻinni bosib tinglang.',ru:'Нажми на каждый слог и послушай.',ar:'اضغط على كل مقطع واستمع.'},
 slide:{en:'Now slide along the line to blend the sounds.',uz:'Endi chiziq boʻylab suring va tovushlarni qoʻshing.',ru:'Теперь проведи по линии и слей звуки вместе.',ar:'الآن مرّر على الخط لتدمج الأصوات.'},
 pick:{en:'Which picture is it?',uz:'Qaysi rasm?',ru:'Какая это картинка?',ar:'أيّ صورة هي؟'},
 pickS:{en:'Which one did you make?',uz:'Qaysi birini yasadingiz?',ru:'Какой слог получился?',ar:'أيّها صنعت؟'},
 blend:{en:'Blend for me',uz:'Men uchun qoʻsh',ru:'Слей за меня',ar:'ادمج لي'},
 s1:{en:'1 Tap the sounds',uz:'1 Tovushlarni bos',ru:'1 Нажми звуки',ar:'١ اضغط الأصوات'},s2:{en:'2 Slide to blend',uz:'2 Surib qoʻsh',ru:'2 Проведи и слей',ar:'٢ مرّر لتدمج'},s3:{en:'3 Pick the answer',uz:'3 Javobni tanla',ru:'3 Выбери ответ',ar:'٣ اختر الجواب'},hear:{en:'Hear the sounds again',uz:'Tovushlarni yana tinglash',ru:'Послушать звуки ещё раз',ar:'استمع إلى الأصوات مرة أخرى'},
 again:{en:'Not that one. Listen and try again.',uz:'Bu emas. Tinglab, yana urinib koʻring.',ru:'Не то. Послушай и попробуй ещё.',ar:'ليست هذه. استمع وحاول مرة أخرى.'},
 was:{en:'It was this one.',uz:'Mana shu edi.',ru:'Вот правильный ответ.',ar:'كانت هذه.'},
 win:{en:'You blended them all!',uz:'Hammasini qoʻshdingiz!',ru:'Ты всё прочитал!',ar:'دمجتها كلها!'},
 how:{en:'How to play: tap the tiles, slide your finger along the line, then choose.',uz:'Qanday oʻynaladi: plitkalarni bosing, barmogʻingizni chiziq boʻylab suring, keyin tanlang.',ru:'Как играть: нажми на плитки, проведи пальцем по линии и выбери ответ.',ar:'طريقة اللعب: اضغط على البطاقات، ومرّر إصبعك على الخط، ثم اختر.'},
 group:{en:'Sounds in this level:',uz:'Bu darajadagi tovushlar:',ru:'Звуки этого уровня:',ar:'أصوات هذا المستوى:'}};
const SB_TRK={en:{en:'English sounds',uz:'Ingliz tovushlari',ru:'Английские звуки',ar:'أصوات إنجليزية'},ru:{en:'Russian syllables',uz:'Rus boʻgʻinlari',ru:'Русские слоги',ar:'مقاطع روسية'},
 uz:{en:'Uzbek syllables',uz:'Oʻzbek boʻgʻinlari',ru:'Узбекские слоги',ar:'مقاطع أوزبكية'},ar:{en:'Arabic harakat',uz:'Arab harakatlari',ru:'Арабские огласовки',ar:'الحركات العربية'}};
// group of the newest sound group unlocked at this level (two groups open at level 1)
const sb_grp=lvl=>Math.min(6,1+Math.floor((Math.max(1,lvl)-1)/5));
const sb_skill=k=>k==='en'?'phonics blending':k==='ar'?'harakat reading':'syllable reading';
const sb_uzOpen=s=>/^(sh|ch|ng|gʻ|[bdfghjklmnpqrstvxyz])(oʻ|[aeiou])$/.test(s);
const sb_ruOpen=s=>/^[бвгджзйклмнпрстфхцчшщ][аеёиоуыэюя]$/.test(s);

G('soundblender',{title:'Sound Blender',subj:'Language',ages:[4,7],langs:'EN · RU · UZ · AR',
 desc:'Tap the sounds, slide to blend them into a word, then find the picture. Phonics, syllables and Arabic harakat.',
 t4:{en:'Sound Blender',uz:'Tovush qoʻshgich',ru:'Сливаем звуки',ar:'دمج الأصوات'},
 d4:{en:'Tap the sounds, slide to blend them into a word, then find the picture. Phonics, syllables and Arabic harakat.',uz:'Tovushlarni bosing, ularni soʻzga qoʻshish uchun suring va rasmni toping. Tovushlar, boʻgʻinlar va arab harakatlari.',ru:'Нажимай на звуки, проводи по линии, чтобы слить их в слово, и находи картинку. Звуки, слоги и арабские огласовки.',ar:'اضغط على الأصوات، ومرّر لتدمجها في كلمة، ثم جد الصورة. أصوات ومقاطع وحركات عربية.'},
 run(ctx){
 css('sndbcss',`.sndw{max-width:720px;margin:0 auto}.sbtabs{display:flex;gap:6px;overflow-x:auto;padding:2px 0 8px;scrollbar-width:none}.sbtabs button{flex:none;min-height:44px;padding:0 14px;border-radius:22px;border:1px solid var(--line);background:var(--card);font-weight:800;font-size:14px}.sbtabs button.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
 .sbtop{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}.sbdots{display:flex;gap:6px}.sbdots i{width:12px;height:12px;border-radius:50%;background:var(--line)}.sbdots i.f{background:var(--brass)}.sbdots i.c{outline:2px solid var(--brass);outline-offset:2px}
 .sbtiles{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin:14px 0 6px}.sndt{min-width:64px;height:72px;padding:0 14px;border-radius:16px;border:0;font-size:32px;font-weight:900;background:linear-gradient(#FFF8EA,#EBDDC4);color:#313B33;box-shadow:0 4px 0 #C2AA7E;transition:transform .1s,background .2s}.sndt:active{transform:translateY(3px)}
 .sndt.done{background:linear-gradient(#EAF3E6,#CFE3C9);box-shadow:0 4px 0 #8DB384}.sndt.lit{transform:translateY(-6px) scale(1.06);background:linear-gradient(#FFF1C9,#F2D58A)}.sndt.need{animation:sbpulse 1.4s ease-in-out infinite}.sndt.ar{font-size:40px;min-width:76px}
 @keyframes sbpulse{50%{box-shadow:0 4px 0 #C2AA7E,0 0 0 6px rgb(201 168 106/.35)}}@media(prefers-reduced-motion:reduce){.sndt.need{animation:none}}
 .sbslide{display:flex;align-items:center;gap:10px;max-width:520px;margin:10px auto}.sbslide input{flex:1;height:48px;accent-color:var(--brass);touch-action:none}.sbslide input:disabled{opacity:.45}
 .sbslide input::-webkit-slider-thumb{width:40px;height:40px}.sbslide .btn{flex:none;min-height:48px}
 .sbword{text-align:center;font-size:44px;font-weight:900;min-height:60px;letter-spacing:.02em;color:var(--pri)}.sbword.ar{font-size:54px}.sbword:empty{visibility:hidden}
 .sbopts{display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin:8px 0}.sbo{width:112px;height:112px;border-radius:20px;border:2px solid var(--line);background:var(--card);display:grid;place-items:center;font-size:56px;box-shadow:0 3px 0 var(--line);transition:transform .08s}.sbo:active{transform:translateY(2px)}
 .sbo img.pic{width:84px;height:84px;object-fit:contain}.sbo.txt{width:auto;min-width:100px;padding:0 18px;font-size:36px;font-weight:900}.sbo.txt.ar{font-size:46px}.sbo.no{border-color:var(--bad);opacity:.45}.sbo.ok{border-color:var(--ok);background:var(--okbg)}
 .sbo small{display:block;font-size:13px;color:var(--mut);font-weight:700}
 .sndpre .sndt{min-width:84px;height:84px;font-size:38px}.sndpre .sbo{width:128px;height:128px}.sbgrp{text-align:center;font-size:13px;color:var(--mut);margin:2px 0}
 .sbsteps{display:flex;justify-content:center;gap:6px;flex-wrap:wrap;list-style:none;padding:0;margin:4px 0 0}.sbsteps li{font-size:13px;font-weight:800;padding:4px 10px;border-radius:14px;background:var(--soft);color:var(--mut)}.sbsteps li.on{background:var(--pri);color:var(--onpri)}.sbsteps li.ok{background:var(--okbg);color:var(--ok)}
 @media(max-width:420px){.sndt{min-width:54px;height:64px;font-size:28px;padding:0 10px}.sbo{width:96px;height:96px}.sbo img.pic{width:72px;height:72px}.sbword{font-size:36px}}`);
 const p=ctx.p,pre=isPreReader(p),T=sb_t;
 const TRK=['en','ru','uz','ar'];
 let trk=ctx.fixed?(TRK.includes(ctx.lang)?ctx.lang:'en'):TRK.includes(p.sbTrack)?p.sbTrack:TRK.includes(ctx.lang)?ctx.lang:'en';
 let items=[],ix=0,allFirst=true,timer=null,alive=true;
 const ac=new AbortController();
 const stopAuto=()=>{if(timer){clearInterval(timer);timer=null}};
 addEventListener('llc-pause',stopAuto,{signal:ac.signal});
 const watch=setInterval(()=>{if(!document.body.contains(ctx.el)){alive=false;stopAuto();ac.abort();clearInterval(watch)}},1500);
 const draw1=(key,pool,id)=>mwDraw(p.id+':sb:'+key,pool,1,id)[0];
 const uniqPics=(pool,ans,n)=>{const seen=new Set([ans]);return shuffle(pool).filter(x=>{if(seen.has(x))return false;seen.add(x);return true}).slice(0,n)};
 // ---- item builders ----
 function enItem(t){const g=sb_grp(ctx.lvl);const newest=SB_EN.filter(w=>w[3]===g),open=SB_EN.filter(w=>w[3]<=g);
  const w=Math.random()<.55&&newest.length?draw1('en'+g,newest,x=>x[0]):draw1('enall',open,x=>x[0]);const segs=w[2].split(' ');
  return {lang:'en',segs,snd:segs.map(s=>SB_PH[s]||s),word:w[0],sayW:w[0],ans:w[1],opts:shuffle([w[1],...uniqPics(SB_EN.map(x=>x[1]),w[1],3)]),kind:'pic'}}
 function cvItem(lg,t){const lv=ctx.lvl||1;let c,v,segs,syl,opts;
  if(lg==='ar'){const L=SB_ARL.slice(0,Math.min(SB_ARL.length,4+lv*3));const l=draw1('arl'+L.length,L,x=>x[0]);const h=pick(SB_HAR);syl=l[0]+h[0];
   return {lang:'ar',segs:[l[0],'◌'+h[0]],snd:[l[0]+'ْ',syl],word:syl,sayW:syl,ans:syl,opts:shuffle(SB_HAR.map(x=>l[0]+x[0])),kind:'txt',tl:Object.fromEntries(SB_HAR.map(x=>[l[0]+x[0],l[1]+x[1]]))}}
  const C=lg==='ru'?SB_RUC.slice(0,Math.min(SB_RUC.length,3+lv)):SB_UZC.slice(0,Math.min(SB_UZC.length,3+lv)),V=lg==='ru'?SB_RUV:SB_UZV;
  const okRU=(c,v)=>!(v==='ы'&&'жшчщцкгх'.includes(c));
  do{c=pick(C);v=pick(V)}while(lg==='ru'&&!okRU(c,v));syl=c+v;
  const alt=new Set([syl]);let g=0;while(alt.size<3&&g++<40){const v2=pick(V),c2=Math.random()<.5?c:pick(C);if(lg==='ru'&&!okRU(c2,v2))continue;alt.add(c2+v2)}
  return {lang:lg,segs:[c,v],snd:[lg==='ru'?sb_ruC(c):c,v],word:syl,sayW:syl,ans:syl,opts:shuffle([...alt]),kind:'txt'}}
 function wordItem(lg,t){const src=lg==='ru'?SB_RU:lg==='uz'?SB_UZ:SB_AR;
  const lvOf=w=>lg==='ar'?w[2]:(()=>{const s=w[0].split('-');return s.length>=3?3:s.every(x=>lg==='ru'?sb_ruOpen(x):sb_uzOpen(x))?1:2})();
  const maxLv=t<=1?1:t===2?2:3;let pool=src.filter(w=>lvOf(w)<=maxLv);if(pool.length<6)pool=src.filter(w=>lvOf(w)<=2);
  const newest=pool.filter(w=>lvOf(w)===maxLv);const w=Math.random()<.5&&newest.length?draw1(lg+'n'+maxLv,newest,x=>x[0]):draw1(lg+'a'+maxLv,pool,x=>x[0]);
  const segs=w[0].split('-'),word=segs.join('');
  return {lang:lg,segs,snd:segs.map(s=>lg==='ru'&&s.length===1?sb_ruC(s):s),word,sayW:word,ans:w[1],opts:shuffle([w[1],...uniqPics(src.map(x=>x[1]),w[1],3)]),kind:'pic'}}
 function mkItems(){const t=tier(ctx,4),n=t<=1?3:4;
  return Array.from({length:n},(_,i)=>{if(trk==='en')return enItem(t);
   // t0: consonant+vowel slider only; t1: mostly words with one slider warm-up; t2–3: words
   if(t===0)return cvItem(trk,t);if(t===1&&i===0)return cvItem(trk,t);return wordItem(trk,t)})}
 // ---- render ----
 let it,ph,tapped,tries,lit=-1,blended=false,said=-1;
 function round(){if(!alive)return;items=mkItems();ix=0;allFirst=true;start()}
 function start(){it=items[ix];ph=0;tapped=new Set;tries=0;lit=-1;blended=false;said=-1;
  if(tier(ctx,4)>=2&&!pre)ph=1;draw();say(ph===0?T(trk==='en'?sb_TX.tap:sb_TX.tapS):T(sb_TX.slide),curLang())}/*owner fix: spoken for every age*/
 function draw(){if(!alive||!ctx.el.isConnected)return;const rtl=it.lang==='ar',la=rtl?' dir="rtl" lang="ar"':` lang="${it.lang}"`;
  const instr=ph===0?T(trk==='en'?sb_TX.tap:sb_TX.tapS):ph===1?T(sb_TX.slide):T(it.kind==='pic'?sb_TX.pick:sb_TX.pickS);
  const g=trk==='en'?sb_grp(ctx.lvl):-1;
  ctx.el.innerHTML=`<div class="sndw ${pre?'sndpre':''}">
  <div class="sbtabs" role="tablist">${TRK.map(k=>`<button role="tab" data-trk="${k}" class="${k===trk?'on':''}" aria-selected="${k===trk}">${esc(T(SB_TRK[k]))}</button>`).join('')}</div>
  <div class="sbtop"><p class="prompt" style="margin:4px 0"${langAttr()}>${esc(instr)}</p><span class="sbdots" aria-label="${ix+1}/${items.length}">${items.map((_,i)=>`<i class="${i<ix?'f':i===ix?'c':''}"></i>`).join('')}</span></div>
  ${pre?'':`<ol class="sbsteps"${langAttr()}>${[sb_TX.s1,sb_TX.s2,sb_TX.s3].map((x,i)=>`<li class="${i===ph?'on':i<ph?'ok':''}">${esc(T(x))}</li>`).join('')}</ol>`}
  <div class="sbtiles"${rtl?' dir="rtl"':''}>${it.segs.map((s,i)=>`<button class="sndt ${rtl?'ar':''} ${tapped.has(i)?'done':''} ${lit===i?'lit':''} ${ph===0&&!tapped.has(i)?'need':''}" data-s="${i}"${la}>${esc(s)}</button>`).join('')}</div>
  <div class="sbslide"${rtl?' dir="rtl"':''}><input type="range" min="0" max="1000" value="${blended?1000:0}" id="sbr" aria-label="${esc(T(sb_TX.blend))}" ${ph===1?'':'disabled'}${rtl?' dir="rtl"':''}><button class="btn sm" id="sbb" ${ph===1?'':'disabled'}>${esc(T(sb_TX.blend))}</button></div>
  <div class="sbword ${rtl?'ar':''}"${la}>${blended?esc(it.word):''}</div>
  ${ph===2?`<div class="sbopts">${it.opts.map((o,i)=>`<button class="sbo ${it.kind==='txt'?'txt':''} ${it.kind==='txt'&&rtl?'ar':''}" data-o="${i}"${it.kind==='txt'?la:''} aria-label="${i+1}">${it.kind==='pic'?pic(o):esc(o)}</button>`).join('')}</div>
   <div class="row" style="justify-content:center"><button class="btn" id="sbrep"${langAttr()}>${esc(T(sb_TX.hear))}</button></div>`:''}
  <div class="fb" id="sbfb"></div></div>`;
  bind()}
 const sayTile=i=>{say(it.snd[i],it.lang)};
 function bind(){const el=ctx.el;
  $$('[data-trk]',el).forEach(b=>b.onclick=()=>{if(b.dataset.trk===trk)return;trk=b.dataset.trk;p.sbTrack=trk;save();stopAuto();sfx('tap');round()});
  $$('.sndt',el).forEach(b=>b.onclick=()=>{const i=+b.dataset.s;sfx('tap');sayTile(i);tapped.add(i);lit=i;
   if(ph===0&&tapped.size===it.segs.length){ph=1;setTimeout(()=>{if(ph===1&&alive){lit=-1;draw();say(T(sb_TX.slide),curLang())}},700)}draw()});
  const r=$('#sbr',el),bb=$('#sbb',el);
  if(r&&ph===1){const n=it.segs.length;
   const onv=()=>{const v=+r.value;const k=Math.min(n-1,Math.floor(v/1000*n));if(k!==said){said=k;sayTile(k)}$$('.sndt',el).forEach((t,j)=>t.classList.toggle('lit',j===k));if(v>=970)finish()};
   r.addEventListener('input',onv);r.addEventListener('change',()=>{if(!blended&&+r.value<970){r.value=0;said=-1;$$('.sndt',el).forEach(t=>t.classList.remove('lit'))}})}
  if(bb&&ph===1)bb.onclick=()=>{stopAuto();let v=0;const n=it.segs.length;said=-1;timer=setInterval(()=>{if(!alive||!r.isConnected)return stopAuto();v=Math.min(1000,v+Math.ceil(1000/n/3));r.value=v;r.dispatchEvent(new Event('input'));if(v>=1000)stopAuto()},260)};
  const rp=$('#sbrep',el);if(rp)rp.onclick=replaySegs;
  $$('.sbo',el).forEach(b=>b.onclick=()=>choose(+b.dataset.o,b))}
 function finish(){if(blended)return;blended=true;stopAuto();ph=2;lit=-1;sfx('whoosh');
  setTimeout(()=>{if(!alive)return;draw();say(T(it.kind==='pic'?sb_TX.pick:sb_TX.pickS),curLang())},350)}
 // replay the separate sounds (not the blended word) so the child still has to blend
 function replaySegs(){let k=0;const go=()=>{if(!alive||k>=it.snd.length)return;say(it.snd[k],it.lang);k++;setTimeout(go,750)};go()}
 // name of a picture / syllable option in the track's language (spoken on tap)
 const optName=o=>{if(it.kind!=='pic')return o;const src=it.lang==='en'?SB_EN:it.lang==='ru'?SB_RU:it.lang==='uz'?SB_UZ:SB_AR;const w=src.find(x=>x[1]===o);return w?w[0].split('-').join(''):''};
 function choose(i,b){if(ctx.busy||b.classList.contains('no'))return;const o=it.opts[i],ok=o===it.ans,fb=$('#sbfb',ctx.el);if(ok)say(it.sayW,it.lang);
  if(ok){sfx('good');b.classList.add('ok');$$('.sbo',ctx.el).forEach(x=>x.disabled=true);if(it.tl)fb.innerHTML=`<span class="ok">${esc(it.word)} = ${esc(it.tl[it.word])}</span>`;
   if(tries)allFirst=false;
   setTimeout(()=>{if(!alive)return;ix++;if(ix<items.length)return start();ctx.win(T(sb_TX.win),allFirst,round,sb_skill(trk))},900);return}
  tries++;allFirst=false;b.classList.add('no');if(!pre&&!ctx.gentle)sfx('bad');fb.className='fb bad';
  if(!pre&&tries>=2){const k=it.opts.indexOf(it.ans);const rb=$(`.sbo[data-o="${k}"]`,ctx.el);rb&&rb.classList.add('ok');fb.textContent=T(sb_TX.was);say(it.sayW,it.lang);$$('.sbo',ctx.el).forEach(x=>x.disabled=true);
   setTimeout(()=>{if(!alive)return;ix++;if(ix<items.length)return start();ctx.win(T(sb_TX.win),false,round,sb_skill(trk))},1800);return}
  fb.textContent=T(sb_TX.again);setTimeout(replaySegs,600)}
 round();
}});
