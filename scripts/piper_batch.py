"""Piper ses modelini bir kez yükleyip çok sayıda metni WAV'a çevirir.

Kullanım: <piper-venv>/bin/python scripts/piper_batch.py <model.onnx> <işler.jsonl>
Her satır: {"text": "...", "wav": "/yol/x.wav", "speaker": 0, "length_scale": 1.05}
generate-audio.ts tarafından çağrılır; her metin için ayrı süreç açmaktan çok daha hızlıdır.
"""
import json, sys, wave
from piper import PiperVoice, SynthesisConfig

voice = PiperVoice.load(sys.argv[1])
n = 0
with open(sys.argv[2], encoding='utf-8') as f:
    for line in f:
        job = json.loads(line)
        cfg = SynthesisConfig(speaker_id=job.get('speaker'), length_scale=job.get('length_scale'))
        with wave.open(job['wav'], 'wb') as w:
            voice.synthesize_wav(job['text'], w, syn_config=cfg)
        n += 1
        if n % 200 == 0: print(f'{n} ses', file=sys.stderr, flush=True)
