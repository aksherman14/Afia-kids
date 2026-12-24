# Afia Kids age bands: reading length, difficulty and tools (Dec 22, 2026)

Owner's ask (voice, Dec 22): word count, difficulty and tools change from age to age. The youngest get a few tools, and more are added as children grow. Stories for 18-year-olds were far too short (5, 6 or 10 pages were his examples).

The code copy is `src/content/agebands.js` on branch `content/age-gating`: `AGE_BANDS`, `readLimitsFor(profile)`, `ageBandOf(age)`. Content threads (biographies, sports, careers, stories) should write to these limits. A boundary age goes to the older band, so a 4-year-old is in 4–6 and a 12-year-old is in 12–14.

## Limits per band

| Band (ages in it) | Grades | One story or chapter | Whole story | Chapters | Practice passage | Longest sentence* | Difficulty (Lexile) | Reading speed used |
|---|---|---|---|---|---|---|---|---|
| 2–4 (2–3) | Pre-K | 30–100 words | 30–100 | 1 | none (listening) | 6 words | not leveled; listen only | listening |
| 4–6 (4–5) | Pre-K–K | 100–300 | 100–300 | 1 | 15–40 | 8 | BR160L–570L, low end | listening, first words |
| 6–8 (6–7) | 1–2 | 300–700 | 300–1,200 | up to 2 | 60–200 | 10 | BR160L–570L to 425L–985L, low end | 60–100 words a minute aloud |
| 8–12 (8–11) | 3–6 | 800–1,500 | 2,500–6,000 | up to 4 | 200–450 | 16 | 425L–985L to 850L–1260L | 112–151 a minute |
| 12–14 (12–13) | 6–8 | 1,500–2,500 | 6,000–12,000 | up to 5 | 350–600 | 22 | 1030L–1470L | 146–238 a minute |
| 14–16 (14–15) | 9–10 | 2,000–3,000 | 10,000–16,000 | up to 6 | 450–750 | 26 | 1205L–1570L | 200–238 a minute |
| 16–18 (16–18) | 11–12 | 2,500–3,500 (about 10–12 book pages) | 12,000–20,000 | up to 6 | 600–900 | 30 | 1295L–1610L | 238–260 a minute |

*Longest sentence is our house rule, not from a source. Pages assume about 250–300 words a printed page (an approximation, not from a source). Minutes per sitting (5–7 for ages 6–8 up to 10–15 for 16–18) are our design choice; the word counts are minutes × the published reading rates, checked against the published book-length norms below.

## Tools per band (what the reading screen may offer)

- **2–4:** picture, recorded Read me.
- **4–6:** + one talk-about-it question for a grown-up.
- **6–8:** + new words before reading.
- **8–12:** + chapter tabs, map of the places, check questions.
- **12–14:** + timeline, sources (where the facts come from). Big picture per page drops off.
- **14–16:** + open discussion questions.
- **16–18:** + short source quotes, a writing prompt.

Voice is only ever a recorded Read me, never the device voice. No microphone.

## What the app has today (measured Dec 22 on review/all-fixes-2026-12-21)

- Stories have three levels. **little** (shown to 2–7): 52–101 words, median 69. **young** (8–11): 139–195, median 157. **older** (12+): 214–276, median 236.
- So an 18-year-old's longest story is 276 words, against a 2,500–3,500-word chapter here. The biography chapters thread fills that gap.
- Level mapping kept in code (`STORY_LEVEL_BANDS`): little = 2–4, 4–6, 6–8 · young = 8–12 · older = 12–14, 14–16, 16–18. From 12 up only the older level now shows in the Read tab (before, teens also saw the first-reader versions). A parent can still change the level in the child's settings.

## Sources

