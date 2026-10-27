"""Langosphere (MIT) İngilizce–Farsça varsayılan sözlüğünü Farsça sözlüğe ekler.

Kullanım:  python3 -I scripts/import_langosphere.py /yol/default_dict.txt
Kaynak: https://github.com/Idea-atmosphere/Langosphere (app/src/main/assets/default_dict.txt), MIT.
Her İngilizce madde için ilk Farsça karşılık lemma olur; İngilizce kelime `en` karşılığıdır.
Farsça lemma sözlükte zaten varsa atlanır. Kimlikler `fa.ls.*`.
"""
import json, re, sys, unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
raw = Path(sys.argv[1]).read_text(encoding='utf-8')
POS = {'noun': 'noun', 'verb': 'verb', 'adjective': 'adjective', 'adverb': 'adverb', 'pronoun': 'pronoun',
       'preposition': 'preposition', 'conjunction': 'conjunction', 'interjection': 'interjection', 'numeral': 'numeral',
       'number': 'numeral', 'determiner': 'pronoun', 'phrase': 'phrase', 'exclamation': 'interjection'}
PROV = {'authors': ['Langosphere (Idea-atmosphere)'], 'source': 'https://github.com/Idea-atmosphere/Langosphere',
        'license': 'mit', 'reviewStatus': 'needs_native_review', 'reviewers': [],
        'reviewNotes': 'Langosphere İngilizce–Farsça sözlüğünden; ilk Farsça karşılık lemma alındı. Türkçe karşılık yok.'}

def fa(s):
    s = unicodedata.normalize('NFC', s.strip()).replace('ي', 'ی').replace('ك', 'ک')
    return re.sub(r'\s+', ' ', s)

items = []
for block in raw.split('</>'):
    lines = [l for l in block.strip().split('\n') if l.strip()]
    if len(lines) < 2: continue
    head = lines[0].strip()
    m_pos = re.search(r'class="pos">([^<]*)<', block)
    m_def = re.search(r'class="def">([^<]*)<', block)
    if not m_def: continue
    defs = [fa(d) for d in re.split(r'[،,;]', m_def.group(1)) if fa(d)]
    pos = [p.strip() for p in (m_pos.group(1) if m_pos else '').split(',') if p.strip()]
    if head and defs: items.append((head, pos, defs))

p = ROOT / 'content/lexicon/fa.json'
lex = json.loads(p.read_text(encoding='utf-8'))
have = {fa(e['lemma']) for e in lex['entries']}
ids = {e['id'] for e in lex['entries']}
added = skipped = 0
for en, pos, defs in items:
    lemma = defs[0]
    if lemma in have: skipped += 1; continue
    base = 'fa.ls.' + (re.sub(r'[^a-z0-9]+', '-', en.lower()).strip('-') or 'w')
    eid, n = base, 2
    while eid in ids: eid, n = f'{base}-{n}', n + 1
    ids.add(eid); have.add(lemma)
    entry = {'id': eid, 'lemma': lemma, 'pos': next((POS[x] for x in pos if x in POS), 'phrase'),
             'senses': [{'id': eid + '.1', 'glosses': {'en': [en]}}], 'tags': ['langosphere'], 'provenance': PROV}
    if len(defs) > 1: entry['forms'] = []  # diğer karşılıklar eş anlamlı olabilir; ayrı kayıt açılmaz
    lex['entries'].append(entry)
    added += 1
p.write_text(json.dumps(lex, ensure_ascii=False, indent=1), encoding='utf-8')

lp = ROOT / 'content/licenses.json'
lic = json.loads(lp.read_text(encoding='utf-8'))
if not any(l['id'] == 'mit' for l in lic['licenses']):
    lic['licenses'].append({'id': 'mit', 'spdx': 'MIT', 'name': 'MIT Lisansı', 'url': 'https://opensource.org/license/mit',
                            'attributionRequired': True, 'shareAlike': False})
    lp.write_text(json.dumps(lic, ensure_ascii=False, indent=1), encoding='utf-8')
print(f'{len(items)} madde okundu, {added} kayıt eklendi, {skipped} zaten vardı')
