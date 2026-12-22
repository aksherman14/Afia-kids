# Noorani Qaida path: audio clips needed (648 clips)

Status: **none made yet.** The app plays nothing until a clip is added; it never uses the phone's own voice.
Owner's choice (Dec 22 2026): every clip is made with **Azure's voice** (free tier only, nothing paid). Before children get the
path, the scholar (or a qualified reciter) listens to every clip and rejects any with a wrong letter, vowel, length or tajweed.

## Settings for Azure
- Locale **ar-SA**, voice **ar-SA-HamedNeural** (or ar-SA-ZariyahNeural if the owner prefers a female voice; keep one voice for all).
- Speak the text in the "say exactly" column. Use SSML `<prosody rate="-25%">` so a child can follow. No music or effects.
- Mono MP3, 44.1 kHz (`audio-48khz-96kbitrate-mono-mp3` or similar), trimmed silence, saved as `audio/<id>.mp3`.
- After the scholar approves a clip, add its id to `QD_REC` in `src/content/qaida.js`.

## Known risks for the scholar to listen for
- Single syllables (بَ, أَبْ, أَبَّ) and letter names are short; a computer voice may add or drop a vowel, or say the wrong letter.
- Quran words: madd length, ghunnah on نّ and مّ, qalqalah on ق ط ب ج د with sukūn, and heavy letters (خ ص ض غ ط ق ظ).
- Opening letters of surahs: the voice reads the letter names; it cannot hold the long madd of the mushaf reading.
- Whether a single Quran word is read as written or with the stopping form is a scholar decision (sign-off list, item 1).

