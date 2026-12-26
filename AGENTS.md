# Notes for AI agents working on Afia Kids

- Read `CONTRIBUTING.md` → "Vocabulary and sign-language sources" before adding or changing any word, translation,
  sign description or sign picture. Use only the approved dictionaries and ASL sources listed there.
- Every new or changed word needs an entry in `sources/vocab-sources.json` (dictionary, exact entry URL or page, sense).
  If you cannot inspect the entry, mark it `pending` and keep the current word. Never guess a translation.
- Islamic content (Quran, duas, Islamic stories and vocabulary) needs a scholar's sign-off; do not change it on
  dictionary evidence alone.
- Run `node qa/check_sources.js` and the browser suites in `qa/` before proposing a merge. `main` deploys live to
  families through GitHub Pages; never merge without the owner's go-ahead and passing tests.
- Art rule: no faces; animals have closed eyes. The Islamic crescent faces up.
- Learning order: every activity needs one place in `src/content/steps.js` (what a child needs first comes first, then easier before
  harder). The category pages, language rooms, approvals and missions all follow it. `node qa/test_order.js` fails if one is missing.
- Age bands: every activity needs a row in `src/content/agebands.js` (`ACT_AGE`: type and ages), or children won't see it.
  From 12 up keep at most two play games. Write stories, chapters and passages to `AGE_BANDS[].read` limits
  (`readLimitsFor(profile)`); sources and the full table are in `sources/age-bands.md`. Run `node qa/check_age_bands.js`.

## Content standard

Every new item must meet the content standard in CONTRIBUTING.md and be declared in `sources/content-items.json`. Run `node qa/check_content.js` before you push. Items that fail stay hidden from children and are listed as pending; do not remove items from the pending list by hand, and do not add new items to `baseline`.
