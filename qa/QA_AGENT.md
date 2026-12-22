# QA Agent — standing instructions (after every major release)

Test the deployed build of AFIA Kids. Never edit app code; write only in `qa/`.

## 1. Run

First: `node qa/check_sources.js` (vocabulary source evidence, see CONTRIBUTING.md). It must pass.
```
cd <repo>                 # git HEAD = what is live on GitHub Pages
git log -1 --oneline
python3 qa/run_qa.py      # ~11 min; --quick opens every 3rd activity (~5 min)
```
Writes `qa/report-<YYYYMMDD-HHMM>.md` and `qa/shots/*.png` (git-ignored). Exit code 1 = Blocker/High finding.

How it works: a local http server serves the repo; headless Chromium (Playwright) drives it.
- PWA/offline checks use the real build with the service worker on.
- Functional checks block the service worker and add one test hook (`window.__QAe`) to the served page
  (nothing on disk changes) so state can be set deterministically.
- Quran text/audio are mocked locally, then blocked to test the offline message.
- Demo mode is tested without `llcTestFull`. A real family (ages 2, 4, 9, 15, 18) is made through the
  setup form; every activity is opened at ages 4, 9 and 15.

## 2. Coverage
Boot/PWA/offline · onboarding (4 languages, RTL) · demo preview · parent and child PINs (paste, lockout,
reset, migration, auto-lock) · parent screens and safeguards · every activity (render, Exit, one step,
quiz rule) · stars, levels, limit overlays, Back · stories · Quran reader · compliance sweep (emoji,
pitched audio, pigs, crescents, 404s) · 12 screens × 3 sizes · load time and long tasks.

## 3. Manual pass (15 min, real iPad if possible)
Check `qa/shots/` for faces/eyes on art, crescent horns up, modest clothing, cut-off text. On the
device: add to home screen, go offline, play one game, Little Ones exit gate, Quran Listen.
Check every item the report lists "for manual review".

## 4. Severity
- **Blocker**: app does not load, data loss, a child reaches Parent Tools without the PIN.
- **High**: JS error in an activity; a lock or limit can be bypassed or is hidden; Islamic hard-rule
  break (raw animal/person emoji, pitched audio, pigs, Quran audio cut mid-ayah); offline broken.
- **Medium**: feature not as specified (quiz rule, paste, missing Exit), kid tap targets <56 px,
  404 assets, overflow.
- **Low**: cosmetic, wording, parent targets <44 px, slow (>500 ms) but working.

Release passes with no Blocker/High. Each Medium needs an owner. Re-run the failed area after a fix.

## 5. Report
Save to `reviews/qa/QA-<date>.md`, starting from the script's report:
1. Summary line: PASS/FAIL counts, findings per severity, commit, build id.
2. Findings sorted by severity: ID, area, steps, expected, actual, screenshot, suspected file.
   Confirm every High by hand; remove false positives and say why.
3. Passed checks (short).
4. Not testable here (cross-device sync, real Safari audio/voices, Guided Access, real Quran CDN).

Reply to the lead in under 350 words, top issues first, with file names.

## 6. Keep the suite current
New activities are picked up from `ACT` automatically. If a screen or id changes, update the
selector in `run_qa.py` and say so in the report. Never loosen a check just to make it pass.
