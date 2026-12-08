// World languages content for g/languages.js ("Language Explorer"). 10 languages: script units, ~46 words, 17 phrases.
// Every string spoken in the game is recorded with a native Azure voice (voice/clips-wl.json → voice/gen_wl.py).
// Letter lines: glyph | spoken text (letter name in its own script) | romanised name | example word | sticker emoji ('' = none) | English meaning
// Stickers: only emojis that exist in ART (core.js). No people faces, animals only with closed-eye stickers, no pigs.
const WL_LANGS=[
 {id:'en',self:'English',en:'English',dir:'ltr',type:'latin'},
 {id:'ar',self:'العربية',en:'Arabic',dir:'rtl',type:'abjad'},
 {id:'uz',self:'Oʻzbekcha',en:'Uzbek',dir:'ltr',type:'latin'},
 {id:'ru',self:'Русский',en:'Russian',dir:'ltr',type:'cyr'},
 {id:'es',self:'Español',en:'Spanish',dir:'ltr',type:'latin'},
 {id:'fr',self:'Français',en:'French',dir:'ltr',type:'latin'},
 {id:'tr',self:'Türkçe',en:'Turkish',dir:'ltr',type:'latin'},
 {id:'ur',self:'اردو',en:'Urdu',dir:'rtl',type:'abjad'},
 {id:'zh',self:'中文',en:'Chinese',dir:'ltr',type:'han'},
 {id:'hi',self:'हिन्दी',en:'Hindi',dir:'ltr',type:'deva'}];
const WL_SELF4={en:{en:'English',uz:'Ingliz tili',ru:'Английский',ar:'الإنجليزية'},ar:{en:'Arabic',uz:'Arab tili',ru:'Арабский',ar:'العربية'},uz:{en:'Uzbek',uz:'Oʻzbek tili',ru:'Узбекский',ar:'الأوزبكية'},ru:{en:'Russian',uz:'Rus tili',ru:'Русский',ar:'الروسية'},es:{en:'Spanish',uz:'Ispan tili',ru:'Испанский',ar:'الإسبانية'},fr:{en:'French',uz:'Fransuz tili',ru:'Французский',ar:'الفرنسية'},tr:{en:'Turkish',uz:'Turk tili',ru:'Турецкий',ar:'التركية'},ur:{en:'Urdu',uz:'Urdu tili',ru:'Урду',ar:'الأردية'},zh:{en:'Chinese',uz:'Xitoy tili',ru:'Китайский',ar:'الصينية'},hi:{en:'Hindi',uz:'Hind tili',ru:'Хинди',ar:'الهندية'}};

