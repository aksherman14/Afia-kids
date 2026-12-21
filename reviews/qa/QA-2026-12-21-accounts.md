# QA — family accounts, PINs, roles, saved data · 2026-12-21

**Build tested:** live `20261219-193742` = git `0ba45b77` (main). The live page and the repo `index.html` carry the same build id, so the headless runs test the live code.
**Fixes:** branch `review/qa-accounts-2026-12-21` (not deployed).
**Data:** disposable families only (“QA Parent”, “Kid Three/Eight/Fourteen”, built-in test family). The live-site test family was removed from the browser afterwards; localStorage on kids.afiaon.com is empty.

## Summary

| | Live build | Review branch |
|---|---|---|
| Account/role checks (`qa/test_accounts.py`) | **87 passed · 10 failed · 2 blocked** (99) | **95 passed · 3 failed · 1 blocked** (99) |
| School ↔ family exchange (`qa/test_school.py`) | 34/34 | 34/34 |
| Navigation (`qa/test_nav.py`) | — | 13/13 |
| Full suite, quick (`qa/run_qa.py --quick`) | — | 157 pass · 7 fail · 0 Blocker · 0 High |

Tracker statuses (99 rows in `tracker-accounts-2026-12-21.csv`): **87 Passed · 8 Fixed awaiting retest · 3 Failed · 1 Blocked · 0 Verified.** Nothing is Verified yet because the fixes are not live.

The 7 failures in `run_qa.py --quick` (activity Exit, recorded-voice coverage, kid tap targets, version stamp) are in the activity/content areas. My changes do not touch them, and I did not check whether they also fail on main. They are listed in `qa/report-20261221-1335.md` for the activity owner.

## Findings (most severe first)

### AC-01 · High · Restoring a backup on a new device always fails — Fixed awaiting retest
- **Where:** first-run screen → “I already have a family → restore from backup” (code box and “Choose backup file”).
- **Role / age / lang:** new-device parent · any · en (the code path is the same for all languages).
- **Steps:** 1) On device A, go to Parent Tools → Settings → Backup & settings and save a backup. 2) On device B (or after you clear the browser), open kids.afiaon.com. 3) Open “I already have a family”, paste the code or choose the file, and tap Restore.
- **Expected:** the family is restored and the app asks for a new parent PIN.
- **Actual:** the app says “That doesn’t look like a backup from this app.” and nothing is saved. `backupCode()` removes the PIN on purpose, but the setup-screen restore requires `data.pin`. In-app restore (Settings) still works.
- **Evidence:** reproduced on the live site in the built-in browser (test family, 18 profiles → same message); `qa/shots-accounts/fresh-restore.png`; checks BK-08a/08/08b/09.
- **Fix (review branch, `src/views.js`):** the restore now uses `parseBackup()`. When a backup has no PIN, it asks the parent to type a new 6-digit PIN in the PIN boxes above, in en/uz/ru/ar. It also resets lockout fields. On retest, stars, child PINs and goals all came back.

### AC-03 · High · A child can reset the parent PIN — Failed (needs a product decision)
- **Where:** Parent · PIN → Forgot PIN?
- **Steps:** enter the parent’s name (case doesn’t matter) and the answer to one 3-digit × 2-digit multiplication, then wait 60 s and choose a new PIN.
- **Actual:** a child aged about 10 or older who knows a parent’s name can complete it and gets full Parent Tools access (time limits, approvals, toy prices). Wrong answers count toward the lockout, which only slows this down.
- **Proposed fix:** the code is not the problem; the design is. Options: show a one-time recovery code at setup, use a longer wait (e.g. 24 h) with a visible notice, or allow “erase and restore from backup” only. I did not change this.

### AC-04 · Medium · Reloading clears the wait after wrong child PINs — Fixed awaiting retest
- **Where:** Who’s learning → a child with a PIN.
- **Steps:** enter a wrong 4-digit PIN 5 times to get “Wait 30 s”, then reload the page.
- **Actual:** the wait is gone and a sibling can try 5 more at once, so all 10,000 PINs can be tried. The parent-PIN lockout already survives a reload; the child-PIN one was kept only in memory.
- **Fix:** the attempt counter and wait now live in saved state (`S.kf`). Retest KP-06 passed.

### AC-05 · Medium · A child can open “Create a school profile” on the family device — Fixed awaiting retest
- **Where:** Who’s learning → “🏫 I’m a school or teacher” (child-facing screen).
- **Actual:** it opens school setup with no parent PIN. A child can create a school with its own PIN on the family device. Confirmed on live.
- **Fix:** when a real family exists and no school profile exists yet, the button asks for the parent PIN first. An existing school profile still opens behind its own school PIN.

### AC-02 · Low · Setup restore accepts a hand-made family with an invalid PIN — Fixed awaiting retest
Raw JSON with `pin:"1"` was accepted. The parent was then locked out, because the PIN screen shows 6 boxes. The restore now validates the PIN (4–12 digits) and the profiles.

