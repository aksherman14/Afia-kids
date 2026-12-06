// Stories of famous Muslims. Three reading levels:
// little = read-aloud, ages 4–7 · young = ages 8–11 · older = ages 12+
const STORIES = [
{id:'prophet',name:'Prophet Muhammad ﷺ',years:'c. 570–632',era:'The Prophet’s time',place:'Makkah and Madinah',
little:`Long ago, a baby boy was born in the city of Makkah. His name was Muhammad ﷺ.

He grew up kind and honest. He always told the truth, so people called him Al-Amin, which means "the trustworthy one."

He was gentle with children. He smiled at people and taught that a smile is a kind of charity.

When he was forty years old, Allah chose him to be a prophet. The angel Jibril brought him the first words of the Quran.

He taught people to worship Allah, to be fair, and to care for the poor, the old, and the young.`,
young:`Muhammad ﷺ was born in Makkah around the year 570. His father died before he was born, and his mother died when he was six. His grandfather cared for him, and later his uncle Abu Talib raised him.

As a young man he worked as a shepherd and then as a trader. Everyone in Makkah knew he never cheated and never lied, so they called him Al-Amin, the trustworthy one.

Once, the tribes of Makkah were rebuilding the Kaaba. They argued about who should have the honour of putting the Black Stone back in place. Muhammad ﷺ placed the stone on a cloth and asked a leader from each tribe to hold a corner. Together they lifted it, and the argument ended peacefully.

At forty, while he was praying in the Cave of Hira, the angel Jibril came to him with the first word of the Quran: "Iqra" — "Read!" For thirteen years he invited people in Makkah to worship one God. In 622 he moved to Madinah. This journey is called the Hijrah, and the Islamic calendar begins from it.

Years later he returned to Makkah and forgave the people who had hurt him.`,
older:`Muhammad ibn Abdullah ﷺ was born in Makkah around 570 CE into the clan of Banu Hashim. He was orphaned young: his father Abdullah died before his birth, and his mother Aminah died when he was six. He was raised first by his grandfather Abdul-Muttalib and then by his uncle Abu Talib.

He worked as a shepherd and later as a merchant. His honesty in trade earned him the title Al-Amin, the trustworthy. When the Quraysh rebuilt the Kaaba and nearly came to blows over who would set the Black Stone in place, he placed it on a cloak and had a leader from each clan lift a corner — a solution that let everyone share the honour.

At about forty, during a retreat in the Cave of Hira, he received the first revelation through the angel Jibril, beginning with the command "Iqra" (Read). His wife Khadijah was the first to believe him. For thirteen years he called the people of Makkah to the worship of one God, to honesty, and to care for orphans and the poor. Many of the early Muslims were persecuted for their faith.

In 622 he migrated to Madinah. There he joined the emigrants and the people of Madinah in brotherhood and set out an agreement for the city’s different communities to live together. The Hijrah became the starting point of the Islamic calendar.

In 630 he returned to Makkah with thousands of followers. Instead of taking revenge on those who had fought him for years, he declared a general pardon. He died in Madinah in 632. Muslims follow his example — his Sunnah — in worship, character, and daily life.`,
talk:{little:'How can you be honest like Al-Amin today?',young:'Why do you think the Black Stone solution worked so well?',older:'Forgiveness after victory is rare in history. Why might it have been so powerful in Makkah?'}},

{id:'khadijah',name:'Khadijah bint Khuwaylid',years:'c. 555–619',era:'The Prophet’s time',place:'Makkah',
little:`Khadijah lived in Makkah. She was a clever businesswoman who sent goods to faraway cities on camels.

She chose Muhammad ﷺ to lead one of her trips because he was so honest. Later, they got married.

When Muhammad ﷺ came home from the Cave of Hira, he was shaking. Khadijah held him close and said kind words.

She was the very first person to believe in his message. She helped him with her love and with everything she had.`,
young:`Khadijah bint Khuwaylid was one of the most respected merchants in Makkah. She hired people to lead her trading caravans to places like Syria.

She heard that a young man named Muhammad ﷺ was famous for his honesty, so she asked him to lead one of her caravans. He came back with good profits and a report that was completely truthful. Khadijah was impressed by his character, and she proposed marriage. They had a happy family, and their children included Fatimah.

When the first revelation came in the Cave of Hira, Muhammad ﷺ hurried home, frightened. Khadijah wrapped him in a cloak and comforted him. She reminded him that he was kind to his relatives, helped the weak, and welcomed guests — so Allah would never let him be disgraced. Then she took him to her cousin Waraqah, a wise man who knew the earlier scriptures.

Khadijah was the first person to accept Islam. She used her wealth to support the Muslims during hard years. When she died, the Prophet ﷺ was so sad that the year was called the Year of Sorrow.`,
older:`Khadijah bint Khuwaylid was a wealthy and independent merchant of the Quraysh, known in Makkah for her intelligence and good character. In a society where trade caravans connected Arabia with Syria and Yemen, she managed her own business and hired agents to travel for her.

Having heard of Muhammad’s ﷺ reputation, she entrusted him with a caravan to Syria. His honesty and success led her to propose marriage, and they married when he was about twenty-five. Their marriage lasted about twenty-five years, and the Prophet ﷺ did not marry anyone else during her lifetime.

Her most famous moment came after the first revelation. When he returned from Hira shaken and afraid, she comforted him and listed his virtues: he kept family ties, carried the burdens of the weak, helped the poor, honoured guests, and stood by people in hardship. She reasoned that Allah would not disgrace such a man. She then took him to her cousin Waraqah ibn Nawfal, who recognised the experience as revelation.

Khadijah became the first believer. During the boycott of Banu Hashim, when Muslims and their supporters were cut off from trade and food, she shared their hardship, and her wealth helped sustain the community. She died in 619, shortly before the Hijrah. The Prophet ﷺ spoke of her with love for the rest of his life, and Muslims honour her as one of the greatest women in history.`,
talk:{little:'How did Khadijah help when someone was scared?',young:'What did Khadijah notice about Muhammad’s ﷺ character before anything else?',older:'Khadijah supported a message before it was popular. What does real support look like when something is hard?'}},

{id:'bilal',name:'Bilal ibn Rabah',years:'c. 580–640',era:'The Prophet’s time',place:'Makkah and Madinah',
little:`Bilal had a strong and beautiful voice.

When the Muslims built their mosque in Madinah, they needed someone to call people to prayer. The Prophet ﷺ chose Bilal.

Every day, Bilal climbed up high and called the adhan: "Allahu Akbar!" Everyone heard it and came to pray.

Bilal was the very first muezzin. Today, the adhan is called all over the world, just like Bilal called it long ago.`,
young:`Bilal ibn Rabah was born in Makkah. His mother was from Abyssinia (today’s Ethiopia). Bilal was enslaved, which means he was not free.

When Bilal accepted Islam, his owner was very angry and treated him cruelly to make him give up his faith. Bilal stayed patient and kept saying, "Ahad, Ahad" — "One, One," meaning there is only one God.

Abu Bakr heard about this and bought Bilal’s freedom. Bilal became free, and he became one of the closest companions of the Prophet ﷺ.

In Madinah, the Muslims needed a way to call everyone to prayer. The Prophet ﷺ chose Bilal for his clear, beautiful voice. Bilal became the first muezzin in Islam. Years later, when the Muslims returned to Makkah, Bilal climbed onto the roof of the Kaaba and called the adhan there.

Bilal’s story shows that in Islam, people are honoured for their faith and character — not for their wealth or the colour of their skin.`,
older:`Bilal ibn Rabah was born into slavery in Makkah to an Abyssinian mother. He was among the earliest people to accept Islam, at a time when doing so put the powerless at real risk.

His owner, Umayyah ibn Khalaf, tried to force him to renounce his faith through harsh punishment, including leaving him under a heavy stone in the burning desert heat. Bilal’s reply became famous: "Ahad, Ahad" — One, One. Abu Bakr purchased and freed him, one of several enslaved believers he freed.

In Madinah, after the community settled on the adhan as the call to prayer, the Prophet ﷺ chose Bilal to call it because of his strong and beautiful voice. A formerly enslaved African man was given one of the most visible roles in the community, heard five times a day by everyone. When Makkah was opened to the Muslims in 630, Bilal climbed onto the Kaaba and called the adhan — in the same city where he had once been tortured.

After the Prophet’s ﷺ death, Bilal found it too painful to continue calling the adhan in Madinah, and he later moved to Syria, where he died around 640. His life reflects a principle stated in the Quran: the most honoured in the sight of Allah are those with the most taqwa — God-consciousness — not those of a particular race or rank.`,
talk:{little:'What words did Bilal call out for prayer?',young:'Bilal stayed patient when things were very hard. What helps you stay patient?',older:'Why was it meaningful that Bilal was chosen to call the adhan from the Kaaba?'}},

{id:'abubakr',name:'Abu Bakr as-Siddiq',years:'c. 573–634',era:'The Prophet’s time',place:'Makkah and Madinah',
little:`Abu Bakr was the best friend of the Prophet Muhammad ﷺ.

When the Prophet ﷺ shared his message, Abu Bakr believed him right away. People called him As-Siddiq, which means "the one who always believes the truth."

Abu Bakr was generous. He used his money to help people who needed it.

When the Prophet ﷺ travelled to Madinah, Abu Bakr went with him. They hid in a cave, and the Prophet ﷺ told him, "Do not be sad. Allah is with us."`,
young:`Abu Bakr was a successful merchant in Makkah and a close friend of Muhammad ﷺ since they were young. He was one of the very first people to accept Islam.

He was known as As-Siddiq, "the truthful one who confirms." When some people mocked the Prophet’s ﷺ account of his Night Journey, Abu Bakr said that if the Prophet ﷺ said it, then it was true.

Abu Bakr spent his wealth to free enslaved Muslims who were being treated badly, including Bilal.

When it was time to leave Makkah for Madinah, Abu Bakr travelled with the Prophet ﷺ. Enemies searched for them, and the two hid in the Cave of Thawr for three days. The Quran mentions that moment, when the Prophet ﷺ told his worried friend not to grieve, because Allah was with them.

After the Prophet ﷺ died, the Muslims chose Abu Bakr as the first caliph, or leader. He led for about two years. During his time, the Quran was gathered together into one collection.`,
older:`Abu Bakr Abdullah ibn Abi Quhafa was a respected merchant of the Quraysh and a lifelong friend of Muhammad ﷺ. He was the first free adult man to accept Islam, and through his invitation several other early companions became Muslim.

His title, As-Siddiq, reflects his readiness to affirm the truth. When the Prophet ﷺ described the Night Journey and many in Makkah ridiculed it, Abu Bakr’s response was simple: if he said it, it is true. He spent much of his fortune buying the freedom of persecuted believers, including Bilal.

During the Hijrah in 622, he was the Prophet’s ﷺ companion. While the Quraysh searched for them, they hid for three days in the Cave of Thawr. The Quran (9:40) refers to "the second of two" in the cave and the Prophet’s ﷺ words: "Do not grieve; indeed Allah is with us."

When the Prophet ﷺ died in 632, many were shaken. Abu Bakr steadied the community with words that are still quoted: whoever worshipped Muhammad, Muhammad has died; whoever worships Allah, Allah is ever-living. He was chosen as the first caliph and faced serious challenges as several tribes broke away. After many memorisers of the Quran were killed in battle, he ordered Zayd ibn Thabit to gather the Quran into a single compiled copy — a decisive step in preserving it.

He led for just over two years and died in 634. He asked to be buried simply, and he returned to the public treasury what he had received as a salary.`,
talk:{little:'How was Abu Bakr a good friend?',young:'Why do you think Abu Bakr used his money to free people?',older:'Abu Bakr’s speech calmed people at a frightening moment. What makes a leader trustworthy in a crisis?'}},

{id:'umar',name:'Umar ibn al-Khattab',years:'c. 584–644',era:'The early caliphs',place:'Madinah',
little:`Umar was a leader of the Muslims. He wanted everyone to be treated fairly.

At night, Umar walked through the streets to see if anyone needed help.

One night he found a mother whose children were hungry. Umar hurried away and came back carrying a heavy bag of flour on his own back.

He cooked food for the children until they were full and smiling. A good leader takes care of people.`,
young:`Umar ibn al-Khattab was the second caliph of the Muslims. He was known as Al-Faruq, the one who separates right from wrong, because he cared so much about justice.

Umar often walked through Madinah at night to see how people were really living. One night he heard children crying. He found a mother with a pot on the fire, but there was no food in it — only water, to calm her hungry children until they fell asleep.

Umar rushed to the storehouse and lifted a sack of flour onto his own back. His helper offered to carry it, but Umar said that on the Day of Judgement, no one would carry his responsibilities for him. He cooked for the family himself and stayed until the children were fed and happy.

Umar also started the Islamic calendar, counting the years from the Hijrah. He set up help for the poor, the elderly, and families in need. Even as a powerful leader, he wore patched clothes and lived simply.`,
older:`Umar ibn al-Khattab was at first a fierce opponent of Islam, but after accepting it he became one of its strongest supporters. He served as the second caliph from 634 to 644, and his title Al-Faruq reflects his reputation for distinguishing truth from falsehood.

During his rule the Muslim state grew quickly, and he built institutions to manage it. He organised a public treasury, set up registers to pay stipends to citizens, and created support for the poor, widows, and the elderly. He adopted the Hijri calendar, dating years from the Prophet’s ﷺ migration to Madinah.

Umar held himself and his governors accountable. Ordinary people could question him in public, and he investigated complaints against officials. A well-known story describes his night patrols: finding a mother boiling only water to comfort her hungry children, he carried a sack of flour from the storehouse on his own back, refusing help, and cooked for the family himself.

When Jerusalem came under Muslim rule, Umar travelled there and gave its people guarantees for their lives, property, and places of worship. He lived simply, wearing patched clothes despite ruling a large state.

In 644 he was stabbed while leading the dawn prayer and died a few days later. Before his death he arranged a council to choose the next caliph rather than naming his own son.`,
talk:{little:'What did Umar carry for the hungry family?',young:'Why did Umar refuse to let someone else carry the flour?',older:'Umar let ordinary people question him in public. Why does accountability matter for leaders?'}},

{id:'fatima-fihri',name:'Fatima al-Fihri',years:'9th century',era:'The Golden Age',place:'Fez, Morocco',
little:`Fatima lived in the city of Fez. Her family moved there from far away.

When her father died, Fatima received money. She did not spend it on herself.

She built a big mosque where people could pray and learn. Many students came to study there.

That place is still open today! It is one of the oldest places of learning in the whole world.`,
young:`Fatima al-Fihri was born in Kairouan, in today’s Tunisia. Her family moved to the city of Fez in Morocco, where her father became a successful merchant.

When her father died, Fatima and her sister Maryam inherited his wealth. Both sisters wanted to use it to help their community. Maryam built a mosque, and in 859 Fatima began building the Qarawiyyin Mosque. Stories say Fatima fasted while it was being built.

The Qarawiyyin grew into much more than a mosque. Students came from many lands to study the Quran, law, grammar, mathematics, astronomy, and medicine. Its library collected precious books.

Today, the University of al-Qarawiyyin is often called the oldest existing university in the world that has kept teaching without stopping. More than a thousand years later, students still learn there because one woman chose to spend her wealth on knowledge.`,
older:`Fatima al-Fihri was born in Kairouan, in present-day Tunisia, in the early ninth century. Her family emigrated to Fez, then a growing city in Morocco, where her father Muhammad al-Fihri prospered as a merchant.

After her father’s death, Fatima and her sister Maryam inherited his fortune. Both directed their wealth toward charity: Maryam founded the Andalusian Mosque, and in 859 Fatima founded the Qarawiyyin Mosque in the neighbourhood of migrants from Kairouan. Traditional accounts say she oversaw the work closely and fasted throughout the construction.

The Qarawiyyin became a centre of learning as well as worship. Over the centuries it taught Quranic studies, jurisprudence, Arabic grammar, logic, mathematics, astronomy, and medicine, and it attracted scholars from across North Africa, al-Andalus, and beyond. Its library, which still exists, preserves important manuscripts.

Today the University of al-Qarawiyyin is widely recognised, including by UNESCO and Guinness World Records, as the oldest existing, continually operating educational institution in the world. Historians note that much about Fatima’s own life is known only through later sources, but her decision to fund learning shaped the intellectual life of North Africa for more than a millennium.

Her story is a reminder that charity in Islam — sadaqah jariyah, or ongoing charity — can keep benefiting people long after the giver is gone.`,
talk:{little:'What did Fatima build with her money?',young:'Why might building a school be a gift that keeps on giving?',older:'What is sadaqah jariyah, and what kind of ongoing charity could you start?'}},

{id:'khwarizmi',name:'Al-Khwarizmi',years:'c. 780–850',era:'The Golden Age',place:'Khwarazm and Baghdad',
little:`Al-Khwarizmi came from Khwarazm, a land in Central Asia that is now part of Uzbekistan.

He loved numbers. He went to work in Baghdad at a big library called the House of Wisdom.

He wrote a book that helped people solve number puzzles. That kind of math is now called algebra!

Computers follow steps called algorithms. That word comes from his name.`,
young:`Muhammad ibn Musa al-Khwarizmi was born around 780 in Khwarazm, a region in Central Asia that today is part of Uzbekistan and Turkmenistan.

He moved to Baghdad, where the caliph al-Ma’mun supported the House of Wisdom, a famous centre where scholars translated and wrote books on science and mathematics.

Al-Khwarizmi wrote a book explaining how to solve problems with unknown numbers. He showed step by step how to balance both sides — like a scale — to find the answer. He used the Arabic word al-jabr, meaning "restoring," and that word became "algebra."

He also wrote about the Hindu-Arabic number system — 0, 1, 2, 3 and so on — which made calculating much easier. When his work was translated into Latin, his name was written as "Algoritmi." That is where the word "algorithm" comes from. Every computer program you use today follows algorithms!`,
older:`Muhammad ibn Musa al-Khwarizmi was born around 780, probably in Khwarazm, the region of the lower Amu Darya in what is now Uzbekistan and Turkmenistan. He became a scholar at the House of Wisdom in Baghdad under the Abbasid caliph al-Ma’mun.

His most influential work, al-Kitab al-mukhtasar fi hisab al-jabr wa’l-muqabala (The Compendious Book on Calculation by Restoring and Balancing), presented systematic methods for solving linear and quadratic equations. "Al-jabr" referred to moving a subtracted term to the other side of an equation; "al-muqabala" referred to cancelling equal terms on both sides. Unlike earlier mathematicians who solved particular problems, he treated equation-solving as a general method, and he justified his solutions with geometric proofs. The word "algebra" comes from his title.

His book on Hindu-Arabic numerals explained place value and the use of zero. When it was translated into Latin, his name became "Algoritmi," the origin of the word "algorithm" — a precise sequence of steps for solving a problem.

He also worked on astronomy, producing astronomical tables, and on geography, revising Ptolemy’s coordinates for cities and places in a book called The Image of the Earth.

Al-Khwarizmi wrote that he aimed to make calculation useful for everyday needs such as inheritance, trade, land measurement, and building. His methods travelled to Europe and helped lay the foundations of modern mathematics and computer science.`,
talk:{little:'What word comes from Al-Khwarizmi’s name?',young:'How is solving an equation like balancing a scale?',older:'Al-Khwarizmi turned single answers into general methods. Why is a general method more powerful?'}},

{id:'bukhari',name:'Imam al-Bukhari',years:'810–870',era:'The Golden Age',place:'Bukhara and Samarkand',
little:`Muhammad al-Bukhari was born in the city of Bukhara, in Uzbekistan.

As a boy, he loved learning the sayings of the Prophet ﷺ. He had an amazing memory.

When he grew up, he travelled to many cities to listen to teachers.

He wrote a very careful book of the Prophet’s ﷺ sayings. He checked each one again and again. Muslims all over the world still read his book today.`,
young:`Muhammad ibn Ismail al-Bukhari was born in 810 in Bukhara, a city in today’s Uzbekistan. His father died when he was young, and his mother raised him.

As a child he began memorising hadith — reports of what the Prophet ﷺ said and did. He had an extraordinary memory. At sixteen he went on Hajj with his mother and brother, and then stayed to study.

For many years he travelled to cities such as Makkah, Madinah, Baghdad, Basra, and Cairo to learn from scholars. He collected a huge number of hadith reports, but he did not accept them all. He checked who had passed on each report, whether those people were honest, and whether they had really met each other.

From this huge collection he chose only the most reliable reports for his book, known as Sahih al-Bukhari. It is said he prayed two rak'ahs before adding each hadith to it. Today, many Muslims consider it the most trusted book after the Quran. He is buried near Samarkand.`,
older:`Abu Abdullah Muhammad ibn Ismail al-Bukhari was born in Bukhara in 810. Raised by his mother after his father’s early death, he showed exceptional memory and began studying hadith as a boy. At about sixteen he performed Hajj and remained in the Hijaz to study, beginning decades of travel.

Hadith study involved two parts: the text of a report and its isnad, the chain of people who transmitted it. Al-Bukhari journeyed across Khurasan, Iraq, the Hijaz, Syria, and Egypt to meet transmitters and examine their reliability. He investigated their honesty, the accuracy of their memory, and whether each narrator had actually met the person they reported from — a stricter condition than many of his contemporaries required.

He reportedly reviewed hundreds of thousands of narrations and selected around seven thousand (including repetitions) for his al-Jami al-Sahih, a project of about sixteen years. Tradition holds that he performed ablution and prayed two rak'ahs before including each hadith. Sunni scholars have long regarded Sahih al-Bukhari as the most authentic book after the Quran.

His later life included hardship: political tension with the governor of Bukhara led him to leave his home city. He died in 870 in Khartank, near Samarkand, where his memorial complex stands today.

His method — verifying sources, checking whether witnesses could have known what they claimed, and rejecting weak reports — reflects a careful approach to knowledge that is still worth learning.`,
talk:{little:'Where was Imam al-Bukhari born?',young:'Why did al-Bukhari check who passed on each report?',older:'How could al-Bukhari’s way of checking sources help you judge information online today?'}},

{id:'ibnsina',name:'Ibn Sina (Avicenna)',years:'980–1037',era:'The Golden Age',place:'Bukhara and Persia',
little:`Ibn Sina was born near Bukhara.

He loved to learn. By the time he was ten years old, he had memorised the whole Quran!

He became a doctor who helped sick people get well.

He wrote a giant book about medicine. Doctors in many countries studied his book for hundreds of years.`,
young:`Ibn Sina was born in 980 in a village near Bukhara, in today’s Uzbekistan. In Europe he became known as Avicenna.

He was a fast learner. By ten, he had memorised the Quran, and he went on to study mathematics, logic, and medicine. When he was only about eighteen, he helped cure the ruler of Bukhara, who had become very ill. As a reward, he was allowed to read in the ruler’s royal library, which was full of rare books.

Ibn Sina wrote many books, but the most famous is The Canon of Medicine. It organised what was known about diseases, medicines, and keeping healthy. He wrote that some diseases can spread through water and soil, and that new medicines should be tested carefully.

The Canon was translated into Latin and used to teach doctors in Europe for about five hundred years.`,
older:`Abu Ali al-Husayn ibn Abdullah ibn Sina was born in 980 in Afshana, near Bukhara, then the capital of the Samanid state. He memorised the Quran by about the age of ten and studied jurisprudence, logic, mathematics, and natural science, largely teaching himself medicine as a teenager.

At around eighteen he successfully treated the Samanid ruler Nuh ibn Mansur, earning access to the royal library. He later wrote that he read there books whose names many people had never heard. The collapse of the Samanids forced him into a wandering life across Persia, serving several rulers as physician and sometimes as minister.

His Canon of Medicine (al-Qanun fi al-Tibb) organised the medical knowledge of Greek, Persian, Indian, and Islamic traditions with his own observations. It discussed the contagious nature of some diseases, the importance of hygiene and diet, and rules for testing drugs — for example, testing a remedy on a simple, uncomplicated case and checking whether its effect was consistent. Translated into Latin in the twelfth century, it remained a standard medical textbook in Europe into the 1600s.

He was also one of the most influential philosophers in history. His Book of Healing covered logic, natural science, mathematics, and metaphysics, and his arguments shaped both Islamic and European philosophy.

He died in Hamadan in 1037. His story shows how a love of learning, hard work, and access to books can change many lives.`,
talk:{little:'What job did Ibn Sina do to help people?',young:'Why was the royal library such a special reward?',older:'Ibn Sina tested medicines carefully. How do doctors test medicines today?'}},

{id:'salahuddin',name:'Salahuddin al-Ayyubi',years:'1137–1193',era:'The Middle Ages',place:'Egypt, Syria and Jerusalem',
little:`Salahuddin was a leader who lived long ago. He was brave, but he was also very kind.

He was famous for being fair, even to people who were not on his side.

When someone was sick, he sent fruit to help them feel better.

He gave away most of his money to people who needed it. When he died, he had almost nothing left.`,
young:`Salahuddin Yusuf ibn Ayyub was born in 1137 in Tikrit, in today’s Iraq, into a Kurdish family. He became the Sultan of Egypt and Syria.

At that time, Jerusalem had been ruled by the Crusaders for almost ninety years. In 1187, Salahuddin brought Jerusalem back under Muslim rule. Many people expected him to take revenge, but he did not. He allowed the city’s people to leave in safety, and he let many poor people go free without paying.

Salahuddin was known for his fairness and generosity, even toward his opponents. Stories say that when the English king Richard the Lionheart fell ill, Salahuddin sent him fresh fruit and snow to cool his drinks.

He gave away so much to others that when he died in 1193, he did not leave enough money even to pay for his own funeral. People of many faiths remembered him as a noble leader.`,
older:`Salah al-Din Yusuf ibn Ayyub, known in the West as Saladin, was born in Tikrit in 1137 to a Kurdish family. He rose through the service of the Zangid ruler Nur al-Din and became ruler of Egypt, later uniting Egypt and Syria and founding the Ayyubid dynasty.

His main goal was to unite Muslim lands and recover Jerusalem, which Crusader forces had captured in 1099. After his victory at the Battle of Hattin in 1187, he besieged Jerusalem, and the city surrendered. Its new terms contrasted sharply with the events of 1099. Residents were allowed to leave with their belongings on payment of a ransom, and Salahuddin, his brother, and others freed thousands of poor people who could not pay. Christian holy places remained open, and Eastern Christians were allowed to stay.

The Third Crusade, led partly by Richard I of England, followed. After years of fighting, the two sides agreed to a truce in 1192 that left Jerusalem in Muslim hands while allowing Christian pilgrims to visit. Accounts from the time, including European ones, describe acts of courtesy between the two leaders, such as gifts of fruit and snow when Richard was ill.

Salahuddin was known for personal piety, simplicity, and extraordinary generosity. When he died in Damascus in 1193, he left so little money that his funeral had to be paid for by others. Muslim and European writers alike remembered him as a model of chivalry and justice.`,
talk:{little:'How did Salahuddin show kindness?',young:'Why was it surprising that Salahuddin did not take revenge?',older:'Salahuddin earned respect even from his opponents. What actions earn that kind of respect?'}},

{id:'battuta',name:'Ibn Battuta',years:'1304–1369',era:'The Middle Ages',place:'Morocco to China',
little:`Ibn Battuta lived in Tangier, a city in Morocco, by the sea.

When he was a young man, he set out to go to Makkah for Hajj.

But he did not stop there! He kept travelling for many, many years. He rode camels, sailed on ships, and walked long roads.

He visited deserts, islands, and big cities. When he came home, he told all his stories, and they were written in a book.`,
young:`Ibn Battuta was born in 1304 in Tangier, Morocco. When he was twenty-one, he left home to perform Hajj in Makkah. The journey took more than a year.

After Hajj, he decided to keep exploring. He travelled for almost thirty years! He visited Egypt, Syria, Iraq, East Africa, Turkey, and Central Asia — including Bukhara and Samarkand. He crossed mountains and deserts and sailed across seas.

In India, he worked as a judge for the Sultan of Delhi. He also served as a judge in the Maldives islands, and he travelled all the way to China.

When he finally returned to Morocco, the Sultan asked him to share his adventures. A scholar named Ibn Juzayy wrote down his stories in a book called the Rihla, which means "The Journey." He travelled farther than almost anyone else before modern times.`,
older:`Abu Abdullah Muhammad ibn Battuta was born in Tangier in 1304 into a family of legal scholars. In 1325, at twenty-one, he set out alone for Hajj, travelling across North Africa to Egypt, Syria, and the Hijaz.

Instead of returning home, he spent much of the next twenty-nine years on the move. His journeys took him through Iraq and Persia, down the Swahili coast of East Africa, across Anatolia, to the steppes of the Golden Horde, and through Central Asia, including Bukhara and Samarkand. He spent years in India, where Sultan Muhammad bin Tughluq appointed him a qadi (judge) in Delhi, and he later served as qadi in the Maldives. He also described journeys through Southeast Asia to China, and finally a trip across the Sahara to the Mali Empire.

His total travels are often estimated at around 117,000 kilometres — far more than Marco Polo’s. He was able to travel so widely partly because of the shared culture of the Islamic world: a common religion, legal tradition, and Arabic language meant that a trained scholar could find work, hospitality, and respect in distant lands.

After he returned to Morocco, the Marinid sultan commissioned the scholar Ibn Juzayy to record his account. The result, usually called the Rihla, is an important source on fourteenth-century societies from West Africa to China. Historians debate some details — certain parts may have been reconstructed from memory or borrowed from other writers — but it remains one of history’s great travel books.`,
talk:{little:'Where would you like to travel, and why?',young:'Ibn Battuta worked as a judge in faraway places. Why might people there trust him?',older:'How did a shared culture make it possible to travel so far in the 1300s?'}},

{id:'sinan',name:'Mimar Sinan',years:'c. 1490–1588',era:'The Ottoman era',place:'Istanbul and Edirne',
little:`Sinan loved to build things.

He started as a carpenter. Later he built strong bridges so soldiers and travellers could cross rivers.

Then the Sultan asked him to be the chief builder. Sinan built beautiful mosques with huge domes and tall minarets.

People still pray in his mosques today, more than four hundred years later!`,
young:`Mimar Sinan was born around 1490 in Anatolia, in today’s Türkiye. "Mimar" means architect.

As a young man he trained as a carpenter and joined the Ottoman army as an engineer. He built bridges and boats so the army could cross rivers. His skill was so impressive that, around 1539, he was made the chief architect of the Ottoman Empire.

He held that job for about fifty years and served under three sultans, including Suleiman the Magnificent. Sinan designed hundreds of buildings: mosques, schools, hospitals, bridges, kitchens for the poor, and public baths.

His Süleymaniye Mosque in Istanbul has a giant dome that seems to float. When he was in his eighties, he finished the Selimiye Mosque in Edirne, which he called his masterpiece. Sinan solved hard engineering problems to make his buildings both beautiful and strong — strong enough to survive earthquakes for centuries.`,
older:`Sinan was born around 1490 in central Anatolia. He was recruited through the devshirme system into Ottoman service, trained as a carpenter, and served for years as a military engineer with the Janissaries. On campaigns he built bridges and even boats for crossing lakes, gaining practical knowledge of structures and materials.

Around 1539 he was appointed chief royal architect, a post he held for nearly fifty years under Suleiman the Magnificent, Selim II, and Murad III. Lists of his works attribute to him roughly three hundred to four hundred buildings, including mosques, madrasas, hospitals, soup kitchens, caravanserais, bridges, aqueducts, and bathhouses, many of them built and run as charitable endowments (waqf).

Sinan’s central challenge was the large dome. He experimented with ways of spreading its weight through half-domes, buttresses, and supporting piers so that interiors could be open and full of light. The Süleymaniye Mosque in Istanbul (completed 1557) became the centre of a complex with schools, a hospital, and a public kitchen. In his eighties he completed the Selimiye Mosque in Edirne (1575), whose single dome rests on eight piers; he considered it his masterpiece, and it is now a UNESCO World Heritage Site.

Many of his buildings have survived centuries of earthquakes. His career shows how craft, experiment, and service to the community can come together in a single life’s work.`,
talk:{little:'What would you build if you were an architect?',young:'Why might a builder want a mosque to also have a school and a kitchen nearby?',older:'Sinan learned by building bridges in the field. How does hands-on practice shape expertise?'}},

{id:'edhi',name:'Abdul Sattar Edhi',years:'1928–2016',era:'Modern times',place:'Karachi, Pakistan',
little:`Abdul Sattar Edhi lived in Karachi, a very big city in Pakistan.

When he was a boy, his mother gave him money every day. She told him to spend half on himself and give half to someone who needed it.

When he grew up, he spent his whole life helping people. He started ambulances to take sick people to hospital.

He helped children with no parents too. He lived very simply, because he wanted to give everything to others.`,
young:`Abdul Sattar Edhi was born in 1928 in Bantva, a town in India. As a boy, his mother taught him to share: she gave him two coins, one for himself and one for someone in need.

In 1947 his family moved to Karachi, Pakistan. Edhi saw many poor and sick people with no one to help them. He opened a small free clinic and bought an old van to use as an ambulance. Sometimes he drove it himself.

Over the years, his Edhi Foundation grew into one of the largest volunteer ambulance services in the world. It also ran homes for orphans, shelters for women, and care for elderly people. His wife, Bilquis, a nurse, worked alongside him.

Edhi never wanted to be rich. He wore simple clothes and lived in a small room next to his office. He helped anyone in need, whatever their background. When he died in 2016, Pakistan honoured him with a state funeral.`,
older:`Abdul Sattar Edhi was born in 1928 in Bantva, Gujarat, in British India. His mother, who later became paralysed and mentally ill, shaped his sense of duty: he cared for her through years of illness, an experience that made him aware of how few services existed for the sick and vulnerable.

After Partition in 1947, his family moved to Karachi. Edhi began by setting up a free dispensary and, in 1951, laid the foundations of what became the Edhi Foundation. He bought a second-hand van to use as an ambulance and often drove it himself, collecting the injured and sick — and even unclaimed bodies, which he washed and buried with dignity.

The foundation grew into a vast network: thousands of ambulances, orphanages, shelters, homes for the elderly and disabled, and maternity services. In 1997 it was recognised as the world’s largest volunteer ambulance organisation. Edhi placed cradles outside his centres with a sign asking people not to abandon unwanted babies but to leave them safely in the cradle. Thousands of children were raised in his care. His wife, Bilquis Edhi, a nurse, ran much of the foundation’s work for women and children.

Edhi refused government funding and large conditional donations, relying on ordinary people’s contributions. He served people of every religion and background. He owned two sets of clothes and lived in a small room by his office.

He died in 2016 and was given a state funeral. His life is often summed up by his own conviction that humanity is the highest religion of service — that helping people in need is a duty for everyone.`,
talk:{little:'How did Edhi’s mother teach him to share?',young:'Edhi started with just one old van. Why do small beginnings matter?',older:'Edhi refused funding that came with conditions. Why might independence matter for a charity?'}},

{id:'ali',name:'Muhammad Ali',years:'1942–2016',era:'Modern times',place:'Louisville, USA',
little:`When Muhammad Ali was a boy, someone stole his bicycle. He was very upset.

A police officer who taught boxing told him, "You should learn to fight first." So he started training.

He worked very hard every day. He became one of the greatest boxers who ever lived!

Muhammad Ali was a Muslim. He also spent his life helping people in need and visiting sick children.`,
young:`Muhammad Ali was born in Louisville, Kentucky, in 1942. His name at birth was Cassius Clay.

When he was twelve, his bicycle was stolen. Angry, he told a police officer he wanted to beat up the thief. The officer, Joe Martin, also coached boxing. He told the boy he had better learn how to box first. That was the start of an amazing career.

In 1960 he won a gold medal at the Olympic Games in Rome. Four years later he became the heavyweight champion of the world. Around that time he became a Muslim and changed his name to Muhammad Ali.

Ali stood up for his beliefs, even when it cost him his title and years of his career. Later in life he became ill with Parkinson’s disease, but he kept helping people. He raised money for charities, visited people in need around the world, and lit the Olympic flame in 1996.`,
older:`Muhammad Ali was born Cassius Marcellus Clay Jr. in Louisville, Kentucky, in 1942, in a segregated United States. He took up boxing at twelve after his bicycle was stolen and a police officer, Joe Martin, suggested he learn to box. He won Olympic gold in the light heavyweight division at Rome in 1960, and in 1964 he defeated Sonny Liston to become world heavyweight champion.

Soon after, he announced he had joined the Nation of Islam and took the name Muhammad Ali. In 1975 he embraced mainstream Sunni Islam, and his faith deepened throughout his life.

In 1967 Ali refused to be drafted into the US Army during the Vietnam War, citing his religious beliefs. He was convicted, stripped of his title, and barred from boxing for over three years during his prime. In 1971 the US Supreme Court overturned his conviction. He returned to the ring and became heavyweight champion again in 1974 and once more in 1978.

Diagnosed with Parkinson’s syndrome in 1984, Ali shifted his energy to humanitarian work: supporting hunger relief, travelling on goodwill missions, and helping secure the release of hostages in Iraq in 1990. In 1996, his hands trembling, he lit the Olympic flame in Atlanta.

Ali died in 2016. His life raises big questions — about faith, conscience, and the price of standing by one’s principles — that people still discuss today.`,
talk:{little:'What did Muhammad Ali do when he felt upset?',young:'Ali kept helping people even when he was ill. What can you do to help others?',older:'Ali paid a high price for his principles. When is it worth standing firm, even at a cost?'}}
];