const WL_LET={
en:`A|A|ay|apple|🍎|apple
B|B|bee|ball|⚽|ball
C|C|see|cat|🐱|cat
D|D|dee|door|🚪|door
E|E|ee|egg|🥚|egg
F|F|ef|fish|🐟|fish
G|G|gee|grapes|🍇|grapes
H|H|aitch|house|🏠|house
I|I|eye|ice cream|🍦|ice cream
J|J|jay|juice|🧃|juice
K|K|kay|kite|🪁|kite
L|L|el|lemon|🍋|lemon
M|M|em|milk|🥛|milk
N|N|en|nose|👃|nose
O|O|oh|orange|🍊|orange
P|P|pee|pencil|✏|pencil
Q|Q|cue|quilt||quilt
R|R|ar|rabbit|🐇|rabbit
S|S|ess|sun|☀|sun
T|T|tee|tree|🌳|tree
U|U|you|umbrella|☂|umbrella
V|V|vee|van|🚐|van
W|W|double-u|watermelon|🍉|watermelon
X|X|ex|box|📦|box
Y|Y|why|yo-yo|🪀|yo-yo
Z|Z|zee|zebra|🦓|zebra`,
ar:`ا|أَلِف|alif|أرنب|🐇|rabbit
ب|باء|bāʼ|بيت|🏠|house
ت|تاء|tāʼ|تفاحة|🍎|apple
ث|ثاء|thāʼ|ثعلب|🦊|fox
ج|جيم|jīm|جمل|🐫|camel
ح|حاء|ḥāʼ|حصان|🐴|horse
خ|خاء|khāʼ|خبز|🍞|bread
د|دال|dāl|دُبّ|🐻|bear
ذ|ذال|dhāl|ذئب|🐺|wolf
ر|راء|rāʼ|رسالة|✉|letter
ز|زاي|zāy|زرافة|🦒|giraffe
س|سين|sīn|سمكة|🐟|fish
ش|شين|shīn|شمس|☀|sun
ص|صاد|ṣād|صندوق|📦|box
ض|ضاد|ḍād|ضفدع|🐸|frog
ط|طاء|ṭāʼ|طائرة|✈|plane
ظ|ظاء|ẓāʼ|ظبي|🦌|gazelle
ع|عين|ʿayn|عنب|🍇|grapes
غ|غين|ghayn|غيمة|☁|cloud
ف|فاء|fāʼ|فيل|🐘|elephant
ق|قاف|qāf|قلم|✏|pencil
ك|كاف|kāf|كتاب|📖|book
ل|لام|lām|ليمون|🍋|lemon
م|ميم|mīm|موز|🍌|bananas
ن|نون|nūn|نحلة|🐝|bee
ه|هاء|hāʼ|هدية|🎁|gift
و|واو|wāw|وردة|🌹|rose
ي|ياء|yāʼ|يَد|✋|hand`,
uz:`A|a|a|asal|🍯|honey
B|be|be|baliq|🐟|fish
D|de|de|daraxt|🌳|tree
E|e|e|eshik|🚪|door
F|ef|ef|fil|🐘|elephant
G|ge|ge|gul|🌸|flower
H|ha|ha|hilol|🌙|crescent moon
I|i|i|it|🐶|dog
J|je|je|jirafa|🦒|giraffe
K|ka|ka|kitob|📖|book
L|el|el|limon|🍋|lemon
M|em|em|mushuk|🐱|cat
N|en|en|non|🍞|bread
O|o|o|olma|🍎|apple
P|pe|pe|poyezd|🚆|train
Q|qe|qe|qalam|✏|pencil
R|er|er|rasm|🖼|picture
S|es|es|sut|🥛|milk
T|te|te|tuya|🐫|camel
U|u|u|uy|🏠|house
V|ve|ve|varrak|🪁|kite
X|xe|xe|xurmo|🌴|dates
Y|ye|ye|yulduz|⭐|star
Z|ze|ze|zebra|🦓|zebra
Oʻ|oʻ|oʻ|oʻrdak|🦆|duck
Gʻ|gʻe|gʻe|gʻisht|🧱|brick
Sh|she|she|sher|🦁|lion
Ch|che|che|choy|🍵|tea
Ng|nge|nge|tong|🌅|dawn`,
ru:`А|а|a|арбуз|🍉|watermelon
Б|бэ|be|банан|🍌|banana
В|вэ|ve|виноград|🍇|grapes
Г|гэ|ge|гриб|🍄|mushroom
Д|дэ|de|дом|🏠|house
Е|е|ye|ель|🌲|fir tree
Ё|ё|yo|ёж|🦔|hedgehog
Ж|жэ|zhe|жираф|🦒|giraffe
З|зэ|ze|зебра|🦓|zebra
И|и|i|индюк|🦃|turkey
Й|и краткое|i kratkoye|йо-йо|🪀|yo-yo
К|ка|ka|кот|🐱|cat
Л|эль|el|лимон|🍋|lemon
М|эм|em|молоко|🥛|milk
Н|эн|en|нос|👃|nose
О|о|o|облако|☁|cloud
П|пэ|pe|подарок|🎁|gift
Р|эр|er|рыба|🐟|fish
С|эс|es|солнце|☀|sun
Т|тэ|te|торт|🎂|cake
У|у|u|утка|🦆|duck
Ф|эф|ef|флаг|🚩|flag
Х|ха|kha|хлеб|🍞|bread
Ц|цэ|tse|цветок|🌸|flower
Ч|че|che|чай|🍵|tea
Ш|ша|sha|шар|🎈|balloon
Щ|ща|shcha|щенок|🐶|puppy
Ъ|твёрдый знак|tvyordy znak|подъезд||entrance
Ы|ы|y|сыр|🧀|cheese
Ь|мягкий знак|myagky znak|соль|🧂|salt
Э|э|e (eh)|эскимо|🍦|ice cream
Ю|ю|yu|юбка||skirt
Я|я|ya|яблоко|🍎|apple`,
es:`A|a|a|abeja|🐝|bee
B|be|be|banana|🍌|banana
C|ce|ce|casa|🏠|house
D|de|de|dátiles|🌴|dates
E|e|e|elefante|🐘|elephant
F|efe|efe|flor|🌸|flower
G|ge|ge|gato|🐱|cat
H|hache|hache|huevo|🥚|egg
I|i|i|isla||island
J|jota|jota|jirafa|🦒|giraffe
K|ka|ka|kiwi||kiwi
L|ele|ele|limón|🍋|lemon
M|eme|eme|manzana|🍎|apple
N|ene|ene|naranja|🍊|orange
Ñ|eñe|eñe|ñu||gnu
O|o|o|oveja|🐑|sheep
P|pe|pe|pez|🐟|fish
Q|cu|cu|queso|🧀|cheese
R|erre|erre|rosa|🌹|rose
S|ese|ese|sol|☀|sun
T|te|te|tren|🚆|train
U|u|u|uvas|🍇|grapes
V|uve|uve|vaca|🐄|cow
W|uve doble|uve doble|wifi||wi-fi
X|equis|equis|taxi||taxi
Y|ye|ye|yoyó|🪀|yo-yo
Z|zeta|zeta|zorro|🦊|fox`,
fr:`A|a|a|abeille|🐝|bee
B|bé|bé|banane|🍌|banana
C|cé|cé|cadeau|🎁|gift
D|dé|dé|dattes|🌴|dates
E|e|e|éléphant|🐘|elephant
F|effe|effe|fleur|🌸|flower
G|gé|gé|gâteau|🎂|cake
H|hache|hache|hérisson|🦔|hedgehog
I|i|i|image|🖼|picture
J|ji|ji|jus|🧃|juice
K|ka|ka|kiwi||kiwi
L|elle|elle|lion|🦁|lion
M|emme|emme|maison|🏠|house
N|enne|enne|nez|👃|nose
O|o|o|orange|🍊|orange
P|pé|pé|pomme|🍎|apple
Q|ku|ku|quatre||four
R|erre|erre|renard|🦊|fox
S|esse|esse|soleil|☀|sun
T|té|té|train|🚆|train
U|u|u|usine||factory
V|vé|vé|vache|🐄|cow
W|double vé|double vé|wagon||wagon
X|ixe|ixe|taxi||taxi
Y|i grec|i grec|yaourt||yogurt
Z|zède|zède|zèbre|🦓|zebra`,
tr:`A|a|a|arı|🐝|bee
B|be|be|balık|🐟|fish
C|ce|ce|civciv|🐤|chick
Ç|çe|çe|çiçek|🌸|flower
D|de|de|deve|🐫|camel
E|e|e|elma|🍎|apple
F|fe|fe|fil|🐘|elephant
G|ge|ge|güneş|☀|sun
Ğ|yumuşak ge|yumuşak ge|ağaç|🌳|tree
H|he|he|hurma|🌴|dates
I|ı|ı|ırmak||river
İ|i|i|inek|🐄|cow
J|je|je|jöle||jelly
K|ke|ke|kedi|🐱|cat
L|le|le|limon|🍋|lemon
M|me|me|muz|🍌|banana
N|ne|ne|nar||pomegranate
O|o|o|orman|🌲|forest
Ö|ö|ö|ördek|🦆|duck
P|pe|pe|peynir|🧀|cheese
R|re|re|resim|🖼|picture
S|se|se|süt|🥛|milk
Ş|şe|şe|şemsiye|☂|umbrella
T|te|te|tavşan|🐇|rabbit
U|u|u|uçak|✈|plane
Ü|ü|ü|üzüm|🍇|grapes
V|ve|ve|vazo||vase
Y|ye|ye|yumurta|🥚|egg
Z|ze|ze|zebra|🦓|zebra`,
ur:`ا|الف|alif|انڈا|🥚|egg
ب|بے|be|بلی|🐱|cat
پ|پے|pe|پھول|🌸|flower
ت|تے|te|تارا|⭐|star
ٹ|ٹے|ṭe|ٹرین|🚆|train
ث|ثے|se|ثمر||fruit
ج|جیم|jīm|جہاز|✈|plane
چ|چے|che|چاند|🌙|moon
ح|حے|baṛī he|حلوہ||halwa
خ|خے|khe|خرگوش|🐇|rabbit
د|دال|dāl|دودھ|🥛|milk
ڈ|ڈال|ḍāl|ڈبہ|📦|box
ذ|ذال|zāl|ذائقہ||taste
ر|رے|re|روٹی|🍞|bread
ڑ|ڑے|ṛe|گھوڑا|🐴|horse
ز|زے|ze|زرافہ|🦒|giraffe
ژ|ژے|zhe|ژالہ||hail
س|سین|sīn|سیب|🍎|apple
ش|شین|shīn|شہد|🍯|honey
ص|صاد|swād|صندوق|📦|box
ض|ضاد|zwād|ضرب||multiplication
ط|طوئے|toʼe|طوطا|🐦|parrot
ظ|ظوئے|zoʼe|ظہر||noon
ع|عین|ʿain|عینک||glasses
غ|غین|ghain|غبارہ|🎈|balloon
ف|فے|fe|فاختہ|🐦|dove
ق|قاف|qāf|قلم|✏|pencil
ک|کاف|kāf|کتاب|📖|book
گ|گاف|gāf|گائے|🐄|cow
ل|لام|lām|لیموں|🍋|lemon
م|میم|mīm|مچھلی|🐟|fish
ن|نون|nūn|ناک|👃|nose
و|واؤ|wāʼo|وقت||time
ہ|چھوٹی ہے|choṭī he|ہاتھی|🐘|elephant
ھ|دو چشمی ہے|do-chashmī he|گھر|🏠|house
ی|چھوٹی یے|choṭī ye|یخ||ice
ے|بڑی یے|baṛī ye|چائے|🍵|tea`,
hi:`अ|अ|a|अंडा|🥚|egg
आ|आ|ā|आँख|👁|eye
इ|इ|i|इमारत|🏢|building
ई|ई|ī|ईंट|🧱|brick
उ|उ|u|उपहार|🎁|gift
ऊ|ऊ|ū|ऊँट|🐫|camel
ए|ए|e|एक||one
ऐ|ऐ|ai|ऐनक||glasses
ओ|ओ|o|ओस|💧|dew
औ|औ|au|औज़ार||tool
क|क|ka|केला|🍌|banana
ख|ख|kha|खरगोश|🐇|rabbit
ग|ग|ga|गाय|🐄|cow
घ|घ|gha|घर|🏠|house
च|च|cha|चाँद|🌙|moon
छ|छ|chha|छाता|☂|umbrella
ज|ज|ja|जहाज़|✈|plane
झ|झ|jha|झंडा|🚩|flag
ट|ट|ṭa|ट्रेन|🚆|train
ठ|ठ|ṭha|ठंडा||cold
ड|ड|ḍa|डिब्बा|📦|box
ढ|ढ|ḍha|ढक्कन||lid
त|त|ta|तारा|⭐|star
थ|थ|tha|थैला|👛|bag
द|द|da|दूध|🥛|milk
ध|ध|dha|धूप|☀|sunshine
न|न|na|नाक|👃|nose
प|प|pa|पेड़|🌳|tree
फ|फ|pha|फूल|🌸|flower
ब|ब|ba|बिल्ली|🐱|cat
भ|भ|bha|भालू|🐻|bear
म|म|ma|मछली|🐟|fish
य|य|ya|यात्रा||journey
र|र|ra|रोटी|🍞|bread
ल|ल|la|लोमड़ी|🦊|fox
व|व|va|वन|🌲|forest
श|श|sha|शहद|🍯|honey
ष|ष|ṣa|षट्कोण||hexagon
स|स|sa|सेब|🍎|apple
ह|ह|ha|हाथी|🐘|elephant`,
// Chinese: pinyin initials (taught with their classic syllable), finals, then 20 simple characters (glyph = the character)
zh:`b|波|bō|爸爸|👨|dad|bàba
p|坡|pō|苹果|🍎|apple|píngguǒ
m|摸|mō|猫|🐱|cat|māo
f|佛|fó|飞机|✈|plane|fēijī
d|得|dé|大象|🐘|elephant|dàxiàng
t|特|tè|太阳|☀|sun|tàiyáng
n|讷|nè|牛奶|🥛|milk|niúnǎi
l|勒|lè|狼|🐺|wolf|láng
g|哥|gē|鸽子|🐦|dove|gēzi
k|科|kē|课本|📖|textbook|kèběn
h|喝|hē|花|🌸|flower|huā
j|鸡|jī|鸡蛋|🥚|egg|jīdàn
q|七|qī|气球|🎈|balloon|qìqiú
x|西|xī|香蕉|🍌|banana|xiāngjiāo
zh|知|zhī|照片|🖼|photo|zhàopiàn
ch|吃|chī|茶|🍵|tea|chá
sh|诗|shī|狮子|🦁|lion|shīzi
r|日|rì|日落|🌅|sunset|rìluò
z|资|zī|足球|⚽|football|zúqiú
c|刺|cì|刺猬|🦔|hedgehog|cìwei
s|思|sī|伞|☂|umbrella|sǎn
a|啊|a|妈妈|👩|mom|māma
o|喔|ō|我||I, me|wǒ
e|鹅|é|盒子|📦|box|hézi
i|衣|yī|鸡|🐔|hen|jī
u|乌|wū|兔子|🐇|rabbit|tùzi
ü|鱼|yú|鱼|🐟|fish|yú
ai|爱|ài|奶奶|👵|grandma|nǎinai
ei|杯|bēi|飞机|✈|plane|fēijī
ao|奥|ào|猫|🐱|cat|māo
ou|欧|ōu|狗|🐶|dog|gǒu
an|安|ān|伞|☂|umbrella|sǎn
en|恩|ēn|门|🚪|door|mén
ang|昂|áng|羊|🐑|sheep|yáng
eng|灯|dēng|灯笼|🏮|lantern|dēnglong
ong|东|dōng|熊|🐻|bear|xióng
er|耳|ěr|二||two|èr
人|人|rén|人||person|rén
口|口|kǒu|口||mouth|kǒu
日|日|rì|日|☀|sun, day|rì
月|月|yuè|月|🌙|moon, month|yuè
山|山|shān|山||mountain|shān
水|水|shuǐ|水|💧|water|shuǐ
火|火|huǒ|火||fire|huǒ
木|木|mù|木|🌳|tree, wood|mù
大|大|dà|大||big|dà
小|小|xiǎo|小||small|xiǎo
上|上|shàng|上||up|shàng
下|下|xià|下||down|xià
天|天|tiān|天||sky, day|tiān
手|手|shǒu|手|✋|hand|shǒu
目|目|mù|目|👁|eye|mù
花|花|huā|花|🌸|flower|huā
鱼|鱼|yú|鱼|🐟|fish|yú
马|马|mǎ|马|🐴|horse|mǎ
门|门|mén|门|🚪|door|mén
书|书|shū|书|📖|book|shū`};