1. Idaho State Department of Education, "Quantitative Measures Ranges for Text Complexity Grade Bands" (July 2023). Lexile K–1 BR160L–570L, 2–3 425L–985L, 4–5 850L–1260L, 6–8 1030L–1470L, 9–10 1205L–1570L, 11–CCR 1295L–1610L. https://sde.idaho.gov/academic/ela-literacy/files/general/Quantitative-Measures-Ranges-APFV.pdf
2. Hasbrouck, J. & Tindal, G. (2017). An update to compiled ORF norms (Technical Report 1702), Behavioral Research and Teaching, University of Oregon. 50th percentile spring: grade 1 60, grade 2 100, grade 3 112, grade 4 133, grade 5 146, grade 6 146 words correct a minute. https://www.readingrockets.org/topics/fluency/articles/fluency-norms-chart-2017-update
3. Hayden, E., Hiebert, E. H. & Trainin, G. (2019). Patterns of silent reading rate and comprehension as a function of developmental status, genre, and text position. Reading Psychology 40: 731–767. Silent: grade 2 125, grade 4 151 words a minute. https://textproject.org/wp-content/uploads/papers/Hiebert-2019-Patterns-of-silent-reading-rate.pdf
4. Brysbaert, M. (2019). How many words do we read per minute? A review and meta-analysis of reading rate. Journal of Memory and Language 109. Adults 17–60: 238 words a minute (190 studies). Summary: https://www.bps.org.uk/research-digest/most-comprehensive-review-date-finds-average-persons-reading-speed-slower
5. Bard, J., "Children's Book Word Count by Age Group", Write For Kids (2026). Board book 0–100 words (0–3); picture book 300–800 common, 1,000 or fewer (3–8); early reader 500–2,000 (5–8); chapter book 5,000–15,000 (6–10); middle grade 30,000–60,000 (8–12); young adult 40,000+ (12+). https://writeforkids.online/childrens-book-word-counts-by-age-group/
6. Klems, B. A., "Defining Picture Books, Middle Grade, and Young Adult", Writer's Digest (2009). Board books no longer than 300 words; picture books about 1,000; easy readers up to 2,000; young adult 45,000–80,000. https://writersdigest.com/writing-for-kids/defining-picture-books-middle-grade-and-young-adult

Sources 5 and 6 are publishing market guidelines, not research; the reading-rate studies (2–4) and the state's Lexile table (1) carry the numbers.

## Activities by band

Rule: from age 12 up, at most two play games show (Orbit Lab and Sudoku). Everything else for teens is learning: reading, language, math first, then science, history, geography, coding, world languages. Hidden means hidden for that age, never deleted; a parent's star still shows it to one child. A new activity with no row in `ACT_AGE` stays hidden from children until it gets one (`node qa/check_age_bands.js` flags it).

What each age now sees in Play (test profile, no parent limits): age 2: 12 · 4: 30 · 6: 61 · 8: 72 · 12: 32 · 14: 26 · 16: 24 · 18: 22. Play games among them from 12 up: 2 (before: 25–29 at 16–18).

