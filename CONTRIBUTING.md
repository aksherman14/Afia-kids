# Contributing to Afia Kids

## Vocabulary and sign-language sources (owner's policy, December 22, 2026)

Only Islamic content (Quran questions, Islamic stories, surahs, duas, Islamic vocabulary such as masjid, Kaaba, wudu)
needs a scholar's sign-off. Everything else is checked against these approved sources and nothing else.

### Approved dictionaries

| Language pair | First choice | Cross-check |
|---|---|---|
| English → Uzbek | Butayev, *English–Uzbek, Uzbek–English Dictionary* (80,000 words, 2013): https://tsue.uz/media/uploads/2022/04/13/80-000-dictionary.pdf | Zangori Kema: https://ceeres.uchicago.edu/resources/zangori-kema-online-uzbek-english-dictionary |
| English → Russian | Cambridge English–Russian: https://dictionary.cambridge.org/us/dictionary/english-russian/ | Oxford Russian Dictionary, 4th ed. (only when the entry itself can be inspected) |
| English → Chinese | Cambridge English–Chinese Simplified / Traditional | Oxford Chinese Dictionary |
| English → Arabic | Cambridge English–Arabic: https://dictionary.cambridge.org/dictionary/english-arabic/ | Oxford Arabic Dictionary |

### Approved ASL sources

- Gallaudet Children's Dictionary of ASL: https://gcdasl.com/
- ASL Signbank: https://aslsignbank.haskins.yale.edu/
- Lifeprint fingerspelling: https://www.lifeprint.com/asl101/fingerspelling/
- Lifeprint numbers 1–10: https://www.lifeprint.com/asl101/pages-signs/n/numbers1-10.htm

### Rules for every new or changed word or sign

1. Check the **sense and part of speech** against the picture, lesson, sentence and answer options (an animal bat is not a sports bat).
2. Record the dictionary, the **exact entry URL or book page**, and the sense in `sources/vocab-sources.json`
   (keyed by the English vocabulary word in lower case) or `sources/asl-sources.json` (keyed by item ID).
3. If the entry cannot be inspected, set `"status": "pending"` and **keep the current word**. Never guess.
4. Fix at the canonical source (`src/data.js`, `src/content/vocab.js`, `src/tiny.js`, `src/content/worldlangs.js`,
   `src/content/signs.js`), and update answers, accepted alternatives, examples and audio text together.
   Keep IDs stable so children's progress is kept. A changed spoken text gets a new audio clip id: list the clips to re-record.
5. Write child definitions in our own words. Check reuse terms before importing any dictionary text, picture or audio.
6. Language checks: Uzbek oʻ/gʻ (U+02BB) and apostrophe variants must not reject correct typed answers; Russian е/ё and
   dictionary headword form; Chinese script (Simplified), pinyin and tones, no mixed scripts; Arabic MSA, vowel marks, RTL.
   Quran passages and recitation are not part of the dictionary audit.
7. ASL: verify meaning, handshape, palm orientation, location, movement and one or two hands. Letters and signs with
   movement (J, Z, 10, word signs) need motion or a clear word description. Use only our own drawings or media with
   verified reuse permission.
8. Run `node qa/check_sources.js`. It fails when a word has no source entry, names an unapproved dictionary, has no
   URL/page while not pending, or when the app word no longer matches the word the source was recorded for.

### Status on December 22, 2026

Vocabulary (194 English headwords across the lists below). Reviewed = a dictionary entry was inspected.
"Differs" = the dictionary lists another word for that sense; the app word is kept until a native speaker decides.