// ---------- words (same order in every language) ----------
const WL_WK='one two three four five six seven eight nine ten red blue green yellow white black mother father grandma grandpa baby family apple bread milk water egg banana dates honey house door book ball pencil sun moon star tree flower cat bird fish horse camel sheep'.split(' ');
const WL_WTH='num*10 col*6 fam*6 food*8 home*5 nat*5 ani*6'.split(' ').flatMap(x=>{const[a,n]=x.split('*');return Array(+n).fill(a)});
const WL_WE='| | | | | | | | | | | | | | | |👩|👨|👵|👴|👶|👥|🍎|🍞|🥛|💧|🥚|🍌|🌴|🍯|🏠|🚪|📖|⚽|✏|☀|🌙|⭐|🌳|🌸|🐱|🐦|🐟|🐴|🐫|🐑'.split('|').map(s=>s.trim());
const WL_COL=['#D93A3A','#2F6FD6','#2E9E4F','#F2C230','#FFFFFF','#222222'];
const WL_W={
en:'one|two|three|four|five|six|seven|eight|nine|ten|red|blue|green|yellow|white|black|mom|dad|grandma|grandpa|baby|family|apple|bread|milk|water|egg|banana|dates|honey|house|door|book|ball|pencil|sun|moon|star|tree|flower|cat|bird|fish|horse|camel|sheep',
ar:'واحد|اثنان|ثلاثة|أربعة|خمسة|ستة|سبعة|ثمانية|تسعة|عشرة|أحمر|أزرق|أخضر|أصفر|أبيض|أسود|أمّ|أب|جدّة|جدّ|طفل|عائلة|تفاحة|خبز|حليب|ماء|بيضة|موزة|تمر|عسل|بيت|باب|كتاب|كرة|قلم|شمس|قمر|نجمة|شجرة|زهرة|قطة|عصفور|سمكة|حصان|جمل|خروف',
uz:'bir|ikki|uch|toʻrt|besh|olti|yetti|sakkiz|toʻqqiz|oʻn|qizil|koʻk|yashil|sariq|oq|qora|ona|ota|buvi|bobo|chaqaloq|oila|olma|non|sut|suv|tuxum|banan|xurmo|asal|uy|eshik|kitob|toʻp|qalam|quyosh|oy|yulduz|daraxt|gul|mushuk|qush|baliq|ot|tuya|qoʻy',
ru:'один|два|три|четыре|пять|шесть|семь|восемь|девять|десять|красный|синий|зелёный|жёлтый|белый|чёрный|мама|папа|бабушка|дедушка|малыш|семья|яблоко|хлеб|молоко|вода|яйцо|банан|финики|мёд|дом|дверь|книга|мяч|карандаш|солнце|луна|звезда|дерево|цветок|кошка|птица|рыба|лошадь|верблюд|овца',
es:'uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|rojo|azul|verde|amarillo|blanco|negro|mamá|papá|abuela|abuelo|bebé|familia|manzana|pan|leche|agua|huevo|plátano|dátiles|miel|casa|puerta|libro|pelota|lápiz|sol|luna|estrella|árbol|flor|gato|pájaro|pez|caballo|camello|oveja',
fr:'un|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|rouge|bleu|vert|jaune|blanc|noir|maman|papa|mamie|papi|bébé|famille|pomme|pain|lait|eau|œuf|banane|dattes|miel|maison|porte|livre|ballon|crayon|soleil|lune|étoile|arbre|fleur|chat|oiseau|poisson|cheval|chameau|mouton',
tr:'bir|iki|üç|dört|beş|altı|yedi|sekiz|dokuz|on|kırmızı|mavi|yeşil|sarı|beyaz|siyah|anne|baba|büyükanne|büyükbaba|bebek|aile|elma|ekmek|süt|su|yumurta|muz|hurma|bal|ev|kapı|kitap|top|kalem|güneş|ay|yıldız|ağaç|çiçek|kedi|kuş|balık|at|deve|koyun',
ur:'ایک|دو|تین|چار|پانچ|چھ|سات|آٹھ|نو|دس|لال|نیلا|ہرا|پیلا|سفید|کالا|امی|ابو|دادی|دادا|بچہ|خاندان|سیب|روٹی|دودھ|پانی|انڈا|کیلا|کھجور|شہد|گھر|دروازہ|کتاب|گیند|پنسل|سورج|چاند|ستارہ|درخت|پھول|بلی|پرندہ|مچھلی|گھوڑا|اونٹ|بھیڑ',
zh:'一|二|三|四|五|六|七|八|九|十|红色|蓝色|绿色|黄色|白色|黑色|妈妈|爸爸|奶奶|爷爷|宝宝|家庭|苹果|面包|牛奶|水|鸡蛋|香蕉|椰枣|蜂蜜|房子|门|书|球|铅笔|太阳|月亮|星星|树|花|猫|鸟|鱼|马|骆驼|羊',
hi:'एक|दो|तीन|चार|पाँच|छह|सात|आठ|नौ|दस|लाल|नीला|हरा|पीला|सफ़ेद|काला|माँ|पापा|दादी|दादा|बच्चा|परिवार|सेब|रोटी|दूध|पानी|अंडा|केला|खजूर|शहद|घर|दरवाज़ा|किताब|गेंद|पेंसिल|सूरज|चाँद|तारा|पेड़|फूल|बिल्ली|चिड़िया|मछली|घोड़ा|ऊँट|भेड़'};
const WL_WPY='yī|èr|sān|sì|wǔ|liù|qī|bā|jiǔ|shí|hóngsè|lánsè|lǜsè|huángsè|báisè|hēisè|māma|bàba|nǎinai|yéye|bǎobao|jiātíng|píngguǒ|miànbāo|niúnǎi|shuǐ|jīdàn|xiāngjiāo|yēzǎo|fēngmì|fángzi|mén|shū|qiú|qiānbǐ|tàiyáng|yuèliang|xīngxing|shù|huā|māo|niǎo|yú|mǎ|luòtuo|yáng'.split('|');

