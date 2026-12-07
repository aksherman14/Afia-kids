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
- **Quran reader** `.rq` > `.rq-head`, `.seg2#rmd`, `.dd` reciter, `.rq-card` (ornate ayah), `.rd-bar` mini player (`.rq-prog`, `#rstop`).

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
| Child PIN (4 boxes) | `kpin {id}` from `who` |

Parent views call `guard()` (PIN). Screen locks: `rec(child).ended` (+`endAt/unlockAt`) and `S.pauseAll {on,at,day}`; newer locks win in sync (`mergeLocks`). Demo family: one item per category (`demoLim()`); tests set `localStorage.llcTestFull='1'`.
