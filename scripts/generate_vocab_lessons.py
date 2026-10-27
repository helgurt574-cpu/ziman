"""Kurdîzan kelime listesinden (kmr.kz.*) seviyeli kelime dersleri üretir.

Kullanım:  python3 -I scripts/generate_vocab_lessons.py
Her ders 10 kelime: tanıtım, kelime listesi, (varsa) Tatoeba örnek cümleleri, dinleme,
okuma, yazma, eşleştirme ve değerlendirme. Kurdîzan seviye 1 → A1, seviye 2 → A2.
Üretilen dersler `generated: kurdizan-vocab` notu ve inceleme bekliyor durumuyla işaretlenir.
Yeniden çalıştırmak aynı dosyaları baştan yazar (idempotent).
"""
import json, random
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LEVELS = {1: 'A1', 2: 'A2'}
PER_LESSON, PER_UNIT = 10, 10
COURSES = {'tr-kmr': 'tr', 'en-kmr': 'en'}

UI = {
 'tr': dict(
  title='Kelime hazinesi {lv} · {n}: {first}', unit='Kelime hazinesi {lv} · {u}', unit_desc='Kurdîzan 2000 listesinden günlük kelimeler ({lo}–{hi}).',
  objective='Kurdîzan listesinden 10 yeni kelimeyi tanımak, dinlemek ve yazmak: {words}.',
  out1='Bu 10 kelimenin anlamını bilirim.', out2='Kelimeleri duyduğumda tanırım.', out3='Kelimeleri Kurmancî yazabilirim.',
  review='Önceki derslerden', rev1='Yeni kelimeleri sesli tekrar et ve tekrar kartlarına ekle.',
  intro='Yeni kelimeler', p1='Bu derste {count} kelime var. Her kelimeyi dinle ve sesli tekrar et.',
  gender='Cinsiyet izafede görünür: eril kelimeler -ê alır (bavê min), dişil kelimeler -a alır (diya min). Bu dersteki dişil kelimeler: {f}. Eril kelimeler: {m}.',
  words='Kelimeler', sentences='Örnek cümleler (Tatoeba)', listening='Dinleme', rw='Okuma ve yazma', to_target='Türkçeden Kurmancîye',
  to_source='Kurmancîden Türkçeye', assessment='Değerlendirme', summary='Özet', speaking='Konuşma',
  speak_intro='Kelimeleri sırayla sesli söyle ve kendini kaydet.',
  listen_p='Dinle. Hangi kelime?', mc_p="'{g}' Kurmancîde hangisi?", meaning_p="'{w}' ne demek?", type_p="Kurmancî yaz: '{g}'",
  match_p='Eşleştir.', why_word="'{w}' = {g}", why_gloss="Bu, '{o}' kelimesinin anlamı.",
  expl_word="{w} = {g}", sum1='Yeni kelimeler: {words}', sum2='Kelimeleri tekrar kartlarında çalışmaya devam et.',
  notes='Kurdîzan 2000 listesinden otomatik üretilmiş kelime dersi (generated: kurdizan-vocab). Karşılıklar ve örnek cümleler anadili konuşurunca gözden geçirilmeli.'),
 'en': dict(
  title='Vocabulary {lv} · {n}: {first}', unit='Vocabulary {lv} · {u}', unit_desc='Everyday words from the Kurdîzan 2000 list ({lo}–{hi}).',
  objective='Recognise, hear and write 10 new words from the Kurdîzan list: {words}.',
  out1='I know the meaning of these 10 words.', out2='I recognise the words when I hear them.', out3='I can write the words in Kurmanji.',
  review='From earlier lessons', rev1='Say the new words aloud and add them to your review cards.',
  intro='New words', p1='This lesson has {count} words. Listen to each word and repeat it aloud.',
  gender='Gender shows in the ezafe: masculine words take -ê (bavê min), feminine words take -a (diya min). Feminine words here: {f}. Masculine words: {m}.',
  words='Words', sentences='Example sentences (Tatoeba)', listening='Listening', rw='Reading and writing', to_target='English → Kurmanji',
  to_source='Kurmanji → English', assessment='Assessment', summary='Summary', speaking='Speaking',
  speak_intro='Say the words aloud one by one and record yourself.',
  listen_p='Listen. Which word?', mc_p="Which is '{g}' in Kurmanji?", meaning_p="What does '{w}' mean?", type_p="Write in Kurmanji: '{g}'",
  match_p='Match.', why_word="'{w}' = {g}", why_gloss="That is the meaning of '{o}'.",
  expl_word="{w} = {g}", sum1='New words: {words}', sum2='Keep practising them in your review cards.',
  notes='Automatically generated vocabulary lesson from the Kurdîzan 2000 list (generated: kurdizan-vocab). Glosses and example sentences should be reviewed by a native speaker.'),
}