| Activity | Section | Type | Ages | 2–4 | 4–6 | 6–8 | 8–12 | 12–14 | 14–16 | 16–18 |
|---|---|---|---|---|---|---|---|---|---|---|
| Bee Paths | Little ones | Play | 2–4 | ● | ● |  |  |  |  |  |
| Big Piece Puzzles | Little ones | Play | 2–5 | ● | ● |  |  |  |  |  |
| Guided Toybox | Little ones | Play | 2–5 | ● | ● |  |  |  |  |  |
| Word Hunt Together | Little ones | Learn | 2–6 | ● | ● | ● |  |  |  |  |
| Shadow Match | Little ones | Play | 2–5 | ● | ● |  |  |  |  |  |
| Sound Garden | Little ones | Play | 2–5 | ● | ● |  |  |  |  |  |
| Tidy-Up Baskets | Little ones | Play | 2–5 | ● | ● |  |  |  |  |  |
| Little Ones Play | Little ones | Play | 2–5 | ● | ● |  |  |  |  |  |
| Feed the Camel | Little ones | Play | 3–5 | ● | ● |  |  |  |  |  |
| What Happens Next? | Little ones | Learn | 3–6 | ● | ● | ● |  |  |  |  |
| Date Palm Path | Little ones | Play | 4–6 |  | ● | ● |  |  |  |  |
| First Letter | Little ones | Learn | 4–6 |  | ● | ● |  |  |  |  |
| Letter Catch | Action | Play | 3–7 | ● | ● | ● |  |  |  |  |
| Red Lantern, Green Lantern | Action | Play | 4–8 |  | ● | ● | ● |  |  |  |
| Tower Stack | Action | Play | 4–8 |  | ● | ● | ● |  |  |  |
| Family Paddle | Action | Play | 5–10 |  | ● | ● | ● |  |  |  |
| Snake | Action | Play | 5–9 |  | ● | ● | ● |  |  |  |
| Ibrahim’s Journey | Action | Play | 5–10 |  | ● | ● | ● |  |  |  |
| Archery | Action | Play | 6–11 |  |  | ● | ● |  |  |  |
| Caravan Gate Runner | Action | Play | 6–10 |  |  | ● | ● |  |  |  |
| Fruit Merge | Action | Play | 6–10 |  |  | ● | ● |  |  |  |
| Girih Breaker | Action | Play | 8–11 |  |  |  | ● |  |  |  |
| Orbit Lab | Action | Play | 10–18 |  |  |  | ● | ● | ● | ● |
| Peek-and-Count Friends | Math | Learn | 2–5 | ● | ● |  |  |  |  |  |
| Ten-Frame Dates | Math | Learn | 2–7 | ● | ● | ● |  |  |  |  |
| Number Trails | Math | Learn | 4–8 |  | ● | ● | ● |  |  |  |
| Bead Snakes | Math | Learn | 5–8 |  | ● | ● | ● |  |  |  |
| What Time Is It? | Math | Learn | 5–10 |  | ● | ● | ● |  |  |  |
| Estimation Jar | Math | Learn | 5–10 |  | ● | ● | ● |  |  |  |
| Math Practice | Math | Learn | 5–18 |  | ● | ● | ● | ● | ● | ● |
| Math Quiz | Math | Learn | 5–18 |  | ● | ● | ● | ● | ● | ● |
| Number Line Rocket | Math | Learn | 5–10 |  | ● | ● | ● |  |  |  |
| Bakery Orders | Math | Learn | 6–10 |  |  | ● | ● |  |  |  |
| Balance Scale | Math | Learn | 6–11 |  |  | ● | ● |  |  |  |
| Cage Sums | Math | Play | 7–11 |  |  | ● | ● |  |  |  |
| Garden Plots | Math | Learn | 7–11 |  |  | ● | ● |  |  |  |
| Times Tables Challenge | Math | Learn | 7–11 |  |  | ● | ● |  |  |  |
| Balance Puzzles | Math | Learn | 8–13 |  |  |  | ● | ● |  |  |
| Data Detective | Math | Learn | 8–13 |  |  |  | ● | ● |  |  |
| Fact Studio | Math | Learn | 8–11 |  |  |  | ● |  |  |  |
| Make the Number | Math | Learn | 8–18 |  |  |  | ● | ● | ● | ● |
| Line Rider Graphs | Math | Learn | 11–18 |  |  |  | ● | ● | ● | ● |
| Sort It! | Logic | Play | 2–6 | ● | ● | ● |  |  |  |  |
| Pattern Builder | Logic | Play | 4–8 |  | ● | ● | ● |  |  |  |
| Shape Builder | Logic | Play | 4–10 |  | ● | ● | ● |  |  |  |
| Roll & Reason Mazes | Logic | Play | 5–9 |  | ● | ● | ● |  |  |  |
| Code Breaker | Logic | Play | 6–11 |  |  | ● | ● |  |  |  |
| Puzzle Garage | Logic | Play | 6–11 |  |  | ● | ● |  |  |  |
| Tower of Hanoi | Logic | Play | 7–11 |  |  | ● | ● |  |  |  |
| Lantern Switch | Logic | Play | 7–11 |  |  | ● | ● |  |  |  |
| Picture Grid | Logic | Play | 7–11 |  |  | ● | ● |  |  |  |
| Sudoku | Logic | Play | 7–18 |  |  | ● | ● | ● | ● | ● |
| Clue Detective | Logic | Play | 8–11 |  |  |  | ● |  |  |  |
| Island Bridges | Logic | Play | 9–11 |  |  |  | ● |  |  |  |
| Copy the Lights | Logic | Play | 4–10 |  | ● | ● | ● |  |  |  |
| Four Lanterns | Logic | Play | 5–11 |  | ● | ● | ● |  |  |  |
| Checkers | Logic | Play | 6–11 |  |  | ● | ● |  |  |  |
| Dots and Boxes | Logic | Play | 6–11 |  |  | ● | ● |  |  |  |
| Mancala | Logic | Play | 6–11 |  |  | ● | ● |  |  |  |
| Chess | Logic | Play | 7–11 |  |  | ● | ● |  |  |  |
| Reversi | Logic | Play | 7–11 |  |  | ● | ● |  |  |  |
| Letters & tracing | Language | Learn | 3–8 | ● | ● | ● | ● |  |  |  |
| Memory | Language | Play | 3–8 | ● | ● | ● | ● |  |  |  |
| Syllable Steps & Rhyme | Language | Learn | 3–6 | ● | ● | ● |  |  |  |  |
| Sound Blender | Language | Learn | 4–7 |  | ● | ● |  |  |  |  |
| Teach-a-Friend Reading Path | Language | Learn | 4–7 |  | ● | ● |  |  |  |  |
| Spelling | Language | Learn | 5–11 |  | ● | ● | ● |  |  |  |
| Talking Letters Workshop | Language | Learn | 5–8 |  | ● | ● | ● |  |  |  |
| Word Hunt | Language | Learn | 5–11 |  | ● | ● | ● |  |  |  |
| Sentence Builder | Language | Learn | 6–11 |  |  | ● | ● |  |  |  |
| Mini Crossword | Language | Play | 7–11 |  |  | ● | ● |  |  |  |
| Word Sorter | Language | Learn | 7–11 |  |  | ● | ● |  |  |  |
| Daily Word | Language | Play | 9–11 |  |  |  | ● |  |  |  |
| Word Roots Lab | Language | Learn | 9–18 |  |  |  | ● | ● | ● | ● |
| Who do I want to be? | Reading | Learn | 4–18 |  | ● | ● | ● | ● | ● | ● |
| Read & Match | Reading | Learn | 5–7 |  | ● | ● |  |  |  |  |
| Reading Quiz | Reading | Learn | 6–18 |  |  | ● | ● | ● | ● | ● |
| Reading Practice | Reading | Learn | 6–18 |  |  | ● | ● | ● | ● | ● |
| Daily Review | Reading | Learn | 6–18 |  |  | ● | ● | ● | ● | ● |
| Story Check | Reading | Learn | 6–18 |  |  | ● | ● | ● | ● | ● |
| Gap Reader | Reading | Learn | 8–14 |  |  |  | ● | ● | ● |  |
| Reading Expeditions | Reading | Learn | 8–11 |  |  |  | ● |  |  |  |
| Reading Speed Ladder | Reading | Learn | 8–18 |  |  |  | ● | ● | ● | ● |
| Evidence Hunter | Reading | Learn | 11–18 |  |  |  | ● | ● | ● | ● |
| Sink or Float | Science | Learn | 2–6 | ● | ● | ● |  |  |  |  |
| Little Lab | Science | Learn | 5–9 |  | ● | ● | ● |  |  |  |
| Science Quiz | Science | Learn | 5–18 |  | ● | ● | ● | ● | ● | ● |
| Water Cycle Sim | Science | Learn | 5–10 |  | ● | ● | ● |  |  |  |
| Body Builder | Science | Learn | 6–11 |  |  | ● | ● |  |  |  |
| Food Chain | Science | Learn | 6–11 |  |  | ● | ● |  |  |  |
| Moon Watch | Science | Learn | 6–11 |  |  | ● | ● |  |  |  |
| Plant Lab | Science | Learn | 6–11 |  |  | ● | ● |  |  |  |
| Light the Lamp | Science | Learn | 7–13 |  |  | ● | ● | ● |  |  |
| Ibn al-Haytham’s Mirrors | Science | Learn | 8–14 |  |  |  | ● | ● | ● |  |
| Pendulum & Ramp Lab | Science | Learn | 10–18 |  |  |  | ● | ● | ● | ● |
| Build an Atom | Science | Learn | 11–18 |  |  |  | ● | ● | ● | ● |
| Balance the Equation | Science | Learn | 13–18 |  |  |  |  | ● | ● | ● |
| Then & Now | History | Learn | 4–7 |  | ● | ● |  |  |  |  |
| Islamic Months | History | Learn | 6–18 |  |  | ● | ● | ● | ● | ● |
| Timeline | History | Learn | 7–18 |  |  | ● | ● | ● | ● | ● |
| Who Am I? | History | Learn | 8–13 |  |  |  | ● | ● |  |  |
| History Detective | History | Learn | 12–18 |  |  |  |  | ● | ● | ● |
| Country Puzzle | Geography | Learn | 6–11 |  |  | ● | ● |  |  |  |
| Pack for the Trip | Geography | Learn | 6–9 |  |  | ● | ● |  |  |  |
| Treasure Map: Compass & Grid | Geography | Learn | 6–11 |  |  | ● | ● |  |  |  |
| Map Explorer | Geography | Learn | 6–18 |  |  | ● | ● | ● | ● | ● |
| Ibn Battuta’s Journey | Geography | Learn | 8–13 |  |  |  | ● | ● |  |  |
| Coin Jars | Money | Learn | 3–6 | ● | ● | ● |  |  |  |  |
| Market Stall | Money | Learn | 6–11 |  |  | ● | ● |  |  |  |
| Silk Road Trader | Money | Play | 8–11 |  |  |  | ● |  |  |  |
| Path Builder | Coding | Learn | 5–8 |  | ● | ● | ● |  |  |  |
| Camel to the Oasis | Coding | Learn | 6–10 |  |  | ● | ● |  |  |  |
| Binary Lanterns | Coding | Learn | 7–13 |  |  | ● | ● | ● |  |  |
| Maker Studio | Coding | Learn | 8–13 |  |  |  | ● | ● |  |  |
| Algorithm Bazaar | Coding | Learn | 9–16 |  |  |  | ● | ● | ● | ● |
| Pattern Turtle | Coding | Learn | 9–16 |  |  |  | ● | ● | ● | ● |
| Al-Kindi's Cipher Lab | Coding | Learn | 10–18 |  |  |  | ● | ● | ● | ● |
| Listen & Tap | World languages | Learn | 2–6 | ● | ● | ● |  |  |  |  |
| Language Explorer | World languages | Learn | 4–18 |  | ● | ● | ● | ● | ● | ● |
| Sign Language | World languages | Learn | 4–18 |  | ● | ● | ● | ● | ● | ● |
| Language Quiz | World languages | Learn | 6–18 |  |  | ● | ● | ● | ● | ● |
| Word Garden | World languages | Learn | 6–11 |  |  | ● | ● |  |  |  |
| Surah Detective | World languages | Learn | 7–18 |  |  | ● | ● | ● | ● | ● |
| Phrase Builder | World languages | Learn | 8–13 |  |  |  | ● | ● |  |  |
| Quranic Words | World languages | Learn | 8–18 |  |  |  | ● | ● | ● | ● |
| Conversation Corner | World languages | Learn | 10–15 |  |  |  | ● | ● | ● |  |
| Loanword Detective | World languages | Learn | 10–18 |  |  |  | ● | ● | ● | ● |
| Quran Questions | Quran | Learn | 4–18 |  | ● | ● | ● | ● | ● | ● |
