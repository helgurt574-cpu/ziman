"""Kurdîzan (kurdizan.net) 2000 kelimelik Kurmancî listesini sözlüğe ekler.

Kullanım:  python3 -I scripts/import_kurdizan.py /yol/words.json
Kaynak: https://kurdizan.net/vocabulary/words.json — site sahipleri kaynak gösterilerek
kullanıma izin verdi (proje sahibine bildirildi, 2026-10-27). Her kayıt `kmr.kz.*` kimliği,
`kurdizan` ve `kz-level-N` etiketleri ile kendi provenance alanını taşır.
Sözlükte aynı lemma zaten varsa yeni kayıt eklenmez; yalnız eksik Türkçe/İngilizce
karşılıklar Kurdîzan'dan tamamlanmaz (el yazımı kayıtlar korunur).
"""
import json, re, sys, unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
words = json.loads(Path(sys.argv[1]).read_text(encoding='utf-8'))
assert len(words) == 2000

POS = {'noun': 'noun', 'verb': 'verb', 'adjective': 'adjective', 'adverb': 'adverb', 'pronoun': 'pronoun',
       'determiner': 'pronoun', 'numeral': 'numeral', 'adposition': 'preposition', 'conjunction': 'conjunction',
       'particle': 'particle', 'interjection': 'interjection'}
GENDER = {'m': 'masculine', 'f': 'feminine'}
TRANSLIT = str.maketrans({'ç': 'c', 'ê': 'e', 'î': 'i', 'û': 'u', 'ş': 's', 'Ç': 'c', 'Ê': 'e', 'Î': 'i', 'Û': 'u', 'Ş': 's'})
PROV = {'authors': ['Kurdîzan (kurdizan.net)'], 'source': 'https://kurdizan.net/peyv', 'license': 'kurdizan-permission',
        'reviewStatus': 'needs_native_review', 'reviewers': [],
        'reviewNotes': 'Kurdîzan 2000 kelime listesinden; kaynak gösterilerek kullanım izniyle aktarıldı.'}

def nfc(s): return unicodedata.normalize('NFC', s.strip())
def glosses(s): return [g for g in (nfc(x) for x in re.split(r'\s*;\s*', s)) if g]

def slug(ku, used):
    base = re.sub(r'[^a-z0-9]+', '-', nfc(ku).lower().translate(TRANSLIT)).strip('-') or 'w'
    s, n = base, 2
    while s in used: s, n = f'{base}-{n}', n + 1
    used.add(s)
    return s

p = ROOT / 'content' / 'lexicon' / 'kmr.json'
lex = json.loads(p.read_text(encoding='utf-8'))
have = {nfc(e['lemma']).lower() for e in lex['entries']}
used = {e['id'][len('kmr.kz.'):] for e in lex['entries'] if e['id'].startswith('kmr.kz.')}
added = skipped = 0
for w in sorted(words, key=lambda w: w['order']):
    ku = nfc(w['ku'])
    if ku.lower() in have: skipped += 1; continue
    pos = [POS[x] for x in w['partsOfSpeech'] if x in POS]
    entry = {'id': f'kmr.kz.{slug(ku, used)}', 'lemma': ku, 'pos': pos[0] if pos else 'phrase',
             'senses': [{'id': '', 'glosses': {'tr': glosses(w['tr']), 'en': glosses(w['en']), 'kmr': [ku]}}],
             'tags': ['kurdizan', f"kz-level-{w['level']}"], 'provenance': PROV}
    entry['senses'][0]['id'] = entry['id'] + '.1'
    if w.get('gender') in GENDER: entry['gender'] = GENDER[w['gender']]
    if w.get('transitivity') in ('transitive', 'intransitive'): entry['tags'].append(w['transitivity'])
    lex['entries'].append(entry)
    have.add(ku.lower()); added += 1
p.write_text(json.dumps(lex, ensure_ascii=False, indent=1), encoding='utf-8')

lp = ROOT / 'content' / 'licenses.json'
lic = json.loads(lp.read_text(encoding='utf-8'))
if not any(l['id'] == 'kurdizan-permission' for l in lic['licenses']):
    lic['licenses'].append({'id': 'kurdizan-permission', 'spdx': 'LicenseRef-Kurdizan-Permission',
                            'name': 'Kurdîzan — kaynak gösterilerek kullanım izni', 'url': 'https://kurdizan.net',
                            'attributionRequired': True, 'shareAlike': False})
    lp.write_text(json.dumps(lic, ensure_ascii=False, indent=1), encoding='utf-8')
print(f'{added} kayıt eklendi, {skipped} kayıt zaten vardı')