### AC-06 · Low · Al-Fatihah can’t be removed from a child’s reader — Failed
Parent Tools → Manage profile → Quran surahs: untick 1. Al-Fatihah stays in the child’s reader, because `rdAllowed()` always adds surah 1. The screen says “Only these show”. Either grey out the checkbox with an “always included” note, or honour the untick.

### AC-07 · Low · “Activities completed” counts failed attempts — Failed
A child with 2 wins and 1 failed attempt sees **3 activities completed** in their report summary (`logTask` increments `tasks` whatever `ok` is). Rename the label to “Activities played”, or count only successes.

### AC-08 · Product gap · No child-only tablet mode — Blocked
No setting pins a device to one child. Any child can tap “Who’s learning” and pick a sibling without a PIN. Siblings without a PIN are flagged on the hub. Today this relies on iPadOS Guided Access (README), which I can’t test here. A product decision is needed before this can be tested.

## Role-by-role coverage matrix

| Role | Workflows checked | Result |
|---|---|---|
| New parent (setup) | 4 languages incl. Arabic RTL; empty / 5-digit / non-digit / mismatched PIN; no children; ages 1, 19, 7.5; age without a name; under-6 limit option; reload mid-form; 3-child family; per-age Quran, cap and grade defaults; persists after reload | 16/16 passed |
| Parent (Parent Tools) | wrong PIN, 5-try lockout, lockout survives reload, paste PIN, 5-min idle lock, ≥20 s background lock, 8 parent screens blocked without PIN, child PIN set/reset, “No PIN” only for ≤4, approvals, grade, +15 min with PIN, missions, toy goal approve and price, Quran surah list, reports, backup file/code, in-app restore and undo, shop link | 19 passed · AC-03, AC-06 open |
| Child (own profile) | correct PIN, stars stay per child, switching, reload goes back to Who’s learning, per-child language (ru) and voice, cap / hours / screen-off overlays, Back blocked on overlay, reload keeps used time, cap per child only, star caps 3/activity and 20/day, mission bonus once, goals page and hide, Quran tab hidden under 5, only approved surahs, no outside links on child screens | 42 passed · AC-05 fixed · AC-08 blocked |
| Sibling (another child’s profile) | wrong PIN, 5-try wait, wait after reload | 2 passed · AC-04 fixed |
| Child aged 10 or older at the PIN screen | parent PIN reset | AC-03 |
| New-device parent | restore by code, by file, without PIN, invalid text, crafted JSON | 1 passed · AC-01/AC-02 fixed |
| Teacher / school | school setup, class, invite code, own quiz/reading/offline task, homework from catalog, share code; family joins with PIN, approves homework (with approval changes listed), child completes act/story/quiz/reading, parent ticks offline task, report shows only done/not done, inbox reads join + report, due date | 34/34 (`test_school.py`) |

## Pending / not covered in this pass
- **Individual learning items** (audio clips, tracing paths, stories, ayahs, game levels): these belong to the content and activity checkers, and I did not re-check them here. The 116 tracing cards and 17 age dashboards from the first review are still the baseline.
- **Interrupted inputs inside activities** (app hidden mid-game, offline mid-Quran): `run_qa.py` covers part of this; nothing extra here.
- **Visual review** of uz/ru/ar on parent screens beyond setup and the child nav label.

## Needs extra access or a real device
1. **Real iPad (Safari PWA):** Guided Access / child-only behaviour (AC-08), the home-screen install, device voices, and the external shop link opening outside the PWA.
2. **Two devices signed in to Claude:** cross-device sync, “screen off” set on another device, and the restore warning that says “every device”. The headless runs had no Claude storage, so sync never turned on.
3. **A real school partner:** the school role is device-local with copy-paste codes (no accounts). There are no school or teacher test accounts to request; a pilot teacher device would test the real code exchange over messaging apps.

## Tracked changes (branch `review/qa-accounts-2026-12-21`)
- `src/views.js` + `index.html`: the setup-screen restore uses `parseBackup`, asks for a PIN when the backup has none, validates the PIN, and resets the lockout; adds the `rspin` message in 4 languages.
- `src/core.js` + `index.html`: the child-PIN wait is saved; the school button needs the parent PIN when a family exists.
- `qa/test_accounts.py`: the new 99-check suite, which writes `qa/tracker-accounts.csv`.
- I edited `index.html` by hand to match the `src` changes, because `src/build.sh` points at another folder (`/home/claude/llc`). Rebuild it from `src` before release to check that the two stay in step.

## Handoff
- **Developer / release owner:** review and merge the branch, rebuild, deploy. Then run `python3 qa/test_accounts.py` against the live build; the 8 “Fixed awaiting retest” rows should become Verified.
- **Product owner (Ali):** decide AC-03 (PIN reset), AC-06 (Al-Fatihah), AC-07 (label) and AC-08 (child-only tablet).
- **Activity/content QA:** the 3 Medium findings in `qa/report-20261221-1335.md` (Exit button, recorded-voice coverage, tap targets).
