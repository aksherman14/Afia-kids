#!/usr/bin/env python3
"""Records the children's lines: python3 tools/voice_lines.py scripts/<name>/lines.json [--dry]
Ibrahim = Hobin (Typecast), Madina = Jelly (Azure). Ids come from voices/voices.json. A lines.json can name another voice for one job
with "voices": {"ibrahim": "goldenspark"}, and "takes": 2 records each line twice (01-madina-a.wav, 01-madina-b.wav).
Keys are read only from the environment (TYPECAST_API_KEY, AZURE_SPEECH_KEY) and never printed or written.
A line whose maker has no key yet is skipped. Lines already recorded are never made again. NOT YET RUN with a real key."""
import html, json, os, pathlib, sys, time, urllib.error, urllib.request
ROOT = pathlib.Path(__file__).resolve().parent.parent
V = json.loads((ROOT / 'voices/voices.json').read_text()); src = pathlib.Path(sys.argv[1]); job = json.loads(src.read_text())
dry = '--dry' in sys.argv; out = src.parent / 'takes'; out.mkdir(exist_ok=True); used = {'azure': 0, 'typecast': 0}; bad = 0
def call(url, data, headers):
    with urllib.request.urlopen(urllib.request.Request(url, data=data, method='POST', headers=headers), timeout=60) as r: return r.read()
def azure(v, text, feel):
    ssml = ('<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="http://www.w3.org/2001/mstts" xml:lang="en-US">'
            f'<voice name="{v["voice_id"]}"><mstts:express-as style="{feel}">{html.escape(text)}</mstts:express-as></voice></speak>')
    if dry: return ssml
    return call('https://eastus.tts.speech.microsoft.com/cognitiveservices/v1', ssml.encode(), {'Ocp-Apim-Subscription-Key': os.environ['AZURE_SPEECH_KEY'],
        'Content-Type': 'application/ssml+xml', 'X-Microsoft-OutputFormat': 'riff-48khz-16bit-mono-pcm', 'User-Agent': 'video-lines'})
def typecast(v, text, feel):
    body = {'voice_id': v['api_voice_id'], 'text': text, 'model': 'ssfm-v30', 'language': 'eng',
            'prompt': {'emotion_type': 'preset', 'emotion_preset': feel, 'emotion_intensity': 1.2}, 'output': {'audio_format': 'wav'}}
    if dry: return json.dumps(body)
    return call('https://api.typecast.ai/v1/text-to-speech', json.dumps(body).encode(), {'X-API-KEY': os.environ['TYPECAST_API_KEY'], 'Content-Type': 'application/json'})
todo = [(l, t) for l in job['lines'] for t in ('', *'abcdef')[1:job['takes'] + 1]] if job.get('takes') else [(l, '') for l in job['lines']]
for l, t in todo:
    v = V[job.get('voices', {}).get(l['who'], l['who'])]; f = out / f"{l['n']:02d}-{l['who']}{'-' + t if t else ''}.wav"; key = {'azure': 'AZURE_SPEECH_KEY', 'typecast': 'TYPECAST_API_KEY'}[v['maker']]
    if f.exists(): continue
    if not dry and not os.environ.get(key): print('skipped, no key yet:', f.name); continue
    try: r = {'azure': azure, 'typecast': typecast}[v['maker']](v, l['text'], l['feel'])
    except urllib.error.HTTPError as e: bad += 1; print('FAILED', f.name, e.code, e.read()[:200].decode('utf-8', 'replace')); continue
    used[v['maker']] += len(l['text'])
    if dry: print(f.name, r)
    else: f.write_bytes(r); print('made', f.name, len(r)); time.sleep(3.5)  # the free tier allows 20 calls a minute
print('characters:', used); sys.exit(1 if bad else 0)