| Activity | Language | Found | Reviewed | Matches | Differs (kept) | Corrected | Pending |
|---|---|---|---|---|---|---|---|
| Word games (VOCAB: Daily Word, Memory, Spelling, Word Garden, Letter Catch and others) | Uzbek | 179 | 170 | 160 | 10 | 0 | 9 |
| Word games (VOCAB: Daily Word, Memory, Spelling, Word Garden, Letter Catch and others) | Russian | 179 | 173 | 159 | 14 | 0 | 6 |
| Word games (VOCAB: Daily Word, Memory, Spelling, Word Garden, Letter Catch and others) | Arabic | 179 | 169 | 153 | 16 | 0 | 10 |
| Little ones word cards (IWORDS) | Uzbek | 45 | 38 | 36 | 2 | 0 | 7 |
| Little ones word cards (IWORDS) | Russian | 45 | 37 | 35 | 2 | 0 | 8 |
| Little ones word cards (IWORDS) | Arabic | 45 | 36 | 34 | 2 | 0 | 9 |
| Language Explorer | Uzbek | 46 | 45 | 44 | 1 | 0 | 1 |
| Language Explorer | Russian | 46 | 46 | 42 | 4 | 0 | 0 |
| Language Explorer | Arabic | 46 | 45 | 43 | 2 | 0 | 1 |
| Language Explorer | Chinese | 46 | 44 | 39 | 5 | 0 | 2 |
| Sign Language room (letters, numbers, baby signs, everyday signs, culture facts) | ASL | 90 | 81 | 70 | 8 | 3 | 9 |

Russian, Arabic and Chinese were read on Cambridge in the owner's Chrome. Most pending words are Islamic terms or phrases
with no Cambridge entry. Russian ё: Cambridge prints е; the app keeps ё, as Russian children's books do. Not yet in the manifest: Sound Blender word lists,
letter example words, and game-specific word lists (Picture Grid, Word Roots, Phrase Builder and others); UI wording is
not dictionary vocabulary and is out of scope.

## Content standard for every new item (v1, December 22, 2026)

An item is an activity, story, prophet story, career, sport or dua. Every new item must be declared in
`sources/content-items.json` under `items`, keyed `kind:id` (for example `act:fractions`, `story:ibnbattuta`), and meet all of this:

1. **Ages and bands.** `ages: [min, max]` within 0 to 18. The bands are 0-6, 6-8, 8-12, 12-14, 14-16 and 16-18. Every band the ages touch needs an entry under `bands`.
2. **Art per band.** Each band entry has `art`, a file that exists under `art/` (or a new `art-<band>/` folder). Art rules: no faces, animals with closed eyes, no pork, no alcohol, no music, crescent horns always up. Images come only from ChatGPT in the owner's Chrome; nothing paid.
3. **Text per band.** Each band entry has `text` in every language listed in `langs` (`en`, `uz`, `ru`, `ar`), written for that age. Use `sources/reading-length.json` for length.
4. **Read me audio.** Every band text, and every extra spoken line listed in `lines` as `[lang, text]`, has a recorded clip in `audio/` (listed in `src/aud.js`). Clips are made with `tools/azure_tts.py`. There is no device voice, so a line without a clip has no Read me button.
5. **Placement.** Activities must sit in a real category with the same age range in `AGE_FIT` as declared. Other kinds give `placement`, the screen where they appear (for example "Read > Prophets").
6. **Sources.** `sources` is a list of https links or full book citations. True events only; nothing invented.
7. **Islamic flag.** `islamic: true` or `false`. An Islamic item also needs `scholar: "pending"` or `"approved"`. Pending items are shown and listed for the scholar check before launch; nothing waits on it.

`node qa/check_content.js` checks this. Items that fail, and any item in the app that is not declared, are written to `src/content/zpending.js`.
The app hides those from children and lists them to parents under Pending content. `tools/rebuild.py` refreshes that file on every build,
and the check fails if it is out of date. Items that were already in the app on December 22, 2026 are in `baseline` and are not held to the standard yet.

Example:

```json
"act:fractions": {"ages": [8, 13], "langs": ["en", "uz", "ru", "ar"], "placement": "Play > Math",
 "bands": {"8-12": {"art": "art/fractions-8-12.webp", "text": {"en": "...", "uz": "...", "ru": "...", "ar": "..."}},
           "12-14": {"art": "art/fractions-12-14.webp", "text": {"en": "...", "uz": "...", "ru": "...", "ar": "..."}}},
 "lines": [["en", "Which is bigger?"]], "sources": ["https://..."], "islamic": false}
```
