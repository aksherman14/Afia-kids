"""Builds tracker-ready rows from the before/after sweeps.
Out: qa/design/tracker-2026-12-21.csv (one row per check), qa/design/findings-2026-12-21.csv, and prints the counts."""
import csv, json, collections
from pathlib import Path
H = Path(__file__).resolve().parent
from findings import F

AGE = {'Toddler': '2', 'Amina': '4 (Kindergarten)', 'Bilal': '9 (Grade 4)', 'Hamza': '15 (Grade 10)', 'Elder': '18 (Adult)', 'P': 'Parent', None: '-'}
ROLE = lambda r: 'School' if r['group'] == 'School' else ('Parent' if r['who'] == 'P' else ('Entry (no profile)' if r['who'] is None else 'Child'))
VP = {'phone': 'Phone 390x844 (Chromium)', 'tablet': 'Tablet 820x1180 (Chromium)', 'desktop': 'Desktop 1280x800 (Chromium)'}


def checks(r, acts=False):
    """name -> (pass?, detail). Breadcrumb chips are excluded from targets: their 56px hit area is verified separately (D-05)."""
    t = [x for x in r['targets'] if not x[1].startswith('.cr')]
    out = {
        'Screen renders without a JS error': (not r['errs'], '; '.join(r['errs'])[:120]),
        'Tap targets (56px kid / 44px parent)': (not t, '; '.join(f'{a} {b} {c}' for a, b, c in t[:3])),
        'Text contrast WCAG AA': (not r['contrast'], '; '.join(f'{c[0]}:1 "{c[4]}"' for c in r['contrast'][:3])),
        'Text size (14px kid / 12px parent)': (not r['small'], '; '.join(f'{a}px "{b}"' for a, b in r['small'][:3])),
        'Controls and fields have a spoken name': (not (r['unnamed'] or r['inputNoLabel'] or r['symbolOnly']), '; '.join((r['unnamed'] + r['inputNoLabel'] + r['symbolOnly'])[:3])),
        'No sideways scroll or cut-off labels': (not (r['overflowX'] or r['clip']), ('page scrolls sideways; ' if r['overflowX'] else '') + '; '.join(r['clip'][:3])),
    }
    if r['vp'] == 'phone' and not acts:
        bad = [f[0] for f in r['focus'] if not f[1]]
        out['Keyboard focus visible (first 6 Tab stops)'] = (not bad, '; '.join(bad[:3]))
    return out


def status(b, a):
    if b and a: return 'Passed'
    if not b and a: return 'Verified'
    return 'Failed'


rows = []
for kind, fn in [('screen', 'results.json'), ('activity', 'acts.json')]:
    B = {(r['id'], r['vp']): r for r in json.load(open(H / 'before' / fn))}
    A = {(r['id'], r['vp']): r for r in json.load(open(H / 'after' / fn))}
    for key, a in A.items():
        b = B.get(key)
        if a.get('error'):
            rows.append(dict(item=key[0], check='Screen opens', status='Blocked', detail=a['error'][:120])); continue
        cb, ca = checks(b, kind == 'activity'), checks(a, kind == 'activity')
        for name in ca:
            rows.append(dict(item=key[0], kind=kind, group=a['group'], route=a.get('view') or '', role=ROLE(a), age=AGE.get(a['who'], a['who']), lang=a['lang'],
                             device=VP[a['vp']], check=name, status=status(cb[name][0], ca[name][0]), before=cb[name][1] or 'pass', after=ca[name][1] or 'pass',
                             evidence=f"qa/design/after/{a['shot']}" if a.get('shot') else ''))

# what this pass did not verify (kept visible so it is not mistaken for coverage)
OPEN = [
 ('Blocked', 'Real iPad Safari / installed PWA layout and safe areas', 'No physical device here; Chromium emulation only'),
 ('Blocked', 'VoiceOver and TalkBack reading order and announcements', 'No screen reader available; spoken names checked from the DOM only'),
 ('Blocked', 'Live site writes (create family, PIN, progress) on kids.afiaon.com', 'Live origin was opened read-only in the built-in browser; writing a test family would land in the owner\'s own browser storage. Local disposable profiles used instead; live build matches main (sw 20261219-193742)'),
 ('Blocked', 'Live site shell: localhost tests cannot reach kids.afiaon.com', 'Workspace network blocks the domain; live checked through the desktop browser only'),
 ('Pending', 'Audio clips: each clip plays and matches its text', 'Outside the design pass; needs the audio/content owner'),
 ('Pending', 'Letter tracing paths (116 cards: 26 en, 29 uz, 33 ru, 28 ar)', 'Opened only through the Letters & tracing screen; trace paths not drawn'),
 ('Pending', 'Answer accuracy for every quiz question and game round', 'Outside the design pass'),
 ('Pending', 'Progress, stars and reports update after play', 'Outside the design pass'),
 ('Pending', 'Game levels 2-30 layout per activity', 'Only the first screen of each of 120 activities measured'),
 ('Pending', 'Each story page, each ayah in the reader', 'Story list, two stories and Al-Fatihah reader screen only; Quran text mocked offline'),
 ('Pending', 'Kid colour themes (rose, ocean, mint, lavender, sunshine)', 'Light and dark default theme measured; themed palettes not swept'),
 ('Pending', 'Loading state "Looking for your family..." (Claude storage sync)', 'Appears only when running inside Claude; not reproducible here'),
]
for st, item, why in OPEN:
    rows.append(dict(item=item, kind='coverage gap', check=item, status=st, detail=why))

cols = ['id', 'kind', 'group', 'item', 'route', 'role', 'age', 'lang', 'device', 'check', 'status', 'before', 'after', 'evidence', 'detail']
with open(H / 'tracker-2026-12-21.csv', 'w', newline='', encoding='utf-8') as f:
    w = csv.DictWriter(f, cols, extrasaction='ignore'); w.writeheader()
    for i, r in enumerate(rows, 1):
        r['id'] = f'DSN-{i:04d}'; w.writerow(r)
fc = ['id', 'title', 'where', 'role', 'age_grade', 'language', 'device', 'expected', 'actual', 'evidence', 'severity', 'fix', 'status', 'owner']
with open(H / 'findings-2026-12-21.csv', 'w', newline='', encoding='utf-8') as f:
    w = csv.writer(f); w.writerow(fc); w.writerows(F)

c = collections.Counter(r['status'] for r in rows)
print('rows', len(rows), dict(c))
for k in ['screen', 'activity']:
    print(k, dict(collections.Counter(r['status'] for r in rows if r.get('kind') == k)))
print('screens', len({(r['item'], r['device']) for r in rows if r.get('kind') == 'screen'}), 'activities', len({r['item'] for r in rows if r.get('kind') == 'activity'}))
print(collections.Counter((r['check'], r['status']) for r in rows if r.get('kind') in ('screen', 'activity') and r['status'] != 'Passed').most_common(20))
