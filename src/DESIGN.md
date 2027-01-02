# AFIA Kids — design handoff

## Tokens (top of `head.html`, `:root`)
| Token | Value |
|---|---|
| `--afia-bg` | #F6EFE3 (page) |
| `--afia-card` | #FBF7EF (cards) |
| `--afia-line` | #E6DCCB (borders) |
| `--afia-green` / `--afia-on-green` | #2E3B2A / #F6EFE3 (filled buttons, avatars, toggles) |
| `--afia-gold` / `--afia-gold-text` | #B08A3E / #7E612A (icons, outlines) |
| `--afia-ink` / `--afia-mut` | #1F2A1D / #6B6B5E |
| `--afia-soft`, `--afia-pill` | #EFE5D2, #E9DFCB (chips, active tab) |
| `--afia-radius` / `-sm` / `-pill` | 18px / 12px / 999px |
| `--afia-sp1…4` | 6 / 10 / 16 / 24px |
| `--afia-serif` | Cormorant Garamond (titles, row labels) |
| `--afia-sans` | Nunito Sans (small UI, body) |
| `--afia-arabic` | Amiri |

Legacy names (`--bg --card --pri --brass --line`) map to these.

## Components (CSS class → role)
- **Header** `.top` > `.back#backBtn` (chevron), `.brand#brandBtn` (sparkle + **AFIA** *Kids*, taps home), `.chip#whoBtn` (Lock / switch child), `.pill#starPill`.
- **Page title** `h1.ttl`; section title `h2.sub2`.
- **List row** `.lrow` (`.li` icon, `.lt` label + `small` sub, `.chv` chevron; may hold a toggle `input[type=checkbox]`).
- **Child row** `.lrow.crow` with `.avt` (green circle initial; `.avt.lg` on profile pages).
- **Stat chip** `.schip`.
- **Segmented control** `.seg2` (`button.on`); legacy `.seg` uses the same look.
- **Dropdown** `label.dd` > `.di` icon + `select`.
- **Hero card** `.hero` (Quran continue); **tiles** `.tiles > .tile`; **carousel** `.car > .scard`.
- **Tab bar** `.nav` (`#navP` parent set, `#navK` kids set; centre `button.mid > .mc`; active `.on`).
- **PIN boxes** `.pinbx > input.pd` (`pinBoxes(n)` + `bindPin()` in core.js); demo banner `.demob`; preview note `.demon`.
- **Quran reader** `.rq` > `.rq-head`, `#rvw` List / One by one (`ui.vw`, per profile, List first), `.rq-card` (ornate ayah, One by one only), `.rd-bar` mini player (`.rq-prog`, `#rstop`).

## Route map (`go(view, params)`)
| Screen | View |
|---|---|
| Parent Hub (parent home) | `hub` |
| Learn | `learn` → `quran`, `stories`, `learnsub {k:'read'|'fam'}`, `play`, `guides`, `liked` |
| Quran (centre tab) | `reader {n,i,md:'read'|'listen'}`; list `reader {}` |
| Reports | `reports` → `rep {pid}` → `p-reports {pid}` |
| Settings | `settings` → `pman {pid}` → `p-profiles`, `p-mission`, `p-limits`, `psurahs {pid}`, `p-salah`, `p-goals`; family: `parent`, `p-quran`, `p-flags`, `p-settings` |
| Shop | `shop` (opens afiaon.com) |
| Kids Mode | `play`, `cat {s}`, `act {id}`, `stories`, `story {id}`, `quran`, `goals` |
| Parent PIN (6 boxes) | `pin {to}`; old-length PIN upgrade `pinnew`; reset `pinreset` |
| Recommended screen time (acknowledged once per child and age group; `guard()` opens it) | `screentime {to,tp}` in `src/screentime.js` |
| Child PIN (4 boxes) | `kpin {id}` from `who` |

Parent views call `guard()` (PIN). Screen locks: `rec(child).ended` (+`endAt/unlockAt`) and `S.pauseAll {on,at,day}`; newer locks win in sync (`mergeLocks`). Demo family: one item per category (`demoLim()`); tests set `localStorage.llcTestFull='1'`.

## Design polish layer (review/design-2026-12-21)
`src/polish.js` loads last (see `build.sh`) and holds shared fixes from the 2026-12-21 design review, each tagged with its finding ID (D-01 … D-16).
- Text in brass uses `--brasst` (theme-aware `--afia-gold-text`); `--afia-gold`/`--brass` stays for icons and borders.
- `--afia-mut` is #5E5E52 (4.5:1 on `--afia-soft`).
- Kid targets: Back pill, form controls, jump chips and 4-digit PIN boxes are 56px; breadcrumb chips are 44px with a 56px hit area.
- `.seg` buttons never shrink; the row scrolls sideways.
- Parent bottom bar carries `data-uzkeep` (English-only; keeps the 2027 Uzbek converter away).
- Any field without a `<label>` gets an `aria-label` from its placeholder or row heading.
- Audit: `python3 qa/design/audit.py --tag after` (add `--acts` for all activities, `--dark` for dark mode).

## Ramadan page and hafiz path (January 2027)
| Screen | View |
|---|---|
| Child: 30 moons, good deeds, duas | `ramadan` (card on `play`, only after a parent turns it on) |
| Page to print, one sheet, Letter or A4 | `ramprint {pid}` |
| Parent: on/off, first day, deeds, fasting, what was ticked | `p-ramadan` (rows on `hub`, `pman`, `parent`) |
| Child: target, next surah, 30-book shelf | `hafiz` (card on `quran`) |
| Parent: say yes or not yet, pace, finish month | card `#hzp` in `familyQuran` for a child |

- `src/ramadan.js` and `src/hafiz.js` attach through `hWrap`, so no other source file holds their code. English only for now (`EN_ONLY` keeps the 2027 Uzbek converter away).
- Crescents come from `moonPath(cx,cy,R)`: always lying on their back, horns up.
- Data: `S.ram {start,len}`, `child.ram {on,deeds,fast,log:{date}}`, `child.hz {t,s,order,pace,opened,ask,no}`. Ticks are stored by date, so a changed first day keeps them right.
- No app stars, streaks or rankings on either screen. The finish month is shown to parents only.
- Checks: `python3 qa/test_ramadan_hafiz.py`. Sources: `sources/ramadan-hafiz-sources.json`.
