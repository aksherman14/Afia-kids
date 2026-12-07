// The 25 prophets named in the Quran. Three reading levels each, following the Quran’s account.
// Prophets are never depicted or voiced. `ref` lists the verses each text draws on (scholar to check against tafsir).
const PROPHETS=[
{id:'adam',era:'Prophets',years:'',place:'',name:'Adam (peace be upon him)',ref:'Al-Baqarah 2:30–37',
little:`Allah made Adam, the very first person, from clay. He taught Adam the names of all things.

Adam and his wife Hawwa lived in a beautiful garden. When they made a mistake, they felt sorry and asked Allah to forgive them. Allah is kind, and He forgave them.`,
young:`Allah told the angels that He would place a new creation on the earth. He made Adam from clay and breathed life into him. Then Allah taught Adam the names of all things — something even the angels did not know.

Allah commanded the angels to bow to Adam, and they all did, except Iblis, who was proud and refused.

Adam and his wife lived in Paradise and could eat from everything except one tree. Shaytan tricked them, and they ate from it. Straight away they felt sorry. They prayed, "Our Lord, we have wronged ourselves," and Allah forgave them. Adam became the first prophet on earth.`,
older:`The Quran describes Allah announcing to the angels that He would place a khalifah — a successor or steward — on earth. The angels asked whether this creation would cause harm, and Allah answered that He knew what they did not. He created Adam from clay, taught him the names of all things, and showed the angels that Adam could name what they could not.

When Allah commanded the angels to prostrate to Adam, Iblis refused out of arrogance, claiming he was better because he was made from fire. This pride became the first disobedience.

Adam and his wife lived in the Garden, free to enjoy everything except one tree. Shaytan whispered to them, and they ate from it. Unlike Iblis, they did not argue or blame others: they admitted their mistake and repented with words Allah taught them. Allah accepted their repentance.

The story teaches that everyone makes mistakes, but the right response is humility and returning to Allah — not pride.`,talk:{little:'What did Adam and Hawwa do after their mistake?',young:'Why was Iblis’s pride so wrong?',older:'What is the difference between how Iblis and Adam reacted to their mistakes?'}},
{id:'idris',era:'Prophets',years:'',place:'',name:'Idris (peace be upon him)',ref:'Maryam 19:56–57, Al-Anbiya 21:85',
little:`Idris was a prophet. The Quran tells us he was a man of truth: he always told the truth.

The Quran also says he was patient. He stayed calm and kept doing good, even when things were hard.

Allah raised him to a high place. Allah counted him among the good and righteous people, and took him into His mercy.`,
young:`Idris is one of the prophets the Quran mentions by name. It describes him as a man of truth and a prophet, and says Allah raised him to a high station.

The Quran also lists him among the patient ones, together with Ismail and Dhul-Kifl.

We do not know many details of his life from the Quran, but we learn what mattered most about him: he was truthful, patient and close to Allah.`,
older:`The Quran mentions Idris briefly but with great honour. In Surah Maryam, Allah says: "And mention in the Book Idris. Indeed, he was a man of truth and a prophet. And We raised him to a high station." In Surah Al-Anbiya he is named among the patient, alongside Ismail and Dhul-Kifl, and among those Allah admitted into His mercy because they were righteous.

Many later traditions add stories about Idris — for example, that he was among the first to write with a pen — but these come from sources outside the Quran, and scholars treat them with caution.

His story reminds us that a person can be remembered forever not for fame or adventure, but for character: truthfulness and patience.`,talk:{little:'What does the Quran say Idris always told?',young:'Why do you think being truthful and patient matters so much?',older:'Why might Allah describe someone mainly by their character rather than their deeds?'}},
{id:'nuh',era:'Prophets',years:'',place:'',name:'Nuh (peace be upon him)',ref:'Hud 11:25–48, Nuh 71, Al-‘Ankabut 29:14',
little:`Prophet Nuh asked his people to worship only Allah, but most of them laughed at him.

Allah told Nuh to build a big ark. Nuh, the believers and pairs of animals went inside. A great flood came, and the ark carried them safely.`,
young:`Nuh called his people to worship Allah alone for a very long time — the Quran says 950 years. He spoke to them by day and by night, in public and in private. But most of them covered their ears and mocked him.

Allah told Nuh to build an ark. As he built it, people laughed at him. Then the flood came: water poured from the sky and burst from the earth. Nuh took the believers and a pair of every kind of animal onto the ark.

One of Nuh’s own sons refused to come aboard and was lost in the waves. When the water went down, the ark came to rest on Mount Judi, and the believers started life again.`,
older:`Nuh was sent to a people who had turned to idols. The Quran says he lived among them 950 years, calling them to worship Allah alone. In Surah Nuh he describes his efforts: he called them night and day, openly and secretly, and reminded them that Allah would forgive them and bless them with rain, wealth and children if they sought His forgiveness. Yet they put their fingers in their ears and persisted in arrogance.

Allah commanded Nuh to build the ark under His watch. The leaders mocked him as he worked. When the command came, water gushed from the earth and poured from the sky. Nuh brought aboard the believers and a pair of each kind of animal.

In one of the Quran’s most moving scenes, Nuh called to his son to join them, but the son replied that he would climb a mountain to escape. A wave came between them. Nuh asked Allah about his son, and Allah taught him that true family is bound by faith and righteous deeds.

The ark settled on Mount Judi. The story speaks of patience in calling to good, and of trusting Allah even when results seem slow.`,talk:{little:'What did Allah tell Nuh to build?',young:'Why do you think Nuh kept calling his people for so long?',older:'Nuh kept trying for a very long time. When is it hard to keep going?'}},
{id:'hud',era:'Prophets',years:'',place:'',name:'Hud (peace be upon him)',ref:'Hud 11:50–60, Al-Ahqaf 46:21–25, Al-Haqqah 69:6–8',
little:`The people of ‘Ad were very strong and built tall buildings. But they forgot Allah.

Prophet Hud told them to be thankful and worship Allah. When they refused, a strong wind came, and only Hud and the believers were saved.`,
young:`The people of ‘Ad lived in the south of Arabia. They were powerful and built great structures, and they thought no one was stronger than them.

Allah sent Prophet Hud, one of their own people, to remind them that all their strength came from Allah. He asked them to stop worshipping idols, to seek forgiveness, and to be grateful. He told them he wanted no reward from them.

But they mocked Hud and said their gods had made him crazy. Hud placed his trust in Allah. A furious, freezing wind blew for seven nights and eight days, and their great civilization was destroyed. Hud and those who believed with him were saved.`,
older:`‘Ad were a mighty people of ancient Arabia, often associated with the region of al-Ahqaf (the sand dunes). The Quran describes their strength and their great buildings, and how they boasted, "Who is greater than us in power?"

Allah sent Hud, one of their brothers, with a clear message: worship Allah alone, seek His forgiveness, and He will increase your strength and send abundant rain. Hud asked for no payment; his reward was with Allah.

The leaders accused him of foolishness and claimed their idols had harmed him. Hud responded with remarkable confidence: he called on them to plot against him together without delay, because he relied on Allah, "who holds every living creature by its forelock."

The punishment came as a cloud they mistook for rain — instead it was a violent, cold wind lasting seven nights and eight days. Hud and the believers were saved by Allah’s mercy.

The story warns against arrogance in power and wealth, and shows courage built on trust in Allah.`,talk:{little:'What did Hud ask his people to be?',young:'Why did Hud ask for no reward from his people?',older:'Why do you think strong people sometimes forget to be grateful?'}},
{id:'salih',era:'Prophets',years:'',place:'',name:'Salih (peace be upon him)',ref:'Hud 11:61–68, Ash-Shams 91',
little:`The people of Thamud carved houses into mountains. Prophet Salih told them to worship Allah.

Allah gave them a special she-camel as a sign. Salih said, "Do not hurt her." But some people hurt the camel, and they were punished.`,
young:`The people of Thamud lived after ‘Ad. They were skilled builders who carved homes into the rocky mountains.

Allah sent Prophet Salih to them. The people asked for a sign, and Allah sent a special she-camel. Salih told them to share their water with her: she would drink on one day, and they on another. He warned them not to harm her.

The people grew tired of the arrangement. The worst of them killed the camel. Salih warned that they had three days left. Then a mighty blast seized them, and they were found lifeless in their homes. Salih and the believers were saved.`,
older:`Thamud, successors to ‘Ad, lived in north-western Arabia, in the region of al-Hijr, where they carved houses from mountains. Allah sent their brother Salih to call them to worship Him alone and to seek His forgiveness.

Some of the people had once had hopes for Salih and were disappointed that he challenged the religion of their ancestors. They demanded a sign, and Allah sent a she-camel. Salih set a rule of sharing the water: a day for her and a day for them, and he warned that harming her would bring punishment.

The Quran describes how the most wretched among them was urged on and hamstrung the camel, and the people then mocked Salih to bring the promised punishment. After three days, a tremendous blast struck them.

The story is about honouring Allah’s signs, about fairness and sharing, and about how a whole community can share responsibility when it encourages or excuses wrongdoing.`,talk:{little:'What sign did Allah send to the people of Thamud?',young:'Why did Salih ask the people to share the water fairly?',older:'How can a whole group share the blame when it excuses wrongdoing?'}},
{id:'ibrahim',era:'Prophets',years:'',place:'',name:'Ibrahim (peace be upon him)',ref:'Al-An‘am 6:74–79, Al-Anbiya 21:51–70, Al-Baqarah 2:124–129',
little:`Ibrahim knew that statues cannot hear or help. He told people to worship only Allah.

Some angry people threw him into a fire. But Allah said, "O fire, be cool and safe for Ibrahim!" And Ibrahim was safe. Later, Ibrahim and his son Ismail built the Kaaba.`,
young:`Ibrahim grew up among people who worshipped statues. Even his father worshipped idols. Ibrahim thought carefully and asked: how can something that cannot hear, see or help be a god?

One day, while the people were away, he broke the idols but left the biggest one. It is told that he hung his axe on it. When the people returned, he told them to ask the big idol what happened. They admitted idols cannot speak — but they still grew angry.

They built a huge fire and threw Ibrahim into it. Allah commanded: "O fire, be coolness and safety for Ibrahim." He walked out unharmed.

Later, Ibrahim and his son Ismail raised the foundations of the Kaaba in Makkah, praying, "Our Lord, accept this from us."`,
older:`Ibrahim is honoured in the Quran as Khalilullah, the intimate friend of Allah, and as a model of pure monotheism. He reasoned with his father and his people about the worship of idols, and in one famous passage he reflects on a star, the moon and the sun, showing that whatever sets and disappears cannot be God.

He broke his people’s idols, leaving the largest intact, to make them confront the idea that their gods could not even protect themselves. Confronted, the people admitted the idols could not speak, yet chose anger over reflection. They threw him into a great fire, and Allah made the fire cool and safe.

Ibrahim faced many tests: leaving his homeland, leaving his wife Hajar and infant Ismail in the valley of Makkah by Allah’s command, and the trial of the sacrifice. Through each, he submitted to Allah.

With Ismail he raised the foundations of the Kaaba, praying for Allah to accept their work and to send a messenger from among the people of that land — a prayer Muslims see fulfilled in Prophet Muhammad ﷺ.`,talk:{little:'What did Allah tell the fire to be?',young:'Ibrahim asked good questions. Why is asking “why?” important?',older:'Ibrahim reasoned calmly with his people. How can you share the truth kindly with someone who disagrees?'}},
{id:'lut',era:'Prophets',years:'',place:'',name:'Lut (peace be upon him)',ref:'Hud 11:77–83, Al-‘Ankabut 29:28–35, Ash-Shu‘ara 26:160–175',
little:`Prophet Lut lived in a town where people did very bad things and would not stop. They even robbed travellers on the road.

Lut kept telling them, "Fear Allah and do what is right." But they did not listen.

Allah told Lut to leave the town at night with the believers. Allah saved them, and the town was destroyed.`,
young:`Lut was the nephew of Prophet Ibrahim. Allah sent him to a town whose people were doing shameful things openly, and who also robbed travellers.

Lut warned them many times to stop and to fear Allah. Instead of listening, they threatened to throw him out of the town.

Angels came to Lut and told him to leave at night with his family and not look back. His wife stayed behind with the wrongdoers. When morning came, the town was overturned and destroyed. Lut and the believers were saved.`,
older:`Lut, nephew of Ibrahim, was sent to the cities around Sodom. The Quran describes a community that openly practised shameful acts, committed highway robbery, and approved of wrongdoing in their gatherings. Lut warned them repeatedly, but they mocked him for wanting to stay pure and threatened to expel him.

Angels visited Ibrahim first with good news of a son, then went to Lut. The townspeople rushed to Lut’s house, and he pleaded with them, feeling helpless. The angels reassured him and told him to leave by night with his family, without turning back. His wife, who sided with the people, was not saved.

At dawn the city was turned upside down and stones rained upon it.

The story teaches the importance of standing for what is right even when you are alone, and shows that being related to a prophet does not save a person — only faith and righteous action do.`,talk:{little:'Who did Allah save?',young:'Why did Lut keep warning his people?',older:'Lut stood alone for what was right. What helps you do the right thing when others don’t?'}},
{id:'ismail',era:'Prophets',years:'',place:'',name:'Ismail (peace be upon him)',ref:'Al-Baqarah 2:127–129, As-Saffat 37:100–107, Maryam 19:54–55 (Zamzam: Bukhari 3364)',
little:`Ismail was the son of Prophet Ibrahim. When he was a baby in the dry valley of Makkah, his mother Hajar looked everywhere for water. Allah made the water of Zamzam flow for them.

Ismail grew up patient and good. He helped his father build the Kaaba, and the Quran says he always kept his promises.`,
young:`By Allah’s command, Ibrahim left his wife Hajar and baby Ismail in the dry valley of Makkah. When their water ran out, Hajar ran between the hills of Safa and Marwah looking for help. Allah made the spring of Zamzam burst from the ground. Pilgrims still walk between Safa and Marwah today.

When Ismail was older, Ibrahim saw in a dream that he was to sacrifice him. Ismail said, "Father, do as you are commanded. You will find me, if Allah wills, among the patient." Allah stopped the sacrifice and replaced it with a ram.

Ismail helped his father build the Kaaba. The Quran calls him true to his promise.`,
older:`Ismail, the elder son of Ibrahim through Hajar, grew up in the valley of Makkah. As an infant, he and his mother were left there by Allah’s command. Hajar’s search for water between Safa and Marwah, and the gushing of Zamzam, are remembered in the rites of Hajj and Umrah.

When Ismail reached the age of working alongside his father, Ibrahim told him of his dream. Ismail’s reply showed extraordinary faith and maturity: "O my father, do as you are commanded; you will find me, if Allah wills, of the patient." When both submitted, Allah called out that the vision had been fulfilled and ransomed Ismail with a great sacrifice — commemorated at Eid al-Adha.

Ismail and Ibrahim together raised the foundations of the Kaaba. The Quran praises Ismail as true to his promise, a messenger and prophet, who commanded his family to pray and give zakah.

The Arabs of the Hijaz, including Prophet Muhammad ﷺ, trace their ancestry to Ismail.`,talk:{little:'What water did Allah make flow for Ismail and Hajar?',young:'What does Ismail’s answer to his father tell us about his character?',older:'The Quran calls Ismail “true to his promise.” Why is keeping promises so important?'}},
{id:'ishaq',era:'Prophets',years:'',place:'',name:'Ishaq (peace be upon him)',ref:'Hud 11:69–73, As-Saffat 37:112–113',
little:`Prophet Ibrahim and his wife Sarah were very old and had no children together. One day guests came, and Ibrahim quickly brought them food. The guests were angels!

They brought good news: Ibrahim and Sarah would have a baby named Ishaq.

Sarah laughed with surprise and joy. Ishaq grew up to be a prophet too.`,
young:`Angels visited Prophet Ibrahim. He hurried to cook a roasted calf for his guests, but they did not eat — they were angels. They told him not to be afraid, because they brought good news: Ibrahim and his wife Sarah would have a son, Ishaq, and after him a grandson, Ya‘qub.

Sarah was amazed. She was old, and Ibrahim was old too. She asked how this could be. The angels answered that nothing is too wonderful for Allah.

Ishaq grew up to be a righteous prophet, and many prophets came from his descendants.`,
older:`Ishaq was the son of Ibrahim and Sarah, born when both were advanced in years. The Quran narrates the angels’ visit: Ibrahim, famous for generosity, quickly served his guests a roasted calf. When they did not eat, he felt uneasy, and they revealed they were angels sent to the people of Lut, bringing him the glad tidings of Ishaq and, after him, Ya‘qub.

Sarah’s astonishment is described with human tenderness: she wondered how an old woman and an old man could have a child. The angels replied, "Are you amazed at the decree of Allah? The mercy of Allah and His blessings be upon you, people of the house."

The Quran praises Ishaq as a prophet among the righteous, and blessings were placed on him and his father. From his line came Ya‘qub and the prophets of the Children of Israel.

The story is about hope, Allah’s power beyond normal expectations, and the blessing of generosity.`,talk:{little:'What good news did the angels bring?',young:'Ibrahim was generous to guests. How can we be good hosts?',older:'Sarah was amazed at news that seemed impossible. How does this story give us hope?'}},
{id:'yaqub',era:'Prophets',years:'',place:'',name:'Ya‘qub (peace be upon him)',ref:'Yusuf 12, Al-Baqarah 2:132–133',
little:`Ya‘qub was a prophet and the father of twelve sons, including Yusuf. When Yusuf was lost, Ya‘qub was very sad. But he never stopped trusting Allah.

He said, "Beautiful patience!" He told his sons never to lose hope in Allah’s mercy.

In the end, the whole family was together again.`,
young:`Prophet Ya‘qub, also called Israil, was the son of Ishaq and grandson of Ibrahim. He had twelve sons. He loved young Yusuf dearly, which made the older brothers jealous.

One day the brothers came home without Yusuf, saying a wolf had eaten him. Ya‘qub knew something was wrong. He said, "Beautiful patience — and Allah is the one whose help is sought."

For many years he grieved so much that his eyes went white. Yet he told his sons never to lose hope in Allah’s mercy. In the end, Yusuf’s shirt was placed on his face and his sight returned, and the family was united.

Before he died, he asked his sons, "What will you worship after me?" They answered: "Your God, the God of your fathers Ibrahim, Ismail and Ishaq — one God."`,
older:`Ya‘qub, son of Ishaq, is known by the title Israil, and his twelve sons became the tribes of the Children of Israel. His story is woven through Surah Yusuf, where he appears as a father of deep insight and patience.

When the brothers returned with Yusuf’s shirt stained with false blood, Ya‘qub recognized the lie but responded with "sabrun jamil" — beautiful patience, patience without complaint to people. Years later, when another son, Binyamin, was held in Egypt, his grief deepened; he turned away, saying, "I only complain of my sorrow and grief to Allah." He also urged his sons to search for Yusuf and his brother and never despair of Allah’s mercy.

When Yusuf’s shirt was cast over his face, his sight returned, and he reminded his sons that he knew from Allah what they did not. The family reunited in Egypt.

On his deathbed (Al-Baqarah 2:133), he asked his sons what they would worship after him — a father’s final concern being their faith.`,talk:{little:'What did Ya‘qub say when he was very sad?',young:'Why did Ya‘qub tell his sons never to lose hope?',older:'What is “beautiful patience”? How is it different from just waiting?'}},
{id:'yusuf',era:'Prophets',years:'',place:'',name:'Yusuf (peace be upon him)',ref:'Surah Yusuf (12)',
little:`Yusuf dreamed that the sun, the moon and eleven stars bowed to him. His jealous brothers threw him into a well!

Yusuf was taken to Egypt. He stayed good and honest, even in prison. Allah made him a great leader, and he forgave his brothers.`,
young:`As a boy, Yusuf dreamed that eleven stars, the sun and the moon bowed to him. His father Ya‘qub told him to keep it secret, because his brothers were jealous.

The brothers threw Yusuf into a well. Travellers found him and sold him in Egypt. He grew up in the house of a powerful official. When the official’s wife tried to lead him into wrongdoing, Yusuf refused — and was put in prison for years, even though he was innocent.

In prison he explained people’s dreams. Later he explained the king’s dream about seven fat cows and seven thin cows: seven good harvests would be followed by seven years of hunger. The king put Yusuf in charge of the food stores.

During the famine, his brothers came to buy food. Yusuf recognized them and forgave them: "No blame on you today."`,
older:`Surah Yusuf, which the Quran calls "the best of stories," follows Yusuf from childhood to leadership. His dream of eleven stars, the sun and the moon bowing to him foreshadows the end of the story.

Driven by jealousy, his brothers threw him into a well. Sold into slavery in Egypt, he was raised in the house of the ‘Aziz. When the ‘Aziz’s wife tried to lead him into sin, Yusuf sought refuge in Allah, choosing prison over sin: "My Lord, prison is dearer to me than what they invite me to."

In prison he interpreted the dreams of two fellow prisoners, using the opportunity to speak about worshipping Allah alone. Years later, the king’s dream of seven fat and seven lean cows reached him. Yusuf interpreted it and proposed a plan to store grain. Before leaving prison, he insisted his innocence be publicly established.

As minister over Egypt’s stores, he met his brothers during the famine. After testing them, he revealed himself and forgave them completely. The family was reunited, and the dream was fulfilled.

The story teaches patience, integrity under temptation, wise planning, and the power of forgiveness.`,talk:{little:'What did Yusuf do for his brothers at the end?',young:'Why did Yusuf stay honest, even when it meant going to prison?',older:'Yusuf forgave his brothers after everything. Why is forgiving strong, not weak?'}},
{id:'ayyub',era:'Prophets',years:'',place:'',name:'Ayyub (peace be upon him)',ref:'Al-Anbiya 21:83–84, Sad 38:41–44',
little:`Prophet Ayyub was tested with a long, hard illness, and he lost his family.

But Ayyub never complained about Allah. He prayed, "Harm has touched me, and You are the Most Merciful."

Allah answered him. He made a cool spring come out of the ground for him. Allah healed him and gave his family back to him, and more besides.`,
young:`Prophet Ayyub was blessed with wealth, children and good health. Then Allah tested him: he lost his wealth, his children and his health, and he suffered from illness for a long time.

Through it all, Ayyub stayed patient. He did not blame Allah. He simply called out to Him: "Harm has touched me, and You are the Most Merciful of the merciful."

Allah answered him. He told Ayyub to strike the ground with his foot, and a cool spring came out to wash in and drink from. He was healed, and Allah gave him back his family and more besides. The Quran says: "Indeed, We found him patient. What an excellent servant!"`,
older:`Ayyub is the Quran’s great example of patience (sabr) under severe hardship. He was tested with the loss of wealth, children and health over a long period. His prayer, recorded in Surah Al-Anbiya, is notable for its gentleness: he does not demand or complain, but simply describes his state and praises Allah’s mercy — "Indeed, adversity has touched me, and You are the Most Merciful of the merciful."

In Surah Sad, Allah tells him to strike the ground with his foot, revealing a cool spring for washing and drinking. Allah restored his family and doubled them as a mercy and a reminder for people of understanding.

The Quran concludes: "Indeed, We found him patient — an excellent servant; he was one who often turned back to Allah."

Ayyub’s story is a comfort for anyone facing illness or loss: patience does not mean pretending not to hurt, but turning to Allah with hope.`,talk:{little:'What did Ayyub do instead of complaining?',young:'Why do you think Ayyub’s prayer was so gentle?',older:'How can we help someone who is sick or going through a hard time?'}},
{id:'shuayb',era:'Prophets',years:'',place:'',name:'Shu‘ayb (peace be upon him)',ref:'Hud 11:84–95, Al-A‘raf 7:85–93',
little:`The people of Madyan cheated when they sold things. They gave people less than they paid for.

Prophet Shu‘ayb told them, "Worship Allah alone. Be fair! Measure and weigh honestly, and do not cheat people."

Most of them did not listen, and they were punished. Allah saved Shu‘ayb and the believers.`,
young:`Prophet Shu‘ayb was sent to the people of Madyan, who were traders. Many of them cheated: they used false scales and gave customers less than they paid for.

Shu‘ayb told them to worship Allah alone and to give full measure and weight. "Do not cheat people of their things, and do not spread corruption in the land," he said.

The people mocked him: "Does your prayer tell you to change how we do business?" Shu‘ayb was patient and wise, but most refused to listen. A terrible blast came, and Shu‘ayb and the believers were saved.`,
older:`Shu‘ayb was sent to Madyan, a trading people known for dishonest business. He called them to worship Allah alone and to stop short-changing people in measure and weight.

His message joined faith with economic fairness: "O my people, give full measure and weight in justice, and do not deprive people of their due, and do not commit abuse on the earth, spreading corruption." He reminded them that honest, lawful profit was better for them.

The people answered with sarcasm: "Does your prayer command you that we should leave what our fathers worshipped, or stop doing with our wealth what we please?" Shu‘ayb replied with a famous principle: "I only intend reform as much as I am able. My success is only through Allah."

Most rejected him, and punishment seized them.

The story shows that faith is not only about worship but also honesty in work and trade — a lesson for every marketplace, including online ones.`,talk:{little:'What did Shu‘ayb tell people to do when they sold things?',young:'Why does honesty in buying and selling matter so much?',older:'Shu‘ayb said, “I only intend reform as much as I am able.” What could you make better where you are?'}},
{id:'musa',era:'Prophets',years:'',place:'',name:'Musa (peace be upon him)',ref:'Ta-Ha 20, Al-Qasas 28',
little:`Baby Musa was put in a basket on the river to keep him safe. Allah took care of him.

When he grew up, Allah spoke to him and sent him to Pharaoh. Allah split the sea so Musa and his people could walk across safely.`,
young:`Pharaoh ruled Egypt cruelly and was harming the Children of Israel. Allah inspired Musa’s mother to put her baby in a basket on the river. The basket floated to Pharaoh’s own palace, and Pharaoh’s wife raised him — and Allah returned him to his mother to nurse.

As a man, Musa went to Madyan. On his way back, at Mount Tur, he saw a fire, and Allah spoke to him. Allah sent him and his brother Harun to Pharaoh with signs: his staff became a snake, and his hand shone white.

Pharaoh refused to free the people. At night Musa led them out of Egypt. With Pharaoh’s army behind them and the sea in front, Allah told Musa to strike the sea with his staff. It split into a path, and the believers crossed safely.`,
older:`Musa is the prophet mentioned most often in the Quran. Born when Pharaoh was killing the sons of the Children of Israel, he was placed in a chest on the river by his mother, following Allah’s inspiration. Pharaoh’s wife, Asiya, adopted him, and Allah returned him to his mother to nurse.

After accidentally killing a man while defending another, Musa fled to Madyan, where he married and worked for years. Returning, he saw a fire at Mount Tur, where Allah spoke to him directly — giving him the title Kalimullah. He was sent with Harun to Pharaoh with clear signs.

Pharaoh’s magicians, after seeing Musa’s staff devour their illusions, believed and refused to recant even under threat. Pharaoh persisted through many plagues. Musa led the Children of Israel out by night; when trapped at the sea, he trusted Allah: "Indeed, with me is my Lord; He will guide me." The sea parted, and Pharaoh’s army was drowned when it followed.

Musa later received the Torah. His story covers courage before tyranny, trust in Allah, and the long patience of leading a people.`,talk:{little:'Where was baby Musa put to keep him safe?',young:'How could Musa stay calm with the sea in front of him and an army behind?',older:'Musa said, “My Lord is with me.” When do you need that kind of trust?'}},
{id:'harun',era:'Prophets',years:'',place:'',name:'Harun (peace be upon him)',ref:'Ta-Ha 20:25–36, 90–94, Maryam 19:53',
little:`Harun was Musa’s brother. He was very good at speaking.

When Allah sent Musa to Pharaoh, Musa asked Allah to let Harun help him. Allah said yes, and made Harun a prophet too!

The two brothers worked together. Harun spoke kindly and tried to keep his people together on the right path.`,
young:`When Allah sent Musa to Pharaoh, Musa prayed: "My Lord, open my chest for me, make my task easy, untie the knot from my tongue, and give me a helper from my family — my brother Harun." Harun spoke more fluently than Musa, and Allah made him a prophet too.

The brothers stood together before Pharaoh.

Later, while Musa was away on the mountain receiving the Torah, some people began worshipping a golden calf. Harun warned them, "Your Lord is the Most Merciful — follow me!" Many refused. Harun was gentle and tried to keep the people together until Musa returned.`,
older:`Harun is an example of brotherhood in service. Musa’s prayer in Surah Ta-Ha asks Allah to strengthen him through Harun, who was more eloquent — and Allah granted it, making Harun a prophet as well.

When Musa went to the mountain for forty nights, he left Harun in charge. A man called as-Samiri led many people to worship a calf made of gold ornaments. Harun warned them clearly that this was a trial and that their Lord was the Most Merciful, urging them to follow him. They insisted on waiting for Musa.

On his return, Musa, in anger, seized his brother. Harun explained that he had feared causing division among the people. Musa then prayed for forgiveness for himself and his brother.

Harun’s story shows the value of working as a team, speaking with wisdom, and the difficult balance between firmness and keeping a community together.`,talk:{little:'Who did Musa ask Allah to send as his helper?',young:'How do Musa and Harun show good teamwork?',older:'Harun was afraid of dividing the people. How can you stay firm and still keep a group together?'}},
{id:'dhulkifl',era:'Prophets',years:'',place:'',name:'Dhul-Kifl (peace be upon him)',ref:'Al-Anbiya 21:85–86, Sad 38:48',
little:`Dhul-Kifl is named twice in the Quran. Many scholars say he was a prophet.

The Quran does not tell us his whole story. But Allah tells us the most important things about him.

He was patient. He was righteous, which means very good. Allah counted him among the best people, and Allah took him into His mercy.`,
young:`The Quran mentions Dhul-Kifl twice. Many scholars say he was a prophet; others say he was a very righteous man. In one place, Allah names him with Ismail and Idris and says they were all patient, and that Allah admitted them into His mercy because they were righteous. In another, he is counted among "the best."

The Quran does not tell us his full story. His name may mean "the one with a share" or "the one who fulfilled a responsibility." What we know for sure is what Allah tells us: he was patient, good and among the best.`,
older:`Dhul-Kifl appears in two brief passages. In Surah Al-Anbiya: "And Ismail and Idris and Dhul-Kifl — all were of the patient. And We admitted them into Our mercy; indeed, they were of the righteous." In Surah Sad he is listed among "the outstanding" or "the best."

Because the Quran gives no narrative, scholars differed about who he was. Some considered him a prophet; others a righteous man who took on a responsibility (kifl) and fulfilled it faithfully. Various identifications have been suggested, but none is certain.

His inclusion is itself a lesson: Allah honours patience and righteousness, whether or not people know the details of someone’s life.`,talk:{little:'What good things does Allah say about Dhul-Kifl?',young:'Why is it enough to know what Allah says about someone?',older:'Can someone be great even if few people know their story?'}},
{id:'dawud',era:'Prophets',years:'',place:'',name:'Dawud (peace be upon him)',ref:'Al-Baqarah 2:251, Saba 34:10–11, Al-Anbiya 21:79–80, Sad 38:17–26',
little:`Young Dawud was brave. A big army came with a giant warrior named Jalut. Dawud trusted Allah, and with Allah’s help he defeated Jalut.

Later Allah made Dawud a king and a prophet. Allah taught him to make strong armour from iron.

When Dawud praised Allah, the mountains and the birds praised Allah with him!`,
young:`When the army of King Talut faced the huge warrior Jalut (Goliath), many soldiers were afraid. But young Dawud trusted Allah, and with Allah’s help he defeated Jalut.

Allah later made Dawud a king and a prophet, and gave him wisdom and the Zabur (Psalms). Dawud had such a beautiful voice that the mountains and birds joined him in praising Allah.

Allah also made iron soft for him, and Dawud made strong, carefully linked armour. He worked with his own hands and ate from what he earned.`,
older:`Dawud first appears in the Quran as a young soldier in the army of Talut, facing the forces of Jalut. When many feared the enemy’s size, a faithful few said, "How many a small company has overcome a large company by permission of Allah." Dawud killed Jalut, and Allah granted him kingship and wisdom.

He received the Zabur. The Quran describes the mountains and birds glorifying Allah with him, and iron made soft for him so he could craft coats of mail with balanced links. The Prophet ﷺ praised Dawud for eating from the work of his own hands, and for his fasting — fasting every other day — and his night prayer.

The Quran also recounts Dawud judging a dispute between two men, then realizing he had been tested, and seeking forgiveness with humility.

His life joins courage, worship, craftsmanship and justice — a ruler who stayed a humble servant.`,talk:{little:'Who praised Allah together with Dawud?',young:'Dawud was a king but still worked with his hands. Why is that admirable?',older:'Dawud sought forgiveness after judging a dispute. Why is it good for leaders to admit mistakes?'}},
{id:'sulayman',era:'Prophets',years:'',place:'',name:'Sulayman (peace be upon him)',ref:'An-Naml 27:15–44, Saba 34:12',
little:`Sulayman was the son of Dawud. He was a king and a prophet. Allah taught him to understand the speech of birds!

Once his army was marching through a valley. A little ant called out, "Ants, go into your homes, so you are not stepped on!"

Sulayman heard it and smiled. He thanked Allah for all His gifts.`,
young:`Prophet Sulayman inherited the kingdom of his father Dawud. Allah gave him amazing gifts: he understood the speech of birds and animals, the wind moved at his command, and jinn worked for him.

One day his army marched through a valley of ants. An ant said, "Ants, go into your homes so Sulayman and his soldiers don’t crush you without noticing!" Sulayman heard it and smiled. He prayed to be thankful for Allah’s blessings.

A bird, the hoopoe, brought news of the Queen of Saba, whose people worshipped the sun. Sulayman sent her a letter beginning "In the name of Allah, the Most Merciful, the Most Kind." In the end, the queen submitted to Allah with Sulayman.`,
older:`Sulayman, son of Dawud, was granted a kingdom unlike any after him: understanding of the speech of birds, command of the wind, and jinn who built for him. Yet the Quran presents him above all as grateful.

In the valley of the ants, an ant urged its colony to shelter so Sulayman’s army would not crush them unknowingly. Sulayman smiled and prayed: "My Lord, enable me to be grateful for Your favour… and to do righteousness that pleases You."

Inspecting the birds, he noticed the hoopoe missing. It returned with news of Saba, ruled by a queen whose people worshipped the sun. Sulayman sent a letter beginning with "Bismillah ar-Rahman ar-Rahim." This is why the Basmala appears twice in Surah An-Naml (27:30). The queen consulted her advisers, sent gifts that Sulayman declined, and finally visited him. Seeing his palace and its glass floor, she recognized the truth and submitted to Allah.

The story shows power used with gratitude, justice even toward ants, and wise diplomacy.`,talk:{little:'What did the little ant tell the other ants?',young:'Sulayman noticed even a tiny ant. How can we be careful with small creatures?',older:'Sulayman used great power with gratitude. How can we use our own gifts with gratitude?'}},
{id:'ilyas',era:'Prophets',years:'',place:'',name:'Ilyas (peace be upon him)',ref:'As-Saffat 37:123–132, Al-An‘am 6:85',
little:`Prophet Ilyas lived among people who prayed to an idol called Ba‘l.

Ilyas asked them, "Will you not fear Allah? Why do you pray to an idol and leave Allah, the best Creator?"

Most people did not listen, but some sincere servants of Allah believed. Allah sends peace on him: "Peace be upon Ilyas."`,
young:`Allah sent Prophet Ilyas to a people who worshipped an idol named Ba‘l. Ilyas asked them: "Will you not fear Allah? Do you call on Ba‘l and leave the best of creators — Allah, your Lord and the Lord of your forefathers?"

Most of the people denied him, but some sincere servants of Allah believed. The Quran sends peace upon him: "Peace be upon Ilyas," and calls him one of Allah’s believing servants.`,
older:`Ilyas (Elijah) is mentioned in Surah As-Saffat and in Surah Al-An‘am among the righteous. He was sent to a people devoted to Ba‘l, a deity worshipped widely in the ancient Near East.

His message was direct: "Will you not be conscious of Allah? Do you call upon Ba‘l and abandon the best of creators — Allah, your Lord and the Lord of your first forefathers?" The people rejected him, except Allah’s sincere servants.

Allah honoured him with lasting mention: "Peace be upon Ilyas. Indeed, thus do We reward the doers of good. Indeed, he was of Our believing servants."

His story is short but powerful: the call to return from created things to the Creator, and the reward of being remembered with peace.`,talk:{little:'Who did Ilyas tell his people to worship?',young:'Why is it wrong to pray to an idol instead of the Creator?',older:'What does it mean to be remembered “with peace”?'}},
{id:'alyasa',era:'Prophets',years:'',place:'',name:'Al-Yasa‘ (peace be upon him)',ref:'Al-An‘am 6:86, Sad 38:48',
little:`Al-Yasa‘ is a prophet named twice in the Quran.

The Quran does not tell us his whole story. But Allah tells us that He guided him, and that Al-Yasa‘ was among the best people.

Allah chose him and other prophets above everyone else in their time. All the prophets called people to worship Allah alone.`,
young:`Al-Yasa‘ (known in English as Elisha) is mentioned twice in the Quran. Allah names him with Ismail, Yunus and Lut, and says each of them was preferred above the worlds. In Surah Sad he is listed among "the best."

Many scholars say he followed and continued the work of Prophet Ilyas. Like several prophets, his detailed story is not told in the Quran — but Allah’s praise tells us he was chosen and good.`,
older:`Al-Yasa‘ appears in Surah Al-An‘am, in a long list of prophets Allah guided, and in Surah Sad, among "the outstanding." Muslim scholars generally identify him with Elisha, the successor of Ilyas (Elijah), who continued calling the Children of Israel to worship Allah.

The Quran does not narrate his life, but its brief mentions place him firmly within the chain of guided prophets who were "preferred above the worlds" in their times.

His presence in the Quran reminds us that the work of guidance is often carried on by successors — people who continue the good their teachers began.`,talk:{little:'What does Allah say about Al-Yasa‘?',young:'Why might it be good to continue the work of someone who taught you?',older:'Who are people you learn from, and how can you continue their good work?'}},
{id:'yunus',era:'Prophets',years:'',place:'',name:'Yunus (peace be upon him)',ref:'Al-Anbiya 21:87–88, As-Saffat 37:139–148',
little:`Prophet Yunus left his people too soon and went on a ship. He ended up inside a big fish!

In the dark, he prayed: "There is no god but You. Glory be to You! I was wrong." Allah saved him.`,
young:`Prophet Yunus was sent to the people of Nineveh. When they did not listen, he became upset and left without Allah’s permission. He boarded a ship, but a storm came. Lots were drawn, and Yunus was thrown into the sea, where a huge fish swallowed him.

In the darkness of the fish, the sea and the night, Yunus called out: "There is no god but You. Glory be to You. Indeed, I have been of the wrongdoers."

Allah answered him. The fish released him onto the shore, weak and ill, and Allah made a plant grow to shade him. Then he returned to his people — and this time, they all believed!`,
older:`Yunus, also called Dhun-Nun ("the one of the fish"), was sent to a large population. Frustrated by their rejection, he departed in anger before receiving permission. On a laden ship, lots were cast and he was thrown overboard, and a great fish swallowed him.

In layers of darkness he made the prayer that the Prophet ﷺ later said no Muslim makes in distress without Allah answering: "La ilaha illa anta, subhanaka, inni kuntu minaz-zalimin" — There is no god but You; glory be to You; indeed I was among the wrongdoers. The Quran says that had he not been of those who glorify Allah, he would have remained in its belly until the Day of Resurrection.

He was cast onto open land, ill, and Allah grew a gourd plant over him. He was sent back to his people, numbering a hundred thousand or more, and they believed — the only people in the Quran described as turning back as a whole before punishment fell.

The story teaches patience in calling to good, admitting mistakes, and never giving up on Allah’s mercy.`,talk:{little:'What did Yunus say when he prayed in the dark?',young:'Why do you think Allah answered Yunus?',older:'Yunus said, “I was wrong.” Why is it brave to admit a mistake?'}},
{id:'zakariya',era:'Prophets',years:'',place:'',name:'Zakariya (peace be upon him)',ref:'Maryam 19:2–11, Al ‘Imran 3:37–41',
little:`Zakariya was an old prophet who had no children. He took care of young Maryam in the place of prayer. Whenever he visited her, she had food from Allah.

So Zakariya prayed quietly to Allah: "My Lord, give me a good child."

Allah answered his prayer and gave him a son named Yahya!`,
young:`Prophet Zakariya looked after young Maryam, who worshipped in the sanctuary. Whenever he visited her, he found food with her. She said, "It is from Allah."

Seeing this, Zakariya was inspired to ask Allah for something that seemed impossible. He was old and his wife could not have children, but he prayed quietly: "My Lord, my bones have weakened and my head is full of white hair, but I have never been disappointed in calling on You."

Allah gave him the good news of a son named Yahya — a name no one had been given before. As a sign, Zakariya could not speak to people for three days, except by gestures, while he praised Allah morning and evening.`,
older:`Zakariya was the guardian of Maryam in the sanctuary. Each time he entered her prayer chamber he found provision with her, and she explained, "It is from Allah. Indeed, Allah provides for whom He wills without account."

This moved Zakariya, elderly and with a wife who had been unable to bear children, to call upon his Lord in a private, quiet prayer. Surah Maryam preserves its tenderness: his bones had weakened, his hair turned white, yet he had never been unanswered in his prayers. He feared for the future of his family’s faith and asked for an heir.

Angels announced Yahya, a name given to no one before. When Zakariya asked how this could be, he was told it was easy for Allah, who created him when he was nothing. His sign was three days of silence toward people, while he glorified Allah morning and evening.

The story teaches us to pray with hope even when something seems impossible.`,talk:{little:'What did Zakariya ask Allah for?',young:'Why did Zakariya keep hoping, even when he was old?',older:'Zakariya prayed even when it seemed impossible. What would you ask Allah for?'}},
{id:'yahya',era:'Prophets',years:'',place:'',name:'Yahya (peace be upon him)',ref:'Maryam 19:12–15, Al ‘Imran 3:39',
little:`Yahya was the son of Prophet Zakariya. Allah made him a prophet and gave him wisdom when he was still a child.

Yahya was gentle and pure. He was kind to his parents and never proud or disobedient.

Allah said: "Peace be upon him the day he was born, the day he dies, and the day he is raised alive."`,
young:`Allah gave Zakariya a son named Yahya, and made him a prophet. Allah told him, "O Yahya, take the Scripture with strength," and gave him wisdom while he was still a child.

The Quran describes Yahya as gentle, pure and mindful of Allah. He was kind and dutiful to his parents, and he was never arrogant or disobedient.

Allah sent peace on him: "Peace be upon him the day he was born, the day he dies, and the day he is raised alive."`,
older:`Yahya (John) was the miraculous son of Zakariya. The Quran addresses him directly: "O Yahya, take the Scripture with determination," and says he was given judgement while still a boy, along with tenderness from Allah, purity and God-consciousness.

He was "dutiful to his parents, and he was not a disobedient tyrant." In Surah Al ‘Imran he is described as confirming a word from Allah — understood as Isa — and as honourable, chaste and a prophet among the righteous.

The Quran closes his mention with peace on the three great moments of every life: birth, death and resurrection.

Yahya’s life shows that wisdom and goodness are not only for grown-ups — even a young person can be strong in faith and kind to their parents.`,talk:{little:'How did Yahya treat his parents?',young:'What does it look like to be kind and dutiful to your parents?',older:'What could being “strong in faith” look like for a young person today?'}},
{id:'isa',era:'Prophets',years:'',place:'',name:'Isa (peace be upon him)',ref:'Maryam 19:16–36, Al ‘Imran 3:45–51',
little:`Maryam was a good and pure woman. By Allah’s will she had a baby boy, Isa, without a father.

Baby Isa spoke from his cradle and said he was Allah’s servant. When he grew up, he healed the sick by Allah’s permission.`,
young:`The angel Jibril came to Maryam and told her she would have a son. She asked how, since no man had touched her. The angel said this was easy for Allah.

When Isa was born, people accused Maryam of wrongdoing. She pointed to the baby — and Isa spoke from the cradle: "I am the servant of Allah. He has given me the Scripture and made me a prophet."

When he grew up, Allah gave Isa the Injil and miracles: by Allah’s permission he healed the blind and people with leprosy and brought the dead back to life. When his enemies plotted to kill him, Allah raised him up to Himself.`,
older:`Isa (Jesus) is the son of Maryam, whom the Quran honours as chosen above the women of the worlds and names a whole surah after. Jibril brought her the news of a pure son; she asked how, being untouched, and was told Allah creates what He wills by saying "Be."

Returning with her newborn, she faced accusation. By Allah’s instruction she kept silent and pointed to the child, who spoke: "Indeed, I am the servant of Allah. He has given me the Scripture and made me a prophet… and dutiful to my mother."

Isa received the Injil and performed miracles by Allah’s permission: making a bird from clay that became alive, healing the blind and those with leprosy, and raising the dead. He called people to worship Allah alone, saying, "Allah is my Lord and your Lord, so worship Him."

The Quran states that he was not killed or crucified, but Allah raised him to Himself, and Muslims believe he will return before the Last Day.

Muslims love and honour Isa as one of the five greatest messengers.`,talk:{little:'What did baby Isa say from the cradle?',young:'Isa’s first words were about being Allah’s servant. Why do you think that mattered?',older:'Isa called people to worship Allah alone. Why is that the same message all the prophets brought?'}},
{id:'muhammad',era:'Prophets',years:'',place:'',name:'Muhammad ﷺ',ref:'Al-Ahzab 33:40, Al-Anbiya 21:107',
little:`Prophet Muhammad ﷺ is the last prophet. The Quran calls him the "seal of the prophets." Allah sent him as a mercy to all the worlds.

He was honest, kind and gentle. He taught people to worship Allah alone and to care for the poor and for orphans.

Read his full story in Stories of great Muslims.`,
young:`Muhammad ﷺ is the last of the prophets — the Quran calls him the "seal of the prophets." Allah sent him as "a mercy to the worlds."

He was born in Makkah, received the Quran through the angel Jibril over twenty-three years, and taught people to worship Allah alone, to be honest, and to care for the poor, orphans, neighbours and animals.

You can read his full story, at your reading level, in the Stories of great Muslims section.`,
older:`Prophet Muhammad ﷺ completes the chain of prophethood that began with Adam. The Quran calls him "the Messenger of Allah and the seal of the prophets" (33:40) and says he was sent "only as a mercy to the worlds" (21:107).

Every earlier prophet in this list taught the same core message he brought: worship Allah alone and live with justice and good character. Muslims believe in and honour all of them, without making distinction among them in faith.

His full life story — from Makkah to Madinah — is in the Stories of great Muslims section, at all three reading levels.`,talk:{little:'Who is the last prophet?',young:'What did Muhammad ﷺ teach people to care for?',older:'What message did all the prophets share?'}}
];