// ---------- phrases ('' = not used in that language; zh uses · between word tiles) ----------
const WL_PK='hello salam reply thanks welcome please sorry yes no goodbye morning howareyou fine whatname myname seeyou lovemom'.split(' ');
const WL_PM={hello:{en:'Hello',uz:'Salom',ru:'Привет',ar:'مرحبًا'},salam:{en:'Peace be upon you (Islamic greeting)',uz:'Assalomu alaykum (islomiy salom)',ru:'Мир вам (исламское приветствие)',ar:'السلام عليكم'},
 reply:{en:'And peace be upon you (reply)',uz:'Va alaykum assalom (javob)',ru:'И вам мир (ответ)',ar:'وعليكم السلام'},thanks:{en:'Thank you',uz:'Rahmat',ru:'Спасибо',ar:'شكرًا'},
 welcome:{en:'You’re welcome',uz:'Arzimaydi',ru:'Не за что',ar:'عفوًا'},please:{en:'Please',uz:'Iltimos',ru:'Пожалуйста',ar:'من فضلك'},sorry:{en:'Sorry',uz:'Kechirasiz',ru:'Извините',ar:'آسف'},
 yes:{en:'Yes',uz:'Ha',ru:'Да',ar:'نعم'},no:{en:'No',uz:'Yoʻq',ru:'Нет',ar:'لا'},goodbye:{en:'Goodbye',uz:'Xayr',ru:'До свидания',ar:'مع السلامة'},
 morning:{en:'Good morning',uz:'Xayrli tong',ru:'Доброе утро',ar:'صباح الخير'},howareyou:{en:'How are you?',uz:'Qalaysiz?',ru:'Как дела?',ar:'كيف حالك؟'},
 fine:{en:'I’m fine, thank you',uz:'Yaxshi, rahmat',ru:'Хорошо, спасибо',ar:'أنا بخير، شكرًا'},whatname:{en:'What is your name?',uz:'Ismingiz nima?',ru:'Как тебя зовут?',ar:'ما اسمك؟'},
 myname:{en:'My name is Ali',uz:'Mening ismim Ali',ru:'Меня зовут Али',ar:'اسمي علي'},seeyou:{en:'See you tomorrow',uz:'Ertaga koʻrishamiz',ru:'До завтра',ar:'أراك غدًا'},
 lovemom:{en:'I love my mom',uz:'Men onamni yaxshi koʻraman',ru:'Я люблю маму',ar:'أحب أمي'}};
