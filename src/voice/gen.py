#!/usr/bin/env python3
"""Generate bundled voice clips with Azure Speech (Free F0 tier).
Usage: AZ_KEY=... AZ_REGION=eastus python3 gen.py [--sample] [--only en,uz]
Writes /home/claude/voice/out/<id>.mp3 and skips clips that already exist."""
import json, os, sys, time, html, urllib.request, urllib.error

KEY = os.environ.get('AZ_KEY') or (open(os.path.expanduser('~/voice/.azkey')).read().strip() if os.path.exists(os.path.expanduser('~/voice/.azkey')) else ''); REGION = os.environ.get('AZ_REGION', 'eastus')
URL = f'https://{REGION}.tts.speech.microsoft.com/cognitiveservices/v1'
VOICE = {'en': ('en-US', 'en-US-AvaNeural'), 'uz': ('uz-UZ', 'uz-UZ-MadinaNeural'),
         'ru': ('ru-RU', 'ru-RU-SvetlanaNeural'), 'ar': ('ar-SA', 'ar-SA-ZariyahNeural')}
RATE = {'word': '-12%', 'story': '-6%', 'question': '-8%'}
OUT = os.environ.get('AZ_OUT', os.path.join(os.path.dirname(__file__), '..', '..', 'audio')); os.makedirs(OUT, exist_ok=True)

clips = json.load(open(os.environ.get('AZ_CLIPS', os.path.join(os.path.dirname(__file__), 'clips.json'))))
only = next((a.split('=', 1)[1].split(',') for a in sys.argv if a.startswith('--only=')), None)
if '--sample' in sys.argv:
    pick = {}
    for c in clips:
        k = (c['lang'], c['kind'])
        if k not in pick: pick[k] = c
    clips = list(pick.values())
if only: clips = [c for c in clips if c['lang'] in only]

def synth(c):
    loc, name = VOICE[c['lang']]
    ssml = (f"<speak version='1.0' xml:lang='{loc}'><voice name='{name}'>"
            f"<prosody rate='{RATE[c['kind']]}'>{html.escape(c['text'])}</prosody></voice></speak>")
    req = urllib.request.Request(URL, data=ssml.encode(), method='POST', headers={**({'Ocp-Apim-Subscription-Key': KEY} if KEY else {}), 'Content-Type': 'application/ssml+xml',
        'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3', 'User-Agent': 'afia-kids'})
    return urllib.request.urlopen(req, timeout=60).read()

done = chars = 0
for c in clips:
    path = f"{OUT}/{c['id']}.mp3"
    if os.path.exists(path) and os.path.getsize(path) > 500: continue
    for attempt in range(6):
        try:
            data = synth(c); open(path, 'wb').write(data); done += 1; chars += len(c['text']); break
        except urllib.error.HTTPError as e:
            if e.code == 429: time.sleep(4 * (attempt + 1)); continue   # free tier: throttled, never billed
            print('ERR', e.code, c['lang'], c['text'][:40]); break
    time.sleep(0.35)
print(f'generated {done} clips, {chars} characters')
