// American Sign Language (ASL) content for g/signs.js ("Sign Language", World languages, ages 2–18).
// IMAGES (art-signs/, unmodified files, renamed only — see art-signs/CREDITS.txt):
//  a.svg…z.svg = Wikimedia Commons "File:Sign language A.svg" … "Z.svg" (category ASL letters), by Paul Sherman / wpclipart.com,
//   Public domain (PD-author). Bytes checked against the Commons SHA-1 list (github lanixiligan/sema docs/ATTRIBUTION.md)
//   and a second SHA-256 list (github mmongan/openchartxr asl/sources.json).
//  n1.jpg…n9.jpg = Wikimedia Commons "File:LSQ 1.jpg" … "LSQ 9.jpg" (hand-only photos of the number handshapes shared by LSQ and ASL),
//   by Danielle-Claude Belanger (Dcbelanger), Public domain.
// Signs with movement (J, Z, 10, everyday signs, phrases) are TAUGHT IN WORDS (spoken + written), never with invented drawings.
// `hs` = the letter/number handshape image used in that sign (only where the sign really uses exactly that handshape).
// Descriptions follow standard ASL citation forms (e.g. Lifeprint / ASL University). Right-handers sign with the right hand,
// left-handers with the left ("your main hand").
const SIGN_ART='art-signs/';
const SIGN_CREDIT={en:'Hand pictures: public domain, from Wikimedia Commons (ASL letters by Paul Sherman / wpclipart.com; number photos by Danielle-Claude Belanger).',
 uz:'Qoʻl rasmlari: jamoat mulki, Wikimedia Commons (ASL harflari — Paul Sherman / wpclipart.com; raqam suratlari — Danielle-Claude Belanger).',
 ru:'Рисунки рук: общественное достояние, Wikimedia Commons (буквы ASL — Paul Sherman / wpclipart.com; фото чисел — Danielle-Claude Belanger).',
 ar:'صور الأيدي: ملكية عامة، من ويكيميديا كومنز (حروف لغة الإشارة الأمريكية: Paul Sherman / wpclipart.com؛ صور الأرقام: Danielle-Claude Belanger).'};
