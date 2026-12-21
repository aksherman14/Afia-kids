# Afia Kids — game QA pass, 2026-12-21

**Build tested:** `llc-20261219-193742` (git `0ba45b77`). The live site at kids.afiaon.com serves the same version (`sw.js` checked).
**Branch:** `qa/game-review-2026-12-21`. Fixes are on this branch only, not released.
**Role:** game QA (play every game, verify rules, levels and feedback paths).

## Counts (coverage.csv, 7,740 rows)

| Status | Rows |
|---|---|
| Passed | 7,331 |
| Failed (open) | 41 |
| Fixed awaiting retest | 10 |
| Verified | 0 (nothing has been retested on a released build yet) |
| Pending | 238 |
| Blocked | 120 |

What the rows cover:

- **Sweep:** 447 runs over all 119 non-Quran activities. Each game ran at its youngest and oldest age in English (238 runs), at the middle age in Arabic (119 runs), and the 45 language and reading activities also ran in Uzbek and Russian (90 runs). Each run did 50 taps or drags in English and 12 elsewhere, on a touch device emulated at 1024×768. Each run checked for JS errors, frozen screens and double credit from rapid taps. It also left mid-round to check the level was kept, and checked the star cap.
- **Exit:** 119 activities × 4 checks after leaving: animation loops, timers, sound, and credit logged after exit.
- **Double tap after a state change:** 118 activities.
- **Quizzes with known answers:** Science, Reading, Languages and Math quizzes at 3 ages, Story Check and Daily Review. The checks were 695 questions and steps, each scored against the answer key, plus wrong answers, the feedback, a rapid submit ×4, leaving mid-quiz, the results score, the star cap, practising missed questions, and "New questions".
- **Tracing:** 392 letter forms (EN 26+26, UZ 29+29, RU 33+33, AR 28 letters × up to 4 forms, at ages 3 and 9). Each form got 5 trace tests: empty, half, full, scribble, and whether the guide drew. Each letter also had a check that its name, sound and word clips exist.
- **Generated math:** 23,400 items across grades 0–12 and levels 1–30 (96 skills).
- **Fixed content banks:** 1,751 item checks against the answer keys. `READING_PRACTICE` is the same array as `READING`, so there are 1,541 unique items.
- **Shared rules:** level-up, half steps, the level cap, star caps and keyed stars.

Opening a game, or exploring it at random, only proves that it opened and did not break. **Full play-through with known answers was done only for the quizzes, Ibn Battuta, Data Detective's bar builder and tracing.** The other 110 games are **Pending** for answer accuracy, completion and progression at each difficulty.

## Findings

Severity follows `qa/QA_AGENT.md` §4. "Logic" means the game code is wrong. "Edu" means the content or teaching rule is wrong. Each finding names its owner.

| ID | Sev | Where | Type / scope | Status |
|---|---|---|---|---|
| GQA-F01 | Medium | Data Detective → Bar charts | Logic · one game | Fixed awaiting retest |
| GQA-F02 | Medium | Ibn Battuta's Journey | Logic · one game | Fixed awaiting retest |
| GQA-F05 | Medium | Reading Quiz, Story Check, Reading Practice (also Science, Quran Qs) | Edu · shared content banks | Open |
| GQA-F07 | Medium | Letters & tracing (UZ H, R, Gʻ names; EN O sound) | Edu/audio · 4 items | Open (already listed in `src/voice/clips-needed.json`) |
| GQA-F08 | Medium | Level bar on every leveled game | Logic/UX · shared | Open |
| GQA-F09 | Medium | Ibn Battuta map labels | Edu (misleading picture) · one game | Open |
| GQA-F03 | Low | Story Check | Logic · one activity | Fixed awaiting retest |
| GQA-F04 | Low | Moon Watch → Moon diary | Logic · one game | Fixed awaiting retest |
| GQA-F06 | Low | Letters & tracing | Edu · shared tracing rule, 25 forms | Open |
| GQA-F10 | Low | QA suite | QA infra | Open |
| GQA-F11 | Low | Plant Lab and Moon Watch tabs | Logic · 2 games (pattern) | Open |

### GQA-F01 — Data Detective: fast taps on Check give several wins
- **Reproduce:** child aged 7, 10 or 13, EN. Math → Data Detective → Bar charts. Drag each bar to the value in the table, then tap **Check** 5 times within a second.
- **Expected:** 1 success and 1 level step.
- **Actual:** 5 successes. The level dots went from 0/6 to 5/6, and the last-10 accuracy filled with five first-try results. One more chart levels the child up.
- **Cause:** `src/g/datadetective.js` `check()` calls `ctx.task()`, which has no busy guard. Check stays live for the 900 ms before the questions appear.
- **Fix (on branch):** a `done` flag, and the Check button is disabled on success. Retest on the patched copy gave 1 success at all 3 ages. `scripts/dd.py`, `evidence/dd-rapid-check.png`.

### GQA-F02 — Ibn Battuta: tapping the reached stop again skips the next stop
- **Reproduce (live, Claude desktop built-in browser):** test family, child Age 8 (Grade 3), EN. Geography → Ibn Battuta's Journey → Set off. Tap Cairo, then Continue. Tap **Damascus**, then tap the Damascus dot again before pressing Continue.
- **Expected:** the saved route stays at Damascus, and the next question is "From Damascus, where next?".
- **Actual:** the saved state became `{"i":3,"at":"makkah"}`. Makkah was skipped without being visited, and the route line was drawn on to the Red Sea. In headless play, a double tap on Cairo sent the screen back to "From Tangier" while the saved position was Damascus.
- **Cause:** pin handlers stay active after `arrive()`, and `arrive()` runs `st.i++` each time it is called.
- **Fix (on branch):** an `arrived` guard per leg. On the patched copy a double tap gives `i:1, at:cairo`. The full route plays to "Journey complete" at ages 8 and 14 with 0 errors (`scripts/ibn.py`, `scripts/ibnfull.py`).

