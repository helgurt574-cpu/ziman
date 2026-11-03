"""Arapça (MSA) için Coqui XTTS-v2 ile toplu ses sentezi (ekran kartıyla).

Lisans: Coqui Public Model License (CPML) — yalnız ticari olmayan kullanım. Proje sahibi
2026-11-03'te kabul etti (Ziman ücretsiz, satılmayacak). Bkz. LICENSES.md.

Kullanım (XTTS ortamıyla; coqui-tts + CUDA torch kurulu):
    COQUI_TOS_AGREED=1 TTS_HOME=<model-klasörü> <xtts-venv>/bin/python scripts/xtts_batch.py texts.json <çıktı-klasörü>
texts.json: seslendirilecek metinlerin listesi (generate:audio'nun MISSING_OUT çıktısı ar.missing.json).
Çıktı: <çıktı-klasörü>/wav/<sha1>.wav ve results.json ({metin: {ok, path, tries}}) — REGA_AUDIO ile
aynı biçimde; `XTTS_AUDIO=<çıktı-klasörü>/results.json npm run generate:audio` MP3'e çevirir.
Yarıda kalırsa yeniden çalıştırılabilir: results.json'da olan metinler atlanır.

Kalite denetimi: XTTS çok kısa metinlerde ya da nadiren uzun metinlerde fazladan ses (anlamsız
uzama) üretebilir. Süre metin uzunluğuna göre beklenen aralığın dışındaysa farklı tohumla en çok
3 kez yeniden denenir; yine olmazsa en makul süreli deneme alınır ve "suspect" işaretlenir.
"""
import glob, hashlib, json, subprocess, sys, time
from pathlib import Path

import numpy as np
import torch
import soundfile as sf
from TTS.api import TTS

SPEAKER = 'Claribel Dervla'  # proje sahibinin seçtiği kadın sesi (2026-11-03)
RATE = 24000

texts = json.loads(Path(sys.argv[1]).read_text(encoding='utf-8'))
out = Path(sys.argv[2]).resolve()
(out / 'wav').mkdir(parents=True, exist_ok=True)
res_path = out / 'results.json'
results = json.loads(res_path.read_text(encoding='utf-8')) if res_path.exists() else {}

# Bilgisayarı yormamak için (proje sahibinin isteği, 2026-11-03): işlemcide en çok 2 iş parçacığı,
# ve sıcaklık koruması — ekran kartı 80°C ya da işlemci 90°C üstündeyse soğuyana kadar beklenir.
torch.set_num_threads(2)
GPU_MAX, GPU_OK, CPU_MAX, CPU_OK = 80, 70, 90, 75

def temps():
    try:
        gpu = int(subprocess.run(['nvidia-smi', '--query-gpu=temperature.gpu', '--format=csv,noheader'],
                                 capture_output=True, text=True, timeout=10).stdout.split()[0])
    except Exception:  # noqa: BLE001
        gpu = 0
    cpu = 0
    for z in glob.glob('/sys/class/thermal/thermal_zone*'):
        try:
            if open(f'{z}/type').read().strip() in ('x86_pkg_temp', 'TCPU'):
                cpu = max(cpu, int(open(f'{z}/temp').read()) // 1000)
        except OSError:
            pass
    return gpu, cpu

def cool_down():
    gpu, cpu = temps()
    if gpu < GPU_MAX and cpu < CPU_MAX:
        return
    # İşlemcide anlık sıçramalar olur: 3 sn sonra yeniden ölç
    time.sleep(3)
    gpu, cpu = temps()
    if gpu < GPU_MAX and cpu < CPU_MAX:
        return
    print(f'sıcak (ekran kartı {gpu}°C, işlemci {cpu}°C): soğuması bekleniyor', flush=True)
    while gpu > GPU_OK or cpu > CPU_OK:
        time.sleep(15)
        gpu, cpu = temps()
    print(f'soğudu (ekran kartı {gpu}°C, işlemci {cpu}°C): devam', flush=True)

device = 'cuda' if torch.cuda.is_available() else 'cpu'
tts = TTS('tts_models/multilingual/multi-dataset/xtts_v2').to(device)
assert SPEAKER in tts.speakers, f'konuşmacı yok: {SPEAKER}'
print('cihaz', device, 'metin', len(texts), 'hazır', len(results), flush=True)

def letters(t):
    return sum(1 for c in t if c.isalpha())

def plausible(t, secs):
    n = max(letters(t), 1)
    lo = 0.25 + 0.035 * n
    hi = 1.6 + 0.16 * n
    return lo <= secs <= hi, (lo, hi)

def trim(y, thr=0.01, pad=int(0.12 * RATE)):
    idx = np.where(np.abs(y) > thr)[0]
    if not len(idx): return y
    return y[max(idx[0] - pad, 0): idx[-1] + pad]

def save():
    tmp = res_path.with_suffix('.tmp')
    tmp.write_text(json.dumps(results, ensure_ascii=False, indent=1), encoding='utf-8')
    tmp.replace(res_path)

t0 = time.time(); done = 0
todo = [t for t in texts if t not in results]
for text in todo:
    if done % 10 == 0: cool_down()
    key = hashlib.sha1(text.encode('utf-8')).hexdigest()[:16]
    path = out / 'wav' / f'{key}.wav'
    best = None
    for attempt in range(3):
        seed = int(key[:8], 16) + attempt
        torch.manual_seed(seed); np.random.seed(seed % 2**32)
        try:
            y = np.asarray(tts.tts(text=text, language='ar', speaker=SPEAKER, temperature=0.6 if attempt else 0.65), dtype=np.float32)
        except Exception as e:  # noqa: BLE001
            print('hata', repr(text), e, flush=True)
            continue
        y = trim(y)
        secs = len(y) / RATE
        ok, (lo, hi) = plausible(text, secs)
        dist = 0 if ok else min(abs(secs - lo), abs(secs - hi))
        if best is None or dist < best[0]: best = (dist, y, attempt + 1, ok)
        if ok: break
    if best is None:
        results[text] = {'ok': False}
    else:
        _, y, tries, ok = best
        y = np.concatenate([y, np.zeros(int(0.1 * RATE), np.float32)])
        sf.write(path, np.clip(y, -1, 1), RATE, subtype='PCM_16')
        results[text] = {'ok': True, 'path': str(path), 'tries': tries, **({} if ok else {'suspect': True})}
    done += 1
    if done % 50 == 0:
        save()
        rate = done / (time.time() - t0)
        print(f'{done}/{len(todo)}  {rate:.2f} metin/sn  kalan ~{(len(todo) - done) / rate / 60:.0f} dk', flush=True)
save()
print('bitti', done, 'şüpheli', sum(1 for r in results.values() if r.get('suspect')), flush=True)
