# Afia Kids game review — December 2026

Eight reviewers (one per game group) played every game at a young and an older age, in English and Arabic, at phone width, then fixed what they found in the same pass. Every finding below says what was changed, or why it was left.

## Changes across the whole app
- **How to play card** now has three parts: the goal, **What the buttons do** (each mode/button and what it does) and an **Example** of one round. Written for every game in 4 languages (`src/content/guide-*.js`). Hidden for children who can't read yet; they still hear the spoken help.
- **Mode pickers**: no game shows more than 3–4 modes at once. The modes that fit the child's age come first, the rest sit behind **More games ▾**, a default is pre-selected, and one line under the picker says what the chosen mode does.
- **Duplicates removed**: "Who do I want to be?" was both a Play home tile and in the Reading list (now only the tile); a second speaker button was added next to prompts that already had one; repeated mode names, headings and "Listen" buttons inside games; Family Paddle showed a player twice; five pairs of games shared one style id, so opening one broke the look of the other.
- **Layout**: mode tabs no longer squash on top of each other or get cut off ("Lantern Pop" over "Flight Shot"); big answer tiles no longer run off the right edge for young children.
- **Freezes fixed**: several games stopped after the How to play card closed (the card paused them and nothing resumed them). The card now resumes the game.
- Little ones description now says ages 2–5.

## Still open (needs your decision or new art)
- Some sticker art still has eyes: the camel (`art/stk-camel.webp`) and the hen in Letter Catch. They need new closed-eye art.
- uz/ru/ar texts written in this pass should get a native-speaker check, as with earlier texts.
- The Arabic room shows 13–15 games at ages 8–11; a "Start here" row of 4 would make it calmer.
- Balance Puzzles gives a star during the "watch me" demo step.

## Review: Action group (snake, archery, stack, merge, gaterunner, lettercatch, redlantern, orbitlab, girihbreaker, familypaddle, umar)

**Summary of the biggest problems**
1. Too many choices on the first screen. Snake showed 8 modes, 3 speeds, 5 colour skins and a daily challenge at once. Merge, Archery (7 modes) and Stack (7 modes) had the same problem, and no game said what a mode does.
2. Broken or cluttered layouts at 390px. Archery and Stack mode tabs were squashed on top of each other. Ibrahim's Journey showed about 80 locked tiles, cut off the JUMP button and overlapped its HUD pills. Family Paddle listed every profile as a chip, so "Age 18" appeared twice.
3. Weak explanations. Several games had no line saying what each mode or button does. A wrong answer in Math Snake only said "Try another one". Snake's head had a face (closed eyes and cheeks), which breaks the product rule.