### GQA-F03 — Story Check forgets progress when you leave
- **Reproduce:** any reader aged 5 to 15. Reading → Story Check → pick a story → answer Q1 → Back → reopen and pick the same story.
- **Expected:** the quiz continues at Q2. **Actual:** it starts again at Q1.
- **Cause:** `storyCheckRun` called `quizRun` without `key`. **Fix (on branch):** a per-story key. The retest passed 23/23 at ages 5, 9 and 15.

### GQA-F04 — Moon Watch: Moon diary draws a broken palm tree
- **Reproduce:** age 6, 9 or 12. Science → Moon Watch → Moon diary.
- **Actual:** console error `<path> attribute d: Unexpected end of attribute`. The path text was `q10.79…-1021.59…-10` because a space is missing.
- **Fix (on branch):** `q${w*.03}-${h*.05} ${w*.06}-${h*.05}`. After the fix there were 0 errors in 60 actions at each of 3 ages.

### GQA-F05 — The right answer is usually the longest one
- **Where:** fixed banks, all ages, EN.
- **Actual:** the correct option is strictly the longest in **75%** of Reading Quiz items (chance would be 25%), **74%** of Story Check (chance 33%), **65%** of Reading Practice, 36% of Science and 34% of Quran Questions. A child who always taps the longest answer scores about 3 out of 4 without reading.
- **Expected:** close to chance.
- **Fix (content owner):** lengthen distractors or trim the correct answers. `audit.js` lists every flagged item (`results/audit.json`, issue "conspicuously longest").

### GQA-F06 — Tracing accepts half a letter and ignores stroke order
- **Where:** Letters & tracing, at ages 3 and 9. **Actual:** tracing only the top half of the guide passes for 25 forms: EN/UZ lower-case e f n r, UZ Sh, RU в г е л м п т, and AR ب (start, mid), ج (start), ز (end), ص (end), ع (mid), م, و, ي (mid). Filling the letter in with row-by-row strokes passes for every form, because grading checks only coverage (>62%) and precision (>70%), not stroke order or direction.
- **Fix (edu + logic owner):** raise coverage to about 0.8, or require coverage in each quarter of the letter. Decide whether stroke order matters for each age.

### GQA-F07 — Letter clips missing, so the device voice is used
- **Where:** Letters & tracing. The UZ names `he` (H), `re` (R) and `gʻa` (Gʻ), and the EN sound `aw` (O), have no recorded clip, so the app falls back to device speech. iPads have no Uzbek voice. The UZ letter V picture ⏰ has no sticker, so it shows as a plain emoji.
- **Note:** all four clips are already in `src/voice/clips-needed.json`. This finding confirms they are still missing in the build. Every other letter name, sound and word clip exists on disk. Whether they sound right needs a listener on a device (Blocked).

### GQA-F08 — Level bar shows 6 of 6 without a level-up
- **Where:** every leveled game (`lvlH` in `src/core.js`).
- **Actual:** a win after a retry counts half a step, so at n=5.5 all six dots are filled with no level-up. When first-try accuracy is under 80%, n can climb from 6 to 11 with the bar full and nothing happening. The tooltip says "Six wins unlock the next level".
- **Fix (UX owner):** fill `Math.floor(n)` dots and show a half dot. When the accuracy gate is holding the child back, show a short line such as "Get 4 of your next 5 right first time".

### GQA-F09 — Ibn Battuta labels sit on the wrong dots
- **Where (live):** Age 8, leg 3, default zoom. The "Cairo" label (your current city) sits on the Damascus dot, and the "Damascus" label sits on Cairo. On leg 2, "Baghdad" and "Isfahan" overlap. A child can read the dot as Cairo.
- **Fix:** offset labels away from the active dot, or hide the current city's label.

### GQA-F10 — The suite references a test file that does not exist
`qa/run_qa.py` skips the learn-first cards and the first-play how-to, saying they are "tested in qa/test_learn.py". That file is not in the repo, so whether the instructions match the controls (119 rows) is untested.

### GQA-F11 — Switching tabs counts as a play
Each tap on Plant Lab "Muslim scientists" or Moon Watch "Moon diary" runs `ctx.play()`, which raises the "played" counts in parent reports.

## Not covered / handoff

- **Pending (238):** full play with known answers for 110 games (each needs a solver or a manual play-through), and how-to text against the controls for 119 activities. Also 9 sweep rows where the harness could not see the controls. Manual review found these were not real freezes: Ibn Battuta's SVG pins, Little Ones in full-screen mode, and a parent-PIN gate.
- **Blocked (120):** real iPad Safari checks for touch, audio playback and pronunciation (no device reachable here). Quran activities are out of the game-QA scope.
- **Developer:** review and cherry-pick commit `5a3e00f0`, then run `src/build.sh`. That build expects `/home/claude/llc`. `index.html` on this branch was patched by hand for the retest only. After release, QA reruns the 4 "Fixed awaiting retest" checks on live and marks them Verified.
- **Content owner:** F05, F06 (thresholds), F07 (clips).
- **UX owner:** F08, F09.
- **Re-run:** the scripts are in `scripts/`. Start with `sweep.py <out> <lang> full|lite [ids]`; `gen_tracker.py` rebuilds `coverage.csv` and `activity-matrix.csv`. The scripts were written in a scratch folder, so change the `/home/claude/qawork` paths before running them.
