#!/usr/bin/env python3
"""Make Azure neural-voice clips for every line that has no recording (owner decision, Dec 22 2026).
Run on your own computer:  AZURE_SPEECH_KEY=... AZURE_SPEECH_REGION=eastus python3 tools/azure_tts.py [list.tsv ...]
- Reads sources/recording-list.tsv (lang<TAB>text) plus any extra lists given. A .md list (reviews/qaida/recordings.md) is read as
  the Qaida table: each row's own id, the "say exactly" text, voice ar-SA-HamedNeural, slower rate. Qaida clips are NOT added to
  AUD or QD_REC: the scholar approves each one first (see reviews/qaida/recordings.md).
- Paces requests (--pace=3.2 seconds) to stay under the free tier's request limit, and waits and retries when Azure says slow down.
- Runs from GitHub Actions (.github/workflows/azure-voice.yml) with the key in a repository secret, or on your own computer.
- Writes audio/<clipId>.mp3 (same id the app computes) and adds the ids to src/aud.js. Existing files are never overwritten.
- Stays inside Azure's free tier (F0: 500,000 characters/month): it stops before going over --max-chars (default 450,000).
- The key is read only from the environment and never written anywhere.
After running: rebuild (python3 tools/rebuild.py or the integration thread), then commit audio/ and src/aud.js.
Islamic lines (Quran words, duas, Qaida) still go on the scholar's review list before launch.
"""
import os, sys, re, json, time, urllib.request, urllib.error, html
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOICE = {'en': ('en-US', 'en-US-AnaNeural'), 'uz': ('uz-UZ', 'uz-UZ-MadinaNeural'),
         'ru': ('ru-RU', 'ru-RU-SvetlanaNeural'), 'ar': ('ar-SA', 'ar-SA-ZariyahNeural')}
def clip_id(lang, text):
    t = lang + '|' + text.strip(); h = 0x811c9dc5; units = []
    for ch in t:
        o = ord(ch)
        if o > 0xFFFF: o -= 0x10000; units += [0xD800 + (o >> 10), 0xDC00 + (o & 0x3FF)]
        else: units.append(o)
    for u in units: h ^= u; h = (h * 0x01000193) & 0xFFFFFFFF
    return format(h, '08x') + format(len(units), 'x')
def main():
    key, region = os.environ.get('AZURE_SPEECH_KEY'), os.environ.get('AZURE_SPEECH_REGION')
    if not key or not region: sys.exit('Set AZURE_SPEECH_KEY and AZURE_SPEECH_REGION in your environment first.')
    maxc = int(next((a.split('=')[1] for a in sys.argv if a.startswith('--max-chars=')), 450000))
    lists = [a for a in sys.argv[1:] if not a.startswith('--')] or [os.path.join(ROOT, 'sources/recording-list.tsv')]
    pace = float(next((a.split('=')[1] for a in sys.argv if a.startswith('--pace=')), 0))
    rows = []
    for f in lists:
        if f.endswith('.md'):
            for line in open(f, encoding='utf-8'):
                m = re.match(r'^\|\s*`(qd-[A-Za-z0-9-]+)`\s*\|[^|]*\|\s*([^|]+?)\s*\|', line)
                if m: rows.append(('qd', m.group(2), m.group(1)))
            continue
        for i, line in enumerate(open(f, encoding='utf-8')):
            if i == 0 and line.startswith('lang\t'): continue
            l, _, t = line.rstrip('\n').partition('\t')
            if l in VOICE and t.strip(): rows.append((l, t, None))
    audp = os.path.join(ROOT, 'src/aud.js'); aud = open(audp, encoding='utf-8').read()
    ids = set(re.findall(r'"([0-9a-f]+)"', aud)); new = []; used = 0
    url = f'https://{region}.tts.speech.microsoft.com/cognitiveservices/v1'
    qd = 0
    for l, t, own in rows:
        cid = own or clip_id(l, t); out = os.path.join(ROOT, 'audio', cid + '.mp3')
        if (not own and cid in ids) or os.path.exists(out): continue
        if used + len(t) > maxc: print('Stopping at the free-tier limit you set.'); break
        loc, voice = ('ar-SA', 'ar-SA-HamedNeural') if own else VOICE[l]
        rate = '-25%' if own else '-8%'
        ssml = f'<speak version="1.0" xml:lang="{loc}"><voice name="{voice}"><prosody rate="{rate}">{html.escape(t)}</prosody></voice></speak>'
        if pace: time.sleep(pace)
        req = urllib.request.Request(url, data=ssml.encode('utf-8'), method='POST', headers={
            'Ocp-Apim-Subscription-Key': key, 'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3', 'User-Agent': 'afia-kids-build'})
        data = None
        for tries in range(6):
            try:
                with urllib.request.urlopen(req, timeout=30) as r: data = r.read(); break
            except urllib.error.HTTPError as e:
                if e.code in (401, 403): sys.exit('Azure refused the key (HTTP %d). Check the AZURE_SPEECH_KEY secret and region.' % e.code)
                wait = int(e.headers.get('Retry-After') or 0) or (20 if e.code == 429 else 2 ** tries)
                if tries == 5: print('FAILED', cid, e)
                else: time.sleep(wait)
            except Exception as e:
                if tries == 5: print('FAILED', cid, e)
                else: time.sleep(2 ** tries)
        if not data: continue
        open(out, 'wb').write(data); used += len(t)
        if own: qd += 1
        else: new.append(cid); ids.add(cid)
        if (len(new) + qd) % 50 == 0: print(len(new) + qd, 'clips,', used, 'characters')
    if new:
        aud = aud.replace('const AUD=new Set([', 'const AUD=new Set([' + ', '.join(json.dumps(x) for x in new) + ', ', 1)
        open(audp, 'w', encoding='utf-8').write(aud)
    print('Done:', len(new), 'new app clips,', qd, 'Qaida clips (waiting for the scholar),', used, 'characters this run.')
if __name__ == '__main__': main()