def main():
    lex = json.loads((ROOT / 'content/lexicon/kmr.json').read_text(encoding='utf-8'))
    kz = [e for e in lex['entries'] if 'kurdizan' in e.get('tags', [])]
    by_level = {lv: [e for e in kz if f'kz-level-{lv}' in e['tags']] for lv in LEVELS}
    for cid, src in COURSES.items():
        build_course(cid, src, by_level, kz)

def gloss(e, src):
    g = e['senses'][0]['glosses'].get(src) or e['senses'][0]['glosses'].get('en') or ['?']
    return g[0]

def build_course(cid, src, by_level, pool):
    T = UI[src]
    cdir = ROOT / 'content/courses' / cid
    course = json.loads((cdir / 'course.json').read_text(encoding='utf-8'))
    prev = None
    # İlk kelime dersi, A1'in var olan son dersinden sonra gelir
    a1 = next(l for l in course['levels'] if l['code'] == 'A1')
    real_a1 = [x['id'] for u in a1['units'] if '.kz' not in u['id'] for x in u['lessons'] if x['status'] == 'available']
    prev = real_a1[-1] if real_a1 else None
    for lv, code in LEVELS.items():
        level = next(l for l in course['levels'] if l['code'] == code)
        level['units'] = [u for u in level['units'] if '.kz' not in u['id']]
        words = by_level[lv]
        chunks = [words[i:i + PER_LESSON] for i in range(0, len(words), PER_LESSON)]
        chunks = [c for c in chunks if len(c) >= 4]
        for ui in range(0, len(chunks), PER_UNIT):
            u_no = ui // PER_UNIT + 1
            uid = f'{cid}.{code.lower()}.kz{lv}u{u_no}'
            lessons = []
            for li, chunk in enumerate(chunks[ui:ui + PER_UNIT]):
                n = ui + li + 1
                lid = f'{uid}.l{li + 1}'
                fname = f'{code.lower()}-kz{lv}-u{u_no}-l{li + 1}.json'
                lesson = make_lesson(cid, src, T, lid, code, lv, n, chunk, pool, prev)
                (cdir / 'lessons' / fname).write_text(json.dumps(lesson, ensure_ascii=False, indent=1), encoding='utf-8')
                lessons.append({'id': lid, 'status': 'available'})
                prev = lid
            lo, hi = chunks[ui][0]['lemma'], chunks[min(ui + PER_UNIT, len(chunks)) - 1][-1]['lemma']
            level['units'].append({'id': uid, 'icon': '📚', 'title': {src: T['unit'].format(lv=code, u=u_no)},
                                   'description': {src: T['unit_desc'].format(lo=lo, hi=hi)}, 'lessons': lessons})
        if level['status'] == 'planned' and level['units']: level['status'] = 'partial'
    (cdir / 'course.json').write_text(json.dumps(course, ensure_ascii=False, indent=1), encoding='utf-8')
    print(cid, 'tamam')

def L(src, s): return {src: s}