const WL_P={
en:'Hello|Assalamu alaikum|Wa alaikum assalam|Thank you|You\'re welcome|Please|Sorry|Yes|No|Goodbye|Good morning|How are you?|I\'m fine, thank you|What is your name?|My name is Ali|See you tomorrow|I love my mom',
ar:'مرحبا|السلام عليكم|وعليكم السلام|شكرا|عفوا|من فضلك|آسف|نعم|لا|مع السلامة|صباح الخير|كيف حالك؟|أنا بخير، الحمد لله|ما اسمك؟|اسمي علي|أراك غدا|أحب أمي',
uz:'Salom|Assalomu alaykum|Va alaykum assalom|Rahmat|Arzimaydi|Iltimos|Kechirasiz|Ha|Yoʻq|Xayr|Xayrli tong|Qalaysiz?|Yaxshi, rahmat|Ismingiz nima?|Mening ismim Ali|Ertaga koʻrishamiz|Men onamni yaxshi koʻraman',
ru:'Привет|Ассаляму алейкум|Ва алейкум ассалам|Спасибо|Не за что|Пожалуйста|Извините|Да|Нет|До свидания|Доброе утро|Как дела?|Хорошо, спасибо|Как тебя зовут?|Меня зовут Али|До завтра|Я люблю маму',
es:'Hola|Assalamu alaikum|Wa alaikum assalam|Gracias|De nada|Por favor|Lo siento|Sí|No|Adiós|Buenos días|¿Cómo estás?|Estoy bien, gracias|¿Cómo te llamas?|Me llamo Ali|Hasta mañana|Quiero a mi mamá',
fr:'Salut|Assalamou alaykoum|Wa alaykoum assalam|Merci|De rien|S\'il te plaît|Pardon|Oui|Non|Au revoir|Bonjour|Comment ça va ?|Ça va bien, merci|Comment tu t\'appelles ?|Je m\'appelle Ali|À demain|J\'aime ma maman',
tr:'Merhaba|Selamün aleyküm|Aleyküm selam|Teşekkür ederim|Rica ederim|Lütfen|Özür dilerim|Evet|Hayır|Hoşça kal|Günaydın|Nasılsın?|İyiyim, teşekkürler|Adın ne?|Benim adım Ali|Yarın görüşürüz|Annemi seviyorum',
ur:'آداب|السلام علیکم|وعلیکم السلام|شکریہ|کوئی بات نہیں|براہ مہربانی|معاف کیجیے|ہاں|نہیں|خدا حافظ|صبح بخیر|آپ کیسے ہیں؟|میں ٹھیک ہوں، الحمدللہ|آپ کا نام کیا ہے؟|میرا نام علی ہے|کل ملتے ہیں|مجھے اپنی امی سے پیار ہے',
zh:'你·好|||谢谢|不·客气|请|对不起|是|不是|再见|早上·好|你·好·吗？|我·很·好，·谢谢|你·叫·什么·名字？|我·叫·阿里|明天·见|我·爱·妈妈',
hi:'हैलो|अस्सलामु अलैकुम|वअलैकुम अस्सलाम|धन्यवाद|कोई बात नहीं|कृपया|माफ़ कीजिए|हाँ|नहीं|अलविदा|सुप्रभात|आप कैसे हैं?|मैं ठीक हूँ, धन्यवाद|आपका नाम क्या है?|मेरा नाम अली है|कल मिलते हैं|मुझे अपनी माँ से प्यार है'};
const WL_PPY='nǐ hǎo|||xièxie|bú kèqi|qǐng|duìbuqǐ|shì|bú shì|zàijiàn|zǎoshang hǎo|nǐ hǎo ma?|wǒ hěn hǎo, xièxie|nǐ jiào shénme míngzi?|wǒ jiào Ālǐ|míngtiān jiàn|wǒ ài māma'.split('|');