New shared helper in `src/action.js`: `actModes()` / `actModesBind()`. It shows at most 4 mode chips (the ones that fit the child's age come first) and puts the rest behind one "More games ▾" chip. The selected mode is always visible, and one line under the chips says what it does (4 languages). The chips wrap instead of overlapping. Snake, Merge, Archery, Stack, Orbit Lab, Family Paddle, Gate Runner and Letter Catch use it. Archery, Stack, Orbit Lab and Family Paddle get it through `skArena`.

### snake
- [High] First screen had 8 modes, 3 speeds, 5 skins and a daily challenge. Fixed: "Choose a game" now shows 4 modes (age-ordered: young = Trails, Number, Shape, Letter; older = Trails, Math, Letter, Duel) plus "More games ▾". Below that come Speed and a big Start button. Colours and the daily challenge are in a collapsed "Colours and daily challenge" panel.
- [High] Nothing said what a mode does. Fixed: one line per mode in 4 languages (Duel reuses its controls text).
- [Med] Speed chips were shown for Relax and Duel, where speed does nothing. Fixed: Speed is hidden for those two.
- [Med] A wrong answer in Math Snake said only "Try another one". Fixed: it now pops "12 ≠ 5 × 3" so the child sees why.
- [Med] Snake head was a face (closed eyes and cheek dots), against the no-faces rule. Fixed: replaced with a white chevron that shows which way the snake is heading.
- [Med] Pre-reader D-pad picked up the global `.big button` style: white buttons with faint arrows. Fixed: renamed the class to `dbig`, so the buttons are dark again.
- [Low] Arabic canvas text could reverse sums. Fixed: the canvas is set to `direction:ltr`.
- [Low] Description listed every mode. Fixed: shorter description.

### archery
- [High] Mode tabs overlapped at 390px ("Lantern Pop" on top of "Flight Shot"). Fixed: wrapping chips, at most 4 visible plus "More games ▾" (order: Little/Range, Number, Lantern, Angle, Flight, Family).
- [High] No explanation of the modes. Fixed: one short line per mode (new `ARC.md`, 4 languages).
- [Low] Description listed all modes. Fixed: now "Pull back, aim for the gold and mind the wind."
- [Low] The daily challenge, hadith/fact and "Learn" button stay below the game. Not changed: they don't block play.

### stack
- [High] Same overlapping tab bar with 7 modes. Fixed: shared picker, 4 visible plus More, ordered Little/Tower, Skip-Count, Minaret, Fraction, Calm, Daily.
- [Med] Tower, Minaret Builder and Daily Tower looked the same and weren't explained. Fixed: a line under the picker now says how each differs (`STK.md`). Daily Tower is now behind More.

### merge
- [Med] Daily challenge, Fruit Book and the hint were all on the first screen. Fixed: the order is now game → How hard? → Start → controls hint. Daily challenge and Fruit Book are in a collapsed panel.
- [Med] Modes weren't explained (what does "Number Merge" do?). Fixed: mode line, e.g. "Doubling: 1 + 1 makes 2, 2 + 2 makes 4… up to 1024".
- [Low] Calm and Relax sound alike. Not merged (they behave differently: Calm has a star goal, Relax has no score). Each has a description line.

### gaterunner
- [Med] The Math/Words toggle sat below the game, next to "Read it to me". In the baseline screenshot "Words" was drawn over that button. Fixed: Math/Words moved above the game as mode chips with a one-line description. "Read it to me" stays below on its own.
- [Med] In Arabic the sign read "? = 5 + 11". Fixed: the canvas is LTR, so sums read the same in every language.
- [OK] A wrong gate already shows the full answer ("→ 7 + 5 = 12").

### lettercatch
- [Med] Same toggle problem as Gate Runner (baseline showed "Dates" over "Hear the word"). Fixed: Letters/Dates moved above the game with a description line. "Hear the word" stays below.
- [Low] Hen/animal stickers in word pictures may show eyes. Not fixed: these are shared art assets (ART/VOCAB), not this game's code.

### redlantern
- [Low] First screen is clear: one big TAP button, "Read the rule", and the rule bar. No change needed. Guide added (TAP / FREEZE / Read the rule, with an "Opposite day" example).

### orbitlab
- [Med] The same instructions were shown twice at once (task line above the canvas and the "Tap to start" card). Fixed: the start card now says "Read the mission above, then tap here to begin."
- [Med] The two modes weren't explained. Fixed: mode line (Missions / Predict the path).

### girihbreaker
- [Low] The long angle-guide paragraph is under the game. Not changed: it's opt-in learning content and doesn't crowd the controls. The guide explains "Angle guide: on" with a 30° example.

### familypaddle
- [High] "Fair-play settings" opened by default with 17+ name chips (one per profile) plus +/−. The bottom player appeared twice ("Age 18" chip and "Age − 18 +"), and "+" wrapped onto its own line. Fixed: the panel is closed by default, and its summary shows who plays ("Parent (34) · Age 10 (10)"). It holds one explanation line, a name dropdown when there are more than 4 family members (chips for 4 or fewer), and an age stepper on its own line.
- [Med] "Best 0" made no sense in a family match (and hints at ranking). Fixed: Best is hidden in this game.
- [Low] Modes weren't explained. Fixed: mode line.

### umar (Ibrahim's Journey)
- [High] The level map showed all 99 tiles, about 83 of them locked. Fixed: worlds not reached yet are one locked line each. Only reached worlds show their level grid.
- [High] No obvious "just play" button. Fixed: a big "▶ Play level N" button at the top.
- [Med] The subtitle "A journey with a boy named Ibrahim" repeated the description. Fixed: removed. The hearts rules moved into a "How hearts work" panel.
- [High] In play, the JUMP label was cut off ("JUM"). The HUD pills overlapped, and a nested span drew a blurred blob. Fixed: the label is translated (JUMP/SAKRA/ПРЫЖОК/اقفز) and fits the button. The HUD shows "Level N", and only direct children are styled as pills.
- [Med] Levels/Restart/Full screen were squeezed between the arrows and JUMP. In Arabic the ◀ ▶ pad was mirrored. Fixed: the controls row is LTR (◀ ▶ left, JUMP right), and the three buttons sit on their own row underneath. The keyboard hint is hidden on touch devices.

## Guides
`src/content/guide-action.js` covers all 11 games. Each has 3–5 keys (labels exactly as shown, 4 languages) and a worked example with real numbers. Snake also has a new goal text, because "Pick a mode and speed" no longer matches the screen.

## Checks
- `build.sh /tmp/b-action`: syntax OK.
- shot.js on all 11 games, young and old age, en and ar (44 runs): 0 page errors.
- Scripted clicks with no errors: More games, picking a hidden mode, Snake Duel/Daily start, Pause → Menu, Stack Calm, Family Paddle panel and + button, Gate Runner Words, Letter Catch Dates, Merge Letters start, Umar Play → Levels, Orbit predict.

## Review — Math + Money group (17 games)

**Summary**
1. Mode pickers were the main source of confusion: up to 8 modes in a side-scrolling strip that was cut off at 390px (Balance, Bakery, Rocket, Trails), with no word on what each mode does. Market opened on 7 large tiles.
2. Two real dead ends on first play: Peek-and-Count and Bead Snakes froze behind the "How to play" card (its `llc-pause` cancels kit14 timers). Coin Jars showed an empty grey box under the "Which jar has more?" question.
3. Repeated text and controls: Balance had two "Listen" buttons. Bead Snakes showed "Watch me first" twice. Estimation Jar had two speakers, and the top one read the wrong text. "Show a way" (the full answer) was shown before the child had tried anything.

**Shared fix (in src/g/trails.js, used by 10 games):** `mxModeBar/mxBindModes` is a mode picker that wraps instead of scrolling. It shows at most 3 modes plus "More games ▾", or all of them when there are 4 or fewer, and puts a one-line description of the selected mode underneath (4 languages). It also remembers the child's last mode. `mxLife(ctx)` is a timer helper that the How card cannot cancel.

### trails (Number Trails)
- [Med] 6 modes were in a scrolling strip, and the "Beat your trail" toggle and the ١٢٣ toggle sat among the modes, so they looked like modes. Fixed: modes now wrap. The toggles are on their own row, and the timer one is renamed "⏱ Beat your time".
- [Med] Nothing said what Number–Letter or Path Puzzle are. Fixed: there is now a one-line description per mode.

### balance (Balance Scale)
- [High] The first screen had two "Listen" buttons (one for the question, one for the equation): a real duplicate. Fixed: one Listen now reads the question and the equation (3 places).
- [High] Up to 8 modes, cut off at 390px. Fixed: they are reordered to suit the child's age (Scale first, "Today's puzzle" last), with 3 shown + "More games" and a description line.
- [Med] Wrong weigh only said "The right side is heavier." Fixed: it now adds "Try a bigger x / Try a smaller x" (or "Put more on / Take some off the right" for blocks).
- [Low] Today's puzzle showed an intro box that repeated the mode line. Fixed: the intro box is removed.
- [Low] The game used the global `.bar` class in Hanger Mobiles. Fixed: renamed to `.bmbar`.

### bakery (Bakery Orders)
- [Med] 5 tabs in a cut-off strip. Fixed: they use the shared picker (3 + More) with descriptions, and the mode is remembered.
- [Med] The "Same Amount?" label disagreed with ru/ar ("Which is more?"), and "Trays ×" was unclear. Fixed: renamed "Which is more?" and "Part of a part ×".
- [Low] The game used the global `.bar` class (Iftar progress). Fixed: renamed to `.bkbar`.

### rocket (Number Line Rocket)
- [Med] 4–5 modes in a scrolling strip with no explanation. Fixed: they use the shared picker with descriptions. The Land description doesn't repeat the in-game hint. The mode is remembered.

### tenframe (Ten-Frame Dates)
- [Low] No issues found: a single flow with a calm UI. Not changed. A guide was added.

### makenumber (Make the Number)
- [Med] "Show a way" (the full solution) was visible from the start. Fixed: it appears only after the child uses 💡 Hint once.
- [Low] "Family puzzle of the day" was long and its tab had no explanation. Fixed: renamed "Puzzle of the day" and given a description line.
- [Low] Tile digits rendered in old-style serif numerals (the 2 looked small). Fixed: tiles now use lining numerals.

### estimationjar (Estimation Jar)
- [Med] Older ages had two speaker buttons. The top one said "Step 1…" while the text next to it showed the question. Fixed: one Listen reads question + step. The step line no longer gets an automatic second speaker.
- [Med] Step 1 asks for a number that is "surely TOO LOW" but the slider started at half the maximum. Fixed: it now starts at about 10%.
- [Low] The game used the global `.bar` class. Fixed: renamed to `.ejbar`.

### cagesums (Cage Sums)
- [Low] **The duplicated "5+" from the dump is not a bug.** Two different cages both have the clue 5+. Each is outlined, and the guide now says "Two cages can have the same clue."
- [Low] The "4×4" pill looked like a button or a multiplication. Fixed: removed.
- [Low] The Russian hint said "Клетка-клетка". Fixed: now "Область".

### gardenplots (Garden Plots)
- [Med] 5 modes, and nothing explained "Area + fence", "Split the bed" or "Best bed". Fixed: they use the shared picker with descriptions.

### datadetective (Data Detective)
- [Low] Mode chips had no explanation. Fixed: the shared picker now has descriptions (pictograms, bar, line, averages).

### linerider (Line Rider Graphs)
- [Low] Nothing said what m, b, a, h, k, A, B and D do. Fixed: each mode's description line explains its parameters.

### peekcount (Peek-and-Count Friends)
- [High] Dead end on first play: the How card's `llc-pause` cleared the "hide" timer. The group stayed visible forever, with no answer buttons and no Peek again. Fixed: the game now uses `mxLife` (needs a kit14 fix too, see below).

### beadsnakes (Bead Snakes)
- [High] The same `llc-pause` dead end: the "watch me" demo never finished and no Next button appeared. Fixed with `mxLife`.
- [Med] "Watch me first" appeared twice (the tag and the prompt). Fixed: the prompt now says "Watch how I pick the snake that reaches the fruit."

### factstudio (Fact Studio)
- [Med] The first screen was a badge form (name field, 6 shapes, 6 colours) before any maths. Fixed: play starts at once with a default badge. The badge button "● Star ✎" opens the form whenever the child wants it.
- [Low] In Arabic the fact wrapped ("10 × 10 =" / "?"). Fixed: it now uses nowrap and a responsive font size.
- [Low] A demo-phase timer had the same `llc-pause` risk. Fixed: switched to `mxLife`.

### balancepuzzles (Balance Puzzles)
- [Med] The bar SVG used `width:min(94vw,420px)`, which overflowed the card: the page was 397px wide at 390. Fixed: `width:100%`.
- [Med] Watch phase: the demo solves itself and awards "+1 star · first try!" while the child only watches. Not fixed: this is the kit14 watch / we do / you do design. Suggested: in K14, pass `first=false` or no star for the 'watch' phase.

### market (Market Stall)
- [High] The menu showed 7 big tiles at older ages. Fixed: Sell and Shop with a budget are always shown, plus the 2 newest modes for the child's age; the rest sit behind "More games ▾".
- [Low] The in-game button "☰ Modes" was unclear. Fixed: renamed "☰ Other games".
- [Low] The game used the global `.note` class for banknotes. Fixed: renamed to `.mknote`.

### coinjars (Coin Jars)
- [Med] In "Which jar has more?" an empty grey coin tray showed under the jars: its `hidden` attribute was overridden by `display:flex`. Fixed: added `.cj-tray[hidden]{display:none}`.

## Guides
- `src/content/guide-math.js` covers all 17 games. Each has 2–5 keys whose labels match the screen in every language, plus one worked example with real numbers. In Arabic, equations are wrapped in LTR isolates so they read correctly (checked by measuring glyph positions).

## Checks
- Build syntax OK.
- All 17 games open with no page errors at the youngest and oldest age in their range, in en and ar (68 runs).
- No horizontal overflow at 390px. Also checked at 768px for two games.
- No duplicated Listen/speaker in the first screen of any game.

## Needs a shared-file change (not done)
- **kit14.js `life()`**: on `llc-pause` it clears every pending timer and never restarts them. The How card fires `llc-pause` as it opens, so every kit14 game with a timed step freezes on first play. Other groups' games are affected too: guidedtoybox, huntogether, littlelab, makerstudio, pathbuilder, readexped, rollmazes, soundgarden, talkletters, teachfriend. Suggested fix: don't clear timers on pause. Store them as `{f, due}`, and when the How card closes (core.js `[data-go]` handler, dispatch a new `llc-resume`) re-arm them. Or, simplest: in core.js, don't dispatch `llc-pause` when the How card opens on first play (only when it opens mid-game from "?").
- **tiny.js `promptScan`**: it adds an icon-only speaker to any `.prompt` without one nearby. This silently creates second speakers (as seen in Estimation Jar). Suggestion: skip elements with `data-nosay`, or only scan the first `.prompt` in `#stage`.

## Review — Logic + Coding group (19 games)

**Summary (biggest problems)**
1. First screens were walls of buttons: Garage showed 4 modes + 7 world buttons + 20 board buttons; Hanoi 6 modes + 4 skins; Pattern Builder 9 modes; Sudoku 3 modes + 8 symbol skins. No game said what a mode does.
2. Layout bugs at 390px: Lantern Switch lanterns spilled out of the board over the buttons; mode chips were cut off ("Break the c…", "Knight's mo…") by the global `.chip{max-width:30vw}`; Roll Mazes / Path Builder grids ran past the card; Sudoku 4×4 symbol pad was cut off.
3. Confusing labels and hidden rules: Cipher Lab "Today's code" was not a daily code; Algorithm Bazaar "Find the Jar" is really "guess the price"; Roll Mazes "Hard: I will think it through" toggle and the hidden tap-twice-to-roll rule; Path Builder camel's facing direction was almost invisible; English Pattern Builder showed Arabic-Indic digits (١ ٥ ٦) with no warning.

All 19 now have a How-to-play guide (keys + worked example) in `src/content/guide-logic.js`. Every game opens with no page errors at a young and an old age in en and ar (76 runs).

### garage — Puzzle Garage
- [High] 7 world buttons + 20 board buttons on the first screen — fixed: replaced with two steppers `‹ World 0/20 ★ ›` and `‹ Board 1/20 ›` (🔒 on next world if locked; tapping it explains the lock).
- [Med] No explanation of Worlds / Daily / Duo / Design — fixed: one line under the tabs says what the selected mode does (hidden for pre-readers).
- [Low] Help text under the board repeats How-to-play — not fixed (it is useful for the drag/tap rule).

### sudoku
- [High] 8 symbol-skin buttons (Fruit, Garden… Numbers) shown above the board — fixed: moved into one folded "🎨 Symbols: Numbers" picker under the buttons.
- [Med] 4×4 picture pad for young children cut off at 390px — fixed: pad buttons scale (`min(76px,21vw)`).
- [Med] No explanation of Play / Daily / Variants — fixed: mode line (older players only; young children see just Play / Daily).

### hanoi — Tower of Hanoi
- [High] 6 mode chips + 4 skin chips — fixed: at most 3 age-fit modes (Classic, Move Budget, Daily) + "More games ▾" (Start Anywhere, Find the Rule, Four Pegs); skins in a folded "🎨 Look" picker; mode line explains each.
- [Low] "Start Anyw…" truncated — fixed (chip max-width override).
- [Med] First visit auto-plays "Watch how" and mode taps are ignored until it ends (~8 s) — not fixed (by design, first time only); consider a visible "Skip" in a later pass.

### patterns — Pattern Builder
- [High] 9 mode chips — fixed: 3 age-fit modes (Mix + 2) + "More games ▾"; pre-readers get only Mix/Shapes/My day and no extra text; mode line explains each mode.
- [Med] English/Uzbek/Russian players got number patterns in Arabic-Indic digits (١ ٥ ٦ ١١) 25% of the time — fixed: Arabic digits only for Arabic players.

### codebreaker — Code Breaker
- [Med] Tabs truncated to "Break the c…", "You hide, I …" — fixed; added a line explaining who hides and who guesses.

### picturegrid — Picture Grid
- [Low] No mode explanation — fixed: line for Pictures / Patterns / My pictures (the My pictures page itself still has no line).

### lanternswitch — Lantern Switch
- [High] Lantern images overflowed their cells and covered the Taps/Undo row — fixed (image absolutely sized inside its cell).
- [Low] "Knight's mo…" truncated — fixed. Daily puzzle now says it is the same for the family. (Other modes already explain themselves via the prompt + small pattern picture, so no extra line to avoid repeating.)

### sortit — Sort It!
- [Med] Prompt "Put the things that go in this basket and the plants in that basket" reads as nonsense when the group is "things that go" — fixed: "Two baskets: {a} and {b}. Put each picture in its basket." (4 langs).
- [Med] "not food" basket sign = crossed-out red apple; red slash on a red apple was invisible — fixed: dark red slash with white halo.

### cluedetective — Clue Detective
- [Med] On phones the clue box is a sticky scroll box showing ~2 clues; nothing said more clues were hidden — fixed: heading shows the count "Clues (4)" and a "↓ Scroll for more clues" bar appears while more are below.

### islandbridges — Island Bridges
- [Low] Islands on the outer rows/columns touched the sea border — fixed: small margin in the SVG viewBox (pointer mapping updated; tested taps hit the right island).

### shapebuilder — Shape Builder
- [Low] No explanation of Tangram / Mystery / Mirror / Girih — fixed: mode line.

### rollmazes — Roll & Reason Mazes (kit14)
- [High] Easy mode on touch: first tap only previews, second tap rolls — never explained, so children think the arrow is broken — fixed: Easy/Hard segmented buttons with a line "Easy: tap an arrow once to see the path, tap it again to roll." (mouse version says "point/click").
- [Med] "Hard: I will think it through" toggle showed the current state as a button — fixed (Easy | Hard).
- [Med] 7×7 grid wider than the card at 390px — fixed (`width:min(100%,350px)`).

### camel — Camel to the Oasis
- [Med] Build / Fix the program / Predict not explained — fixed: one line per mode that adds to (not repeats) the prompt.
- [Low] Camel art has a face (closed eyes) — not fixed: shared art asset (`art/stk-camel.webp`), also used by Path Builder. Owner decision.
- tiny.js: nothing camel-specific needed changing.

### patternturtle — Pattern Turtle
- [Med] "Tap blocks below to add them" squeezed into a 1-word-wide column — fixed (placeholder spans the program box).
- [Med] Blocks vs Code toggle not explained — fixed: line under it; Code shows a real example `repeat 4 [fd 40 rt 90]`.

### cipherlab — Al-Kindi's Cipher Lab
- [Med] "Today's code" tab is the level-based code, not a daily code — fixed: renamed "Next code"; added a line per tab (Next code / Caesar wheel / Substitution / Make a secret).

### binarylanterns — Binary Lanterns
- No blocking issues. Wrong answers already teach ("That makes 8 — too many. Turn one off."). Guide added.

### algorithmbazaar — Algorithm Bazaar
- [Med] Tab "Find the Jar" but the game is guessing a secret price — fixed: "🏺 Guess the Price".
- [Low] Added a "💡 Computer idea" line per puzzle (binary search / sorting / shortest path) instead of repeating the prompt.

### pathbuilder — Path Builder (kit14)
- [High] Camel's facing direction (what ⬆ "step forward" means) was an 8px half-hidden triangle; art always faced right — fixed: clear red badge ▲▶▼◀ on the camel, and the camel art flips when facing left.
- [Med] 6×6 grid wider than the card at 390px — fixed.

### makerstudio — Maker Studio
- No layout issues found at 390px. Guide added (steps, Add a block, Text code, Play my story).

## Needs a shared-file change (not mine)
- `head.html`: `.chip{max-width:30vw;…ellipsis}` truncates mode chips in every game using `.chip` for tabs. I overrode it locally; suggest `.stage .chip{max-width:none}` globally.
- `art/stk-camel.webp` (camel with face) — product rule "no faces/eyes"; needs an owner decision/new art.

## Review: Words & spelling + Reading (group "words")

**Summary of the biggest problems**
1. Too many modes in a scrolling tab strip that cut buttons off at 390px (Memory 6–8 modes, Spelling 7, Word Sorter up to 5), with nothing saying what each mode does.
2. CSS style-id collisions (`css(id)` only injects the first style with a given id): minicrossword vs bakery (`mccss`), readmatch vs rollmazes (`rmcss`), and sentencebuilder vs soundblender vs shapebuilder (`sbcss`, plus shared class names `.sbw/.sbt/.sbpre`). Whichever game opened first broke the others' layout. The baseline crossword screenshot shows a mangled grid because of this.
3. Repeated labels and speaker buttons (a clue shown 2–3 times, two "listen" buttons), parent-only clutter on the child's first screen, and English passages shown right-to-left for Arabic users.

Shared fix: new helper `wgModes()/wgBind()` in `src/content/guide-words.js`. It shows at most 3 mode buttons (age-fit first, the selected one always visible), puts the rest behind one "More games ▾" button, and adds one line under the buttons that says what the selected mode does (4 languages). The buttons use role=tab / data-mm, so tiny.js tap-to-speak stays quiet on them.

### memory
- [High] 6–8 modes in a horizontal strip, cut off at 390px. Fixed: modes are now in age order (≤6: Twin, Picture↔Word, What comes from what…; 7–9: Picture↔Word, Two Languages, Listen…; 10+: Picture↔Word, Two Languages, Number Facts…). 3 are shown, the rest are behind "More games". The default is the first age-fit mode.
- [Med] No explanation of the modes. Fixed: each mode's prompt line is now a one-sentence explanation (e.g. "Match a sum with its answer: 3 × 4 and 12."), and the Listen button reads it out.
- [Low] The second-language chips had no label. Fixed: added "Second language:" and wrapping chips.
- [Low] Style id renamed to `memcss`.

### spelling
- [High] 7 modes in a scroll strip (labels cut off: "Listen &", "My Spell"). Fixed: wgModes. Order for ≤9 is Build, Missing, Listen…; for 10+ it is Build, Listen, Ladder…. "My Spelling List" (parent tool) and "Words from Arabic" are behind More. Added a one-line explanation for every mode, with examples (cat → cot → dot).
- [Med] Definition rounds showed the clue, a separate "Read the clue" button and an extra unlabelled speaker that tiny.js added. Fixed: the clue and its "Read the clue" button are now in one prompt.
- [Med] Prompts repeated the mode line ("Which letter is missing?", "Listen, then spell the word"…). Fixed: removed those prompts; the mode line explains instead.
- [Med] Long words (7+ letters) broke onto two rows of boxes at 390px. Fixed: `.slots.long` shrinks the boxes so they stay on one line.

### sentencebuilder
- [High] Style id `sbcss` was shared with soundblender and shapebuilder, and so were the class names `.sbw/.sbt/.sbpre`. Fixed: id renamed to `sntbcss`; soundblender's classes renamed (see below).
- [Low] Otherwise clear. The EN/UZ/RU/AR chips are already hidden in-game by core's fixlang. Not changed.

### wordsorter
- [Med] Up to 5 unlocked modes in a scroll strip, with no explanation of noun/verb/adjective. Fixed: wgModes (3 + More), plus one line with examples per mode, per content language (e.g. "Noun = thing (cat), verb = action (jump), adjective = describes (big).").

### dailyword
- [Med] The colour rules were a long sentence. Fixed: a visual legend with small green, gold and grey tiles.
- [Low] Today/Practice had no explanation. Fixed: wgModes with "One new word each day, the same for the whole family." / "Extra words, as many as you like."

### minicrossword
- [High] Style id `mccss` collided with bakery.js, which broke the grid layout if Bakery was opened first. Fixed: renamed to `mxwcss`.
- [Med] On phones the current clue showed twice (clue bar plus the full clue list right under the keyboard). Fixed: the list is now folded into "All clues (n)". It is closed on phones and open at ≥760px, and it stays open or closed as the child left it.
- [Low] "Read it to me" got squashed in the clue bar. Fixed: the clue bar wraps.

### soundblender
- [High] Style id `sbcss` and class names shared with Sentence Builder. Fixed: id is now `sndbcss`, and classes `.sbw/.sbt/.sbpre` → `.sndw/.sndt/.sndpre`.
- [Med] Readers saw "Sounds in this level: c k e h r m d" (teacher info that doesn't match the tiles) and a long how-to line at the bottom. Fixed: removed both. Added a 3-step tracker, "1 Tap the sounds · 2 Slide to blend · 3 Pick the answer", that highlights the current step.
- [Low] "Blend" button was unclear (it auto-moves the slider). Fixed: renamed to "Blend for me" in 4 languages.

### syllablesteps
- [Low] The 2 modes are clear and the prompt explains each one. Not changed (the language chips are hidden by fixlang). Guide added.

### wordroots
- [Med] Prompt "Build the word that means:" got an extra auto-speaker next to the "Hear it" button, so there were 2 speakers. Fixed: prompt, clue and Hear it are grouped in one block, so tiny.js no longer adds a second speaker.
- [Med] No explanation of Build / Meanings / Same root / Patterns. Fixed: wgModes with a per-track example line (home + less = homeless; лесник → лес; كتب on فاعل = كاتب).
- [Low] Quiz modes repeated the mode name as the quiz title. Fixed: title removed.
- [Med] GAME_HOW says "Pick a language… at the top", but the language bar is hidden in-game. Fixed via the guide `goal` (howto.js not edited).

### teachfriend (kit14)
- [Low] The flow is clear (adopt → placement → I do / we do / you do). No code change; guide added explaining the 4 phases.

### talkletters (kit14)
- [Med] A "Hear the word" button inside the prompt, plus a second speaker that tiny.js added, and the label wrapped into 3 lines. Fixed: the button gets class `say`, so it is one inline pill and tiny.js adds nothing.

### readmatch
- [Med] Style id `rmcss` collided with rollmazes.js. Fixed: renamed to `rdmcss`.
- [Low] Two hint lines on every item. Fixed: the how-to line shows on the first item only.

### gapreader
- [Med] "Passage level 1/3" pill next to the app's "Level 1/30", two different level numbers. Fixed: removed the pill (gaps-left counter kept).
- [Med] The sticky word chooser was very tall on phones (3 stacked full-width buttons + Submit) and covered the passage. Fixed: choices wrap in one row, and the "Gap n" label is smaller.
- [Med] Arabic UI made the English passage RTL (punctuation flipped). Fixed: `[lang=en]{direction:ltr}`.

### evidencehunter
- [Med] The question came after a long passage, so on a phone the child read the passage before knowing what to look for, then scrolled back. Fixed: the question and "Read it to me" are now in a box above the passage, with the line "Read the question first, then find the answer in the passage."
- [Low] "★ 0 / 6" looked like app stars. Fixed: now "Points 0 / 6".
- [Med] English passage and options were RTL for Arabic users. Fixed: forced LTR.

### speedladder
- [Med] On a phone the 11-step wpm ladder scrolled sideways and was cut off at 180. Fixed: it wraps into 2 rows.
- [Med] The parents' trend chart and the norms text sat on the child's first screen. Fixed: folded into a closed "For parents: reading speed trend" section.
- [Low] Passage RTL in Arabic UI. Fixed: forced LTR.

### readexped (kit14)
- [Med] 16 city chips filled the top of every screen. Fixed: a compact line, "Expedition: Makkah — Madinah · city 1 of 16".
- [High] Arabic UI showed the English-only passage right-to-left ("?Maryam eat with"). Fixed: the game wrapper gets `dir="ltr" lang="en"`.

## Guides
`src/content/guide-words.js` has GAME_GUIDE entries (keys with the exact on-screen labels, plus one worked example) for all 16 games, in en/uz/ru/ar. Only wordroots has a `goal`.

## Checks
- Build passes the syntax check. All 16 games open with no page errors at a young and an old age, in en and ar (shot.js), and at 768px for crossword/memory.
- Scripted play: switched modes via More, played memory turns, Today/Practice, opened All clues, submitted an Evidence Hunter question, ran a speed-ladder read and a readexped read. No errors.

## Needs a change in shared files (not mine)
- Style-id collisions elsewhere (same bug class): `ibcss` ibnbattuta/islandbridges, `pbcss` phrasebuilder/pathbuilder, `ptcss` patternturtle/packtrip, `sdcss` surahdetective/sudoku, `sgcss` signs/soundgarden, `sbcss` still shapebuilder (now alone), `mccss` bakery (now alone), `rmcss` rollmazes (now alone). Suggest in games.js: make `css()` warn in dev if an id is reused with different text, or prefix ids with the game id.
- core.js: an `enOnly` activity should set `el.dir='ltr'; el.lang='en'` (readexped worked around it locally).
- kit14.js: no change needed.

## Review — group "science" (12 Science, 4 History, 4 Geography games)

**Summary.** (1) Too many mode buttons on the first screen: Plant Lab had 7, Timeline 5 plus a Hijri toggle, Light the Lamp 6, Food Chain 5. None of them said what a mode does.
(2) Some labels showed twice: the mode chip was repeated as a heading under it (Timeline: Era sort / Place on the line / Streak; quiz modes in Build an Atom, Body Builder and Balance the Equation), and some prompts asked the same question twice (Sink or Float).
(3) Some first screens were unclear: Water Cycle opened on "Paused — tap to continue" after the How-to card closed; Little Lab showed an empty white box and the same 3–4 buttons for guess, test and answer; Treasure Map used a 💧 drop for "well"; History Detective tips looked like buttons but did nothing.

Shared fix: new `pickModes(list,cur,{attr,max})` in `src/g/timeline.js`. It shows at most 4 buttons: the first 3 modes (the selected one always visible) plus a **More games ▾** button for the rest. Under them is one line (4 languages) saying what the selected mode does. It now drives the mode picker in 12 games. All 20 games got a How-to guide in `src/content/guide-science.js`.

## Science
### foodchain (Food Chain)
- [High] 5 mode chips (Mix + 4) — fixed: pickModes → Mix, Build the chain, Missing link/Who am I? + More games; one-line description per mode.
- [Med] Food web wrong answer only said "Not quite — try again" — fixed: the hint now says how to read the arrows (who eats it / what it eats).
- [Low] Bear/frog stickers come from shared ART (closed-eye stickers) — not changed.
### circuit (Light the Lamp)
- [High] 6 modes in one block (Puzzle, Masjid lights, Conductor sort, Series & parallel, Daily puzzle, Ohm’s challenge) — fixed: Puzzle, Conductor sort, Series & parallel visible; Masjid lights, Daily puzzle and Ohm’s challenge are behind More games. Each mode has a description (e.g. "Masjid lights: the same wire puzzle — each win lights one of 6 masjid lanterns").
- [Low] Masjid lights and Daily puzzle are versions of Puzzle — kept, but moved behind More games and explained.
### plantlab (Plant Lab)
- [High] 7 modes; "Muslim scientists" was a reading card shown as a game mode — fixed: up to 6 game modes (Plant lab, Seed sprouter, Window lean visible; Garden planner, plus Mystery plant and Oasis farm for older players, behind More games). The scientists card is now a small "📖 Farming scientists of al-Andalus" button under the game.
- [Med] Mode line repeated the round prompt — fixed: the line says what the mode is for ("Find out what each plant needs…").
- GAME_GUIDE goal added (the old how-to did not mention the modes).
### sinkfloat (Sink or Float)
- [Med] Same question twice ("Will the apple float or sink?" and then "Will it float or sink? Tap your guess…") — fixed: the second line is now only the steps: "First tap Float or Sink to guess. Then tap Drop it in!" (4 languages, using the real button names).
### moonwatch (Moon Watch)
- [Low] Challenge / Moon diary did not say how they differ — fixed: pickModes with a description of each.
### mirrors (Ibn al-Haytham’s Mirrors)
- [Low] Mirror maze / Angle lab had no explanation — fixed: description of each (Angle lab: "light bounces off at the same angle it hits").
### watercycle (Water Cycle Sim)
- [High] After the How-to card closed, the scene stayed on "Paused — tap to continue", so a 5-year-old saw a grey, frozen scene — fixed: if the pause came from the How-to card, the game resumes by itself when the card closes (`afterHow()` in timeline.js).
- [Low] The 4 stage pills (Evaporation…Collection) look like buttons — not changed (they light up as the steps happen); explained in the guide.
### buildatom (Build an Atom)
- [Med] "Atom quiz" showed as a mode chip and again as the quiz heading — fixed: the quiz heading is gone. Every mode now has a one-line description.
- [Low] The orbit animation stayed frozen after the How-to card closed — fixed with afterHow().
### pendulumlab (Pendulum & Ramp Lab)
- [Low] The modes were not explained — fixed: each mode has a predict-then-test description; Hit the target says "use what you found".
### bodybuilder (Body Builder)
- [Med] "What does it do?" showed as a mode chip and again as the quiz heading — fixed (heading removed). Every mode now has a description.
- [Low] At 390px the parts tray scrolls sideways and the last card is cut at the edge — not changed: it is a scroll row and the cut card shows that there is more.
### balanceequation (Balance the Equation)
- [Med] "Count atoms" showed as a mode chip and again as the quiz heading — fixed. Every mode now has a description.
### littlelab (Little Lab; uses kit14.js, not edited)
- [High] Guess, test and answer all use the same buttons, and the child could not tell which step they were on — fixed: a step strip "1 Guess · 2 Test · 3 Answer" that ticks off each step.
- [Med] The picture box was empty and white before you tried anything — fixed: it shows a large soft "?".
- [Med] A wrong final answer only said "Look at what happened again" and cleared the picture — fixed: it now shows the result of the option you picked, with "Look at the picture: this is what that one did. Try another answer."
- [Low] In the answer step, options you had tested stayed green, which looked like "correct" — fixed: green is shown only during the test step.

## History
### timeline (Timeline)
- [High] At older ages: 5 mode chips plus a Hijri toggle that looked like a 6th mode — fixed: Put in order, Which came first?, Era sort, and More games (Place on the line, Streak), each with a description. The Hijri switch is now a clear "○/✓ Also show Hijri years (AH)" toggle under the game.
- [High] Era sort, Place on the line and Streak repeated the mode name as a heading under the chip — fixed: the heading is removed.
### thennow (Then & Now)
- [Low] It was not clear how Which is older? and Match differ — fixed: a description under each.
### whoami (Who Am I?)
- [Med] The "I know! · 4" button showed a bare number with no meaning — fixed: "I know! (4 points)", with plurals in uz/ru/ar.
### historydetective (History Detective)
- [Med] The 🔎 tips were pills that looked like buttons but did nothing — fixed: they are now a plain list headed "🔎 While you read, think:".

## Geography
### ibnbattuta — [OK] first screen is clear; no changes. Guide added.
### treasuremap (Treasure Map)
- [Med] "Tap the well" showed a 💧 water drop — fixed: a drawn well (no face).
- [Med] Youngest grid (4×4): the pictures had no names — fixed: small name labels under each landmark, only on the 4×4 grid.
- [Low] Treasure map / Qibla compass (12+) had no explanation — fixed: pickModes with descriptions.
### countrypuzzle — [OK] no changes; guide added.
### packtrip — [OK] no changes; guide added.

## Still open / needs a shared file
- core.js: the How-to card sends `llc-pause` but nothing when it closes. Every game that pauses on it (27 files) waits for a tap. Suggestion: in the `[data-go]` handler, after `d.remove()`, add `try{dispatchEvent(new Event('llc-resume'))}catch(e){}`. Games can then listen for `llc-resume`. My games use `afterHow()` for now.
- Other groups can call `pickModes()` (global, in g/timeline.js) to get the same ≤4 + More + description picker.

## Review — Little ones (ages 2–5): shadowmatch, feedcamel, datepalmpath, tidybaskets, bigpuzzles, beepaths, whatnext, soundgarden, guidedtoybox, huntogether

**Summary**
1. **Duplicate controls.** Most games had two speaker buttons stacked next to the question. The game drew its own 🔊, and the app's prompt scanner (tiny.js `promptScan`) added a second one because the game's button lacked the `.say` class. This was the "option appears 2 times" problem in this group.
2. **Built for pre-readers, but the help was text.** Tips, mode tabs, "I know the answer", "Same" and "Letters: off" were words only. When a child went wrong they heard only "Look again!", with no reason. One game said "fly to the flower" while showing a honey jar.
3. **Smaller bugs.** The serif "1" on number squares looked like a capital "I". Word Hunt's progress dots did not match its steps. Big Puzzles counted the advertised "tap to see where it goes" help as a mistake. In What Happens Next, the tab label "What comes next" was nearly the same as the game title, and there was no line saying what each mode does.

Kit14 (shared kit for 14 games): **no changes**. Every fix went into the game files, so the other 11 games that use kit14 are not affected.

### shadowmatch
- [High] Two speaker buttons beside "Find the shadow!". Fixed: the game's 🔊 now has class `say`, so the app no longer adds a second one.
- [Med] A wrong tap in shadow mode said only "Look again!". Fixed: it now names what was tapped in every mode ("That one is tree. Look again!"). The glow after 2 tries stays.
- [Low] The mode changes inside a round (shadow → which → peek) are announced only by the spoken prompt. Not fixed: these are pre-readers, and the prompt is spoken automatically.

### feedcamel
- [High] Duplicate speaker. The prompt and the two buttons wrapped onto two rows. Fixed (`say` class).
- [Med] The wrong-count feedback was spoken only. Fixed: a feedback line under the tray now shows, for example, "1 → 3: Add some more." In compare rounds it shows "4 · 6 — 6 is more."
- [Med] The "Same" button was text only. Fixed: it now reads "= Same", so pre-readers can see the "=" sign.
- [Med] The Cormorant serif "1" on the camel's bubble looks like "I". Fixed: it now uses the app's sans font.

### datepalmpath
- [High] Duplicate speaker. Fixed.
- [High] The number squares, cards and guess buttons used a Cormorant old-style "1" that looks like "I" (bad for children learning numerals). Fixed: they now use the sans font.
- [Med] The goal (the palm tree) was off-screen at 390px, and the "0" date pill had no context. Fixed: a palm pill showing the last square (10 or 20) now sits next to the date counter.
- [Med] For 6-year-olds, a 3-line "how" paragraph repeated above the board every turn. Fixed: removed. The How-to card and the ? button already show it.

### tidybaskets
- [High] Two speakers stacked vertically under the question. Fixed.
- [Med] In "Which one does not belong?", a wrong answer gave no reason. Fixed: it now says "Frog goes with the others. Look again!", and after 2 tries the odd one glows.

### bigpuzzles
- [Med] Tapping a piece (the help that the tip line advertises) counted as a miss and cost the first-try star. Fixed: the tap is now free help.
- [Med] The tip is text, which pre-readers can't read. Fixed: after 8 seconds with no touch, one piece glows and its outline blinks on the board (at most 3 times, reset on touch).

### beepaths
- [Med] The prompt said "Help the bee fly to the flower" but a third of the rounds ended on a honey jar. Fixed: shape rounds always end on a flower; the honey jar is kept for the number rounds.
- [Low] "a slide line" was unclear. Fixed: it now says "a slanting line".

### whatnext
- [High] The tab "What comes next" nearly repeated the title "What Happens Next?", and nothing said what each tab does. Fixed: the tabs are now "1·2·3 Picture stories" and "💧 Wudu steps", with one line under them for the selected mode (for example "Put the pictures in the order they happen. You get stars here." / "…Just practice, no stars."). Tapping the active tab no longer restarts the round. A `how:` text in 4 languages was added to the game file, so the old GAME_HOW text with the old tab name is no longer used.
- [Med] On levels where card 1 is already placed, the prompt asked "What happens first?". Fixed: it now says "Here is the first picture. What happens next?…".
- [Low] In Arabic, "1·2·3" displayed as "3·2·1". Fixed: the numbers are marked left-to-right (dir=ltr).

### soundgarden
- [High] The big sound button plus a second auto-added speaker sat beside the question. Fixed: the question now comes first, with the big "🔊 m" button right under it (marked `say`), so there is one speaker.
- [Med] The "Letters: off" button was visible to the child with no meaning. Fixed: it now reads "🔒 Grown-up: letter tracing off" (PIN-protected, as before).
- [Low] The empty garden was a blank green strip. Fixed: it shows a faint flower and "0" until the first flower grows.

### guidedtoybox
- [High] The ramp toy opened on a blank scene. "Low/Middle/High" were text only, and pre-readers could not read "I know the answer". Fixed:
  - All three ramps are drawn faintly from the start.
  - Each button has a little ramp picture plus a dot in that ball's colour (matching the stop dots).
  - "I know the answer" turns into the main button after 2 tries.
  - After all 3 ramps are tried, the question is asked automatically.
- [Med] In the shapes toy, a wrong place said "Turn your eyes to the shape of the gap" (awkward). Fixed: the text is clearer, the right gap blinks, and a decoy piece now says "This piece is not part of the shape".
- [Low] Beads: after 2 wrong beads the right one is highlighted.

### huntogether
- [Med] Bug: the progress dots counted 3 steps per word, but each word has 4, so the dots ran ahead. Fixed.
- [Med] "Which word is this?" (three spoken word buttons plus Check) was too much for 2–3-year-olds. Fixed: ages 2–3 now skip this step.

## Guide
`src/content/guide-little.js` has keys and a worked example for all 10 games, in 4 languages. Pre-readers don't see them (by design, core.js); they show for readers and parents. Checked that they render at age 6 (whatnext in en, datepalmpath in ar).

## Not fixed — needs shared files
- tiny.js `promptScan`: any game whose own speaker button lacks the `.say` class gets a second speaker. Other groups probably have the same duplicate. A shared-side fix: in `near`, also accept `[aria-label]` buttons containing the SPK svg.
- The Little-ones category description says "ages 2–4", while games here run to age 5 or 6 (category text, not mine).

## Review — worldlang group (games inside language rooms: Play > Languages > a room)

Summary
1. Language Explorer and Sign Language opened on a grid of 7–8 activity tiles with no word on what each one does. Language Explorer also repeated games that sit next to it in the same room (Listen & Tap, Phrase Builder, Letters & tracing), and "Review" could lead to an empty "nothing to review" screen.
2. Conversation Corner had no `langs`, so it was in no room. World-languages games are hidden from the main sections, so children could never open it (High).
3. Several screens showed the same thing twice: Surah Detective had an in-game "How to play" card under the app's How-to-play card, Sign Language had a second "Sign Language" heading, and Conversation Corner showed "At the shop" in both the quiz title and the scene. Some "How to play" texts still say "pick a language", but inside a room there is no language picker.

### listentap — Listen & Tap (2–6)
- [Med] GAME_HOW says "You can pick the language at the top", but the language tabs are hidden in rooms — fixed for readers: guide `goal` no longer mentions it. not fixed for pre-readers: they see GAME_HOW (howto.js is a shared file, see the end).
- [Low] Gameplay is clear (one speaker, 2→6 pictures, a wrong picture fades and the word repeats, after 2 misses the right one gets a brass outline). No change.
- Guide: keys (speaker, pictures, dots) plus a worked example.

### wordgarden — Word Garden (6–18)
- [Low] Language tabs are hidden correctly in rooms (`.wgl:has([data-l])`); nothing shows twice. The first visit only plants 3 seeds and gives a star without any recall. That is by design (spaced review), so not changed.
- [Low] GAME_HOW starts with "Pick the language you want to grow" — fixed by a guide `goal`.
- Guide: 5 keys (Water today's garden, Plant it, Check, Turn the card, Knew it ✓ / Not yet) and an example.

### phrasebuilder — Phrase Builder (8–15)
- [Med] The hint line always said "Gold words are already in place", even when the phrase had no gold word — fixed: that sentence only shows when the phrase has one.
- [Low] GAME_HOW starts with "Pick a language" — fixed by a guide `goal`.
- Feedback is good: green marks for words in the right place, the extra word is named, and after 3 tries the answer is shown. No change.

### loanword — Loanword Detective (10–18)
- [Low] The first screen is fine: one fact, one button, and the "left out" list folded away below. No change.
- Guide: keys and a worked "kitob" example.

### quranicwords — Quranic Words (8–18)
- [Low] Clear learn-then-quiz flow. "Meanings in:" is hidden in rooms. A child with the Arabic UI gets English meanings, because the data has no Arabic glosses. Not changed (no new Quran content).
- Guide: keys and an example that uses an existing word (قَلَم). No new content.

### surahdetective — Surah Detective (7–18)
- [Med] The in-game intro card was titled "How to play" and repeated the rules, right under the app's How-to-play card (the same option shown twice) — fixed: it is now "5 cases to solve" with one short line. The Kufan/Makki note and the level line are kept.
- [Low] Arabic heading: a digit before the Arabic text showed as a stray mark in the heading font — fixed: the Arabic says "خمس قضايا للحل".
- Guide: keys (Open the first case, Another clue, Check, Read the clues to me) and examples using surah facts already in the game.

### conversationcorner — Conversation Corner (10–18)
- [High] It was missing from every room: `langs` was not set, so `inRoom()` was always false and World-languages games are hidden from the main sections. Kids could never open it — fixed: added `langs:'EN · UZ · RU · AR'`. It now shows in the ar/en/uz/ru rooms for ages 10+.
- [Med] The menu listed all 8 scenes, 6 of them greyed out ("opens at a higher level"), under a long instruction paragraph — fixed: "Start a new scene" comes first, then only the open scenes, then one line: "6 more scenes open at higher levels."
- [Low] "At the shop" appeared in the quiz title and again as a tag on the picture — fixed: removed the tag on the picture.
- Guide: a `goal` that drops "pick a language", plus keys and an example.

### languages — Language Explorer (2–18)
- [High] 7–8 activity tiles at once, with no description — fixed: at most 4 tiles, ordered for the age, each with one short line on what it does (4 languages). The rest sit behind "More activities (n)" / "Show fewer". Pre-readers get no text lines.
- [High] In a room it repeated games that are already in the same room (the user's "options appear 2 times"): its Listen & tap = Listen & Tap, its Phrase builder = Phrase Builder, its Trace = Letters & tracing — fixed: those modes are hidden when the child's room already lists that game (`roomItems(p,ctx.room)`). They stay in the "More languages" room, where those games do not exist.
- [Med] "Review" was always shown and opened a dead end ("Nothing to review today") — fixed: it shows only when something is due, as the 4th tile, with the due count.
- [Low] The CSS used `var(--muted)`, which is not defined, so the hint/pinyin colours fell back — fixed: changed to `var(--mut)`.
- Guide: a `goal` without "Choose a language", keys, and an Arabic ب example.

### signs — Sign Language (2–18)
- [High] 7 tiles at ages 6–18 with no descriptions — fixed: 4 tiles chosen for the age, each with a one-line description. Ages 6–9 get Finger alphabet, Numbers, Everyday signs, Spell your name; 10+ get Signs & phrases, Finger alphabet, Read fingerspelling, Deaf culture. The rest are behind "More activities". Review only shows when something is due (no dead end).
- [Med] A second heading "Sign Language ASL" sat under the page title "Sign Language" — fixed: removed it.
- Guide: a `goal`, keys (including "I did it!") and a B-handshape example.

## Checks
- `/home/claude/rev/build.sh /tmp/b-worldlang` → syntax ok.
- shot.js: all 9 games at the youngest and oldest age in their range, in en and ar → `errors: []`. I also played rounds in rooms: Language Explorer modes and More in ar/ru/more, Signs menus at 4/8/12, a Word Garden session, Phrase Builder taps, a Conversation Corner scene, and Surah Detective in ar. No page errors.
- The How-to-play cards show goal, keys and example in en and ar (checked for languages and wordgarden). Screenshots checked at 390px, and Language Explorer at 768px.

## Needs a shared-file change (not mine)
- howto.js `GAME_HOW.listentap` (pre-readers see it; the guide `goal` is skipped for them): remove "You can pick the language at the top." in all 4 languages. Also, ideally, drop "Pick a language"/"Choose a language" from GAME_HOW for wordgarden, phrasebuilder, conversationcorner and languages (readers already get the guide `goal`).
- lessons.js quizRun "Learn first" card: the heading reads "Which word is this? Tap to listen." while the answer is shown under it (seen in Language Explorer › Word & picture). Suggest a learn-card heading like "New word — listen and remember".
- Rooms (core.js roomItems / VIEWS.room): the Arabic room at age 8–11 lists 13–15 cards in one grid. Grouping it (e.g. "Start here" with 4 picks for the age, then "All games") would make the room much less confusing.

## Review — group "lessons" (learn.js, lessons.js, tiny.js, careers.js + content/guide-lessons.js)

**Biggest problems**
1. Mode tabs overlapped and were cut off at 390px in Map Explorer (7 modes), Letters, Clock and Islamic Months ("CountCitiesCapitalsHeritag…"). The shared `.seg` lets buttons shrink but never wrap.
2. Too many choices on the first screen: 13 Word Hunt topic chips, 7 map modes, 119 job cards, 50+ Story Check buttons, and a 12×12 chart shown above the Times Tables start buttons. Nothing on screen said what each mode does.
3. A bug in the shared `practice()` engine (Word Hunt, Reading Practice, Math Practice): the first question showed "Not yet — try again." before the child had answered. `QT` had two `again` keys, and the "come back" message also showed for items that were never missed.

All tab/mode fixes go through one helper, `lSeg()` in learn.js. It now wraps the tabs, shows at most 4 with the rest behind "More ▾", and prints one line (in 4 languages) under the tabs that says what the selected mode does.

### tiny (Little Ones Play)
- [Med] The English description under the title was a 5-line list of 17 cards — fixed: shortened to one sentence.
- [Low] The Start screen is fine (one button). The guide adds a goal, keys (Start, ‹ ›, ✕ hold) and an example. Pre-readers don't see keys (core rule); parents do.
- [Low] Uses raw animal/person emoji (🐱 👩 …) through `pic()`. Assumed to map to faceless art stickers — not changed; please verify.

### firstletter
- [Med] Long description — fixed: shortened.
- [Low] Two speaker buttons stacked ("Hear it" = the word, 🔊 next to the question = the question). Not fixed: the global prompt scanner in tiny.js adds a speaker to every `.prompt` anyway.
- Guide written (Hear it / letter buttons / Check + tea example).

### letters (Letters & tracing)
- [High] Mode tabs overlapped ("Sound HuntAa match Missing let…") — fixed with `lSeg` (wraps, max 4) + a one-line description per mode (Trace, Sound Hunt, Aa match, Missing letter, Arabic forms, Harakat lab).
- [Med] The Trace description repeated the prompt word for word — fixed: it now explains Check and the green ✓.

### wordhunt
- [High] 13 topic chips before any question — fixed: All + 5 topics (All + 3 under age 7). The rest are behind "More topics ▾", and the selected topic always stays visible.
- [Med] Chips were cut off ("Masjid & de…") — fixed: chips in Word Hunt are not width-capped.
- [Med] Description promised "Bridge two languages", which only exists inside language rooms — fixed: new description plus a how-to line ("Pick a topic, then answer; first-try right = star").
- [High] "Not yet — try again." showed on a fresh question — fixed (see practice bug below).

### practice() engine (lessons.js, used by mathpractice / wordhunt / readpractice)
- [High] Duplicate `QT.again` key — fixed: the first one is renamed to `comeback` ("This one came back — try it again."). It now shows only for items that were really missed (`miss:true`), not for taught items.

### tables (Times Tables Challenge)
- [High] The 3 start buttons sat below a 12×12 chart and 5 tier chips, and had no explanation — fixed: buttons are now at the top as cards with one line each ("10 questions, no clock", "as many as you can in 60 s", "4 × ? = 20"). Tiers and chart are below.
- [Med] The unlock rule was only in a hover tooltip and the English was broken ("Master 80% of the tier before to open it") — fixed: it is shown as text, reworded in 4 languages, and locked tiers show 🔒.
- [Low] Tier names (Bronze…Diamond) are English only — not fixed.

### mathpractice (+ quizmath)
- [Med] Practice / Mixed / Quiz had no explanation — fixed: `lSeg` + one line per mode in 4 languages.
- quizmath is a hidden alias; it gets the new quiz how-line below.

### clock
- [High] Tabs cut off ("Read the clock" overlapped "Set the clock") — fixed.
- [Med] No description of each mode — fixed (read / set with − hour / + hour / salah times).
- [Med] Long description — shortened. Wrong answers already give stepped hints and the ring of minutes.

### hijri (Islamic Months)
- [High] Tabs cut off ("Month ord", "Moon & calen") — fixed.
- [Med] Per-mode line added. For Month order it says what is learned, so it does not repeat the drag instruction.

### worldmap (Map Explorer)
- [High] 7 tabs on top of each other, unreadable — fixed: the 4 that fit the age are shown first (age 18: Countries, Cities, Capitals, Heritage). Rivers & seas, Mountains and Qibla are behind "More ▾". The selected mode always stays visible.
- [Med] Each mode now has a one-line explanation (e.g. "A mountain is named. Tap its brown triangle.").
- [Med] Long description — shortened.

### readpractice
- [Low] Flow is clear (passage, then question). Only affected by the practice() bug, now fixed. Guide entry written for later use.

### careers ("Who do I want to be?")
- [High] **Shown twice**: as a tile on the Play home screen *and* inside the Reading category. **Keep the home tile** (its own art, job count, and it is not a reading activity). Remove it from the Reading list — see core.js note below.
- [High] The first screen was a 14,000-px wall of 119 cards with no explanation — fixed: a one-line intro (tap a job, ♡ to keep, "Help me choose"). Only the first 24 jobs show, with a "Show all 119 jobs" button. Search and category chips still show every match.
- [Low] `noHow:true`, so the How-to card never shows. Guide written anyway; the intro line does the job on screen.

## Quizzes: quizmath, quizreading, quizscience, quizlang (quizRun)
- [Med] There was no instruction that only the first answer counts — fixed: on question 1 a line says "Tap an answer, then Submit. Only your first answer counts." (4 languages; not shown to pre-readers or in practice/review rounds).
- Wrong answers already show "The answer is: X" plus the explanation, and a review screen at the end — good.

### review (Daily Review)
- [Med] The empty state was a dead end — fixed: "Try a quiz now" buttons for Math Practice, Reading Quiz and Science Quiz, only those allowed and age-fit for the child.

### storycheck
- [Med] 52 full-width buttons in one list — fixed: two groups (Heroes & companions / Prophets) in a 2-column grid, ✓ done tags, and a line saying to read the story in Stories first. Honorifics are kept.

## Checks
- Build: syntax ok. All 17 activities opened at a young and an old age in en and ar: no page errors. Camel (shares tiny.js) also opens without errors.
- Clicking "More ▾" in Map Explorer and Word Hunt works, and choosing a hidden mode keeps it visible.