// A–Z: d = how to make the handshape (spoken + shown). m = letter uses movement.
const SIGN_LETTERS=[
 ['A','Make a fist. Your thumb rests on the side of your pointer finger.'],
 ['B','Hold four fingers straight up, close together. Fold your thumb across your palm.'],
 ['C','Curve your fingers and thumb into the shape of a C.'],
 ['D','Point your pointer finger up. Touch your other fingertips to your thumb to make a circle.'],
 ['E','Curl your fingertips down so they rest on your thumb, tucked across your palm.'],
 ['F','Touch your pointer finger and thumb in a circle. Hold your other three fingers up and apart.'],
 ['G','Point your pointer finger and thumb to the side, side by side but not touching. Close your other fingers.'],
 ['H','Point your pointer and middle fingers to the side, together. Close your other fingers.'],
 ['I','Hold your little finger up. Close your other fingers, with your thumb across them.'],
 ['J','Make the letter I, then draw a J in the air with your little finger.',1],
 ['K','Hold your pointer finger up and your middle finger out at an angle. Put your thumb between them.'],
 ['L','Hold your pointer finger up and your thumb out to the side, like the letter L.'],
 ['M','Fold three fingers down over your thumb.'],
 ['N','Fold two fingers down over your thumb.'],
 ['O','Curve all your fingertips to touch your thumb, making an O.'],
 ['P','Make the letter K, then point it down.'],
 ['Q','Make the letter G, then point it down.'],
 ['R','Cross your middle finger over your pointer finger.'],
 ['S','Make a fist with your thumb across the front of your fingers.'],
 ['T','Make a fist with your thumb tucked between your pointer and middle fingers.'],
 ['U','Hold your pointer and middle fingers up, together.'],
 ['V','Hold your pointer and middle fingers up and apart.'],
 ['W','Hold your pointer, middle and ring fingers up and apart. Your thumb holds down your little finger.'],
 ['X','Make a fist and bend your pointer finger like a hook.'],
 ['Y','Hold your thumb and little finger out. Close the other fingers.'],
 ['Z','Draw a Z in the air with your pointer finger.',1]
].map(([l,d,m])=>({l,d,m:!!m,img:SIGN_ART+l.toLowerCase()+'.svg'}));
// numbers 1–10 (6–9: the thumb touches one finger; 10 moves)
const SIGN_NUMS=[
 [1,'one','Hold up your pointer finger.'],
 [2,'two','Hold up your pointer and middle fingers.'],
 [3,'three','Hold up your thumb, pointer and middle fingers.'],
 [4,'four','Hold up four fingers. Fold your thumb in.'],
 [5,'five','Hold up all five fingers, spread apart.'],
 [6,'six','Touch your thumb to your little finger. The other three fingers stay up.'],
 [7,'seven','Touch your thumb to your ring finger. The other fingers stay up.'],
 [8,'eight','Touch your thumb to your middle finger. The other fingers stay up.'],
 [9,'nine','Touch your thumb to your pointer finger. The other fingers stay up.'],
 [10,'ten','Make a fist with your thumb pointing up, and shake it gently side to side.']
].map(([n,w,d])=>({n,w,d,img:n<10?SIGN_ART+'n'+n+'.jpg':null}));
const SIGN_NUM_TIP='When you count from one to five, turn your palm toward yourself.';
// ages 2–5: everyday "baby signs". e = picture (ART sticker or neutral object emoji). s = "do it with me" step.
const SIGN_BABY=[
 {k:'more',w:'more',e:'➕',s:'Put the fingertips of each hand together, then tap your two hands together.'},
 {k:'eat',w:'eat',e:'🍴',s:'Put your fingertips together and tap them on your lips.'},
 {k:'milk',w:'milk',e:'🥛',s:'Make a fist, then open and squeeze it, open and squeeze.'},
 {k:'water',w:'water',e:'💧',s:'Hold up three fingers to make a W, and tap your pointer finger on your chin.',hs:'W'},
 {k:'alldone',w:'all done',e:'🏁',s:'Hold up both open hands, palms facing you, then twist them so your palms face out.',hs:'5'},
 {k:'please',w:'please',e:'💛',s:'Put your flat hand on your chest and rub it in a circle.'},
 {k:'thanks',w:'thank you',e:'🎁',s:'Touch your fingertips to your chin, then move your hand forward and down.'},
 {k:'help',w:'help',e:'✋',s:'Make a fist with your thumb up. Rest it on your other flat hand, and lift both hands up together.',hs:'A'},
 {k:'sleep',w:'sleep',e:'🛏',s:'Hold your open hand in front of your face, then pull it down as your fingers close, and close your eyes.'},
 {k:'mama',w:'mama',e:'👩',s:'Open your hand and spread your fingers. Tap your thumb on your chin.',hs:'5'},
 {k:'papa',w:'papa',e:'👨',s:'Open your hand and spread your fingers. Tap your thumb on your forehead.',hs:'5'},
 {k:'yes',w:'yes',e:'✔',s:'Make a fist and nod it up and down, like a nodding head.',hs:'S'},
 {k:'no',w:'no',e:'✖',s:'Snap your pointer and middle fingers down onto your thumb.'},
 {k:'hello',w:'hello',e:'👋',s:'Touch your flat hand to your forehead, then move it out, like a salute.',hs:'B'},
 {k:'love',w:'love',e:'❤',s:'Make two fists and cross your arms over your chest, like a hug.',hs:'S'}
];
// ages 10–18: common signs and phrases (citation forms). g = group for quizzes.
const SIGN_PHRASES=[
 {k:'hello',w:'hello',d:'Touch your flat hand to your forehead and move it out, like a salute.',hs:'B'},
 {k:'goodbye',w:'goodbye',d:'Hold up your open hand and fold your fingers down and up a few times, like waving.'},
 {k:'goodmorning',w:'good morning',d:'Good: touch your fingertips to your chin and bring the hand down into your other palm. Morning: rest your other hand in the bend of your elbow and raise your forearm, like the sun coming up.'},
 {k:'myname',w:'my name is',d:'My: put your flat hand on your chest. Name: tap two fingers of one H hand across two fingers of the other, twice. Then fingerspell your name.',hs:'H'},
 {k:'howareyou',w:'how are you',d:'How: hold both bent hands back to back, then roll them forward and up. You: point at the person.'},
 {k:'nicetomeet',w:'nice to meet you',d:'Nice: slide your flat hand across your other palm. Meet: bring two pointer fingers together. You: point at the person.'},
 {k:'please',w:'please',d:'Rub your flat hand in a circle on your chest.'},
 {k:'thankyou',w:'thank you',d:'Touch your fingertips to your chin, then move your hand forward and down.'},
 {k:'sorry',w:'sorry',d:'Make a fist and rub it in a circle on your chest.',hs:'A'},
 {k:'yes',w:'yes',d:'Make a fist and nod it up and down.',hs:'S'},
 {k:'no',w:'no',d:'Snap your pointer and middle fingers down onto your thumb.'},
 {k:'family',w:'family',d:'Make an F with both hands, touching. Move them out in a circle until your little fingers touch.',hs:'F'},
 {k:'friend',w:'friend',d:'Hook your two pointer fingers together, then switch them and hook them again.',hs:'X'},
 {k:'mother',w:'mother',d:'Open hand, fingers spread: tap your thumb on your chin.',hs:'5'},
 {k:'father',w:'father',d:'Open hand, fingers spread: tap your thumb on your forehead.',hs:'5'},
 {k:'school',w:'school',d:'Clap your flat hand down on your other flat palm two times.'},
 {k:'teacher',w:'teacher',d:'Teach: hold both hands with fingertips together near your forehead and move them forward twice. Then move both flat hands down your sides to mean person.'},
 {k:'learn',w:'learn',d:'Put your fingers on your other palm, then lift them to your forehead as they close, like putting knowledge in your head.'},
 {k:'book',w:'book',d:'Put your flat palms together, then open them like a book.'},
 {k:'happy',w:'happy',d:'Brush your flat hand up your chest in small circles.'},
 {k:'again',w:'again',d:'Bend your fingers, then swing them over and land your fingertips in your other palm.'},
 {k:'finish',w:'finish',d:'Hold up both open hands, palms facing you, then twist them so your palms face out.',hs:'5'},
 {k:'understand',w:'understand',d:'Hold a fist near your forehead, then flick your pointer finger up.'},
 {k:'where',w:'where',d:'Hold up your pointer finger and wag it side to side.',hs:'1'},
 {k:'what',w:'what',d:'Hold both open hands palms up, and shake them a little.'},
 {k:'help',w:'help',d:'Rest a thumbs-up fist on your other flat palm, and lift both up together.',hs:'A'},
 {k:'drink',w:'drink',d:'Make a C hand like holding a cup, and tip it toward your mouth.',hs:'C'},
 {k:'home',w:'home',d:'Put your fingertips together and touch them on your cheek near your mouth, then near your ear.'},
 {k:'slow',w:'slow',d:'Slide one hand slowly up the back of your other hand, from the fingers to the wrist.'},
 {k:'deaf',w:'deaf',d:'Touch your pointer finger near your ear, then near your mouth.',hs:'1'},
 {k:'sign',w:'sign',d:'Point both pointer fingers up and circle them toward you, one after the other. It means to sign, as in sign language.',hs:'1'}
];
// Deaf culture & etiquette (10–18): short notes + one check question each (a = right answer first).
const SIGN_CULTURE=[
 {t:'To get a Deaf person’s attention, wave your hand where they can see it, or gently tap their shoulder.',q:'How do you politely get a Deaf person’s attention?',a:['Wave where they can see, or tap their shoulder','Shout their name from behind','Clap loudly behind them','Throw something to them']},
 {t:'Keep eye contact while someone is signing. Looking away is like covering your ears while someone talks.',q:'What should you do while someone signs to you?',a:['Keep looking at them','Look at your phone','Turn around','Close your eyes']},
 {t:'ASL is a full language with its own grammar. It is not English on the hands.',q:'Is ASL just English made with hands?',a:['No, it has its own grammar','Yes, word for word','Yes, but faster','It has no grammar']},
 {t:'Your face is part of ASL grammar. For example, raised eyebrows can show a yes-or-no question.',q:'What can raised eyebrows show in ASL?',a:['A yes-or-no question','That you are bored','The letter E','The end of a story']},
 {t:'Sign languages are different around the world. ASL is used in the United States and much of Canada; British Sign Language is a different language.',q:'Is there one sign language for the whole world?',a:['No, countries have their own sign languages','Yes, everyone uses ASL','Yes, British Sign Language','Only in Europe']},
 {t:'Fingerspelling is used for names, places and words that have no sign of their own.',q:'When do signers usually fingerspell?',a:['For names and words without a sign','For every word','Only for numbers','Never']},
 {t:'Sign with your main hand: right-handed people use the right hand, left-handed people use the left. Keep the same hand all the time.',q:'Which hand should a left-handed person sign with?',a:['The left hand, every time','The right hand only','Switch hands each word','Both hands for every letter']},
 {t:'Many Deaf people are proud to be part of the Deaf community. Written with a capital D, Deaf means the community and its culture.',q:'What does Deaf with a capital D usually mean?',a:['The Deaf community and its culture','A spelling mistake','A loud sound','A kind of hearing aid']}
];
// fingerspelling words. 6–9: three-letter words (with a picture where a sticker exists). 10–18: longer words by tier.
const SIGN_W3=[['cat','🐱'],['dog','🐶'],['sun','☀'],['hat',''],['bed','🛏'],['cup',''],['egg','🥚'],['box','📦'],['map',''],['bus',''],['pen','✏'],['red',''],['fox','🦊'],['bag',''],['run',''],['sit',''],['big',''],['fun',''],['top',''],['jam',''],['zip',''],['web',''],['kid',''],['yes','✔']];
const SIGN_WORDS=[
 ['book','fish','milk','moon','tree','star','home','rain','cake','door','kite','ball','hand','date','blue','snow'],
 ['apple','water','happy','bread','house','green','chair','train','plant','river','smile','light','sleep','juice','lemon','horse'],
 ['school','family','garden','friend','orange','yellow','window','planet','rocket','winter','summer','pencil','button','basket','castle','turtle'],
 ['library','kitchen','rainbow','blanket','picture','teacher','morning','country','journey','lantern','balloon','dolphin','bicycle','compass','thunder','sunrise'],
 ['mountain','computer','sandwich','elephant','umbrella','question','birthday','alphabet','dinosaur','notebook','airplane','hospital','scissors','treasure','language','sunflower']
];
// spoken instructions (English, recorded clips) — every one is said with say(text,'en')
const SIGN_SAY={doit:'Do it with me!',which:'Which one is this sign?',count:'Tap each hand and count with me.',
 name:'Let’s spell your name with your hand.',nameNow:'Now find each letter of your name.',
 match:'Which letter is this sign?',num:'Which number is this sign?',this:'This one',read:'Watch the hand spell a word. Which word is it?',
 phr:'Tap each sign to hear how to make it.',review:'Time to review!',none:'Nothing to review today. Come back tomorrow!'};
