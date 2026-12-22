# Afia Kids badges: one look per age band (not wired into the app yet)

Owner (Dec 22, relayed): "I don't want the childish badge for 18 years old." Each band has its own badge look,
matching its art style. Rules: no faces, no characters, no numbers or words inside the art (the app writes the label
under the badge), crescent horns up, no leaderboard, nothing paid.

| Band | Look |
|---|---|
| 4-6 | Soft chunky wavy badge, bright colours, big simple icons |
| 6-8 | Bright flat: bold outlines, coral, yellow, green |
| 8-12 | Explorer: shaded teal and amber, light bevel |
| 12-14 | Matte 3D: sage and sand clay, soft shadow |
| 14-16 | Frosted glass on navy, teal to violet edge glow |
| 16-18 | Single symbol in thin gold and cyan lines on black |

## Files and drop-in rule (for the integrator)
- Drawn badges: `bands/<band>/<badge-id>.svg`, made by `python3 make_badges.py <out-dir>`.
- Owner's own pictures (made in ChatGPT): put them at `bands/<band>/<badge-id>.webp` (or .png), square, 512 px,
  centred, no text. Lookup order for a badge: band picture (.webp/.png) -> band SVG -> 4-6 SVG.
- Locked badges are not separate files: the app shows the earned picture with CSS `filter:grayscale(1);opacity:.55`
  plus its progress, so the owner's pictures need no grey copy.
- Badge ids: `streak-3`, `streak-7`, `streak-30`, `surah-learned`, `surah-<1..114>`, `lesson-qaida`, `lesson-first-book`,
  `lesson-first-surah`, `lesson-ramadan`; parent badges are `parent-<badge-id>` (the child's badge in a framed version).
- Surah badges are generated: the centre star's points and turn come from the surah number, so all 114 differ
  without 570 hand-made pictures. Samples here: `surah-1`, `surah-112`.
- Bands come from the child's age: to 6 -> 4-6, 6-8, 8-12, 12-14, 14-16, 16-18 (same as polish.js AGE_FIT).
- Page shown to the owner: `badges-page.html`.

## Decided by the owner (Dec 22 2026)
- Owner's own badge designs (his ChatGPT grid) are used for ages 6-8, 8-12, 12-14, 14-16 and 16-18:
  `bands/<band>/{streak-3,streak-7,streak-30,surah-learned,lesson-qaida,parent-helped}.webp` (256 px, transparent).
  Cut from the grid; column labels left out. Checked: no faces, no crescents, no words in the art.
- Ages 4-6 (owner: "improve the Ages 4-6 badge"): own softer, chunkier set drawn by `make_little_badges.py` (wavy
  bright badge, white centre, big simple icons, same six ids plus `surah-<n>`). `make_badges.py` no longer writes 4-6.
- Streak steps: 3, 7 and 30 days. Rest day: one missed day in any 7 keeps a streak going (owner: "Allow one rest day").
- The 114 per-surah badges stay drawn in code (`surah-<n>.svg`, centre star varies by surah), in each band's look;
  `surah-learned.webp` is the general "surah learned" badge.
- Parent badge id is now `parent-helped` (owner's "Parent helped my child"), shown in the parents area.