def make_lesson(cid, src, T, lid, code, lv, n, words, pool, prev):
    rnd = random.Random(lid)
    K = 'kmr'
    tag = lid.replace(f'{cid}.', '').replace('.', '-')
    lemmas = ', '.join(e['lemma'] for e in words)
    def others(e, k=2):
        cands = [o for o in pool if o['id'] != e['id'] and o['pos'] == e['pos'] and gloss(o, src) != gloss(e, src) and o['lemma'] != e['lemma']]
        if len(cands) < k: cands = [o for o in pool if o['id'] != e['id'] and gloss(o, src) != gloss(e, src)]
        return rnd.sample(cands, k)
    def opt(i, text, lang, why=None):
        o = {'id': 'abcd'[i], 'text': text, 'lang': lang}
        if why: o['why'] = L(src, why)
        return o
    def mc_word(eid, e, skill='vocabulary'):  # anlam → kelime
        ds = others(e)
        return {'id': eid, 'type': 'multiple_choice', 'skill': skill, 'prompt': L(src, T['mc_p'].format(g=gloss(e, src))),
                'options': [opt(0, e['lemma'], K)] + [opt(i + 1, d['lemma'], K, T['why_word'].format(w=d['lemma'], g=gloss(d, src))) for i, d in enumerate(ds)],
                'correct': 'a', 'explanation': L(src, T['expl_word'].format(w=e['lemma'], g=gloss(e, src)))}
    def mc_gloss(eid, e):  # kelime → anlam
        ds = others(e)
        return {'id': eid, 'type': 'multiple_choice', 'skill': 'vocabulary', 'stimulus': {'text': e['lemma'], 'lang': K},
                'prompt': L(src, T['meaning_p'].format(w=e['lemma'])),
                'options': [opt(0, gloss(e, src), src)] + [opt(i + 1, gloss(d, src), src, T['why_gloss'].format(o=d['lemma'])) for i, d in enumerate(ds)],
                'correct': 'a', 'explanation': L(src, T['expl_word'].format(w=e['lemma'], g=gloss(e, src)))}
    def listen(eid, e):
        ds = others(e)
        return {'id': eid, 'type': 'listen_choose', 'skill': 'listening', 'prompt': L(src, T['listen_p']), 'audio': {'text': e['lemma'], 'lang': K},
                'options': [opt(0, e['lemma'], K)] + [opt(i + 1, d['lemma'], K, T['why_word'].format(w=d['lemma'], g=gloss(d, src))) for i, d in enumerate(ds)],
                'correct': 'a', 'explanation': L(src, T['expl_word'].format(w=e['lemma'], g=gloss(e, src)))}
    def typed(eid, e):
        kb = sorted({ch for ch in e['lemma'] if ch in 'çêîûşÇÊÎÛŞ'})
        return {'id': eid, 'type': 'type_answer', 'skill': 'writing', 'mode': 'translate_to_target', 'lang': K,
                'prompt': L(src, T['type_p'].format(g=gloss(e, src))), 'stimulus': {'text': gloss(e, src), 'lang': src},
                'answers': [e['lemma']], 'nearMisses': [], 'keyboard': kb, 'explanation': L(src, T['expl_word'].format(w=e['lemma'], g=gloss(e, src)))}
    w = words[:]
    rnd.shuffle(w)
    match_words, seen = [], set()
    for x in w:  # eşleştirmede sol ve sağ öğeler benzersiz olmalı
        g = gloss(x, src).lower()
        if g in seen or any(m['lemma'] == x['lemma'] for m in match_words): continue
        seen.add(g); match_words.append(x)
        if len(match_words) == 4: break
    fem = [e['lemma'] for e in words if e.get('gender') == 'feminine']
    mas = [e['lemma'] for e in words if e.get('gender') == 'masculine']
    intro_ps = [L(src, T['p1'].format(count=len(words)))]
    if fem or mas: intro_ps.append(L(src, T['gender'].format(f=', '.join(fem) or '—', m=', '.join(mas) or '—')))
    sections = [
        {'id': 'review', 'type': 'review', 'slot': 'review', 'title': L(src, T['review']), 'points': [L(src, T['rev1'])]},
        {'id': 'intro', 'type': 'explanation', 'slot': 'explanation', 'title': L(src, T['intro']), 'paragraphs': intro_ps},
        {'id': 'words', 'type': 'vocabulary', 'slot': 'vocabulary', 'title': L(src, T['words']), 'words': [{'entryId': e['id']} for e in words]},
    ]
    exs = [(e, x) for e in words for x in e.get('examples', []) if x.get('source', '').startswith('tatoeba:') and src in x['translations']][:3]
    if exs:
        sections.append({'id': 'sentences', 'type': 'sentences', 'slot': 'sentences', 'title': L(src, T['sentences']),
                         'sentences': [{'id': f'{tag}.s{i}', 'lang': K, 'segments': [{'text': x['text']}], 'translations': L(src, x['translations'][src])} for i, (e, x) in enumerate(exs)]})
    sections += [
        {'id': 'listening', 'type': 'exercises', 'slot': 'listening', 'title': L(src, T['listening']),
         'exercises': [listen(f'{tag}.listen.{i}', e) for i, e in enumerate(w[:2])]},
        {'id': 'rw', 'type': 'exercises', 'slot': 'reading_writing', 'title': L(src, T['rw']),
         'exercises': [mc_gloss(f'{tag}.read.{i}', e) for i, e in enumerate(w[2:4])] + [typed(f'{tag}.type.0', w[4])]},
        {'id': 'speaking', 'type': 'speaking', 'slot': 'speaking', 'title': L(src, T['speaking']), 'intro': L(src, T['speak_intro']),
         'prompts': [{'text': ', '.join(e['lemma'] for e in words[:5]), 'lang': K, 'translation': L(src, ', '.join(gloss(e, src) for e in words[:5]))}]},
        {'id': 'to-target', 'type': 'exercises', 'slot': 'translate_to_target', 'title': L(src, T['to_target']),
         'exercises': [mc_word(f'{tag}.tt.{i}', e, 'translation') for i, e in enumerate(w[5:7])]},
        {'id': 'to-source', 'type': 'exercises', 'slot': 'translate_to_source', 'title': L(src, T['to_source']),
         'exercises': [{'id': f'{tag}.ts.match', 'type': 'match_pairs', 'skill': 'vocabulary', 'prompt': L(src, T['match_p']),
                        'pairs': [{'left': {'text': e['lemma'], 'lang': K}, 'right': {'text': gloss(e, src), 'lang': src}} for e in match_words],
                        'explanation': L(src, '; '.join(T['expl_word'].format(w=e['lemma'], g=gloss(e, src)) for e in match_words))}]},
        {'id': 'assessment', 'type': 'exercises', 'slot': 'assessment', 'assessment': True, 'title': L(src, T['assessment']),
         'exercises': [mc_gloss(f'{tag}.a.g{i}', e) for i, e in enumerate(w[7:9])] + [mc_word(f'{tag}.a.w0', w[9 % len(w)])]},
        {'id': 'summary', 'type': 'summary', 'slot': 'summary', 'title': L(src, T['summary']),
         'points': [L(src, T['sum1'].format(words=lemmas)), L(src, T['sum2'])]},
    ]
    return {'kind': 'lesson', 'formatVersion': 1, 'id': lid, 'courseId': cid, 'version': 1, 'level': code,
            'title': L(src, T['title'].format(lv=code, n=n, first=words[0]['lemma'])),
            'objective': L(src, T['objective'].format(words=lemmas)),
            'outcomes': [L(src, T['out1']), L(src, T['out2']), L(src, T['out3'])],
            'estimatedMinutes': 12, 'difficulty': 2 if lv == 1 else 3, 'prerequisites': [prev] if prev else [],
            'targetLetters': [], 'targetWords': [e['id'] for e in words], 'grammarTopics': [], 'sections': sections,
            'provenance': {'authors': ['Ziman (otomatik)', 'Kurdîzan (kurdizan.net)'], 'source': 'https://kurdizan.net/peyv',
                           'license': 'kurdizan-permission', 'reviewStatus': 'needs_native_review', 'reviewers': [], 'reviewNotes': T['notes']}}

if __name__ == '__main__':
    main()
