"""Arapça (MSA) için Nabra-82M (Apache-2.0, Kokoro mimarisi) ile toplu ses sentezi.

Kullanım (Piper'ın Python ortamıyla; espeak-ng ve libtashkeel oradan gelir):
    <piper-venv>/bin/python scripts/nabra_batch.py <nabra-klasörü> jobs.jsonl
<nabra-klasörü>: marwanelamami/nabra-82m-sherpa-onnx dosyaları (model.fp16.onnx, voices.bin, tokens.txt).
jobs.jsonl satırları: {"text": "...", "wav": "/çıktı.wav", "speed": 1.0}

Ön işleme Nabra'nın kendi eğitim hattını izler: hareke (eksikse libtashkeel ile tamamlanır) →
espeak-ng 'ar' fonemleri → hece noktaları ve sözlük dışı işaretler (ˤ, ̪, köşeli/kıvrık parantez)
temizlenir → Kokoro belirteçleri. ʕ (ع) ve ħ (ح) Nabra sözlüğünde ayrı belirteçlerdir.
"""
import json, re, sys, unicodedata, wave
from pathlib import Path

import numpy as np
import onnxruntime as ort
from piper.phonemize_espeak import EspeakPhonemizer
from piper.tashkeel import TashkeelDiacritizer

DIR = Path(sys.argv[1])
JOBS = Path(sys.argv[2])
HARAKAT = re.compile('[ً-ْ]')
SYLLABLE_DOT = re.compile(r'(?<=\S)\.(?=\S)')
FIXUPS = {'̪': '', 'ˤ': '', '[': '', ']': '', '{': '', '}': '', '͡': '', '^': ''}
TIES = {'dʒ': 'ʤ', 'tʃ': 'ʧ', 'ts': 'ʦ', 'dz': 'ʣ'}

vocab = {}
for line in (DIR / 'tokens.txt').read_text(encoding='utf-8').splitlines():
    if not line.strip(): continue
    sym, idx = line[:line.rindex(' ')], int(line[line.rindex(' ') + 1:])
    vocab[sym if sym else ' '] = idx
voices = np.fromfile(DIR / 'voices.bin', dtype=np.float32).reshape(-1, 1, 256)
sess = ort.InferenceSession(str(DIR / 'model.fp16.onnx'), providers=['CPUExecutionProvider'])
phonemizer = EspeakPhonemizer()
tashkeel = TashkeelDiacritizer()

def phonemes(text):
    words = [w for w in re.findall(r'[ء-ي]+', text)]
    # Harekesiz ya da az harekeli metni tamamla (öğretim metinlerimizin çoğu zaten harekeli)
    if words and len(HARAKAT.findall(text)) < len(words):
        text = tashkeel(text)
    ph = ''.join(''.join(s) for s in phonemizer.phonemize('ar', text))
    ph = unicodedata.normalize('NFC', ph)
    ph = SYLLABLE_DOT.sub('', ph)
    for a, b in FIXUPS.items(): ph = ph.replace(a, b)
    for a, b in TIES.items(): ph = ph.replace(a, b)
    return ph

def synth(text, speed=1.0):
    ph = phonemes(text)
    ids = [vocab[c] for c in ph if c in vocab][:508]
    style = voices[min(len(ids), len(voices) - 1)]
    audio = sess.run(None, {'input_ids': np.array([[0, *ids, 0]], dtype=np.int64), 'ref_s': style.astype(np.float32),
                            'speed': np.array([speed], dtype=np.float32)})[0]
    return np.asarray(audio).reshape(-1), ph

n = 0
for line in JOBS.read_text(encoding='utf-8').splitlines():
    job = json.loads(line)
    audio, ph = synth(job['text'], job.get('speed', 1.0))
    # Sonda kısa sessizlik: son hece kesik duyulmasın
    pcm = (np.clip(np.concatenate([audio, np.zeros(3600, np.float32)]), -1, 1) * 32767).astype(np.int16)
    with wave.open(job['wav'], 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(pcm.tobytes())
    if job.get('debug'): print(job['text'], '→', ph, len(pcm) / 24000, 's')
    n += 1
    if n % 200 == 0: print(n, 'ses', flush=True)
