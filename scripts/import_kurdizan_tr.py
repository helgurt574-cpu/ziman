"""Kurdîzan listesinin Türkçe karşılıklarından Türkçe sözlük kayıtları (`tr.kz.*`) üretir.

Kullanım:  python3 -I scripts/import_kurdizan_tr.py /yol/words.json
Kurdîzan her kelimeyi Kurmancî–İngilizce–Türkçe verir; bu betik ilk Türkçe karşılığı lemma yapar,
Kurmancî ve İngilizceyi karşılık olarak ekler. Aynı Türkçe kelimeye birden çok Kurmancî kelime
düşerse tek kayıtta birleştirilir. Sözlükte zaten olan Türkçe lemmalar için yeni kayıt açılmaz,
yalnız `kz-level-N` etiketi eklenir (kelime dersleri bu etikete göre seçer).
"""
import json, re, sys, unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
words = json.loads(Path(sys.argv[1]).read_text(encoding='utf-8'))
POS = {'noun': 'noun', 'verb': 'verb', 'adjective': 'adjective', 'adverb': 'adverb', 'pronoun': 'pronoun',
       'determiner': 'pronoun', 'numeral': 'numeral', 'adposition': 'postposition', 'conjunction': 'conjunction',
       'particle': 'particle', 'interjection': 'interjection'}
TRANSLIT = str.maketrans({'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u', 'â': 'a', 'î': 'i', 'û': 'u'})
PROV = {'authors': ['Kurdîzan (kurdizan.net)'], 'source': 'https://kurdizan.net/peyv', 'license': 'kurdizan-permission',
        'reviewStatus': 'needs_native_review', 'reviewers': [],
        'reviewNotes': 'Kurdîzan 2000 listesinin Türkçe karşılıklarından üretildi (ilk karşılık lemma).'}

def nfc(s): return unicodedata.normalize('NFC', s.strip())
def first_tr(s):
    s = re.split(r'\s*[;,/]\s*', nfc(s))[0]
    s = re.sub(r'\s*\([^)]*\)', '', s).strip()
    return s

p = ROOT / 'content/lexicon/tr.json'
lex = json.loads(p.read_text(encoding='utf-8'))
by_lemma = {nfc(e['lemma']).lower(): e for e in lex['entries']}
ids = {e['id'] for e in lex['entries']}
added = merged = tagged = 0
for w in sorted(words, key=lambda w: w['order']):
    tr = first_tr(w['tr'])
    if not tr or len(tr) > 40: continue
    tag = f"kz-level-{w['level']}"
    e = by_lemma.get(tr.lower())
    ku, en = nfc(w['ku']), nfc(re.sub(r'\s*\([^)]*\)', '', w['en']))
    if e:
        if e['id'].startswith('tr.kz.'):
            g = e['senses'][0]['glosses']
            if ku not in g['kmr']: g['kmr'].append(ku); merged += 1
            if en and en not in g['en']: g['en'].append(en)
        if not any(t.startswith('kz-level-') for t in e.get('tags', [])):
            e.setdefault('tags', []).append(tag); tagged += 1
        continue
    base = 'tr.kz.' + (re.sub(r'[^a-z0-9]+', '-', tr.lower().translate(TRANSLIT)).strip('-') or 'w')
    eid, n = base, 2
    while eid in ids: eid, n = f'{base}-{n}', n + 1
    ids.add(eid)
    pos = [POS[x] for x in w['partsOfSpeech'] if x in POS]
    e = {'id': eid, 'lemma': tr, 'pos': pos[0] if pos else 'phrase',
         'senses': [{'id': eid + '.1', 'glosses': {'kmr': [ku], 'en': [en] if en else [ku]}}],
         'tags': ['kurdizan', tag], 'provenance': PROV}
    lex['entries'].append(e); by_lemma[tr.lower()] = e; added += 1
p.write_text(json.dumps(lex, ensure_ascii=False, indent=1), encoding='utf-8')
print(f'{added} Türkçe kayıt eklendi, {merged} birleştirildi, {tagged} mevcut kayda seviye etiketi eklendi')
