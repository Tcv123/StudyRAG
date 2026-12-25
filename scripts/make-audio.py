#!/usr/bin/env python3
"""Makes the listening recordings for the GCSE and A-level language courses.

  python3 scripts/make-audio.py <fr|es|de> <folder with the voice models>

Reads scripts/courses/languages/clips-<lang>.json and languages-alevel/clips-<lang>-<board>.json (written by build-course.js) and makes every
missing audio/<lang>/<id>.mp3. Run it more than once at a time to use more of the computer. Ids come from the text, so a changed text gets a new recording.
Needs: pip install sherpa-onnx==1.12.26 sherpa-onnx-core==1.12.26 soundfile numpy, and ffmpeg.
(2.0.4 skips words.) Voices, all openly licensed: French Kokoro ff_siwis, Spanish Kokoro ef_dora
and em_alex, German Piper thorsten-high. If the Whisper model is in the folder too, each recording
is written out again by it and the match (0 to 1) is printed, so that bad ones can be found.
"""
import difflib
import glob
import json
import os
import re
import subprocess
import sys
import tempfile
import unicodedata
import zlib
import numpy as np
import sherpa_onnx as s

lang, models = sys.argv[1], sys.argv[2].rstrip('/') + '/'
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
clips = {}
for file in glob.glob(f'{root}/scripts/courses/languages/clips-{lang}.json') + glob.glob(f'{root}/scripts/courses/languages-alevel/clips-{lang}-*.json'):
    clips.update(json.load(open(file)))
out = f'{root}/audio/{lang}/'
os.makedirs(out, exist_ok=True)

if lang == 'de':
    p = models + 'vits-piper-de_DE-thorsten-high/'
    model = s.OfflineTtsModelConfig(vits=s.OfflineTtsVitsModelConfig(model=p + 'de_DE-thorsten-high.onnx', tokens=p + 'tokens.txt', data_dir=p + 'espeak-ng-data'), num_threads=1)
else:
    k = models + 'kokoro-multi-lang-v1_0/'
    model = s.OfflineTtsModelConfig(kokoro=s.OfflineTtsKokoroModelConfig(model=k + 'model.onnx', voices=k + 'voices.bin', tokens=k + 'tokens.txt', data_dir=k + 'espeak-ng-data', dict_dir=k + 'dict', lexicon=f'{k}lexicon-gb-en.txt,{k}lexicon-zh.txt', lang=lang), num_threads=1)
tts = s.OfflineTts(s.OfflineTtsConfig(model=model))
w = models + 'sherpa-onnx-whisper-small/small-'
asr = s.OfflineRecognizer.from_whisper(encoder=w + 'encoder.int8.onnx', decoder=w + 'decoder.int8.onnx', tokens=w + 'tokens.txt', language=lang, num_threads=1) if os.path.exists(w + 'tokens.txt') else None


def voice(text):
    if lang == 'fr':
        return 30
    if lang == 'de':
        return 0
    if re.search(r'\b(Hugo|Karim|Pablo|orgulloso|cansado|nervioso|chico)\b', text):
        return 29
    return 28 if re.search(r'\b(Lea|Nadia|Lucía|contenta|cansada)\b', text) else 28 + zlib.crc32(text.encode()) % 2


def clean(t):
    return re.sub(r'\s+', ' ', re.sub(r'[«»“”„"()]', ' ', t).replace('…', '.').replace(' ?', '?').replace(' !', '!').replace(' :', ',').replace(' ;', ',')).strip()


def speak(t, sid, speed=0.95):
    a = tts.generate(clean(t), sid=sid, speed=speed)
    x = np.array(a.samples, dtype='float32')
    loud = np.where(np.abs(x) > 0.01)[0]
    x = x[max(0, loud[0] - 1200):loud[-1] + 2400]
    return x / max(0.05, np.abs(x).max()) * 0.85, a.sample_rate


plain = lambda t: re.sub(r'[^a-z0-9 ]', '', unicodedata.normalize('NFD', t.lower().replace('ß', 'ss').replace('-', ' ').replace("'", ' ').replace('’', ' '))).split()
claims = tempfile.gettempdir() + f'/make-audio-{lang}/'
os.makedirs(claims, exist_ok=True)
for name, c in sorted(clips.items()):
    mp3 = f'{out}{name}.mp3'
    if os.path.exists(mp3):
        continue
    try:
        os.close(os.open(claims + name, os.O_CREAT | os.O_EXCL))  # another copy may be making it
    except FileExistsError:
        continue
    sid = voice(c['text'])
    parts = c['text'].split(' / ')
    rate = 24000
    if c['kind'] == 'text':
        x, rate = speak(c['text'].replace(' / ', ' '), sid)
        said = x
    else:
        made = [speak(p, sid, 0.85) for p in parts]
        rate = made[0][1]
        gap = lambda sec: np.zeros(int(rate * sec), dtype='float32')
        pieces = [y for x, _ in made for y in ([x, gap(3), x, gap(5)] if c['kind'] == 'dictation' else [x, gap(1.1)])]
        x = np.concatenate(pieces)
        said = np.concatenate([y for m, _ in made for y in (m, gap(.5))])
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(rate), '-ac', '1', '-i', '-', '-ar', '24000', '-b:a', '32k', mp3], input=x.tobytes(), check=True)
    score = ''
    if asr and c['kind'] != 'words':
        heard = ''
        for a in range(0, len(said), rate * 28):
            st = asr.create_stream()
            st.accept_waveform(rate, said[a:a + rate * 28])
            asr.decode_stream(st)
            heard += ' ' + st.result.text
        score = f"{difflib.SequenceMatcher(None, plain(c['text'].replace(' / ', ' ')), plain(heard), autojunk=False).ratio():.2f}"
        if float(score) < 0.85:
            score += f"\n   text:  {c['text']}\n   heard: {heard}"
    print(name, c['kind'], f'{len(x) / rate:.0f}s', score, flush=True)
