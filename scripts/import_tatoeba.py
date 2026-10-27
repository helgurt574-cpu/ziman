"""Tatoeba (CC BY 2.0 FR) örnek cümlelerini sözlük kayıtlarına ekler.

Kullanım:  python3 -I scripts/import_tatoeba.py /yol/tatoeba_indirmeleri
Klasörde downloads.tatoeba.org/exports/per_language/ altından indirilmiş ve açılmış
<dil>_sentences.tsv ve <a>-<b>_links.tsv dosyaları bulunmalı.

Her hedef dil kaydı için, kelimeyi bütün kelime olarak içeren, kısa ve kurslarımızın
açıklama dillerinden en az birine çevirisi olan en çok 2 cümle seçilir. Her örnek
`source: "tatoeba:<id>"` taşır; atıf LICENSES.md'dedir. Var olan örnekler korunur.
"""
import json, re, sys, unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DL = Path(sys.argv[1])
TATOEBA = {'kmr': 'kmr', 'ckb': 'ckb', 'tr': 'tur', 'ar': 'ara', 'fa': 'pes', 'en': 'eng'}
# Hedef dil → o dili öğreten kursların açıklama dilleri
SOURCES = {'kmr': ['tr', 'en', 'ckb'], 'tr': ['kmr', 'en', 'ar', 'fa'], 'ckb': ['tr', 'en', 'kmr'],
           'ar': ['tr', 'en'], 'fa': ['tr', 'en'], 'en': ['ar', 'tr']}
MAX_WORDS, MAX_CHARS, PER_ENTRY = 7, 60, 2
HARAKAT = re.compile('[ً-ٰٟـ]')

def norm_text(lang, s):
    s = unicodedata.normalize('NFC', s.strip())
    if lang in ('ckb', 'fa'): s = s.replace('ي', 'ی').replace('ك', 'ک')
    if lang == 'ar': s = s.replace('ی', 'ي').replace('ک', 'ك')
    return re.sub(r'\s+', ' ', s)

def fold(lang, s):
    s = HARAKAT.sub('', s).lower()
    if lang in ('ckb', 'fa', 'ar'): s = s.replace('ي', 'ی').replace('ك', 'ک').replace('أ', 'ا').replace('إ', 'ا').replace('آ', 'ا')
    return s

def load_sentences(code):
    out = {}
    p = DL / f'{TATOEBA[code]}_sentences.tsv'
    for line in p.open(encoding='utf-8'):
        parts = line.rstrip('\n').split('\t')
        if len(parts) >= 3: out[parts[0]] = norm_text(code, parts[2])
    return out

def load_links(a, b):
    """a-dili cümle id → b-dili cümle id listesi (dosya hangi yönde varsa)."""
    m = {}
    for x, y, flip in ((a, b, False), (b, a, True)):
        p = DL / f'{TATOEBA[x]}-{TATOEBA[y]}_links.tsv'
        if not p.exists(): continue
        for line in p.open(encoding='utf-8'):
            i, j = line.split()[:2]
            if flip: i, j = j, i
            m.setdefault(i, []).append(j)
    return m

sentences = {c: load_sentences(c) for c in TATOEBA}
added_total = {}
for target, srcs in SOURCES.items():
    links = {s: load_links(target, s) for s in srcs}
    cand = []  # (id, text, folded, translations)
    for sid, text in sentences[target].items():
        words = text.split()
        if len(words) > MAX_WORDS or len(text) > MAX_CHARS: continue
        tr = {}
        for s in srcs:
            for j in links[s].get(sid, []):
                if j in sentences[s]: tr[s] = sentences[s][j]; break
        if tr: cand.append((sid, text, ' ' + re.sub(r'[^\w\s]', ' ', fold(target, text)) + ' ', tr))
    p = ROOT / 'content' / 'lexicon' / f'{target}.json'
    lex = json.loads(p.read_text(encoding='utf-8'))
    added = 0
    for e in lex['entries']:
        existing = {x['text'] for x in e.get('examples', [])}
        keys = {fold(target, k) for k in [e['lemma']] + [f['form'] for f in e.get('forms', [])]}
        keys = {re.sub(r'[^\w\s]', ' ', k).strip() for k in keys}
        keys = {k for k in keys if len(k) >= 2}
        if not keys: continue
        hits = [c for c in cand if any(f' {k} ' in c[2] for k in keys) and c[1] not in existing]
        hits.sort(key=lambda c: (-len(c[3]), len(c[1])))
        for sid, text, _, tr in hits[:max(0, PER_ENTRY - len(existing))]:
            e.setdefault('examples', []).append({'text': text, 'translations': tr, 'source': f'tatoeba:{sid}'})
            added += 1
    p.write_text(json.dumps(lex, ensure_ascii=False, indent=1), encoding='utf-8')
    added_total[target] = (added, len(cand))
for k, (a, n) in added_total.items():
    print(f'{k}: {a} örnek eklendi ({n} uygun aday cümle)')
