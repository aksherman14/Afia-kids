#!/usr/bin/env python3
"""Make Azure neural-voice clips for every line that has no recording (owner decision, Dec 22 2026).
Run on your own computer:  AZURE_SPEECH_KEY=... AZURE_SPEECH_REGION=eastus python3 tools/azure_tts.py [list.tsv ...]
- Reads sources/recording-list.tsv (lang<TAB>text) plus any extra lists given (e.g. the Qaida list).
- Writes audio/<clipId>.mp3 (same id the app computes) and adds the ids to src/aud.js. Existing files are never overwritten.
- Stays inside Azure's free tier (F0: 500,000 characters/month): it stops before going over --max-chars (default 450,000).
- The key is read only from the environment and never written anywhere.
After running: rebuild (python3 tools/rebuild.py or the integration thread), then commit audio/ and src/aud.js.
Islamic lines (Quran words, duas, Qaida) still go on the scholar's review list before launch.
"""
import os, sys, re, json, time, urllib.request, html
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
    rows = []
    for f in lists:
        for i, line in enumerate(open(f, encoding='utf-8')):
            if i == 0 and line.startswith('lang\t'): continue
            l, _, t = line.rstrip('\n').partition('\t')
            if l in VOICE and t.strip(): rows.append((l, t))
    audp = os.path.join(ROOT, 'src/aud.js'); aud = open(audp, encoding='utf-8').read()
    ids = set(re.findall(r'"([0-9a-f]+)"', aud)); new = []; used = 0
    url = f'https://{region}.tts.speech.microsoft.com/cognitiveservices/v1'
    for l, t in rows:
        cid = clip_id(l, t); out = os.path.join(ROOT, 'audio', cid + '.mp3')
        if cid in ids or os.path.exists(out): continue
        if used + len(t) > maxc: print('Stopping at the free-tier limit you set.'); break
        loc, voice = VOICE[l]
        ssml = f'<speak version="1.0" xml:lang="{loc}"><voice name="{voice}"><prosody rate="-8%">{html.escape(t)}</prosody></voice></speak>'
        req = urllib.request.Request(url, data=ssml.encode('utf-8'), method='POST', headers={
            'Ocp-Apim-Subscription-Key': key, 'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3', 'User-Agent': 'afia-kids-build'})
        for tries in range(4):
            try:
                with urllib.request.urlopen(req, timeout=30) as r: data = r.read(); break
            except Exception as e:
                if tries == 3: print('FAILED', l, t[:60], e); data = None
                else: time.sleep(2 ** tries)
        if not data: continue
        open(out, 'wb').write(data); used += len(t); new.append(cid); ids.add(cid)
        if len(new) % 50 == 0: print(len(new), 'clips,', used, 'characters')
    if new:
        aud = aud.replace('const AUD=new Set([', 'const AUD=new Set([' + ', '.join(json.dumps(x) for x in new) + ', ', 1)
        open(audp, 'w', encoding='utf-8').write(aud)
    print('Done:', len(new), 'new clips,', used, 'characters this run.')
if __name__ == '__main__': main()
