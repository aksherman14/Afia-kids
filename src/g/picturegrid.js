G('picturegrid',{title:'Picture Grid',subj:'Logic',ages:[7,18],desc:'Use the number clues to fill the right squares and uncover a hidden picture.',
 t4:{en:'Picture Grid',uz:'Rasmli jadval',ru:'Японский рисунок',ar:'شبكة الصور'},
 d4:{en:'Use the number clues to fill the right squares and uncover a hidden picture.',uz:'Raqamli belgilar yordamida kerakli kataklarni boʻyang va yashirin rasmni oching.',ru:'По числовым подсказкам закрась нужные клетки и открой спрятанную картинку.',ar:'استخدم أرقام الأدلة لتلوين المربعات الصحيحة واكتشف الصورة المخفية.'},
 run(ctx){
 // authored pack: every picture is checked to be solvable by line logic alone (one answer, no guessing)
 const PICS=[
['heart','#B0413E',{en: "Heart", uz: "Yurak", ru: "Сердце", ar: "قلب"},'.#.#./#####/#####/.###./..#..'],
['house','#9C7B45',{en: "House", uz: "Uy", ru: "Дом", ar: "بيت"},'..#../.###./#####/.#.#./.###.'],
['arrow','#2F6496',{en: "Arrow", uz: "Strelka", ru: "Стрелка", ar: "سهم"},'..#../.###./#.#.#/..#../..#..'],
['tree','#3F7346',{en: "Tree", uz: "Daraxt", ru: "Дерево", ar: "شجرة"},'..#../.###./#####/..#../.###.'],
['cup','#8A5A12',{en: "Cup", uz: "Piyola", ru: "Чашка", ar: "كوب"},'#####/#####/.###./..#../.###.'],
['crescent','#C27C2C',{en: "Crescent", uz: "Yarim oy", ru: "Полумесяц", ar: "هلال"},'#...#/#...#/#...#/##.##/.###.'],
['lantern5','#C27C2C',{en: "Lantern", uz: "Fonar", ru: "Фонарь", ar: "فانوس"},'..#../.###./#.#.#/.###./..#..'],
['boat','#2F5E8C',{en: "Boat", uz: "Qayiq", ru: "Лодка", ar: "قارب"},'..#../..##./..#../#####/.###.'],
['umbrella','#6B5B8C',{en: "Umbrella", uz: "Soyabon", ru: "Зонт", ar: "مظلة"},'.###./#####/..#../..#../.##..'],
['key','#9C7B45',{en: "Key", uz: "Kalit", ru: "Ключ", ar: "مفتاح"},'.##../#..#./.##../.#.../.##..'],
['door','#6E7F4F',{en: "Door", uz: "Eshik", ru: "Дверь", ar: "باب"},'.###./#...#/#...#/#..##/#...#'],
['diamond','#3F7F86',{en: "Diamond", uz: "Romb", ru: "Ромб", ar: "معيّن"},'..#../.###./#####/.###./..#..'],
['kite','#B0413E',{en: "Kite", uz: "Varrak", ru: "Воздушный змей", ar: "طائرة ورقية"},'..#../.###./#####/.###./..#.#'],
['mushroom','#A4493D',{en: "Mushroom", uz: "Qoʻziqorin", ru: "Гриб", ar: "فطر"},'.###./#####/#.#.#/.###./.###.'],
['flag','#3F7346',{en: "Flag", uz: "Bayroq", ru: "Флаг", ar: "علم"},'####./#####/###../#..../#....'],
['drop','#2F6496',{en: "Drop", uz: "Tomchi", ru: "Капля", ar: "قطرة"},'..#../.###./#####/#####/.###.'],
['tent','#8A6A5B',{en: "Tent", uz: "Chodir", ru: "Палатка", ar: "خيمة"},'..#../.###./.#.#./##.##/#...#'],
['candle','#C27C2C',{en: "Candle", uz: "Sham", ru: "Свеча", ar: "شمعة"},'..#../.###./.###./.###./#####'],
['table','#8A6440',{en: "Table", uz: "Stol", ru: "Стол", ar: "طاولة"},'#####/#####/.#.#./.#.#./.#.#.'],
['glass','#9A5B3F',{en: "Tea glass", uz: "Stakan", ru: "Стакан", ar: "كأس شاي"},'#...#/#####/.###./.###./#####'],
['bucket','#5D6B7A',{en: "Bucket", uz: "Chelak", ru: "Ведро", ar: "دلو"},'.###./#...#/#####/.###./.###.'],
['pear','#6E7F4F',{en: "Pear", uz: "Nok", ru: "Груша", ar: "كمثرى"},'...#./..#../.###./#####/.###.'],
['chair','#8A6440',{en: "Chair", uz: "Stul", ru: "Стул", ar: "كرسي"},'#..../#..../#####/#...#/#...#'],
['gift','#B0413E',{en: "Gift", uz: "Sovgʻa", ru: "Подарок", ar: "هدية"},'.#.#./#####/#.#.#/#.#.#/#####'],
['masjid','#2F6E54',{en: "Masjid", uz: "Masjid", ru: "Мечеть", ar: "مسجد"},'....#...../...###..../#..###...#/#.#####..#/#.#####..#/##########/#.#.##.#.#/#.#.##.#.#/#.#.##.#.#/##########'],
['lantern','#C27C2C',{en: "Lantern", uz: "Fonar", ru: "Фонарь", ar: "فانوس"},'....##..../...#..#.../...####.../..######../.##.##.##./.#.####.#./.##.##.##./..######../...####.../....##....'],
['teapot','#2F5E8C',{en: "Teapot", uz: "Choynak", ru: "Чайник", ar: "إبريق شاي"},'....##..../..######../..#....#../#.######.#/##########/.#########/..#######./..#######./...#####../..#######.'],
['palm','#3F7346',{en: "Palm tree", uz: "Palma", ru: "Пальма", ar: "نخلة"},'.##....##./#..#..#..#/...####.../.##.##.##./#..####..#/....##..../....#...../....##..../.....#..../..######..'],
['sailboat','#2F6496',{en: "Sailboat", uz: "Yelkanli qayiq", ru: "Парусник", ar: "مركب شراعي"},'....#...../....##..../....###.../....####../....#####./....#...../##########/.########./..######../..........'],
['key10','#9C7B45',{en: "Key", uz: "Kalit", ru: "Ключ", ar: "مفتاح"},'........../........../.###....../#####...../##.#######/#####..#.#/.###...#.#/........../........../..........'],
['umbrella10','#6B5B8C',{en: "Umbrella", uz: "Soyabon", ru: "Зонт", ar: "مظلة"},'....##..../..######../.########./##########/#.#.##.#.#/....##..../....##..../....##..../.##.##..../..###.....'],
['apple','#B0413E',{en: "Apple", uz: "Olma", ru: "Яблоко", ar: "تفاحة"},'.....#..../....#.##../..##.##.../.########./##########/##########/##########/.########./.########./..##..##..'],
['star8','#9C7B45',{en: "Eight-point star", uz: "Sakkiz qirrali yulduz", ru: "Восьмиконечная звезда", ar: "نجمة ثمانية"},'....##..../...####.../##########/.########./####..####/####..####/.########./##########/...####.../....##....'],
['moonstar','#C27C2C',{en: "Crescent and star", uz: "Yarim oy va yulduz", ru: "Полумесяц и звезда", ar: "هلال ونجمة"},'....##..../...####.../....##..../##......##/##......##/###....###/.###..###./.########./..######../...####...'],
['house10','#9C7B45',{en: "House", uz: "Uy", ru: "Дом", ar: "بيت"},'....##..../...####.../..######../.########./##########/.#......#./.#.##.#.#./.#.##...#./.#.##...#./.########.'],
['car','#B0413E',{en: "Car", uz: "Mashina", ru: "Машина", ar: "سيارة"},'........../...####.../..#.##.#../.#..##..#./##########/##########/##########/.##....##./.##....##./..........'],
['rocket','#5D6B7A',{en: "Rocket", uz: "Raketa", ru: "Ракета", ar: "صاروخ"},'....##..../...####.../...####.../...#..#.../...####.../...####.../..######../.###..###./.##.##.##./....##....'],
['cupsaucer','#8A5A12',{en: "Cup and saucer", uz: "Piyola va likopcha", ru: "Чашка с блюдцем", ar: "فنجان وصحن"},'...#..#.../....#..#../...#..#.../.#######../.########./.#######.#/..#####.#./..######../...###..../##########'],
['envelope','#5D6B7A',{en: "Envelope", uz: "Konvert", ru: "Конверт", ar: "ظرف"},'........../##########/###....###/#.##..##.#/#..####..#/#...##...#/#........#/#........#/##########/..........'],
['hourglass','#9C7B45',{en: "Hourglass", uz: "Qum soat", ru: "Песочные часы", ar: "ساعة رملية"},'##########/.#......#./.##....##./..##..##../...####.../...####.../..#.##.#../.#..##..#./.#.####.#./##########'],
['balloon','#B0413E',{en: "Balloon", uz: "Shar", ru: "Шарик", ar: "بالون"},'...####.../..######../.###..###./.##....##./.########./..######../...####.../....##..../.....#..../....#.....'],
['arch','#3F7F86',{en: "Arch window", uz: "Ravoq oyna", ru: "Арочное окно", ar: "نافذة مقوسة"},'...####.../..##..##../.##....##./.#..##..#./.#.####.#./.#..##..#./.#..##..#./.#..##..#./.########./##########'],
['pencil','#C27C2C',{en: "Pencil", uz: "Qalam", ru: "Карандаш", ar: "قلم رصاص"},'...####.../...#..#.../...####.../...#.##.../...#.##.../...#.##.../...#.##.../...####.../....##..../....#.....'],
['train','#2F6496',{en: "Train", uz: "Poyezd", ru: "Поезд", ar: "قطار"},'.#......../##..###.../##########/#.##.#####/##########/#.#######./##########/.##..##.##/.##..##.##/..........'],
['bicycle','#2F5E8C',{en: "Bicycle", uz: "Velosiped", ru: "Велосипед", ar: "دراجة"},'......##../...##.#.../...####.../.###.##.##/#..##.##.#/#..#.#.#.#/#..#...#.#/.##.....#./........../..........'],
['gate','#8A6440',{en: "Gate", uz: "Darvoza", ru: "Ворота", ar: "بوابة"},'##.####.##/##########/###....###/##......##/##......##/##......##/##......##/##......##/##......##/##......##'],
['watermelon','#3F7346',{en: "Watermelon slice", uz: "Tarvuz boʻlagi", ru: "Ломтик арбуза", ar: "شريحة بطيخ"},'........../##########/#.#..#..##/##..#..#.#/.##.....#./..##..##../...####.../........../........../..........'],
['masjid15','#2F6E54',{en: "Big masjid", uz: "Katta masjid", ru: "Большая мечеть", ar: "مسجد كبير"},'.......#......./......###....../.......#......./#.....###.....#/#...#######...#/###.#######.###/.#.#########.#./.#.#########.#./.#.#########.#./.#############./.##.##...##.##./.##.##.#.##.##./.##.##.#.##.##./.#############./###############'],
['palm15','#3F7346',{en: "Date palm", uz: "Xurmo daraxti", ru: "Финиковая пальма", ar: "نخلة تمر"},'..####...####../.######.######./##...#####...##/#..#########..#/..###.###.###../.##..#####..##./##..#.###.#..##/.....#.#.#...../......###....../.......##....../......###....../......##......./......###....../.....####....../...#########...'],
['sail15','#2F6496',{en: "Sailboat", uz: "Yelkanli kema", ru: "Парусник", ar: "سفينة شراعية"},'.......#......./.......##....../......#.##...../.....##.###..../....###.####.../...####.#####../..#####.######./.######.#######/.......#......./###############/.#############./..###########../...#########.../.............../.#.#.#.#.#.#.#.'],
['lantern15','#C27C2C',{en: "Big lantern", uz: "Katta fonar", ru: "Большой фонарь", ar: "فانوس كبير"},'.......#......./......#.#....../.......#......./.....#####...../....#######..../...#########.../..##.#####.##../..#.#.###.#.#../..#.##.#.##.#../..#.###.###.#../..#.#######.#../..##.......##../...#########.../....#######..../......###......'],
['teapot15','#2F5E8C',{en: "Teapot", uz: "Choynak", ru: "Чайник", ar: "إبريق شاي"},'.......#......./......###....../....#######..../...#.......#.../#.###########../##############./.#############./..############./..############./..###########../...#########.../...#########.../....#######..../...#########.../...............'],
['kite15','#B0413E',{en: "Kite", uz: "Varrak", ru: "Воздушный змей", ar: "طائرة ورقية"},'.......#......./......###....../.....#####...../....#######..../...#########.../..###########../.#############./###############/.######.######./..#####.#####../...####.####.../....###.###..../.....##.##...../......#.#....../.......#.......'],
['tree15','#3F7346',{en: "Tree", uz: "Daraxt", ru: "Дерево", ar: "شجرة"},'.....#####...../...#########.../..###########../.#############./.#############./###############/###############/.#############./..#####.#####../....##.#.##..../.......#......./.......#......./......###....../.....#####...../...#########...'],
['car15','#B0413E',{en: "Car", uz: "Mashina", ru: "Машина", ar: "سيارة"},'.............../.............../.....#######.../....##.##..##../...###.##...##./..#############/.##############/###############/###############/###############/.###########.##/..###....###.../..#.#....#.#.../..###....###.../...............'],
['rocket15','#5D6B7A',{en: "Rocket", uz: "Raketa", ru: "Ракета", ar: "صاروخ"},'.......#......./......###....../.....#####...../.....##.##...../.....#...#...../.....##.##...../.....#####...../.....#####...../....#######..../...###...###.../..####...####../..###.....###../.......#......./......###....../.......#.......'],
['star15','#9C7B45',{en: "Eight-point star", uz: "Sakkiz qirrali yulduz", ru: "Восьмиконечная звезда", ar: "نجمة ثمانية"},'.......#......./......###....../.....#####...../...#########.../...#########.../..####...####../.####.....####./#####.....#####/.####.....####./..####...####../...#########.../...#########.../.....#####...../......###....../.......#.......'],
['house15','#9C7B45',{en: "House", uz: "Uy", ru: "Дом", ar: "بيت"},'.......#......./......###....../.....#####.##../....#######.#../...#########.../..###########../.#############./###############/.#...........#./.#.###...###.#./.#.#.#...#.#.#./.#.###.#.###.#./.#.....#.....#./.#.....#.....#./.#############.'],
['minaret15','#2F6E54',{en: "Minaret", uz: "Minora", ru: "Минарет", ar: "مئذنة"},'.......#......./......###....../.......#......./......###....../.....#####...../....#######..../......###....../.....#####...../......#.#....../......###....../......#.#....../......###....../.....#####...../....#######..../..###########..']];
 css('pgcss',`.pgm{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:0 0 8px}.pgm .chip{max-width:none}.pgmd{text-align:center;font-size:14px;color:var(--mut);margin:0 auto 8px;max-width:520px}.pgm .chip.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
 .pghead{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;text-align:center}.pghead .prompt{margin:4px 0}
 .pgwrap{display:flex;justify-content:center;margin:6px auto 0;max-width:100%;overflow-x:auto}
 .pgg{direction:ltr;-webkit-touch-callout:none;display:grid;grid-template-columns:auto repeat(var(--n),var(--cs));grid-template-rows:auto repeat(var(--n),var(--cs));touch-action:none;user-select:none;-webkit-user-select:none}
 .pgc{border:1px solid var(--line);background:var(--card);margin:0 -1px -1px 0;position:relative;display:grid;place-items:center;padding:0;font-size:calc(var(--cs)*.6);line-height:1;color:var(--mut);cursor:pointer}
 .pgc.pgf{background:#3A4A42;border-color:#2C3833}.pgc.pgx::after{content:"✕";font-weight:900;color:var(--mut)}.pgc.pgerr{background:var(--badbg)}.pgc.pgerr::after{content:"✕";color:var(--bad);font-weight:900}
 .pgc.pgbl{border-left:2px solid var(--ink,#313B33)}.pgc.pgbt{border-top:2px solid var(--ink,#313B33)}.pgc.pgbr{border-right:2px solid var(--ink,#313B33)}.pgc.pgbb{border-bottom:2px solid var(--ink,#313B33)}
 .pgc.pghl{box-shadow:inset 0 0 0 100px rgb(240 200 100/.22)}.pgc.pgf.pghl{box-shadow:none}.pgc.pghc{outline:3px solid #8FCBAE;outline-offset:-3px;z-index:2}.pgc.pgbad{background:#E9B6AC}
 .pgrc{display:flex;justify-content:flex-end;align-items:center;gap:calc(var(--cs)*.22);padding:0 6px 0 2px;font-weight:900;font-size:calc(var(--cs)*.5);white-space:nowrap;color:var(--ink,#313B33)}
 .pgcc{display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:1px;padding:0 0 4px;font-weight:900;font-size:calc(var(--cs)*.5);line-height:1.05;color:var(--ink,#313B33)}
 .pgrc.pgok,.pgcc.pgok{color:var(--mut);opacity:.55}.pgrc.pghl,.pgcc.pghl{background:rgb(240 200 100/.35);border-radius:8px}
 .pgtool{display:inline-flex;border:2px solid var(--line);border-radius:22px;overflow:hidden}.pgtool button{min-height:var(--tap,44px);min-width:64px;border:0;background:var(--card);font-weight:900;font-size:18px;padding:0 14px}.pgtool button.pgon{background:var(--pri);color:var(--onpri)}
 .pgtool i{display:inline-block;width:18px;height:18px;background:#3A4A42;border-radius:3px;vertical-align:-3px}
 .pgdone{display:grid;place-items:center;gap:6px;margin:10px auto}.pgdone svg{width:min(70vw,260px);height:auto;border-radius:14px;background:var(--card);box-shadow:0 6px 20px rgb(0 0 0/.12)}
 .pgdone b{font-size:22px}
 .pgbook{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:10px;max-width:640px;margin:8px auto}
 .pgbook div{border:1px solid var(--line);border-radius:14px;background:var(--card);padding:8px;text-align:center;font-size:12px;font-weight:700}.pgbook svg{width:100%;height:auto}.pgbook .pglock{opacity:.35;filter:grayscale(1)}
 .pgbar{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;margin-top:12px}`);
 const TX={
  m_pics:{en:'Pictures',uz:'Rasmlar',ru:'Картинки',ar:'صور'},m_pat:{en:'Patterns',uz:'Naqshlar',ru:'Узоры',ar:'زخارف'},m_book:{en:'My pictures',uz:'Rasmlarim',ru:'Мои картинки',ar:'صوري'},
  prompt:{en:'Fill squares to match the numbers. Each number is a run of filled squares, in order.',uz:'Sonlarga mos kataklarni boʻyang. Har bir son ketma-ket boʻyalgan kataklar soni, tartib bilan.',ru:'Закрашивай клетки по числам. Каждое число — это ряд закрашенных клеток подряд, по порядку.',ar:'لوّن المربعات حسب الأرقام. كل رقم هو عدد مربعات ملوّنة متتالية، بالترتيب.'},
  how:{en:'Tap to fill. Use ✕ to mark squares that must stay empty (or long-press). Drag to do many.',uz:'Boʻyash uchun bosing. Boʻsh qolishi kerak kataklarga ✕ qoʻying (yoki uzoq bosing). Koʻp katak uchun suring.',ru:'Нажми, чтобы закрасить. ✕ — отметить клетку, которая останется пустой (или долгое нажатие). Проведи пальцем, чтобы отметить много.',ar:'اضغط للتلوين. استخدم ✕ لتعليم المربعات الفارغة (أو اضغط مطوّلًا). اسحب لتعليم عدة مربعات.'},
  size:{en:'{n}×{n} grid',uz:'{n}×{n} jadval',ru:'Сетка {n}×{n}',ar:'شبكة {n}×{n}'},auto:{en:'Mistakes show at once',uz:'Xatolar darhol koʻrinadi',ru:'Ошибки видны сразу',ar:'الأخطاء تظهر فورًا'},
  check:{en:'Check',uz:'Tekshirish',ru:'Проверить',ar:'تحقّق'},hint:{en:'Hint',uz:'Yordam',ru:'Подсказка',ar:'تلميح'},undo:{en:'Undo',uz:'Orqaga',ru:'Отменить',ar:'تراجع'},clear:{en:'Clear',uz:'Tozalash',ru:'Очистить',ar:'مسح الكل'},listen:{en:'Listen',uz:'Tinglash',ru:'Слушать',ar:'استمع'},
  fill:{en:'Fill',uz:'Boʻyash',ru:'Закрасить',ar:'تلوين'},mark:{en:'Mark empty',uz:'Boʻsh deb belgilash',ru:'Отметить пустой',ar:'علّم فارغًا'},
  ok:{en:'No mistakes so far!',uz:'Hozircha xato yoʻq!',ru:'Пока ошибок нет!',ar:'لا أخطاء حتى الآن!'},wrong:{en:'{n} filled square(s) should be empty — they are marked red.',uz:'{n} ta boʻyalgan katak boʻsh boʻlishi kerak — qizil bilan belgilandi.',ru:'Закрашенных по ошибке: {n} — они отмечены красным.',ar:'{n} مربعات ملوّنة يجب أن تكون فارغة — عُلّمت بالأحمر.'},
  oops:{en:'That square stays empty — it is marked ✕ for you.',uz:'Bu katak boʻsh qoladi — unga ✕ qoʻyildi.',ru:'Эта клетка пустая — она отмечена ✕.',ar:'هذا المربع يبقى فارغًا — عُلّم بـ ✕.'},
  hWrong:{en:'This filled square should be empty. Tap it to clear it.',uz:'Bu boʻyalgan katak boʻsh boʻlishi kerak. Tozalash uchun bosing.',ru:'Эта клетка должна быть пустой. Нажми, чтобы стереть.',ar:'هذا المربع الملوّن يجب أن يكون فارغًا. اضغطه لمسحه.'},
  hRowF:{en:'Look at row {k}: its clue means the glowing square must be filled.',uz:'{k}-qatorga qarang: uning belgisi yongan katak boʻyalishi kerakligini bildiradi.',ru:'Посмотри на ряд {k}: по его подсказке подсвеченная клетка закрашена.',ar:'انظر إلى الصف {k}: دليله يعني أن المربع المضيء ملوّن.'},
  hColF:{en:'Look at column {k}: its clue means the glowing square must be filled.',uz:'{k}-ustunga qarang: uning belgisi yongan katak boʻyalishi kerakligini bildiradi.',ru:'Посмотри на столбец {k}: по его подсказке подсвеченная клетка закрашена.',ar:'انظر إلى العمود {k}: دليله يعني أن المربع المضيء ملوّن.'},
  hRowE:{en:'Look at row {k}: its clue means the glowing square must stay empty.',uz:'{k}-qatorga qarang: uning belgisi yongan katak boʻsh qolishini bildiradi.',ru:'Посмотри на ряд {k}: по его подсказке подсвеченная клетка пустая.',ar:'انظر إلى الصف {k}: دليله يعني أن المربع المضيء فارغ.'},
  hColE:{en:'Look at column {k}: its clue means the glowing square must stay empty.',uz:'{k}-ustunga qarang: uning belgisi yongan katak boʻsh qolishini bildiradi.',ru:'Посмотри на столбец {k}: по его подсказке подсвеченная клетка пустая.',ar:'انظر إلى العمود {k}: دليله يعني أن المربع المضيء فارغ.'},
  tip:{en:'Tip: start with big numbers. In a row of 5, a 4 must cover the middle 3 squares, wherever it sits.',uz:'Maslahat: katta sonlardan boshlang. 5 katakli qatorda 4 qayerda boʻlmasin, oʻrtadagi 3 katakni egallaydi.',ru:'Совет: начни с больших чисел. В ряду из 5 клеток четвёрка всегда закрывает 3 средние клетки.',ar:'نصيحة: ابدأ بالأرقام الكبيرة. في صف من 5 مربعات، الرقم 4 يغطي دائمًا المربعات الثلاثة الوسطى.'},
  won:{en:'You uncovered: {name}!',uz:'Siz ochdingiz: {name}!',ru:'Ты открыл картинку: {name}!',ar:'اكتشفتَ: {name}!'},wonPat:{en:'Pattern complete!',uz:'Naqsh tayyor!',ru:'Узор готов!',ar:'اكتملت الزخرفة!'},
  pattern:{en:'Pattern',uz:'Naqsh',ru:'Узор',ar:'زخرفة'},
  bookTitle:{en:'{a} of {b} pictures uncovered',uz:'{b} ta rasmdan {a} tasi ochildi',ru:'Открыто картинок: {a} из {b}',ar:'اكتُشفت {a} من {b} صورة'},
  bookEmpty:{en:'Solve a picture to start your collection.',uz:'Toʻplamni boshlash uchun rasmni yeching.',ru:'Реши картинку, чтобы начать коллекцию.',ar:'حُلّ صورة لتبدأ مجموعتك.'},
  making:{en:'Making a pattern…',uz:'Naqsh tayyorlanmoqda…',ru:'Создаю узор…',ar:'أُعدّ الزخرفة…'},
  cell:{en:'Row {r}, column {c}',uz:'{r}-qator, {c}-ustun',ru:'Ряд {r}, столбец {c}',ar:'الصف {r}، العمود {c}'}};
 const t=(k,v={})=>L4(TX[k]).replace(/\{(\w+)\}/g,(_,x)=>v[x]);
 const p=ctx.p,lang=curLang(),LA=langAttr(),pre=isPreReader(p),age=p.age!=null?p.age:(p.grade!=null?p.grade+6:9);
 const P=PICS.map(([id,col,nm,rows])=>{const r=rows.split('/');return{id,col,nm,n:r.length,sol:r.join('').split('').map(ch=>ch==='#'?1:0)}});
 const book=p.pgBook=p.pgBook||[];
 // ---- line solver (all placements; used for hints and to check generated patterns) ----
 function lineSolve(cl,c){const n=c.length,m=cl.length,memo=new Map();
  const ok=(i,j)=>{if(i>=n)return j===m;const k=i*40+j;if(memo.has(k))return memo.get(k);let r=false;
   if(c[i]!==1&&ok(i+1,j))r=true;
   if(!r&&j<m){const L=cl[j];if(i+L<=n){let f=true;for(let q=i;q<i+L;q++)if(c[q]===0){f=false;break}if(f&&(i+L===n||c[i+L]!==1)&&ok(i+L+1,j+1))r=true}}
   memo.set(k,r);return r};
  if(!ok(0,0))return null;const cF=new Array(n).fill(false),cE=new Array(n).fill(false),seen=new Set();
  const walk=(i,j)=>{if(i>=n)return;const k=i*40+j;if(seen.has(k))return;seen.add(k);
   if(c[i]!==1&&ok(i+1,j)){cE[i]=true;walk(i+1,j)}
   if(j<m){const L=cl[j];if(i+L<=n){let f=true;for(let q=i;q<i+L;q++)if(c[q]===0){f=false;break}if(f&&(i+L===n||c[i+L]!==1)&&ok(i+L+1,j+1)){for(let q=i;q<i+L;q++)cF[q]=true;if(i+L<n)cE[i+L]=true;walk(i+L+1,j+1)}}}};
  walk(0,0);return c.map((v,i)=>v!==-1?v:cF[i]&&!cE[i]?1:cE[i]&&!cF[i]?0:-1)}
 const runs=a=>{const r=[];let k=0;for(const v of a){if(v===1)k++;else if(k){r.push(k);k=0}}if(k)r.push(k);return r};
 const rowOf=(a,n,r)=>a.slice(r*n,r*n+n),colOf=(a,n,c)=>{const o=[];for(let r=0;r<n;r++)o.push(a[r*n+c]);return o};
 function cluesOf(sol,n){const R=[],C=[];for(let i=0;i<n;i++){R.push(runs(rowOf(sol,n,i)));C.push(runs(colOf(sol,n,i)))}return{R,C}}
 function fullSolve(R,C,n){const g=new Array(n*n).fill(-1);let ch=true;while(ch){ch=false;
  for(let r=0;r<n;r++){const l=rowOf(g,n,r),o=lineSolve(R[r],l);if(!o)return null;o.forEach((v,i)=>{if(v!==l[i]){g[r*n+i]=v;ch=true}})}
  for(let c=0;c<n;c++){const l=colOf(g,n,c),o=lineSolve(C[c],l);if(!o)return null;o.forEach((v,i)=>{if(v!==l[i]){g[i*n+c]=v;ch=true}})}}return g}
 // ---- generated symmetric patterns (geometric only), kept only if line-solvable ----
 function makePattern(n){for(let a=0;a<300;a++){const sol=new Array(n*n).fill(0),h=Math.ceil(n/2),four=Math.random()<.6,d=.48+Math.random()*.16;
   for(let r=0;r<h;r++)for(let c=0;c<(four?h:n);c++){const v=Math.random()<d?1:0;const set=(y,x)=>sol[y*n+x]=v;set(r,c);set(n-1-r,four?c:n-1-c);if(four){set(r,n-1-c);set(n-1-r,n-1-c)}}
   if(runs(sol).length===0)continue;const{R,C}=cluesOf(sol,n),g=fullSolve(R,C,n);if(g&&!g.includes(-1)&&!R.some(x=>!x.length)&&!C.some(x=>!x.length))return{id:'pat',col:['#2F6E54','#2F6496','#9C7B45','#6B5B8C','#B0413E'][Math.floor(Math.random()*5)],nm:TX.pattern,n,sol}}
  return null}
 // ---- difficulty: size and auto-check by age start + level tier ----
 const start0=age<=9?0:1,idx=()=>pre?0:Math.min(age<=8?1:3,start0+tier(ctx,3));
 const STEP=[{n:5,auto:1},{n:10,auto:1},{n:10,auto:0},{n:15,auto:0}];
 const MODES=['pics','pat','book'];
 let mode=MODES.includes(p.pgMode)?p.pgMode:'pics',cur,st,hist,tool='f',mistakes,hinted,checks,auto,done=false,hl=null,drag=null,lpT=0;
 function pickPic(n){const all=P.filter(x=>x.n===n),todo=all.filter(x=>!book.includes(x.id));const pool=todo.length?todo:all;return pool[Math.floor(Math.random()*Math.min(pool.length,todo.length?3:pool.length))]}
 function round(){done=false;hl=null;mistakes=0;hinted=false;checks=0;hist=[];clearTimeout(lpT);
  if(mode==='book')return drawBook();
  const s=STEP[idx()];auto=s.auto;
  if(mode==='pat'){ctx.el.innerHTML=`<p class="hint" style="text-align:center"${LA}>${esc(t('making'))}</p>`;cur=makePattern(s.n)||pickPic(s.n)}else cur=pickPic(s.n);
  const{R,C}=cluesOf(cur.sol,cur.n);cur.R=R;cur.C=C;st=new Array(cur.n*cur.n).fill(0);draw(true)}
 // st: 0 empty, 1 filled, 2 marked ✕, 3 auto-marked error
 function cellSize(){const n=cur.n,W=Math.min(ctx.el.clientWidth||360,700)-8,rc=Math.max(1,...cur.R.map(r=>r.length));const cs=Math.floor(W/(n+rc*.62+.6));return Math.max(16,Math.min(n<=5?64:44,cs))}
 const lineOk=(a,cl)=>{const r=runs(a.map(v=>v===1?1:0));return r.length===cl.length&&r.every((v,i)=>v===cl[i])};
 function draw(fresh){const n=cur.n,cs=cellSize(),pr=t('prompt');
  const PGMD={pics:{en:'Solve the number clues to uncover a hidden picture.',uz:'Raqamli shartlarni yechib, yashirin rasmni oching.',ru:'Реши числовые подсказки и открой скрытую картинку.',ar:'حلّ أدلة الأرقام لتكشف صورة مخفية.'},pat:{en:'The same clues, but the picture is an Islamic pattern.',uz:'Xuddi shunday shartlar, lekin rasm — islomiy naqsh.',ru:'Те же подсказки, но картинка — исламский узор.',ar:'الأدلة نفسها، لكن الصورة زخرفة إسلامية.'},book:{en:'All the pictures you have uncovered so far.',uz:'Hozirgacha ochgan barcha rasmlaringiz.',ru:'Все картинки, которые ты уже открыл.',ar:'كل الصور التي كشفتها حتى الآن.'}};const chips=`<div class="pgm">${MODES.map(m=>`<button class="chip ${m===mode?'on':''}" data-m="${m}" aria-pressed="${m===mode}">${esc(t('m_'+m))}</button>`).join('')}</div>${PGMD[mode]?`<p class="pgmd"${LA}>${esc(L4(PGMD[mode]))}</p>`:''}`;
  let g='<div></div>';
  for(let c=0;c<n;c++)g+=`<div class="pgcc ${lineOk(colOf(st,n,c),cur.C[c])?'pgok':''} ${hl&&hl.c===c?'pghl':''}">${(cur.C[c].length?cur.C[c]:[0]).map(v=>`<span>${v}</span>`).join('')}</div>`;
  for(let r=0;r<n;r++){g+=`<div class="pgrc ${lineOk(rowOf(st,n,r),cur.R[r])?'pgok':''} ${hl&&hl.r===r?'pghl':''}">${(cur.R[r].length?cur.R[r]:[0]).map(v=>`<span>${v}</span>`).join('')}</div>`;
   for(let c=0;c<n;c++){const i=r*n+c,v=st[i],b=[c%5===0?'pgbl':'',r%5===0?'pgbt':'',c===n-1?'pgbr':'',r===n-1?'pgbb':''].join(' ');
    g+=`<button class="pgc ${v===1?'pgf':v===2?'pgx':v===3?'pgerr':''} ${b} ${hl&&(hl.r===r||hl.c===c)?'pghl':''} ${hl&&hl.i===i?'pghc':''}" data-i="${i}" aria-label="${esc(t('cell',{r:r+1,c:c+1}))}" aria-pressed="${v===1}"></button>`}}
  ctx.el.innerHTML=`${chips}<div class="pghead"><p class="prompt"${LA}>${esc(pr)}</p>${sayBtn(pr+' '+t('how'),lang,esc(t('listen')))}</div>
  <p class="hint" style="text-align:center;margin:0"${LA}>${esc(t('how'))} · <b>${esc(t('size',{n}))}</b>${auto?' · '+esc(t('auto')):''}</p>
  <div class="pgbar"><div class="pgtool" role="group"><button data-t="f" class="${tool==='f'?'pgon':''}" aria-label="${esc(t('fill'))}"><i></i></button><button data-t="x" class="${tool==='x'?'pgon':''}" aria-label="${esc(t('mark'))}">✕</button></div></div>
  <div class="pgwrap"><div class="pgg" style="--n:${n};--cs:${cs}px">${g}</div></div>
  <div class="pgbar"><button class="btn sm" id="pgun" ${hist.length?'':'disabled'}>${esc(t('undo'))}</button><button class="btn sm" id="pghi">${esc(t('hint'))}</button>${auto?'':`<button class="btn sm" id="pgck">${esc(t('check'))}</button>`}<button class="btn sm" id="pgcl">${esc(t('clear'))}</button></div>
  <div class="fb" id="fb" style="text-align:center"${LA}></div>${n===5&&ctx.lvl<=3?`<p class="hint" style="text-align:center;max-width:520px;margin:0 auto"${LA}>${esc(t('tip'))}</p>`:''}`;
  bind();if(fresh)autoSay(pr)}
 function bind(){const E=ctx.el;
  $$('[data-m]',E).forEach(b=>b.onclick=()=>{if(ctx.busy)return;mode=b.dataset.m;p.pgMode=mode;save();sfx('tap');round()});
  $$('[data-t]',E).forEach(b=>b.onclick=()=>{tool=b.dataset.t;sfx('tap');$$('[data-t]',E).forEach(x=>x.classList.toggle('pgon',x===b))});
  $('#pgun',E).onclick=undo;$('#pghi',E).onclick=hint;$('#pgcl',E).onclick=()=>{if(done)return;hist.push(st.slice());st=st.map(v=>v===3?3:0);hl=null;sfx('whoosh');draw()};
  if($('#pgck',E))$('#pgck',E).onclick=check;
  const G_=$('.pgg',E);
  const cellAt=e=>{const el=document.elementFromPoint(e.clientX,e.clientY);return el&&el.closest&&el.closest('.pgc')&&G_.contains(el)?+el.closest('.pgc').dataset.i:-1};
  G_.onpointerdown=e=>{if(done||ctx.busy)return;const i=cellAt(e);if(i<0)return;e.preventDefault();
   const useT=tool;const want=useT==='f'?(st[i]===1?0:1):(st[i]===2?0:2);if(st[i]===3)return;
   hist.push(st.slice());if(hist.length>60)hist.shift();drag={want,seen:new Set(),moved:false,i0:i};apply(i,want);
   clearTimeout(lpT);if(useT==='f')lpT=setTimeout(()=>{if(drag&&!drag.moved){st=hist[hist.length-1].slice();drag.want=st[i]===2?0:2;drag.seen.clear();apply(i,drag.want);sfx('tap')}},480)};
  G_.onpointermove=e=>{if(!drag)return;const i=cellAt(e);if(i<0||drag.seen.has(i))return;drag.moved=true;clearTimeout(lpT);apply(i,drag.want)};
  const up=()=>{if(!drag)return;clearTimeout(lpT);drag=null;draw();after()};G_.onpointerup=up;G_.onpointercancel=up;G_.onpointerleave=e=>{if(drag&&e.pointerType==='mouse')up()};
  G_.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('pgc')){e.preventDefault();const i=+e.target.dataset.i;if(st[i]===3)return;hist.push(st.slice());apply(i,tool==='f'?(st[i]===1?0:1):(st[i]===2?0:2));draw();after();const b=$(`.pgc[data-i="${i}"]`,ctx.el);if(b)b.focus()}};
  G_.onclick=e=>e.preventDefault();G_.oncontextmenu=e=>e.preventDefault()}
 function apply(i,want){if(st[i]===3)return;if(drag)drag.seen.add(i);
  if(want===1&&auto&&!cur.sol[i]){st[i]=3;mistakes++;sfx('bad');paint(i);const f=$('#fb',ctx.el);if(f){f.className='fb bad';f.textContent=t('oops')}return}
  if(want===2&&st[i]===1&&drag&&drag.moved)return;// dragging ✕ never wipes filled squares
  if(want===1&&st[i]===2&&drag&&drag.moved)return;
  st[i]=want;paint(i);if(want===1)sfx('tap')}
 function paint(i){const b=$(`.pgc[data-i="${i}"]`,ctx.el);if(!b)return;const v=st[i];b.classList.toggle('pgf',v===1);b.classList.toggle('pgx',v===2);b.classList.toggle('pgerr',v===3);b.classList.remove('pgbad')}
 function undo(){if(done||!hist.length)return;st=hist.pop();hl=null;sfx('whoosh');draw()}
 function after(){const n=cur.n;hl=null;for(let i=0;i<n*n;i++){if(cur.sol[i]&&st[i]!==1)return;if(!cur.sol[i]&&st[i]===1)return}win()}
 function check(){if(done)return;checks++;const bad=[];st.forEach((v,i)=>{if(v===1&&!cur.sol[i])bad.push(i)});const f=$('#fb',ctx.el);
  if(!bad.length){f.className='fb ok';f.textContent=t('ok');sfx('good');return}
  mistakes+=bad.length;bad.forEach(i=>{const b=$(`.pgc[data-i="${i}"]`,ctx.el);if(b)b.classList.add('pgbad')});f.className='fb bad';f.textContent=t('wrong',{n:bad.length});sfx('bad')}
 function hint(){if(done||ctx.busy)return;const n=cur.n,f=$('#fb',ctx.el);hinted=true;
  const wrong=st.findIndex((v,i)=>v===1&&!cur.sol[i]);if(wrong>=0){hl={i:wrong,r:Math.floor(wrong/n),c:-1};draw();const ff=$('#fb',ctx.el);ff.className='fb';ff.textContent=t('hWrong');autoSay(t('hWrong'));return}
  const know=st.map((v,i)=>v===1?1:(v===2||v===3)&&!cur.sol[i]?0:-1);
  const tryLine=(isRow,k)=>{const l=isRow?rowOf(know,n,k):colOf(know,n,k),o=lineSolve(isRow?cur.R[k]:cur.C[k],l);if(!o)return null;const j=o.findIndex((v,q)=>v!==-1&&l[q]===-1&&v===1);const j2=j>=0?j:o.findIndex((v,q)=>v!==-1&&l[q]===-1);return j2>=0?{j:j2,v:o[j2]}:null};
  for(let pass=0;pass<2*n;pass++){const isRow=pass<n,k=isRow?pass:pass-n,h=tryLine(isRow,k);if(h){const i=isRow?k*n+h.j:h.j*n+k;hist.push(st.slice());st[i]=h.v?1:2;
    hl={i,r:isRow?k:-1,c:isRow?-1:k};draw();const ff=$('#fb',ctx.el);ff.className='fb';const msg=t(isRow?(h.v?'hRowF':'hRowE'):(h.v?'hColF':'hColE'),{k:k+1});ff.textContent=msg;autoSay(msg);sfx('pop');after();return}}
  // nothing new from single lines with what is known: reveal one filled square
  const i=cur.sol.findIndex((v,q)=>v&&st[q]!==1);if(i>=0){hist.push(st.slice());st[i]=1;hl={i,r:-1,c:-1};draw();after()}}
 const svgOf=(x,cls='')=>{const n=x.n;let r='';x.sol.forEach((v,i)=>{if(v)r+=`<rect x="${i%n}" y="${Math.floor(i/n)}" width="1.02" height="1.02"/>`});return `<svg class="${cls}" viewBox="-0.5 -0.5 ${n+1} ${n+1}" fill="${x.col}" role="img" aria-label="${esc(L4(x.nm))}">${r}</svg>`};
 function win(){if(done)return;done=true;const pat=cur.id==='pat',name=L4(cur.nm);
  if(!pat&&!book.includes(cur.id)){book.push(cur.id);save()}
  sfx('good');const msg=pat?t('wonPat'):t('won',{name});
  ctx.el.innerHTML=`<div class="pgdone">${svgOf(cur)}<b${LA}>${esc(pat?t('wonPat'):name)}</b></div>`;
  const first=!hinted&&mistakes===0;
  setTimeout(()=>{if(ctx.el.isConnected)ctx.win(msg,first,round,'logic',pat?{}:{key:'pic:'+cur.id})},1500)}
 function drawBook(){const got=P.filter(x=>book.includes(x.id));
  ctx.el.innerHTML=`<div class="pgm">${MODES.map(m=>`<button class="chip ${m===mode?'on':''}" data-m="${m}">${esc(t('m_'+m))}</button>`).join('')}</div>
  <p class="prompt" style="text-align:center"${LA}>${esc(t('bookTitle',{a:got.length,b:P.length}))}</p>
  ${got.length?`<div class="pgbook">${got.map(x=>`<div>${svgOf(x)}<span${LA}>${esc(L4(x.nm))}</span></div>`).join('')}</div>`:`<p class="hint" style="text-align:center"${LA}>${esc(t('bookEmpty'))}</p>`}`;
  $$('[data-m]',ctx.el).forEach(b=>b.onclick=()=>{mode=b.dataset.m;p.pgMode=mode;save();sfx('tap');round()})}
 round();
}});