// ---------- parsed model: WL(lang) → {letters, words, phrases} (built once per language) ----------
const WL_CACHE={};
// Allah's names / sacred formulas: never a wrong option, never split into tiles
const WL_SACRED=t=>/الله|لله|اللہ|للہ|allah|alhamdulillah|alaikum|alaykum|алейкум|aleyküm|alaykoum|علیکم|عليكم|अलैकुम/i.test(t);
function WL(lang){if(WL_CACHE[lang])return WL_CACHE[lang];
 const zh=lang==='zh';
 const letters=WL_LET[lang].split('\n').map((ln,i)=>{const f=ln.split('|');return{i,g:f[0],say:f[1],rn:f[2],w:f[3],e:f[4]||'',m:f[5],py:f[6]||'',
   grp:zh?(i<21?'ini':i<37?'fin':'chr'):lang==='hi'?(i<10?'vow':'con'):'abc'}});
 const ws=WL_W[lang].split('|');
 const words=WL_WK.map((k,i)=>({k,i,th:WL_WTH[i],t:ws[i],e:WL_WE[i],n:i<10?i+1:0,col:WL_WTH[i]==='col'?WL_COL[i-10]:'',py:zh?WL_WPY[i]:''}));
 const ps=WL_P[lang].split('|');
 const phrases=WL_PK.map((k,i)=>{const raw=ps[i]||'';const tiles=zh?raw.split('·'):raw.split(' ').reduce((a,w)=>{if(/^[?!:;؟]+$/.test(w)&&a.length)a[a.length-1]+=' '+w;else a.push(w);return a},[]);
   const t=zh?raw.replace(/·/g,''):raw;return{k,i,t,tiles,py:zh?WL_PPY[i]:'',sacred:WL_SACRED(t)||k==='salam'||k==='reply'}}).filter(p=>p.t);
 return WL_CACHE[lang]={lang,letters,words,phrases}}
// every (lang,text) the game can speak → for the recording list (voice/clips-wl.json)
function WL_ALL_CLIPS(){const out=[];WL_LANGS.forEach(L=>{const m=WL(L.id);out.push([L.id,L.self,'word']);
 m.letters.forEach(l=>{out.push([L.id,l.say,'letter']);out.push([L.id,l.w,'word'])});
 m.words.forEach(w=>out.push([L.id,w.t,'word']));m.phrases.forEach(p=>out.push([L.id,p.t,'word']))});return out}
