"""Storybooks Canada hikâyelerini (global-asp/sbc-source, Markdown) generate_story_lessons.py'nin okuduğu biçime çevirir.

Kullanım:  python3 -I scripts/import_storybooks.py <sbc-source> <global-asp/MASTER.md> <gasp-audio> <çıktı.json>
- Metin: https://github.com/global-asp/sbc-source (her dilde aynı numaralı hikâye, sayfalar `##` ile ayrılır)
- Lisans: African Storybook ana listesi (MASTER.md; CC BY 3.0 ya da CC BY-NC 3.0)
- Ses: https://github.com/global-asp/gasp-audio — <dil>/<no>_<ad>/mp3/NN.mp3; 01 başlık, 02… sayfalar
  (sayfa uzunluğu–süre ilişkisiyle doğrulandı). Yalnız parça sayısı sayfa sayısı + 1 olan hikâyelerde kullanılır.
Seviye, İngilizce metindeki sayfa başına ortalama kelime sayısından kestirilir (kaynakta seviye yok): ≤5 A1, ≤10 A2, üstü B1.
"""
import json, re, sys
from pathlib import Path

SRC, MASTER, AUD, OUT = (Path(a) for a in sys.argv[1:5])
LANGS = ['tr', 'ar', 'fa', 'ckb', 'en']
AUDIO_LANGS = {'ar'}  # Farsça kayıtlar (3 hikâye) farklı bir çeviriden okunmuş olabilir: kullanılmaz
CREDIT = {'Text': 'Written by', 'Illustration': 'Illustrated by', 'Translation': 'Translated by'}
LIC = {'CC-BY': 'https://creativecommons.org/licenses/by/3.0/', 'CC-BY-NC': 'https://creativecommons.org/licenses/by-nc/3.0/'}

master = {}
for line in MASTER.read_text(encoding='utf-8').splitlines():
    m = re.match(r'(\d{4}) \| .*\| \[(CC-BY(?:-NC)?)\]', line)
    if m: master[m.group(1)] = LIC[m.group(2)]

def parse(path):
    text = path.read_text(encoding='utf-8')
    title = re.search(r'^# (.+)$', text, re.M).group(1).strip()
    pages, credits = [], {}
    for block in text.split('\n##')[1:]:
        b = block.strip()
        if b.startswith('*'):
            for k, v in re.findall(r'^\* ([^:]+): (.+)$', b, re.M):
                if k in CREDIT: credits[CREDIT[k]] = v.strip()
            continue
        b = re.sub(r'!\[[^\]]*\]\([^)]*\)', '', b)
        b = re.sub(r'\s+', ' ', b).strip()
        if b: pages.append(b)
    return title, pages, credits

def level(pages):
    avg = sum(len(p.split()) for p in pages) / max(1, len(pages))
    return 'Level 1' if avg <= 5 else 'Level 2' if avg <= 10 else 'Level 3'

out = {l: {} for l in LANGS}
en = {}
for f in sorted((SRC / 'en').glob('*.md')):
    en[f.name[:4]] = parse(f)
audio_used = 0
for lang in LANGS:
    for f in sorted((SRC / lang).glob('*.md')):
        sid = f.name[:4]
        if sid not in en or sid not in master: continue
        title, pages, credits = parse(f)
        en_pages = en[sid][1]
        if len(pages) != len(en_pages): print('sayfa sayısı tutmuyor', lang, sid); continue
        tracks = []
        adir = next(iter(sorted((AUD / lang).glob(f'{sid}_*'))), None) if (AUD / lang).exists() else None
        if lang in AUDIO_LANGS and adir and (adir / 'mp3').exists():
            tracks = sorted((adir / 'mp3').glob('*.mp3'))
            if len(tracks) != len(pages) + 1: tracks = []
        if tracks: audio_used += 1
        credits['Level'] = level(en_pages)
        out[lang][sid] = {
            'title': title, 'title_en': en[sid][0], 'credits': credits, 'license': master[sid],
            'pages': [{'n': f'{i + 2:02d}', 'text': p, 'en': en_pages[i],
                       **({'audio_file': str(tracks[i + 1])} if tracks else {})} for i, p in enumerate(pages)],
        }
OUT.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding='utf-8')
print({l: len(v) for l, v in out.items()}, 'sesli hikâye:', audio_used)