| id (file name) | shown in the app | say exactly | what it is | used in |
|---|---|---|---|---|
| `qd-n-627` | ا | أَلِف | The letter’s name: Alif | Lessons 1–2 |
| `qd-n-628` | ب | بَاء | The letter’s name: Bā | Lessons 1–2 |
| `qd-n-62a` | ت | تَاء | The letter’s name: Tā | Lessons 1–2 |
| `qd-n-62b` | ث | ثَاء | The letter’s name: Thā | Lessons 1–2 |
| `qd-n-62c` | ج | جِيم | The letter’s name: Jīm | Lessons 1–2 |
| `qd-n-62d` | ح | حَاء | The letter’s name: Ḥā | Lessons 1–2 |
| `qd-n-62e` | خ | خَاء | The letter’s name: Khā | Lessons 1–2 |
| `qd-n-62f` | د | دَال | The letter’s name: Dāl | Lessons 1–2 |
| `qd-n-630` | ذ | ذَال | The letter’s name: Dhāl | Lessons 1–2 |
| `qd-n-631` | ر | رَاء | The letter’s name: Rā | Lessons 1–2 |
| `qd-n-632` | ز | زَاي | The letter’s name: Zāy | Lessons 1–2 |
| `qd-n-633` | س | سِين | The letter’s name: Sīn | Lessons 1–2 |
| `qd-n-634` | ش | شِين | The letter’s name: Shīn | Lessons 1–2 |
| `qd-n-635` | ص | صَاد | The letter’s name: Ṣād | Lessons 1–2 |
| `qd-n-636` | ض | ضَاد | The letter’s name: Ḍād | Lessons 1–2 |
| `qd-n-637` | ط | طَاء | The letter’s name: Ṭā | Lessons 1–2 |
| `qd-n-638` | ظ | ظَاء | The letter’s name: Ẓā | Lessons 1–2 |
| `qd-n-639` | ع | عَيْن | The letter’s name: ʿAyn | Lessons 1–2 |
| `qd-n-63a` | غ | غَيْن | The letter’s name: Ghayn | Lessons 1–2 |
| `qd-n-641` | ف | فَاء | The letter’s name: Fā | Lessons 1–2 |
| `qd-n-642` | ق | قَاف | The letter’s name: Qāf | Lessons 1–2 |
| `qd-n-643` | ك | كَاف | The letter’s name: Kāf | Lessons 1–2 |
| `qd-n-644` | ل | لَام | The letter’s name: Lām | Lessons 1–2 |
| `qd-n-645` | م | مِيم | The letter’s name: Mīm | Lessons 1–2 |
| `qd-n-646` | ن | نُون | The letter’s name: Nūn | Lessons 1–2 |
| `qd-n-648` | و | وَاو | The letter’s name: Wāw | Lessons 1–2 |
| `qd-n-647` | ه | هَاء | The letter’s name: Hā | Lessons 1–2 |
| `qd-n-621` | ء | هَمْزَة | The letter’s name: Hamzah | Lessons 1–2 |
| `qd-n-64a` | ي | يَاء | The letter’s name: Yā | Lessons 1–2 |
| `qd-m-2-1` | الٓمٓ | أَلِف لَام مِيم | Opening letters, each read by its name (Al-Baqarah 2:1) | Lesson 3 |
| `qd-m-7-1` | الٓمٓصٓ | أَلِف لَام مِيم صَاد | Opening letters, each read by its name (Al-A'raf 7:1) | Lesson 3 |
| `qd-m-10-1` | الٓر | أَلِف لَام رَا | Opening letters, each read by its name (Yunus 10:1) | Lesson 3 |
| `qd-m-13-1` | الٓمٓر | أَلِف لَام مِيم رَا | Opening letters, each read by its name (Ar-Ra'd 13:1) | Lesson 3 |
| `qd-m-19-1` | كٓهيعٓصٓ | كَاف هَا يَا عَيْن صَاد | Opening letters, each read by its name (Maryam 19:1) | Lesson 3 |
| `qd-m-20-1` | طه | طَا هَا | Opening letters, each read by its name (Taha 20:1) | Lesson 3 |
| `qd-m-26-1` | طسٓمٓ | طَا سِين مِيم | Opening letters, each read by its name (Ash-Shu'ara 26:1) | Lesson 3 |
| `qd-m-27-1` | طسٓ | طَا سِين | Opening letters, each read by its name (An-Naml 27:1) | Lesson 3 |
| `qd-m-36-1` | يسٓ | يَا سِين | Opening letters, each read by its name (Ya-Sin 36:1) | Lesson 3 |
| `qd-m-38-1` | صٓ | صَاد | Opening letters, each read by its name (Sad 38:1) | Lesson 3 |
| `qd-m-40-1` | حمٓ | حَا مِيم | Opening letters, each read by its name (Ghafir 40:1) | Lesson 3 |
| `qd-m-42-2` | عٓسٓقٓ | عَيْن سِين قَاف | Opening letters, each read by its name (Ash-Shuraa 42:2) | Lesson 3 |
| `qd-m-50-1` | قٓ | قَاف | Opening letters, each read by its name (Qaf 50:1) | Lesson 3 |
| `qd-m-68-1` | نٓ | نُون | Opening letters, each read by its name (Al-Qalam 68:1) | Lesson 3 |
| `qd-s-628-64e` | بَ | بَ | Drill syllable: “ba” | Lesson 4, Lesson 6 |
| `qd-s-628-650` | بِ | بِ | Drill syllable: “bi” | Lesson 4, Lesson 6 |
| `qd-s-628-64f` | بُ | بُ | Drill syllable: “bu” | Lesson 4, Lesson 6 |
| `qd-s-62a-64e` | تَ | تَ | Drill syllable: “ta” | Lesson 4, Lesson 6 |
| `qd-s-62a-650` | تِ | تِ | Drill syllable: “ti” | Lesson 4, Lesson 6 |
| `qd-s-62a-64f` | تُ | تُ | Drill syllable: “tu” | Lesson 4, Lesson 6 |
| `qd-s-62b-64e` | ثَ | ثَ | Drill syllable: “tha” | Lesson 4, Lesson 6 |
| `qd-s-62b-650` | ثِ | ثِ | Drill syllable: “thi” | Lesson 4, Lesson 6 |
| `qd-s-62b-64f` | ثُ | ثُ | Drill syllable: “thu” | Lesson 4, Lesson 6 |
| `qd-s-62c-64e` | جَ | جَ | Drill syllable: “ja” | Lesson 4, Lesson 6 |
| `qd-s-62c-650` | جِ | جِ | Drill syllable: “ji” | Lesson 4, Lesson 6 |
| `qd-s-62c-64f` | جُ | جُ | Drill syllable: “ju” | Lesson 4, Lesson 6 |
| `qd-s-62d-64e` | حَ | حَ | Drill syllable: “ḥa” | Lesson 4, Lesson 6 |
| `qd-s-62d-650` | حِ | حِ | Drill syllable: “ḥi” | Lesson 4, Lesson 6 |
| `qd-s-62d-64f` | حُ | حُ | Drill syllable: “ḥu” | Lesson 4, Lesson 6 |
| `qd-s-62e-64e` | خَ | خَ | Drill syllable: “kha” | Lesson 4, Lesson 6 |
| `qd-s-62e-650` | خِ | خِ | Drill syllable: “khi” | Lesson 4, Lesson 6 |
| `qd-s-62e-64f` | خُ | خُ | Drill syllable: “khu” | Lesson 4, Lesson 6 |
| `qd-s-62f-64e` | دَ | دَ | Drill syllable: “da” | Lesson 4, Lesson 6 |
| `qd-s-62f-650` | دِ | دِ | Drill syllable: “di” | Lesson 4, Lesson 6 |
| `qd-s-62f-64f` | دُ | دُ | Drill syllable: “du” | Lesson 4, Lesson 6 |
| `qd-s-630-64e` | ذَ | ذَ | Drill syllable: “dha” | Lesson 4, Lesson 6 |
| `qd-s-630-650` | ذِ | ذِ | Drill syllable: “dhi” | Lesson 4, Lesson 6 |
| `qd-s-630-64f` | ذُ | ذُ | Drill syllable: “dhu” | Lesson 4, Lesson 6 |
| `qd-s-631-64e` | رَ | رَ | Drill syllable: “ra” | Lesson 4, Lesson 6 |
| `qd-s-631-650` | رِ | رِ | Drill syllable: “ri” | Lesson 4, Lesson 6 |
| `qd-s-631-64f` | رُ | رُ | Drill syllable: “ru” | Lesson 4, Lesson 6 |
| `qd-s-632-64e` | زَ | زَ | Drill syllable: “za” | Lesson 4, Lesson 6 |
| `qd-s-632-650` | زِ | زِ | Drill syllable: “zi” | Lesson 4, Lesson 6 |
| `qd-s-632-64f` | زُ | زُ | Drill syllable: “zu” | Lesson 4, Lesson 6 |
| `qd-s-633-64e` | سَ | سَ | Drill syllable: “sa” | Lesson 4, Lesson 6 |
| `qd-s-633-650` | سِ | سِ | Drill syllable: “si” | Lesson 4, Lesson 6 |
| `qd-s-633-64f` | سُ | سُ | Drill syllable: “su” | Lesson 4, Lesson 6 |
| `qd-s-634-64e` | شَ | شَ | Drill syllable: “sha” | Lesson 4, Lesson 6 |
| `qd-s-634-650` | شِ | شِ | Drill syllable: “shi” | Lesson 4, Lesson 6 |
| `qd-s-634-64f` | شُ | شُ | Drill syllable: “shu” | Lesson 4, Lesson 6 |
| `qd-s-635-64e` | صَ | صَ | Drill syllable: “ṣa” | Lesson 4, Lesson 6 |
| `qd-s-635-650` | صِ | صِ | Drill syllable: “ṣi” | Lesson 4, Lesson 6 |
| `qd-s-635-64f` | صُ | صُ | Drill syllable: “ṣu” | Lesson 4, Lesson 6 |
| `qd-s-636-64e` | ضَ | ضَ | Drill syllable: “ḍa” | Lesson 4, Lesson 6 |
| `qd-s-636-650` | ضِ | ضِ | Drill syllable: “ḍi” | Lesson 4, Lesson 6 |
| `qd-s-636-64f` | ضُ | ضُ | Drill syllable: “ḍu” | Lesson 4, Lesson 6 |
| `qd-s-637-64e` | طَ | طَ | Drill syllable: “ṭa” | Lesson 4, Lesson 6 |
| `qd-s-637-650` | طِ | طِ | Drill syllable: “ṭi” | Lesson 4, Lesson 6 |
| `qd-s-637-64f` | طُ | طُ | Drill syllable: “ṭu” | Lesson 4, Lesson 6 |
| `qd-s-638-64e` | ظَ | ظَ | Drill syllable: “ẓa” | Lesson 4, Lesson 6 |
| `qd-s-638-650` | ظِ | ظِ | Drill syllable: “ẓi” | Lesson 4, Lesson 6 |
| `qd-s-638-64f` | ظُ | ظُ | Drill syllable: “ẓu” | Lesson 4, Lesson 6 |
| `qd-s-639-64e` | عَ | عَ | Drill syllable: “ʿa” | Lesson 4, Lesson 6 |
| `qd-s-639-650` | عِ | عِ | Drill syllable: “ʿi” | Lesson 4, Lesson 6 |
| `qd-s-639-64f` | عُ | عُ | Drill syllable: “ʿu” | Lesson 4, Lesson 6 |
| `qd-s-63a-64e` | غَ | غَ | Drill syllable: “gha” | Lesson 4, Lesson 6 |
| `qd-s-63a-650` | غِ | غِ | Drill syllable: “ghi” | Lesson 4, Lesson 6 |
| `qd-s-63a-64f` | غُ | غُ | Drill syllable: “ghu” | Lesson 4, Lesson 6 |
| `qd-s-641-64e` | فَ | فَ | Drill syllable: “fa” | Lesson 4, Lesson 6 |
| `qd-s-641-650` | فِ | فِ | Drill syllable: “fi” | Lesson 4, Lesson 6 |
| `qd-s-641-64f` | فُ | فُ | Drill syllable: “fu” | Lesson 4, Lesson 6 |
| `qd-s-642-64e` | قَ | قَ | Drill syllable: “qa” | Lesson 4, Lesson 6 |
| `qd-s-642-650` | قِ | قِ | Drill syllable: “qi” | Lesson 4, Lesson 6 |
| `qd-s-642-64f` | قُ | قُ | Drill syllable: “qu” | Lesson 4, Lesson 6 |
| `qd-s-643-64e` | كَ | كَ | Drill syllable: “ka” | Lesson 4, Lesson 6 |
| `qd-s-643-650` | كِ | كِ | Drill syllable: “ki” | Lesson 4, Lesson 6 |
| `qd-s-643-64f` | كُ | كُ | Drill syllable: “ku” | Lesson 4, Lesson 6 |
| `qd-s-644-64e` | لَ | لَ | Drill syllable: “la” | Lesson 4, Lesson 6 |
| `qd-s-644-650` | لِ | لِ | Drill syllable: “li” | Lesson 4, Lesson 6 |
| `qd-s-644-64f` | لُ | لُ | Drill syllable: “lu” | Lesson 4, Lesson 6 |
| `qd-s-645-64e` | مَ | مَ | Drill syllable: “ma” | Lesson 4, Lesson 6 |
| `qd-s-645-650` | مِ | مِ | Drill syllable: “mi” | Lesson 4, Lesson 6 |
| `qd-s-645-64f` | مُ | مُ | Drill syllable: “mu” | Lesson 4, Lesson 6 |
| `qd-s-646-64e` | نَ | نَ | Drill syllable: “na” | Lesson 4, Lesson 6 |
| `qd-s-646-650` | نِ | نِ | Drill syllable: “ni” | Lesson 4, Lesson 6 |
| `qd-s-646-64f` | نُ | نُ | Drill syllable: “nu” | Lesson 4, Lesson 6 |
| `qd-s-648-64e` | وَ | وَ | Drill syllable: “wa” | Lesson 4, Lesson 6 |
| `qd-s-648-650` | وِ | وِ | Drill syllable: “wi” | Lesson 4, Lesson 6 |
| `qd-s-648-64f` | وُ | وُ | Drill syllable: “wu” | Lesson 4, Lesson 6 |
| `qd-s-647-64e` | هَ | هَ | Drill syllable: “ha” | Lesson 4, Lesson 6 |
| `qd-s-647-650` | هِ | هِ | Drill syllable: “hi” | Lesson 4, Lesson 6 |
| `qd-s-647-64f` | هُ | هُ | Drill syllable: “hu” | Lesson 4, Lesson 6 |
| `qd-s-64a-64e` | يَ | يَ | Drill syllable: “ya” | Lesson 4, Lesson 6 |
| `qd-s-64a-650` | يِ | يِ | Drill syllable: “yi” | Lesson 4, Lesson 6 |
| `qd-s-64a-64f` | يُ | يُ | Drill syllable: “yu” | Lesson 4, Lesson 6 |
| `qd-w-79-28-1` | رَفَعَ | رَفَعَ | Quran word, An-Nazi'at 79:28 (word 1) | Lesson 4 |
| `qd-w-87-2-2` | خَلَقَ | خَلَقَ | Quran word, Al-A'la 87:2 (word 2) | Lesson 4 |
| `qd-w-86-5-4` | خُلِقَ | خُلِقَ | Quran word, At-Tariq 86:5 (word 4) | Lesson 4 |
| `qd-w-90-3-3` | وَلَدَ | وَلَدَ | Quran word, Al-Balad 90:3 (word 3) | Lesson 4 |
| `qd-w-104-2-2` | جَمَعَ | جَمَعَ | Quran word, Al-Humazah 104:2 (word 2) | Lesson 4 |
| `qd-w-113-5-5` | حَسَدَ | حَسَدَ | Quran word, Al-Falaq 113:5 (word 5) | Lesson 4 |
| `qd-w-96-12-2` | أَمَرَ | أَمَرَ | Quran word, Al-'Alaq 96:12 (word 2) | Lesson 4 |
| `qd-w-82-7-2` | خَلَقَكَ | خَلَقَكَ | Quran word, Al-Infitar 82:7 (word 2) | Lesson 4 |
| `qd-s-628-64b-627` | بًا | بًا | Drill syllable: “ban” | Lesson 5, Lesson 6 |
| `qd-s-628-64d` | بٍ | بٍ | Drill syllable: “bin” | Lesson 5, Lesson 6 |
| `qd-s-628-64c` | بٌ | بٌ | Drill syllable: “bun” | Lesson 5, Lesson 6 |
| `qd-s-62a-64b-627` | تًا | تًا | Drill syllable: “tan” | Lesson 5, Lesson 6 |
| `qd-s-62a-64d` | تٍ | تٍ | Drill syllable: “tin” | Lesson 5, Lesson 6 |
| `qd-s-62a-64c` | تٌ | تٌ | Drill syllable: “tun” | Lesson 5, Lesson 6 |
| `qd-s-62b-64b-627` | ثًا | ثًا | Drill syllable: “than” | Lesson 5, Lesson 6 |
| `qd-s-62b-64d` | ثٍ | ثٍ | Drill syllable: “thin” | Lesson 5, Lesson 6 |
| `qd-s-62b-64c` | ثٌ | ثٌ | Drill syllable: “thun” | Lesson 5, Lesson 6 |
| `qd-s-62c-64b-627` | جًا | جًا | Drill syllable: “jan” | Lesson 5, Lesson 6 |
| `qd-s-62c-64d` | جٍ | جٍ | Drill syllable: “jin” | Lesson 5, Lesson 6 |
| `qd-s-62c-64c` | جٌ | جٌ | Drill syllable: “jun” | Lesson 5, Lesson 6 |
| `qd-s-62d-64b-627` | حًا | حًا | Drill syllable: “ḥan” | Lesson 5, Lesson 6 |
| `qd-s-62d-64d` | حٍ | حٍ | Drill syllable: “ḥin” | Lesson 5, Lesson 6 |
| `qd-s-62d-64c` | حٌ | حٌ | Drill syllable: “ḥun” | Lesson 5, Lesson 6 |
| `qd-s-62e-64b-627` | خًا | خًا | Drill syllable: “khan” | Lesson 5, Lesson 6 |
| `qd-s-62e-64d` | خٍ | خٍ | Drill syllable: “khin” | Lesson 5, Lesson 6 |
| `qd-s-62e-64c` | خٌ | خٌ | Drill syllable: “khun” | Lesson 5, Lesson 6 |
| `qd-s-62f-64b-627` | دًا | دًا | Drill syllable: “dan” | Lesson 5, Lesson 6 |
| `qd-s-62f-64d` | دٍ | دٍ | Drill syllable: “din” | Lesson 5, Lesson 6 |
| `qd-s-62f-64c` | دٌ | دٌ | Drill syllable: “dun” | Lesson 5, Lesson 6 |
| `qd-s-630-64b-627` | ذًا | ذًا | Drill syllable: “dhan” | Lesson 5, Lesson 6 |
| `qd-s-630-64d` | ذٍ | ذٍ | Drill syllable: “dhin” | Lesson 5, Lesson 6 |
| `qd-s-630-64c` | ذٌ | ذٌ | Drill syllable: “dhun” | Lesson 5, Lesson 6 |
| `qd-s-631-64b-627` | رًا | رًا | Drill syllable: “ran” | Lesson 5, Lesson 6 |
| `qd-s-631-64d` | رٍ | رٍ | Drill syllable: “rin” | Lesson 5, Lesson 6 |
| `qd-s-631-64c` | رٌ | رٌ | Drill syllable: “run” | Lesson 5, Lesson 6 |
| `qd-s-632-64b-627` | زًا | زًا | Drill syllable: “zan” | Lesson 5, Lesson 6 |
| `qd-s-632-64d` | زٍ | زٍ | Drill syllable: “zin” | Lesson 5, Lesson 6 |
| `qd-s-632-64c` | زٌ | زٌ | Drill syllable: “zun” | Lesson 5, Lesson 6 |
| `qd-s-633-64b-627` | سًا | سًا | Drill syllable: “san” | Lesson 5, Lesson 6 |
| `qd-s-633-64d` | سٍ | سٍ | Drill syllable: “sin” | Lesson 5, Lesson 6 |
| `qd-s-633-64c` | سٌ | سٌ | Drill syllable: “sun” | Lesson 5, Lesson 6 |
| `qd-s-634-64b-627` | شًا | شًا | Drill syllable: “shan” | Lesson 5, Lesson 6 |
| `qd-s-634-64d` | شٍ | شٍ | Drill syllable: “shin” | Lesson 5, Lesson 6 |
| `qd-s-634-64c` | شٌ | شٌ | Drill syllable: “shun” | Lesson 5, Lesson 6 |
| `qd-s-635-64b-627` | صًا | صًا | Drill syllable: “ṣan” | Lesson 5, Lesson 6 |
| `qd-s-635-64d` | صٍ | صٍ | Drill syllable: “ṣin” | Lesson 5, Lesson 6 |
| `qd-s-635-64c` | صٌ | صٌ | Drill syllable: “ṣun” | Lesson 5, Lesson 6 |
| `qd-s-636-64b-627` | ضًا | ضًا | Drill syllable: “ḍan” | Lesson 5, Lesson 6 |
| `qd-s-636-64d` | ضٍ | ضٍ | Drill syllable: “ḍin” | Lesson 5, Lesson 6 |
| `qd-s-636-64c` | ضٌ | ضٌ | Drill syllable: “ḍun” | Lesson 5, Lesson 6 |
| `qd-s-637-64b-627` | طًا | طًا | Drill syllable: “ṭan” | Lesson 5, Lesson 6 |
| `qd-s-637-64d` | طٍ | طٍ | Drill syllable: “ṭin” | Lesson 5, Lesson 6 |
| `qd-s-637-64c` | طٌ | طٌ | Drill syllable: “ṭun” | Lesson 5, Lesson 6 |
| `qd-s-638-64b-627` | ظًا | ظًا | Drill syllable: “ẓan” | Lesson 5, Lesson 6 |
| `qd-s-638-64d` | ظٍ | ظٍ | Drill syllable: “ẓin” | Lesson 5, Lesson 6 |
| `qd-s-638-64c` | ظٌ | ظٌ | Drill syllable: “ẓun” | Lesson 5, Lesson 6 |
| `qd-s-639-64b-627` | عًا | عًا | Drill syllable: “ʿan” | Lesson 5, Lesson 6 |
| `qd-s-639-64d` | عٍ | عٍ | Drill syllable: “ʿin” | Lesson 5, Lesson 6 |
| `qd-s-639-64c` | عٌ | عٌ | Drill syllable: “ʿun” | Lesson 5, Lesson 6 |
| `qd-s-63a-64b-627` | غًا | غًا | Drill syllable: “ghan” | Lesson 5, Lesson 6 |
| `qd-s-63a-64d` | غٍ | غٍ | Drill syllable: “ghin” | Lesson 5, Lesson 6 |
| `qd-s-63a-64c` | غٌ | غٌ | Drill syllable: “ghun” | Lesson 5, Lesson 6 |
| `qd-s-641-64b-627` | فًا | فًا | Drill syllable: “fan” | Lesson 5, Lesson 6 |
| `qd-s-641-64d` | فٍ | فٍ | Drill syllable: “fin” | Lesson 5, Lesson 6 |
| `qd-s-641-64c` | فٌ | فٌ | Drill syllable: “fun” | Lesson 5, Lesson 6 |
| `qd-s-642-64b-627` | قًا | قًا | Drill syllable: “qan” | Lesson 5, Lesson 6 |
| `qd-s-642-64d` | قٍ | قٍ | Drill syllable: “qin” | Lesson 5, Lesson 6 |
| `qd-s-642-64c` | قٌ | قٌ | Drill syllable: “qun” | Lesson 5, Lesson 6 |
| `qd-s-643-64b-627` | كًا | كًا | Drill syllable: “kan” | Lesson 5, Lesson 6 |
| `qd-s-643-64d` | كٍ | كٍ | Drill syllable: “kin” | Lesson 5, Lesson 6 |
| `qd-s-643-64c` | كٌ | كٌ | Drill syllable: “kun” | Lesson 5, Lesson 6 |
| `qd-s-644-64b-627` | لًا | لًا | Drill syllable: “lan” | Lesson 5, Lesson 6 |
| `qd-s-644-64d` | لٍ | لٍ | Drill syllable: “lin” | Lesson 5, Lesson 6 |
| `qd-s-644-64c` | لٌ | لٌ | Drill syllable: “lun” | Lesson 5, Lesson 6 |
| `qd-s-645-64b-627` | مًا | مًا | Drill syllable: “man” | Lesson 5, Lesson 6 |
| `qd-s-645-64d` | مٍ | مٍ | Drill syllable: “min” | Lesson 5, Lesson 6 |
| `qd-s-645-64c` | مٌ | مٌ | Drill syllable: “mun” | Lesson 5, Lesson 6 |
| `qd-s-646-64b-627` | نًا | نًا | Drill syllable: “nan” | Lesson 5, Lesson 6 |
| `qd-s-646-64d` | نٍ | نٍ | Drill syllable: “nin” | Lesson 5, Lesson 6 |
| `qd-s-646-64c` | نٌ | نٌ | Drill syllable: “nun” | Lesson 5, Lesson 6 |
| `qd-s-648-64b-627` | وًا | وًا | Drill syllable: “wan” | Lesson 5, Lesson 6 |
| `qd-s-648-64d` | وٍ | وٍ | Drill syllable: “win” | Lesson 5, Lesson 6 |
| `qd-s-648-64c` | وٌ | وٌ | Drill syllable: “wun” | Lesson 5, Lesson 6 |
| `qd-s-647-64b-627` | هًا | هًا | Drill syllable: “han” | Lesson 5, Lesson 6 |
| `qd-s-647-64d` | هٍ | هٍ | Drill syllable: “hin” | Lesson 5, Lesson 6 |
| `qd-s-647-64c` | هٌ | هٌ | Drill syllable: “hun” | Lesson 5, Lesson 6 |
| `qd-s-64a-64b-627` | يًا | يًا | Drill syllable: “yan” | Lesson 5, Lesson 6 |
| `qd-s-64a-64d` | يٍ | يٍ | Drill syllable: “yin” | Lesson 5, Lesson 6 |
| `qd-s-64a-64c` | يٌ | يٌ | Drill syllable: “yun” | Lesson 5, Lesson 6 |
| `qd-w-80-15-2` | سَفَرَةٍ | سَفَرَةٍ | Quran word, 'Abasa 80:15 (word 2) | Lesson 5 |
| `qd-w-80-16-2` | بَرَرَةٍ | بَرَرَةٍ | Quran word, 'Abasa 80:16 (word 2) | Lesson 5 |
| `qd-w-96-2-4` | عَلَقٍ | عَلَقٍ | Quran word, Al-'Alaq 96:2 (word 4) | Lesson 5 |
| `qd-w-90-4-5` | كَبَدٍ | كَبَدٍ | Quran word, Al-Balad 90:4 (word 5) | Lesson 5 |
| `qd-w-88-13-2` | سُرُرٌ | سُرُرٌ | Quran word, Al-Ghashiyah 88:13 (word 2) | Lesson 5 |
| `qd-w-98-3-2` | كُتُبٌ | كُتُبٌ | Quran word, Al-Bayyinah 98:3 (word 2) | Lesson 5 |
| `qd-w-112-1-4` | أَحَدٌ | أَحَدٌ | Quran word, Al-Ikhlas 112:1 (word 4) | Lesson 5 |
| `qd-w-84-19-2` | طَبَقًا | طَبَقًا | Quran word, Al-Inshiqaq 84:19 (word 2) | Lesson 5 |
| `qd-w-98-8-12` | أَبَدًا | أَبَدًا | Quran word, Al-Bayyinah 98:8 (word 12) | Lesson 5 |
| `qd-w-98-2-5` | صُحُفًا | صُحُفًا | Quran word, Al-Bayyinah 98:2 (word 5) | Lesson 5 |
| `qd-w-82-7-4` | فَعَدَلَكَ | فَعَدَلَكَ | Quran word, Al-Infitar 82:7 (word 4) | Lesson 6 |
| `qd-w-93-7-1` | وَوَجَدَكَ | وَوَجَدَكَ | Quran word, Ad-Duhaa 93:7 (word 1) | Lesson 6 |
| `qd-w-111-2-6` | كَسَبَ | كَسَبَ | Quran word, Al-Masad 111:2 (word 6) | Lesson 6 |
| `qd-w-113-3-5` | وَقَبَ | وَقَبَ | Quran word, Al-Falaq 113:3 (word 5) | Lesson 6 |
| `qd-w-89-5-4` | قَسَمٌ | قَسَمٌ | Quran word, Al-Fajr 89:5 (word 4) | Lesson 6 |
| `qd-w-90-13-2` | رَقَبَةٍ | رَقَبَةٍ | Quran word, Al-Balad 90:13 (word 2) | Lesson 6 |
| `qd-w-104-9-2` | عَمَدٍ | عَمَدٍ | Quran word, Al-Humazah 104:9 (word 2) | Lesson 6 |
| `qd-w-84-19-4` | طَبَقٍ | طَبَقٍ | Quran word, Al-Inshiqaq 84:19 (word 4) | Lesson 6 |
| `qd-w-80-28-1` | وَعِنَبًا | وَعِنَبًا | Quran word, 'Abasa 80:28 (word 1) | Lesson 6 |
| `qd-w-89-6-4` | فَعَلَ | فَعَلَ | Quran word, Al-Fajr 89:6 (word 4) | Lesson 6 |
| `qd-s-628-64e-670` | بَٰ | بَٰ | Drill syllable: “bā” | Lesson 7, Lesson 9 |
| `qd-s-62a-64e-670` | تَٰ | تَٰ | Drill syllable: “tā” | Lesson 7, Lesson 9 |
| `qd-s-62b-64e-670` | ثَٰ | ثَٰ | Drill syllable: “thā” | Lesson 7, Lesson 9 |
| `qd-s-62c-64e-670` | جَٰ | جَٰ | Drill syllable: “jā” | Lesson 7, Lesson 9 |
| `qd-s-62d-64e-670` | حَٰ | حَٰ | Drill syllable: “ḥā” | Lesson 7, Lesson 9 |
| `qd-s-62e-64e-670` | خَٰ | خَٰ | Drill syllable: “khā” | Lesson 7, Lesson 9 |
| `qd-s-62f-64e-670` | دَٰ | دَٰ | Drill syllable: “dā” | Lesson 7, Lesson 9 |
| `qd-s-630-64e-670` | ذَٰ | ذَٰ | Drill syllable: “dhā” | Lesson 7, Lesson 9 |
| `qd-s-631-64e-670` | رَٰ | رَٰ | Drill syllable: “rā” | Lesson 7, Lesson 9 |
| `qd-s-632-64e-670` | زَٰ | زَٰ | Drill syllable: “zā” | Lesson 7, Lesson 9 |
| `qd-s-633-64e-670` | سَٰ | سَٰ | Drill syllable: “sā” | Lesson 7, Lesson 9 |
| `qd-s-634-64e-670` | شَٰ | شَٰ | Drill syllable: “shā” | Lesson 7, Lesson 9 |
| `qd-s-635-64e-670` | صَٰ | صَٰ | Drill syllable: “ṣā” | Lesson 7, Lesson 9 |
| `qd-s-636-64e-670` | ضَٰ | ضَٰ | Drill syllable: “ḍā” | Lesson 7, Lesson 9 |
| `qd-s-637-64e-670` | طَٰ | طَٰ | Drill syllable: “ṭā” | Lesson 7, Lesson 9 |
| `qd-s-638-64e-670` | ظَٰ | ظَٰ | Drill syllable: “ẓā” | Lesson 7, Lesson 9 |
| `qd-s-639-64e-670` | عَٰ | عَٰ | Drill syllable: “ʿā” | Lesson 7, Lesson 9 |
| `qd-s-63a-64e-670` | غَٰ | غَٰ | Drill syllable: “ghā” | Lesson 7, Lesson 9 |
| `qd-s-641-64e-670` | فَٰ | فَٰ | Drill syllable: “fā” | Lesson 7, Lesson 9 |
| `qd-s-642-64e-670` | قَٰ | قَٰ | Drill syllable: “qā” | Lesson 7, Lesson 9 |
| `qd-s-643-64e-670` | كَٰ | كَٰ | Drill syllable: “kā” | Lesson 7, Lesson 9 |
| `qd-s-644-64e-670` | لَٰ | لَٰ | Drill syllable: “lā” | Lesson 7, Lesson 9 |
| `qd-s-645-64e-670` | مَٰ | مَٰ | Drill syllable: “mā” | Lesson 7, Lesson 9 |
| `qd-s-646-64e-670` | نَٰ | نَٰ | Drill syllable: “nā” | Lesson 7, Lesson 9 |
| `qd-s-648-64e-670` | وَٰ | وَٰ | Drill syllable: “wā” | Lesson 7, Lesson 9 |
| `qd-s-647-64e-670` | هَٰ | هَٰ | Drill syllable: “hā” | Lesson 7, Lesson 9 |
| `qd-s-64a-64e-670` | يَٰ | يَٰ | Drill syllable: “yā” | Lesson 7, Lesson 9 |
| `qd-w-78-39-1` | ذَٰلِكَ | ذَٰلِكَ | Quran word, An-Naba 78:39 (word 1) | Lesson 7 |
| `qd-w-83-7-3` | كِتَٰبَ | كِتَٰبَ | Quran word, Al-Mutaffifin 83:7 (word 3) | Lesson 7 |
| `qd-w-84-7-4` | كِتَٰبَهُۥ | كِتَٰبَهُۥ | Quran word, Al-Inshiqaq 84:7 (word 4) | Lesson 7 |
| `qd-w-83-26-1` | خِتَٰمُهُۥ | خِتَٰمُهُۥ | Quran word, Al-Mutaffifin 83:26 (word 1) | Lesson 7 |
| `qd-w-80-6-2` | لَهُۥ | لَهُۥ | Quran word, 'Abasa 80:6 (word 2) | Lesson 7 |
| `qd-w-80-18-4` | خَلَقَهُۥ | خَلَقَهُۥ | Quran word, 'Abasa 80:18 (word 4) | Lesson 7 |
| `qd-w-78-15-2` | بِهِۦ | بِهِۦ | Quran word, An-Naba 78:15 (word 2) | Lesson 7 |
| `qd-w-79-36-4` | يَرَىٰ | يَرَىٰ | Quran word, An-Nazi'at 79:36 (word 4) | Lesson 7 |
| `qd-w-79-35-5` | سَعَىٰ | سَعَىٰ | Quran word, An-Nazi'at 79:35 (word 5) | Lesson 7 |
| `qd-w-83-14-4` | عَلَىٰ | عَلَىٰ | Quran word, Al-Mutaffifin 83:14 (word 4) | Lesson 7 |
| `qd-s-628-64e-627` | بَا | بَا | Drill syllable: “bā” | Lesson 8, Lesson 9 |
| `qd-s-628-64f-648` | بُو | بُو | Drill syllable: “bū” | Lesson 8, Lesson 9 |
| `qd-s-628-650-64a` | بِي | بِي | Drill syllable: “bī” | Lesson 8, Lesson 9 |
| `qd-s-628-64e-64a-652` | بَيْ | بَيْ | Drill syllable: “bay” | Lesson 8, Lesson 9 |
| `qd-s-628-64e-648-652` | بَوْ | بَوْ | Drill syllable: “baw” | Lesson 8, Lesson 9 |
| `qd-s-62a-64e-627` | تَا | تَا | Drill syllable: “tā” | Lesson 8, Lesson 9 |
| `qd-s-62a-64f-648` | تُو | تُو | Drill syllable: “tū” | Lesson 8, Lesson 9 |
| `qd-s-62a-650-64a` | تِي | تِي | Drill syllable: “tī” | Lesson 8, Lesson 9 |
| `qd-s-62a-64e-64a-652` | تَيْ | تَيْ | Drill syllable: “tay” | Lesson 8, Lesson 9 |
| `qd-s-62a-64e-648-652` | تَوْ | تَوْ | Drill syllable: “taw” | Lesson 8, Lesson 9 |
| `qd-s-62b-64e-627` | ثَا | ثَا | Drill syllable: “thā” | Lesson 8, Lesson 9 |
| `qd-s-62b-64f-648` | ثُو | ثُو | Drill syllable: “thū” | Lesson 8, Lesson 9 |
| `qd-s-62b-650-64a` | ثِي | ثِي | Drill syllable: “thī” | Lesson 8, Lesson 9 |
| `qd-s-62b-64e-64a-652` | ثَيْ | ثَيْ | Drill syllable: “thay” | Lesson 8, Lesson 9 |
| `qd-s-62b-64e-648-652` | ثَوْ | ثَوْ | Drill syllable: “thaw” | Lesson 8, Lesson 9 |
| `qd-s-62c-64e-627` | جَا | جَا | Drill syllable: “jā” | Lesson 8, Lesson 9 |
| `qd-s-62c-64f-648` | جُو | جُو | Drill syllable: “jū” | Lesson 8, Lesson 9 |
| `qd-s-62c-650-64a` | جِي | جِي | Drill syllable: “jī” | Lesson 8, Lesson 9 |
| `qd-s-62c-64e-64a-652` | جَيْ | جَيْ | Drill syllable: “jay” | Lesson 8, Lesson 9 |
| `qd-s-62c-64e-648-652` | جَوْ | جَوْ | Drill syllable: “jaw” | Lesson 8, Lesson 9 |
| `qd-s-62d-64e-627` | حَا | حَا | Drill syllable: “ḥā” | Lesson 8, Lesson 9 |
| `qd-s-62d-64f-648` | حُو | حُو | Drill syllable: “ḥū” | Lesson 8, Lesson 9 |
| `qd-s-62d-650-64a` | حِي | حِي | Drill syllable: “ḥī” | Lesson 8, Lesson 9 |
| `qd-s-62d-64e-64a-652` | حَيْ | حَيْ | Drill syllable: “ḥay” | Lesson 8, Lesson 9 |
| `qd-s-62d-64e-648-652` | حَوْ | حَوْ | Drill syllable: “ḥaw” | Lesson 8, Lesson 9 |
| `qd-s-62e-64e-627` | خَا | خَا | Drill syllable: “khā” | Lesson 8, Lesson 9 |
| `qd-s-62e-64f-648` | خُو | خُو | Drill syllable: “khū” | Lesson 8, Lesson 9 |
| `qd-s-62e-650-64a` | خِي | خِي | Drill syllable: “khī” | Lesson 8, Lesson 9 |
| `qd-s-62e-64e-64a-652` | خَيْ | خَيْ | Drill syllable: “khay” | Lesson 8, Lesson 9 |
| `qd-s-62e-64e-648-652` | خَوْ | خَوْ | Drill syllable: “khaw” | Lesson 8, Lesson 9 |
| `qd-s-62f-64e-627` | دَا | دَا | Drill syllable: “dā” | Lesson 8, Lesson 9 |
| `qd-s-62f-64f-648` | دُو | دُو | Drill syllable: “dū” | Lesson 8, Lesson 9 |
| `qd-s-62f-650-64a` | دِي | دِي | Drill syllable: “dī” | Lesson 8, Lesson 9 |
| `qd-s-62f-64e-64a-652` | دَيْ | دَيْ | Drill syllable: “day” | Lesson 8, Lesson 9 |
| `qd-s-62f-64e-648-652` | دَوْ | دَوْ | Drill syllable: “daw” | Lesson 8, Lesson 9 |
| `qd-s-630-64e-627` | ذَا | ذَا | Drill syllable: “dhā” | Lesson 8, Lesson 9 |
| `qd-s-630-64f-648` | ذُو | ذُو | Drill syllable: “dhū” | Lesson 8, Lesson 9 |
| `qd-s-630-650-64a` | ذِي | ذِي | Drill syllable: “dhī” | Lesson 8, Lesson 9 |
| `qd-s-630-64e-64a-652` | ذَيْ | ذَيْ | Drill syllable: “dhay” | Lesson 8, Lesson 9 |
| `qd-s-630-64e-648-652` | ذَوْ | ذَوْ | Drill syllable: “dhaw” | Lesson 8, Lesson 9 |
| `qd-s-631-64e-627` | رَا | رَا | Drill syllable: “rā” | Lesson 8, Lesson 9 |
| `qd-s-631-64f-648` | رُو | رُو | Drill syllable: “rū” | Lesson 8, Lesson 9 |
| `qd-s-631-650-64a` | رِي | رِي | Drill syllable: “rī” | Lesson 8, Lesson 9 |
| `qd-s-631-64e-64a-652` | رَيْ | رَيْ | Drill syllable: “ray” | Lesson 8, Lesson 9 |
| `qd-s-631-64e-648-652` | رَوْ | رَوْ | Drill syllable: “raw” | Lesson 8, Lesson 9 |
| `qd-s-632-64e-627` | زَا | زَا | Drill syllable: “zā” | Lesson 8, Lesson 9 |
| `qd-s-632-64f-648` | زُو | زُو | Drill syllable: “zū” | Lesson 8, Lesson 9 |
| `qd-s-632-650-64a` | زِي | زِي | Drill syllable: “zī” | Lesson 8, Lesson 9 |
| `qd-s-632-64e-64a-652` | زَيْ | زَيْ | Drill syllable: “zay” | Lesson 8, Lesson 9 |
| `qd-s-632-64e-648-652` | زَوْ | زَوْ | Drill syllable: “zaw” | Lesson 8, Lesson 9 |
| `qd-s-633-64e-627` | سَا | سَا | Drill syllable: “sā” | Lesson 8, Lesson 9 |
| `qd-s-633-64f-648` | سُو | سُو | Drill syllable: “sū” | Lesson 8, Lesson 9 |
| `qd-s-633-650-64a` | سِي | سِي | Drill syllable: “sī” | Lesson 8, Lesson 9 |
| `qd-s-633-64e-64a-652` | سَيْ | سَيْ | Drill syllable: “say” | Lesson 8, Lesson 9 |
| `qd-s-633-64e-648-652` | سَوْ | سَوْ | Drill syllable: “saw” | Lesson 8, Lesson 9 |
| `qd-s-634-64e-627` | شَا | شَا | Drill syllable: “shā” | Lesson 8, Lesson 9 |
| `qd-s-634-64f-648` | شُو | شُو | Drill syllable: “shū” | Lesson 8, Lesson 9 |
| `qd-s-634-650-64a` | شِي | شِي | Drill syllable: “shī” | Lesson 8, Lesson 9 |
| `qd-s-634-64e-64a-652` | شَيْ | شَيْ | Drill syllable: “shay” | Lesson 8, Lesson 9 |
| `qd-s-634-64e-648-652` | شَوْ | شَوْ | Drill syllable: “shaw” | Lesson 8, Lesson 9 |
| `qd-s-635-64e-627` | صَا | صَا | Drill syllable: “ṣā” | Lesson 8, Lesson 9 |
| `qd-s-635-64f-648` | صُو | صُو | Drill syllable: “ṣū” | Lesson 8, Lesson 9 |
| `qd-s-635-650-64a` | صِي | صِي | Drill syllable: “ṣī” | Lesson 8, Lesson 9 |
| `qd-s-635-64e-64a-652` | صَيْ | صَيْ | Drill syllable: “ṣay” | Lesson 8, Lesson 9 |
| `qd-s-635-64e-648-652` | صَوْ | صَوْ | Drill syllable: “ṣaw” | Lesson 8, Lesson 9 |
| `qd-s-636-64e-627` | ضَا | ضَا | Drill syllable: “ḍā” | Lesson 8, Lesson 9 |
| `qd-s-636-64f-648` | ضُو | ضُو | Drill syllable: “ḍū” | Lesson 8, Lesson 9 |
| `qd-s-636-650-64a` | ضِي | ضِي | Drill syllable: “ḍī” | Lesson 8, Lesson 9 |
| `qd-s-636-64e-64a-652` | ضَيْ | ضَيْ | Drill syllable: “ḍay” | Lesson 8, Lesson 9 |
| `qd-s-636-64e-648-652` | ضَوْ | ضَوْ | Drill syllable: “ḍaw” | Lesson 8, Lesson 9 |
| `qd-s-637-64e-627` | طَا | طَا | Drill syllable: “ṭā” | Lesson 8, Lesson 9 |
| `qd-s-637-64f-648` | طُو | طُو | Drill syllable: “ṭū” | Lesson 8, Lesson 9 |
| `qd-s-637-650-64a` | طِي | طِي | Drill syllable: “ṭī” | Lesson 8, Lesson 9 |
| `qd-s-637-64e-64a-652` | طَيْ | طَيْ | Drill syllable: “ṭay” | Lesson 8, Lesson 9 |
| `qd-s-637-64e-648-652` | طَوْ | طَوْ | Drill syllable: “ṭaw” | Lesson 8, Lesson 9 |
| `qd-s-638-64e-627` | ظَا | ظَا | Drill syllable: “ẓā” | Lesson 8, Lesson 9 |
| `qd-s-638-64f-648` | ظُو | ظُو | Drill syllable: “ẓū” | Lesson 8, Lesson 9 |
| `qd-s-638-650-64a` | ظِي | ظِي | Drill syllable: “ẓī” | Lesson 8, Lesson 9 |
| `qd-s-638-64e-64a-652` | ظَيْ | ظَيْ | Drill syllable: “ẓay” | Lesson 8, Lesson 9 |
| `qd-s-638-64e-648-652` | ظَوْ | ظَوْ | Drill syllable: “ẓaw” | Lesson 8, Lesson 9 |
| `qd-s-639-64e-627` | عَا | عَا | Drill syllable: “ʿā” | Lesson 8, Lesson 9 |
| `qd-s-639-64f-648` | عُو | عُو | Drill syllable: “ʿū” | Lesson 8, Lesson 9 |
| `qd-s-639-650-64a` | عِي | عِي | Drill syllable: “ʿī” | Lesson 8, Lesson 9 |
| `qd-s-639-64e-64a-652` | عَيْ | عَيْ | Drill syllable: “ʿay” | Lesson 8, Lesson 9 |
| `qd-s-639-64e-648-652` | عَوْ | عَوْ | Drill syllable: “ʿaw” | Lesson 8, Lesson 9 |
| `qd-s-63a-64e-627` | غَا | غَا | Drill syllable: “ghā” | Lesson 8, Lesson 9 |
| `qd-s-63a-64f-648` | غُو | غُو | Drill syllable: “ghū” | Lesson 8, Lesson 9 |
| `qd-s-63a-650-64a` | غِي | غِي | Drill syllable: “ghī” | Lesson 8, Lesson 9 |
| `qd-s-63a-64e-64a-652` | غَيْ | غَيْ | Drill syllable: “ghay” | Lesson 8, Lesson 9 |
| `qd-s-63a-64e-648-652` | غَوْ | غَوْ | Drill syllable: “ghaw” | Lesson 8, Lesson 9 |
| `qd-s-641-64e-627` | فَا | فَا | Drill syllable: “fā” | Lesson 8, Lesson 9 |
| `qd-s-641-64f-648` | فُو | فُو | Drill syllable: “fū” | Lesson 8, Lesson 9 |
| `qd-s-641-650-64a` | فِي | فِي | Drill syllable: “fī” | Lesson 8, Lesson 9 |
| `qd-s-641-64e-64a-652` | فَيْ | فَيْ | Drill syllable: “fay” | Lesson 8, Lesson 9 |
| `qd-s-641-64e-648-652` | فَوْ | فَوْ | Drill syllable: “faw” | Lesson 8, Lesson 9 |
| `qd-s-642-64e-627` | قَا | قَا | Drill syllable: “qā” | Lesson 8, Lesson 9 |
| `qd-s-642-64f-648` | قُو | قُو | Drill syllable: “qū” | Lesson 8, Lesson 9 |
| `qd-s-642-650-64a` | قِي | قِي | Drill syllable: “qī” | Lesson 8, Lesson 9 |
| `qd-s-642-64e-64a-652` | قَيْ | قَيْ | Drill syllable: “qay” | Lesson 8, Lesson 9 |
| `qd-s-642-64e-648-652` | قَوْ | قَوْ | Drill syllable: “qaw” | Lesson 8, Lesson 9 |
| `qd-s-643-64e-627` | كَا | كَا | Drill syllable: “kā” | Lesson 8, Lesson 9 |
| `qd-s-643-64f-648` | كُو | كُو | Drill syllable: “kū” | Lesson 8, Lesson 9 |
| `qd-s-643-650-64a` | كِي | كِي | Drill syllable: “kī” | Lesson 8, Lesson 9 |
| `qd-s-643-64e-64a-652` | كَيْ | كَيْ | Drill syllable: “kay” | Lesson 8, Lesson 9 |
| `qd-s-643-64e-648-652` | كَوْ | كَوْ | Drill syllable: “kaw” | Lesson 8, Lesson 9 |
| `qd-s-644-64e-627` | لَا | لَا | Drill syllable: “lā” | Lesson 8, Lesson 9 |
| `qd-s-644-64f-648` | لُو | لُو | Drill syllable: “lū” | Lesson 8, Lesson 9 |
| `qd-s-644-650-64a` | لِي | لِي | Drill syllable: “lī” | Lesson 8, Lesson 9 |
| `qd-s-644-64e-64a-652` | لَيْ | لَيْ | Drill syllable: “lay” | Lesson 8, Lesson 9 |
| `qd-s-644-64e-648-652` | لَوْ | لَوْ | Drill syllable: “law” | Lesson 8, Lesson 9 |
| `qd-s-645-64e-627` | مَا | مَا | Drill syllable: “mā” | Lesson 8, Lesson 9 |
| `qd-s-645-64f-648` | مُو | مُو | Drill syllable: “mū” | Lesson 8, Lesson 9 |
| `qd-s-645-650-64a` | مِي | مِي | Drill syllable: “mī” | Lesson 8, Lesson 9 |
| `qd-s-645-64e-64a-652` | مَيْ | مَيْ | Drill syllable: “may” | Lesson 8, Lesson 9 |
| `qd-s-645-64e-648-652` | مَوْ | مَوْ | Drill syllable: “maw” | Lesson 8, Lesson 9 |
| `qd-s-646-64e-627` | نَا | نَا | Drill syllable: “nā” | Lesson 8, Lesson 9 |
| `qd-s-646-64f-648` | نُو | نُو | Drill syllable: “nū” | Lesson 8, Lesson 9 |
| `qd-s-646-650-64a` | نِي | نِي | Drill syllable: “nī” | Lesson 8, Lesson 9 |
| `qd-s-646-64e-64a-652` | نَيْ | نَيْ | Drill syllable: “nay” | Lesson 8, Lesson 9 |
| `qd-s-646-64e-648-652` | نَوْ | نَوْ | Drill syllable: “naw” | Lesson 8, Lesson 9 |
| `qd-s-648-64e-627` | وَا | وَا | Drill syllable: “wā” | Lesson 8, Lesson 9 |
| `qd-s-648-64f-648` | وُو | وُو | Drill syllable: “wū” | Lesson 8, Lesson 9 |
| `qd-s-648-650-64a` | وِي | وِي | Drill syllable: “wī” | Lesson 8, Lesson 9 |
| `qd-s-648-64e-64a-652` | وَيْ | وَيْ | Drill syllable: “way” | Lesson 8, Lesson 9 |
| `qd-s-648-64e-648-652` | وَوْ | وَوْ | Drill syllable: “waw” | Lesson 8, Lesson 9 |
| `qd-s-647-64e-627` | هَا | هَا | Drill syllable: “hā” | Lesson 8, Lesson 9 |
| `qd-s-647-64f-648` | هُو | هُو | Drill syllable: “hū” | Lesson 8, Lesson 9 |
| `qd-s-647-650-64a` | هِي | هِي | Drill syllable: “hī” | Lesson 8, Lesson 9 |
| `qd-s-647-64e-64a-652` | هَيْ | هَيْ | Drill syllable: “hay” | Lesson 8, Lesson 9 |
| `qd-s-647-64e-648-652` | هَوْ | هَوْ | Drill syllable: “haw” | Lesson 8, Lesson 9 |
| `qd-s-64a-64e-627` | يَا | يَا | Drill syllable: “yā” | Lesson 8, Lesson 9 |
| `qd-s-64a-64f-648` | يُو | يُو | Drill syllable: “yū” | Lesson 8, Lesson 9 |
| `qd-s-64a-650-64a` | يِي | يِي | Drill syllable: “yī” | Lesson 8, Lesson 9 |
| `qd-s-64a-64e-64a-652` | يَيْ | يَيْ | Drill syllable: “yay” | Lesson 8, Lesson 9 |
| `qd-s-64a-64e-648-652` | يَوْ | يَوْ | Drill syllable: “yaw” | Lesson 8, Lesson 9 |
| `qd-w-83-13-5` | قَالَ | قَالَ | Quran word, Al-Mutaffifin 83:13 (word 5) | Lesson 8 |
| `qd-w-78-17-4` | كَانَ | كَانَ | Quran word, An-Naba 78:17 (word 4) | Lesson 8 |
| `qd-w-79-40-3` | خَافَ | خَافَ | Quran word, An-Nazi'at 79:40 (word 3) | Lesson 8 |
| `qd-w-78-38-2` | يَقُومُ | يَقُومُ | Quran word, An-Naba 78:38 (word 2) | Lesson 8 |
| `qd-w-79-15-3` | حَدِيثُ | حَدِيثُ | Quran word, An-Nazi'at 79:15 (word 3) | Lesson 8 |
| `qd-w-85-16-3` | يُرِيدُ | يُرِيدُ | Quran word, Al-Buruj 85:16 (word 3) | Lesson 8 |
| `qd-w-78-24-3` | فِيهَا | فِيهَا | Quran word, An-Naba 78:24 (word 3) | Lesson 8 |
| `qd-w-78-17-2` | يَوْمَ | يَوْمَ | Quran word, An-Naba 78:17 (word 2) | Lesson 8 |
| `qd-w-88-17-5` | كَيْفَ | كَيْفَ | Quran word, Al-Ghashiyah 88:17 (word 5) | Lesson 8 |
| `qd-w-102-3-2` | سَوْفَ | سَوْفَ | Quran word, At-Takathur 102:3 (word 2) | Lesson 8 |
| `qd-w-97-1-4` | لَيْلَةِ | لَيْلَةِ | Quran word, Al-Qadr 97:1 (word 4) | Lesson 8 |
| `qd-w-98-7-8` | خَيْرُ | خَيْرُ | Quran word, Al-Bayyinah 98:7 (word 8) | Lesson 8 |
| `qd-w-79-10-1` | يَقُولُونَ | يَقُولُونَ | Quran word, An-Nazi'at 79:10 (word 1) | Lesson 9 |
| `qd-w-92-18-3` | مَالَهُۥ | مَالَهُۥ | Quran word, Al-Layl 92:18 (word 3) | Lesson 9 |
| `qd-w-96-17-2` | نَادِيَهُۥ | نَادِيَهُۥ | Quran word, Al-'Alaq 96:17 (word 2) | Lesson 9 |
| `qd-w-80-21-2` | أَمَاتَهُۥ | أَمَاتَهُۥ | Quran word, 'Abasa 80:21 (word 2) | Lesson 9 |
| `qd-w-82-11-1` | كِرَامًا | كِرَامًا | Quran word, Al-Infitar 82:11 (word 1) | Lesson 9 |
| `qd-w-88-4-2` | نَارًا | نَارًا | Quran word, Al-Ghashiyah 88:4 (word 2) | Lesson 9 |
| `qd-w-90-15-1` | يَتِيمًا | يَتِيمًا | Quran word, Al-Balad 90:15 (word 1) | Lesson 9 |
| `qd-w-84-15-6` | بَصِيرًا | بَصِيرًا | Quran word, Al-Inshiqaq 84:15 (word 6) | Lesson 9 |
| `qd-w-78-40-4` | قَرِيبًا | قَرِيبًا | Quran word, An-Naba 78:40 (word 4) | Lesson 9 |
| `qd-w-102-7-3` | عَيْنَ | عَيْنَ | Quran word, At-Takathur 102:7 (word 3) | Lesson 9 |
| `qd-s-623-64e-628-652` | أَبْ | أَبْ | Drill syllable: “ab” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-625-650-628-652` | إِبْ | إِبْ | Drill syllable: “ib” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64f-628-652` | أُبْ | أُبْ | Drill syllable: “ub” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64e-62a-652` | أَتْ | أَتْ | Drill syllable: “at” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-625-650-62a-652` | إِتْ | إِتْ | Drill syllable: “it” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64f-62a-652` | أُتْ | أُتْ | Drill syllable: “ut” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64e-62b-652` | أَثْ | أَثْ | Drill syllable: “ath” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-625-650-62b-652` | إِثْ | إِثْ | Drill syllable: “ith” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64f-62b-652` | أُثْ | أُثْ | Drill syllable: “uth” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64e-62c-652` | أَجْ | أَجْ | Drill syllable: “aj” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-625-650-62c-652` | إِجْ | إِجْ | Drill syllable: “ij” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64f-62c-652` | أُجْ | أُجْ | Drill syllable: “uj” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64e-62d-652` | أَحْ | أَحْ | Drill syllable: “aḥ” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-625-650-62d-652` | إِحْ | إِحْ | Drill syllable: “iḥ” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64f-62d-652` | أُحْ | أُحْ | Drill syllable: “uḥ” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64e-62e-652` | أَخْ | أَخْ | Drill syllable: “akh” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-625-650-62e-652` | إِخْ | إِخْ | Drill syllable: “ikh” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64f-62e-652` | أُخْ | أُخْ | Drill syllable: “ukh” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64e-62f-652` | أَدْ | أَدْ | Drill syllable: “ad” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-625-650-62f-652` | إِدْ | إِدْ | Drill syllable: “id” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64f-62f-652` | أُدْ | أُدْ | Drill syllable: “ud” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64e-630-652` | أَذْ | أَذْ | Drill syllable: “adh” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-625-650-630-652` | إِذْ | إِذْ | Drill syllable: “idh” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64f-630-652` | أُذْ | أُذْ | Drill syllable: “udh” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64e-631-652` | أَرْ | أَرْ | Drill syllable: “ar” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-625-650-631-652` | إِرْ | إِرْ | Drill syllable: “ir” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64f-631-652` | أُرْ | أُرْ | Drill syllable: “ur” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64e-632-652` | أَزْ | أَزْ | Drill syllable: “az” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-625-650-632-652` | إِزْ | إِزْ | Drill syllable: “iz” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64f-632-652` | أُزْ | أُزْ | Drill syllable: “uz” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64e-633-652` | أَسْ | أَسْ | Drill syllable: “as” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-625-650-633-652` | إِسْ | إِسْ | Drill syllable: “is” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64f-633-652` | أُسْ | أُسْ | Drill syllable: “us” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64e-634-652` | أَشْ | أَشْ | Drill syllable: “ash” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-625-650-634-652` | إِشْ | إِشْ | Drill syllable: “ish” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64f-634-652` | أُشْ | أُشْ | Drill syllable: “ush” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64e-635-652` | أَصْ | أَصْ | Drill syllable: “aṣ” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-625-650-635-652` | إِصْ | إِصْ | Drill syllable: “iṣ” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64f-635-652` | أُصْ | أُصْ | Drill syllable: “uṣ” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64e-636-652` | أَضْ | أَضْ | Drill syllable: “aḍ” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-625-650-636-652` | إِضْ | إِضْ | Drill syllable: “iḍ” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64f-636-652` | أُضْ | أُضْ | Drill syllable: “uḍ” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64e-637-652` | أَطْ | أَطْ | Drill syllable: “aṭ” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-625-650-637-652` | إِطْ | إِطْ | Drill syllable: “iṭ” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64f-637-652` | أُطْ | أُطْ | Drill syllable: “uṭ” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64e-638-652` | أَظْ | أَظْ | Drill syllable: “aẓ” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-625-650-638-652` | إِظْ | إِظْ | Drill syllable: “iẓ” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64f-638-652` | أُظْ | أُظْ | Drill syllable: “uẓ” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64e-639-652` | أَعْ | أَعْ | Drill syllable: “aʿ” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-625-650-639-652` | إِعْ | إِعْ | Drill syllable: “iʿ” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64f-639-652` | أُعْ | أُعْ | Drill syllable: “uʿ” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64e-63a-652` | أَغْ | أَغْ | Drill syllable: “agh” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-625-650-63a-652` | إِغْ | إِغْ | Drill syllable: “igh” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64f-63a-652` | أُغْ | أُغْ | Drill syllable: “ugh” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64e-641-652` | أَفْ | أَفْ | Drill syllable: “af” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-625-650-641-652` | إِفْ | إِفْ | Drill syllable: “if” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64f-641-652` | أُفْ | أُفْ | Drill syllable: “uf” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64e-642-652` | أَقْ | أَقْ | Drill syllable: “aq” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-625-650-642-652` | إِقْ | إِقْ | Drill syllable: “iq” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64f-642-652` | أُقْ | أُقْ | Drill syllable: “uq” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64e-643-652` | أَكْ | أَكْ | Drill syllable: “ak” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-625-650-643-652` | إِكْ | إِكْ | Drill syllable: “ik” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64f-643-652` | أُكْ | أُكْ | Drill syllable: “uk” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64e-644-652` | أَلْ | أَلْ | Drill syllable: “al” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-625-650-644-652` | إِلْ | إِلْ | Drill syllable: “il” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64f-644-652` | أُلْ | أُلْ | Drill syllable: “ul” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64e-645-652` | أَمْ | أَمْ | Drill syllable: “am” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-625-650-645-652` | إِمْ | إِمْ | Drill syllable: “im” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64f-645-652` | أُمْ | أُمْ | Drill syllable: “um” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64e-646-652` | أَنْ | أَنْ | Drill syllable: “an” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-625-650-646-652` | إِنْ | إِنْ | Drill syllable: “in” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64f-646-652` | أُنْ | أُنْ | Drill syllable: “un” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64e-647-652` | أَهْ | أَهْ | Drill syllable: “ah” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-625-650-647-652` | إِهْ | إِهْ | Drill syllable: “ih” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-s-623-64f-647-652` | أُهْ | أُهْ | Drill syllable: “uh” | Lesson 10, Lesson 11, Lesson 14 |
| `qd-w-79-15-1` | هَلْ | هَلْ | Quran word, An-Nazi'at 79:15 (word 1) | Lesson 10 |
| `qd-w-82-9-2` | بَلْ | بَلْ | Quran word, Al-Infitar 82:9 (word 2) | Lesson 10 |
| `qd-w-79-46-4` | لَمْ | لَمْ | Quran word, An-Nazi'at 79:46 (word 4) | Lesson 10 |
| `qd-w-80-18-1` | مِنْ | مِنْ | Quran word, 'Abasa 80:18 (word 1) | Lesson 10 |
| `qd-w-79-12-2` | تِلْكَ | تِلْكَ | Quran word, An-Nazi'at 79:12 (word 2) | Lesson 10 |
| `qd-w-79-30-2` | بَعْدَ | بَعْدَ | Quran word, An-Nazi'at 79:30 (word 2) | Lesson 10 |
| `qd-w-79-31-1` | أَخْرَجَ | أَخْرَجَ | Quran word, An-Nazi'at 79:31 (word 1) | Lesson 10 |
| `qd-w-83-28-2` | يَشْرَبُ | يَشْرَبُ | Quran word, Al-Mutaffifin 83:28 (word 2) | Lesson 10 |
| `qd-w-83-24-1` | تَعْرِفُ | تَعْرِفُ | Quran word, Al-Mutaffifin 83:24 (word 1) | Lesson 10 |
| `qd-w-81-17-3` | عَسْعَسَ | عَسْعَسَ | Quran word, At-Takwir 81:17 (word 3) | Lesson 10 |
| `qd-w-83-24-4` | نَضْرَةَ | نَضْرَةَ | Quran word, Al-Mutaffifin 83:24 (word 4) | Lesson 11 |
| `qd-w-79-22-2` | أَدْبَرَ | أَدْبَرَ | Quran word, An-Nazi'at 79:22 (word 2) | Lesson 11 |
| `qd-w-81-14-1` | عَلِمَتْ | عَلِمَتْ | Quran word, At-Takwir 81:14 (word 1) | Lesson 11 |
| `qd-w-81-10-3` | نُشِرَتْ | نُشِرَتْ | Quran word, At-Takwir 81:10 (word 3) | Lesson 11 |
| `qd-w-81-15-2` | أُقْسِمُ | أُقْسِمُ | Quran word, At-Takwir 81:15 (word 2) | Lesson 11 |
| `qd-w-83-21-1` | يَشْهَدُهُ | يَشْهَدُهُ | Quran word, Al-Mutaffifin 83:21 (word 1) | Lesson 11 |
| `qd-w-82-10-2` | عَلَيْكُمْ | عَلَيْكُمْ | Quran word, Al-Infitar 82:10 (word 2) | Lesson 11 |
| `qd-w-89-16-7` | رِزْقَهُۥ | رِزْقَهُۥ | Quran word, Al-Fajr 89:16 (word 7) | Lesson 11 |
| `qd-w-104-3-4` | أَخْلَدَهُۥ | أَخْلَدَهُۥ | Quran word, Al-Humazah 104:3 (word 4) | Lesson 11 |
| `qd-w-82-19-3` | تَمْلِكُ | تَمْلِكُ | Quran word, Al-Infitar 82:19 (word 3) | Lesson 11 |
| `qd-s-623-64e-628-651-64e` | أَبَّ | أَبَّ | Drill syllable: “abba” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-625-650-628-651-650` | إِبِّ | إِبِّ | Drill syllable: “ibbi” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64f-628-651-64f` | أُبُّ | أُبُّ | Drill syllable: “ubbu” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64e-62a-651-64e` | أَتَّ | أَتَّ | Drill syllable: “atta” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-625-650-62a-651-650` | إِتِّ | إِتِّ | Drill syllable: “itti” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64f-62a-651-64f` | أُتُّ | أُتُّ | Drill syllable: “uttu” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64e-62b-651-64e` | أَثَّ | أَثَّ | Drill syllable: “aththa” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-625-650-62b-651-650` | إِثِّ | إِثِّ | Drill syllable: “iththi” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64f-62b-651-64f` | أُثُّ | أُثُّ | Drill syllable: “uththu” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64e-62c-651-64e` | أَجَّ | أَجَّ | Drill syllable: “ajja” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-625-650-62c-651-650` | إِجِّ | إِجِّ | Drill syllable: “ijji” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64f-62c-651-64f` | أُجُّ | أُجُّ | Drill syllable: “ujju” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64e-62d-651-64e` | أَحَّ | أَحَّ | Drill syllable: “aḥḥa” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-625-650-62d-651-650` | إِحِّ | إِحِّ | Drill syllable: “iḥḥi” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64f-62d-651-64f` | أُحُّ | أُحُّ | Drill syllable: “uḥḥu” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64e-62e-651-64e` | أَخَّ | أَخَّ | Drill syllable: “akhkha” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-625-650-62e-651-650` | إِخِّ | إِخِّ | Drill syllable: “ikhkhi” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64f-62e-651-64f` | أُخُّ | أُخُّ | Drill syllable: “ukhkhu” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64e-62f-651-64e` | أَدَّ | أَدَّ | Drill syllable: “adda” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-625-650-62f-651-650` | إِدِّ | إِدِّ | Drill syllable: “iddi” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64f-62f-651-64f` | أُدُّ | أُدُّ | Drill syllable: “uddu” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64e-630-651-64e` | أَذَّ | أَذَّ | Drill syllable: “adhdha” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-625-650-630-651-650` | إِذِّ | إِذِّ | Drill syllable: “idhdhi” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64f-630-651-64f` | أُذُّ | أُذُّ | Drill syllable: “udhdhu” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64e-631-651-64e` | أَرَّ | أَرَّ | Drill syllable: “arra” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-625-650-631-651-650` | إِرِّ | إِرِّ | Drill syllable: “irri” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64f-631-651-64f` | أُرُّ | أُرُّ | Drill syllable: “urru” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64e-632-651-64e` | أَزَّ | أَزَّ | Drill syllable: “azza” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-625-650-632-651-650` | إِزِّ | إِزِّ | Drill syllable: “izzi” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64f-632-651-64f` | أُزُّ | أُزُّ | Drill syllable: “uzzu” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64e-633-651-64e` | أَسَّ | أَسَّ | Drill syllable: “assa” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-625-650-633-651-650` | إِسِّ | إِسِّ | Drill syllable: “issi” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64f-633-651-64f` | أُسُّ | أُسُّ | Drill syllable: “ussu” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64e-634-651-64e` | أَشَّ | أَشَّ | Drill syllable: “ashsha” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-625-650-634-651-650` | إِشِّ | إِشِّ | Drill syllable: “ishshi” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64f-634-651-64f` | أُشُّ | أُشُّ | Drill syllable: “ushshu” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64e-635-651-64e` | أَصَّ | أَصَّ | Drill syllable: “aṣṣa” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-625-650-635-651-650` | إِصِّ | إِصِّ | Drill syllable: “iṣṣi” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64f-635-651-64f` | أُصُّ | أُصُّ | Drill syllable: “uṣṣu” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64e-636-651-64e` | أَضَّ | أَضَّ | Drill syllable: “aḍḍa” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-625-650-636-651-650` | إِضِّ | إِضِّ | Drill syllable: “iḍḍi” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64f-636-651-64f` | أُضُّ | أُضُّ | Drill syllable: “uḍḍu” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64e-637-651-64e` | أَطَّ | أَطَّ | Drill syllable: “aṭṭa” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-625-650-637-651-650` | إِطِّ | إِطِّ | Drill syllable: “iṭṭi” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64f-637-651-64f` | أُطُّ | أُطُّ | Drill syllable: “uṭṭu” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64e-638-651-64e` | أَظَّ | أَظَّ | Drill syllable: “aẓẓa” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-625-650-638-651-650` | إِظِّ | إِظِّ | Drill syllable: “iẓẓi” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64f-638-651-64f` | أُظُّ | أُظُّ | Drill syllable: “uẓẓu” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64e-639-651-64e` | أَعَّ | أَعَّ | Drill syllable: “aʿʿa” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-625-650-639-651-650` | إِعِّ | إِعِّ | Drill syllable: “iʿʿi” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64f-639-651-64f` | أُعُّ | أُعُّ | Drill syllable: “uʿʿu” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64e-63a-651-64e` | أَغَّ | أَغَّ | Drill syllable: “aghgha” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-625-650-63a-651-650` | إِغِّ | إِغِّ | Drill syllable: “ighghi” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64f-63a-651-64f` | أُغُّ | أُغُّ | Drill syllable: “ughghu” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64e-641-651-64e` | أَفَّ | أَفَّ | Drill syllable: “affa” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-625-650-641-651-650` | إِفِّ | إِفِّ | Drill syllable: “iffi” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64f-641-651-64f` | أُفُّ | أُفُّ | Drill syllable: “uffu” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64e-642-651-64e` | أَقَّ | أَقَّ | Drill syllable: “aqqa” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-625-650-642-651-650` | إِقِّ | إِقِّ | Drill syllable: “iqqi” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64f-642-651-64f` | أُقُّ | أُقُّ | Drill syllable: “uqqu” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64e-643-651-64e` | أَكَّ | أَكَّ | Drill syllable: “akka” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-625-650-643-651-650` | إِكِّ | إِكِّ | Drill syllable: “ikki” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64f-643-651-64f` | أُكُّ | أُكُّ | Drill syllable: “ukku” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64e-644-651-64e` | أَلَّ | أَلَّ | Drill syllable: “alla” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-625-650-644-651-650` | إِلِّ | إِلِّ | Drill syllable: “illi” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64f-644-651-64f` | أُلُّ | أُلُّ | Drill syllable: “ullu” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64e-645-651-64e` | أَمَّ | أَمَّ | Drill syllable: “amma” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-625-650-645-651-650` | إِمِّ | إِمِّ | Drill syllable: “immi” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64f-645-651-64f` | أُمُّ | أُمُّ | Drill syllable: “ummu” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64e-646-651-64e` | أَنَّ | أَنَّ | Drill syllable: “anna” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-625-650-646-651-650` | إِنِّ | إِنِّ | Drill syllable: “inni” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64f-646-651-64f` | أُنُّ | أُنُّ | Drill syllable: “unnu” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64e-647-651-64e` | أَهَّ | أَهَّ | Drill syllable: “ahha” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-625-650-647-651-650` | إِهِّ | إِهِّ | Drill syllable: “ihhi” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-s-623-64f-647-651-64f` | أُهُّ | أُهُّ | Drill syllable: “uhhu” | Lesson 12, Lesson 13, Lesson 14 |
| `qd-w-78-5-1` | ثُمَّ | ثُمَّ | Quran word, An-Naba 78:5 (word 1) | Lesson 12 |
| `qd-w-78-17-1` | إِنَّ | إِنَّ | Quran word, An-Naba 78:17 (word 1) | Lesson 12 |
| `qd-w-96-4-2` | عَلَّمَ | عَلَّمَ | Quran word, Al-'Alaq 96:4 (word 2) | Lesson 12 |
| `qd-w-87-3-2` | قَدَّرَ | قَدَّرَ | Quran word, Al-A'la 87:3 (word 2) | Lesson 12 |
| `qd-w-92-6-1` | وَصَدَّقَ | وَصَدَّقَ | Quran word, Al-Layl 92:6 (word 1) | Lesson 12 |
| `qd-w-83-12-5` | كُلُّ | كُلُّ | Quran word, Al-Mutaffifin 83:12 (word 5) | Lesson 12 |
| `qd-w-81-18-3` | تَنَفَّسَ | تَنَفَّسَ | Quran word, At-Takwir 81:18 (word 3) | Lesson 12 |
| `qd-w-79-35-2` | يَتَذَكَّرُ | يَتَذَكَّرُ | Quran word, An-Nazi'at 79:35 (word 2) | Lesson 12 |
| `qd-w-82-8-6` | رَكَّبَكَ | رَكَّبَكَ | Quran word, Al-Infitar 82:8 (word 6) | Lesson 13 |
| `qd-w-80-19-4` | فَقَدَّرَهُۥ | فَقَدَّرَهُۥ | Quran word, 'Abasa 80:19 (word 4) | Lesson 13 |
| `qd-w-80-20-3` | يَسَّرَهُۥ | يَسَّرَهُۥ | Quran word, 'Abasa 80:20 (word 3) | Lesson 13 |
| `qd-w-89-15-8` | وَنَعَّمَهُۥ | وَنَعَّمَهُۥ | Quran word, Al-Fajr 89:15 (word 8) | Lesson 13 |
| `qd-w-83-4-2` | يَظُنُّ | يَظُنُّ | Quran word, Al-Mutaffifin 83:4 (word 2) | Lesson 13 |
| `qd-w-82-6-4` | غَرَّكَ | غَرَّكَ | Quran word, Al-Infitar 82:6 (word 4) | Lesson 13 |
| `qd-w-84-14-2` | ظَنَّ | ظَنَّ | Quran word, Al-Inshiqaq 84:14 (word 2) | Lesson 13 |
| `qd-w-80-34-2` | يَفِرُّ | يَفِرُّ | Quran word, 'Abasa 80:34 (word 2) | Lesson 13 |
| `qd-w-87-9-1` | فَذَكِّرْ | فَذَكِّرْ | Quran word, Al-A'la 87:9 (word 1) | Lesson 14 |
| `qd-w-93-11-4` | فَحَدِّثْ | فَحَدِّثْ | Quran word, Ad-Duhaa 93:11 (word 4) | Lesson 14 |
| `qd-w-110-3-1` | فَسَبِّحْ | فَسَبِّحْ | Quran word, An-Nasr 110:3 (word 1) | Lesson 14 |
| `qd-w-81-1-3` | كُوِّرَتْ | كُوِّرَتْ | Quran word, At-Takwir 81:1 (word 3) | Lesson 14 |
| `qd-w-84-3-3` | مُدَّتْ | مُدَّتْ | Quran word, Al-Inshiqaq 84:3 (word 3) | Lesson 14 |
| `qd-w-78-40-9` | قَدَّمَتْ | قَدَّمَتْ | Quran word, An-Naba 78:40 (word 9) | Lesson 14 |
| `qd-w-78-27-1` | إِنَّهُمْ | إِنَّهُمْ | Quran word, An-Naba 78:27 (word 1) | Lesson 14 |
| `qd-w-82-3-3` | فُجِّرَتْ | فُجِّرَتْ | Quran word, Al-Infitar 82:3 (word 3) | Lesson 14 |
| `qd-w-80-4-2` | يَذَّكَّرُ | يَذَّكَّرُ | Quran word, 'Abasa 80:4 (word 2) | Lesson 15 |
| `qd-w-80-7-4` | يَزَّكَّىٰ | يَزَّكَّىٰ | Quran word, 'Abasa 80:7 (word 4) | Lesson 15 |
| `qd-w-83-18-6` | عِلِّيِّينَ | عِلِّيِّينَ | Quran word, Al-Mutaffifin 83:18 (word 6) | Lesson 15 |
| `qd-w-83-19-4` | عِلِّيُّونَ | عِلِّيُّونَ | Quran word, Al-Mutaffifin 83:19 (word 4) | Lesson 15 |
| `qd-w-87-10-1` | سَيَذَّكَّرُ | سَيَذَّكَّرُ | Quran word, Al-A'la 87:10 (word 1) | Lesson 15 |
| `qd-w-78-31-2` | لِلْمُتَّقِينَ | لِلْمُتَّقِينَ | Quran word, An-Naba 78:31 (word 2) | Lesson 16 |
| `qd-w-78-4-1` | كَلَّا | كَلَّا | Quran word, An-Naba 78:4 (word 1) | Lesson 16 |
| `qd-w-78-13-3` | وَهَّاجًا | وَهَّاجًا | Quran word, An-Naba 78:13 (word 3) | Lesson 16 |
| `qd-w-78-14-5` | ثَجَّاجًا | ثَجَّاجًا | Quran word, An-Naba 78:14 (word 5) | Lesson 16 |
| `qd-w-78-38-7` | يَتَكَلَّمُونَ | يَتَكَلَّمُونَ | Quran word, An-Naba 78:38 (word 7) | Lesson 16 |
| `qd-w-82-9-3` | تُكَذِّبُونَ | تُكَذِّبُونَ | Quran word, Al-Infitar 82:9 (word 3) | Lesson 16 |
| `qd-w-89-20-1` | وَتُحِبُّونَ | وَتُحِبُّونَ | Quran word, Al-Fajr 89:20 (word 1) | Lesson 16 |
| `qd-w-85-16-1` | فَعَّالٌ | فَعَّالٌ | Quran word, Al-Buruj 85:16 (word 1) | Lesson 16 |
| `qd-w-89-30-2` | جَنَّتِى | جَنَّتِى | Quran word, Al-Fajr 89:30 (word 2) | Lesson 16 |
| `qd-w-98-1-9` | مُنفَكِّينَ | مُنفَكِّينَ | Quran word, Al-Bayyinah 98:1 (word 9) | Lesson 16 |
| `qd-w-78-10-3` | لِبَاسًا | لِبَاسًا | Quran word, An-Naba 78:10 (word 3) | Lesson 17 |
| `qd-w-78-11-3` | مَعَاشًا | مَعَاشًا | Quran word, An-Naba 78:11 (word 3) | Lesson 17 |
| `qd-w-78-13-2` | سِرَاجًا | سِرَاجًا | Quran word, An-Naba 78:13 (word 2) | Lesson 17 |
| `qd-w-78-15-4` | وَنَبَاتًا | وَنَبَاتًا | Quran word, An-Naba 78:15 (word 4) | Lesson 17 |
| `qd-w-78-31-3` | مَفَازًا | مَفَازًا | Quran word, An-Naba 78:31 (word 3) | Lesson 17 |
| `qd-w-78-38-14` | صَوَابًا | صَوَابًا | Quran word, An-Naba 78:38 (word 14) | Lesson 17 |
| `qd-w-89-28-4` | رَاضِيَةً | رَاضِيَةً | Quran word, Al-Fajr 89:28 (word 4) | Lesson 17 |
| `qd-w-90-9-1` | وَلِسَانًا | وَلِسَانًا | Quran word, Al-Balad 90:9 (word 1) | Lesson 17 |
| `qd-w-78-16-2` | أَلْفَافًا | أَلْفَافًا | Quran word, An-Naba 78:16 (word 2) | Lesson 17 |
| `qd-w-78-6-4` | مِهَٰدًا | مِهَٰدًا | Quran word, An-Naba 78:6 (word 4) | Lesson 17 |
| `qd-w-90-9-2` | وَشَفَتَيْنِ | وَشَفَتَيْنِ | Quran word, Al-Balad 90:9 (word 2) | Lesson 17 |
| `qd-w-78-8-2` | أَزْوَٰجًا | أَزْوَٰجًا | Quran word, An-Naba 78:8 (word 2) | Lesson 17 |
