"""Hazır kelime listelerinden (Kurdîzan, Langosphere) seviyeli kelime dersleri üretir.

Kullanım:  python3 -I scripts/generate_vocab_lessons.py
Her ders 10 kelime: tanıtım, kelime listesi, (varsa) Tatoeba örnek cümleleri, dinleme,
okuma, yazma, eşleştirme ve değerlendirme. Hangi kursun hangi listeyi hangi seviyeye
koyacağı COURSES tablosundadır. Dersler otomatik üretildiklerini ve inceleme beklediklerini
belirtir. Yeniden çalıştırmak aynı dosyaları baştan yazar (idempotent).
"""
import json, random, re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PER_LESSON, PER_UNIT = 10, 10

# kurs: (açıklama dili, hedef dil, kaynak, {grup: seviye})
# kaynak 'kz' → `kz-level-N` etiketli kayıtlar; 'ls' → Langosphere kayıtları sırayla iki yarıya
COURSES = {
    'tr-kmr': ('tr', 'kmr', 'kz', {1: 'A1', 2: 'A2', 3: 'B1', 4: 'B1'}),
    'en-kmr': ('en', 'kmr', 'kz', {1: 'A1', 2: 'A2', 3: 'B1', 4: 'B1'}),
    'kmr-tr': ('kmr', 'tr', 'kz', {1: 'A1', 2: 'A2'}),
    'en-tr': ('en', 'tr', 'kz', {1: 'A1', 2: 'A2'}),
    'en-fa': ('en', 'fa', 'ls', {1: 'A1', 2: 'A2'}),
    'tr-fa': ('tr', 'fa', 'ls', {1: 'A1', 2: 'A2'}),
}
LANG_NAME = {'tr': {'kmr': 'Kurmancî', 'tr': 'Türkçe', 'fa': 'Farsça'},
             'en': {'kmr': 'Kurmanji', 'tr': 'Turkish', 'fa': 'Persian'},
             'kmr': {'tr': 'tirkî', 'kmr': 'kurmancî'}}
SRC_NAME = {'tr': 'Türkçe', 'en': 'English', 'kmr': 'kurmancî'}
KEYBOARD = {'kmr': 'çêîûş', 'tr': 'çğıöşü', 'fa': ''}
SOURCE_INFO = {
    'kz': {'authors': ['Ziman (otomatik)', 'Kurdîzan (kurdizan.net)'], 'source': 'https://kurdizan.net/peyv', 'license': 'kurdizan-permission', 'list': 'Kurdîzan 2000'},
    'ls': {'authors': ['Ziman (otomatik)', 'Langosphere (Idea-atmosphere)'], 'source': 'https://github.com/Idea-atmosphere/Langosphere', 'license': 'mit', 'list': 'Langosphere'},
}

UI = {
 'tr': dict(
  title='Kelime hazinesi {lv} · {n}: {first}', unit='Kelime hazinesi {lv} · {u}', unit_desc='{list} listesinden kelimeler ({lo}–{hi}).',
  objective='{list} listesinden {count} yeni {T} kelimeyi tanımak, dinlemek ve yazmak: {words}.',
  out1='Bu kelimelerin anlamını bilirim.', out2='Kelimeleri duyduğumda tanırım.', out3='Kelimeleri {T} yazabilirim.',
  review='Önceki derslerden', rev1='Yeni kelimeleri sesli tekrar et ve tekrar kartlarına ekle.',
  intro='Yeni kelimeler', p1='Bu derste {count} kelime var. Her kelimeyi dinle ve sesli tekrar et.',
  gender='Cinsiyet izafede görünür: eril kelimeler -ê alır (bavê min), dişil kelimeler -a alır (diya min). Bu dersteki dişil kelimeler: {f}. Eril kelimeler: {m}.',
  words='Kelimeler', sentences='Örnek cümleler (Tatoeba)', listening='Dinleme', rw='Okuma ve yazma', to_target='{S} → {T}',
  to_source='{T} → {S}', assessment='Değerlendirme', summary='Özet', speaking='Konuşma',
  speak_intro='Kelimeleri sırayla sesli söyle ve kendini kaydet.',
  listen_p='Dinle. Hangi kelime?', mc_p="'{g}' {T} hangisi?", meaning_p="'{w}' ne demek?", type_p="{T} yaz: '{g}'",
  match_p='Eşleştir.', why_word="'{w}' = {g}", why_gloss="Bu, '{o}' kelimesinin anlamı.",
  expl_word="{w} = {g}", sum1='Yeni kelimeler: {words}', sum2='Kelimeleri tekrar kartlarında çalışmaya devam et.',
  notes='{list} listesinden otomatik üretilmiş kelime dersi. Karşılıklar ve örnek cümleler anadili konuşurunca gözden geçirilmeli.'),
 'en': dict(
  title='Vocabulary {lv} · {n}: {first}', unit='Vocabulary {lv} · {u}', unit_desc='Words from the {list} list ({lo}–{hi}).',
  objective='Recognise, hear and write {count} new {T} words from the {list} list: {words}.',
  out1='I know the meaning of these words.', out2='I recognise the words when I hear them.', out3='I can write the words in {T}.',
  review='From earlier lessons', rev1='Say the new words aloud and add them to your review cards.',
  intro='New words', p1='This lesson has {count} words. Listen to each word and repeat it aloud.',
  gender='Gender shows in the ezafe: masculine words take -ê (bavê min), feminine words take -a (diya min). Feminine words here: {f}. Masculine words: {m}.',
  words='Words', sentences='Example sentences (Tatoeba)', listening='Listening', rw='Reading and writing', to_target='{S} → {T}',
  to_source='{T} → {S}', assessment='Assessment', summary='Summary', speaking='Speaking',
  speak_intro='Say the words aloud one by one and record yourself.',
  listen_p='Listen. Which word?', mc_p="Which is '{g}' in {T}?", meaning_p="What does '{w}' mean?", type_p="Write in {T}: '{g}'",
  match_p='Match.', why_word="'{w}' = {g}", why_gloss="That is the meaning of '{o}'.",
  expl_word="{w} = {g}", sum1='New words: {words}', sum2='Keep practising them in your review cards.',
  notes='Automatically generated vocabulary lesson from the {list} list. Glosses and example sentences should be reviewed by a native speaker.'),
 'kmr': dict(
  title='Peyvên {lv} · {n}: {first}', unit='Peyvên {lv} · {u}', unit_desc='Peyv ji lîsteya {list} ({lo}–{hi}).',
  objective='{count} peyvên nû yên {T} ji lîsteya {list} nas bike, guhdarî bike û binivîse: {words}.',
  out1='Ez wateya van peyvan dizanim.', out2='Dema ez dibihîzim, ez peyvan nas dikim.', out3='Ez dikarim peyvan bi {T} binivîsim.',
  review='Ji dersên berê', rev1='Peyvên nû bi dengekî bilind dubare bike û li kartên dubarekirinê zêde bike.',
  intro='Peyvên nû', p1='Di vê dersê de {count} peyv hene. Guh bide her peyvê û bi dengekî bilind dubare bike.',
  gender='',
  words='Peyv', sentences='Hevokên mînak (Tatoeba)', listening='Guhdarî', rw='Xwendin û nivîsandin', to_target='Ji {S} bo {T}',
  to_source='Ji {T} bo {S}', assessment='Nirxandin', summary='Kurte', speaking='Axaftin',
  speak_intro='Peyvan yek bi yek bi dengekî bilind bêje û xwe tomar bike.',
  listen_p='Guhdarî bike. Kîjan peyv?', mc_p="'{g}' bi {T} kîjan e?", meaning_p="'{w}' çi ye?", type_p="Bi {T} binivîse: '{g}'",
  match_p='Li hev bîne.', why_word="'{w}' = {g}", why_gloss="Ev wateya '{o}' ye.",
  expl_word="{w} = {g}", sum1='Peyvên nû: {words}', sum2='Bi kartên dubarekirinê re berdewam bike.',
  notes='Dersa peyvan a ji lîsteya {list} bi awayekî otomatîk hatiye çêkirin. Wate û hevokên mînak divê ji aliyê axêverekî zimanê dayikê ve werin kontrolkirin.'),
}

def gloss(e, src):
    g = e['senses'][0]['glosses'].get(src) or e['senses'][0]['glosses'].get('en') or ['?']
    return re.split(r'\s*;\s*', g[0])[0]

def word_groups(lex, kind):
    if kind == 'kz':
        out = {}
        for e in lex['entries']:
            for t in e.get('tags', []):
                if t.startswith('kz-level-'): out.setdefault(int(t[-1]), []).append(e)
        return out
    # Uzun tanım gibi duran karşılıklar (ikiden çok kelime) derse alınmaz
    ls = [e for e in lex['entries'] if 'langosphere' in e.get('tags', []) and len(e['lemma'].replace('\u200c', ' ').split()) <= 2]
    half = (len(ls) + 1) // 2
    return {1: ls[:half], 2: ls[half:]}

def main():
    lex_cache = {}
    for cid, (src, tgt, kind, levels) in COURSES.items():
        lex = lex_cache.setdefault(tgt, json.loads((ROOT / f'content/lexicon/{tgt}.json').read_text(encoding='utf-8')))
        groups = word_groups(lex, kind)
        pool = [e for g in groups.values() for e in g]
        build_course(cid, src, tgt, kind, levels, groups, pool)

def build_course(cid, src, tgt, kind, levels, groups, pool):
    T = UI[src]
    marker = f'.{kind}'
    cdir = ROOT / 'content/courses' / cid
    course = json.loads((cdir / 'course.json').read_text(encoding='utf-8'))
    for f in (cdir / 'lessons').glob(f'*-{kind}[0-9]-u*-l*.json'): f.unlink()
    a1 = next(l for l in course['levels'] if l['code'] == 'A1')
    real_a1 = [x['id'] for u in a1['units'] if marker not in u['id'] for x in u['lessons'] if x['status'] == 'available']
    prev = real_a1[-1] if real_a1 else None
    for lvl in course['levels']:
        lvl['units'] = [u for u in lvl['units'] if marker not in u['id']]
    total = 0
    for grp, code in levels.items():
        level = next(l for l in course['levels'] if l['code'] == code)
        # Yalnız açıklama dilinde karşılığı olan kelimeler (başka dile düşmek dersi karıştırır)
        words = [e for e in groups.get(grp, []) if src in e['senses'][0]['glosses']]
        chunks = [words[i:i + PER_LESSON] for i in range(0, len(words), PER_LESSON)]
        # Son parça küçükse bir öncekine katılır (her alıştırma bölümü dolu olsun)
        if len(chunks) > 1 and len(chunks[-1]) < 8: chunks[-2] = chunks[-2] + chunks.pop()
        chunks = [c for c in chunks if len(c) >= 8]
        for ui in range(0, len(chunks), PER_UNIT):
            u_no = ui // PER_UNIT + 1
            uid = f'{cid}.{code.lower()}.{kind}{grp}u{u_no}'
            lessons = []
            for li, chunk in enumerate(chunks[ui:ui + PER_UNIT]):
                lid = f'{uid}.l{li + 1}'
                fname = f'{code.lower()}-{kind}{grp}-u{u_no}-l{li + 1}.json'
                lesson = make_lesson(cid, src, tgt, kind, T, lid, code, grp, ui + li + 1, chunk, pool, prev)
                (cdir / 'lessons' / fname).write_text(json.dumps(lesson, ensure_ascii=False, indent=1), encoding='utf-8')
                lessons.append({'id': lid, 'status': 'available'})
                prev = lid; total += 1
            lo, hi = chunks[ui][0]['lemma'], chunks[min(ui + PER_UNIT, len(chunks)) - 1][-1]['lemma']
            info = SOURCE_INFO[kind]['list']
            level['units'].append({'id': uid, 'icon': '📚', 'title': {src: T['unit'].format(lv=f'{code}' + (f' ({grp})' if list(levels.values()).count(code) > 1 else ''), u=u_no)},
                                   'description': {src: T['unit_desc'].format(list=info, lo=lo, hi=hi)}, 'lessons': lessons})
        if level['status'] == 'planned' and level['units']: level['status'] = 'partial'
    (cdir / 'course.json').write_text(json.dumps(course, ensure_ascii=False, indent=1), encoding='utf-8')
    print(cid, total, 'ders')

def L(src, s): return {src: s}

def make_lesson(cid, src, tgt, kind, T, lid, code, grp, n, words, pool, prev):
    rnd = random.Random(lid)
    tname, sname = LANG_NAME[src][tgt], SRC_NAME[src]
    info = SOURCE_INFO[kind]
    fmt = lambda k, **kw: T[k].format(T=tname, S=sname, list=info['list'], **kw)
    tag = lid.replace(f'{cid}.', '').replace('.', '-')
    lemmas = ', '.join(e['lemma'] for e in words)
    def others(e, k=2):
        g0 = gloss(e, src).lower()
        pool_src = [o for o in pool if src in o['senses'][0]['glosses']]
        cands = [o for o in pool_src if o['id'] != e['id'] and o['pos'] == e['pos'] and gloss(o, src).lower() != g0 and o['lemma'] != e['lemma']]
        if len(cands) < k: cands = [o for o in pool_src if o['id'] != e['id'] and gloss(o, src).lower() != g0 and o['lemma'] != e['lemma']]
        return rnd.sample(cands, k)
    def opt(i, text, lang, why=None):
        o = {'id': 'abcd'[i], 'text': text, 'lang': lang}
        if why: o['why'] = L(src, why)
        return o
    def mc_word(eid, e, skill='vocabulary'):
        ds = others(e)
        return {'id': eid, 'type': 'multiple_choice', 'skill': skill, 'prompt': L(src, fmt('mc_p', g=gloss(e, src))),
                'options': [opt(0, e['lemma'], tgt)] + [opt(i + 1, d['lemma'], tgt, fmt('why_word', w=d['lemma'], g=gloss(d, src))) for i, d in enumerate(ds)],
                'correct': 'a', 'explanation': L(src, fmt('expl_word', w=e['lemma'], g=gloss(e, src)))}
    def mc_gloss(eid, e):
        ds = others(e)
        return {'id': eid, 'type': 'multiple_choice', 'skill': 'vocabulary', 'stimulus': {'text': e['lemma'], 'lang': tgt},
                'prompt': L(src, fmt('meaning_p', w=e['lemma'])),
                'options': [opt(0, gloss(e, src), src)] + [opt(i + 1, gloss(d, src), src, fmt('why_gloss', o=d['lemma'])) for i, d in enumerate(ds)],
                'correct': 'a', 'explanation': L(src, fmt('expl_word', w=e['lemma'], g=gloss(e, src)))}
    def listen(eid, e):
        ds = others(e)
        return {'id': eid, 'type': 'listen_choose', 'skill': 'listening', 'prompt': L(src, fmt('listen_p')), 'audio': {'text': e['lemma'], 'lang': tgt},
                'options': [opt(0, e['lemma'], tgt)] + [opt(i + 1, d['lemma'], tgt, fmt('why_word', w=d['lemma'], g=gloss(d, src))) for i, d in enumerate(ds)],
                'correct': 'a', 'explanation': L(src, fmt('expl_word', w=e['lemma'], g=gloss(e, src)))}
    def typed(eid, e):
        kb = sorted({ch for ch in e['lemma'].lower() if ch in KEYBOARD.get(tgt, '')})
        return {'id': eid, 'type': 'type_answer', 'skill': 'writing', 'mode': 'translate_to_target', 'lang': tgt,
                'prompt': L(src, fmt('type_p', g=gloss(e, src))), 'stimulus': {'text': gloss(e, src), 'lang': src},
                'answers': [e['lemma']], 'nearMisses': [], 'keyboard': kb, 'explanation': L(src, fmt('expl_word', w=e['lemma'], g=gloss(e, src)))}
    w = words[:]
    rnd.shuffle(w)
    match_words, seen = [], set()
    for x in w:  # eşleştirmede sol ve sağ öğeler benzersiz olmalı
        g = gloss(x, src).lower()
        if g in seen or any(m['lemma'] == x['lemma'] for m in match_words): continue
        seen.add(g); match_words.append(x)
        if len(match_words) == 4: break
    intro_ps = [L(src, fmt('p1', count=len(words)))]
    if tgt == 'kmr' and T['gender']:
        fem = [e['lemma'] for e in words if e.get('gender') == 'feminine']
        mas = [e['lemma'] for e in words if e.get('gender') == 'masculine']
        if fem or mas: intro_ps.append(L(src, fmt('gender', f=', '.join(fem) or '—', m=', '.join(mas) or '—')))
    sections = [
        {'id': 'review', 'type': 'review', 'slot': 'review', 'title': L(src, fmt('review')), 'points': [L(src, fmt('rev1'))]},
        {'id': 'intro', 'type': 'explanation', 'slot': 'explanation', 'title': L(src, fmt('intro')), 'paragraphs': intro_ps},
        {'id': 'words', 'type': 'vocabulary', 'slot': 'vocabulary', 'title': L(src, fmt('words')), 'words': [{'entryId': e['id']} for e in words]},
    ]
    exs = [(e, x) for e in words for x in e.get('examples', []) if x.get('source', '').startswith('tatoeba:') and src in x['translations']][:3]
    if exs:
        sections.append({'id': 'sentences', 'type': 'sentences', 'slot': 'sentences', 'title': L(src, fmt('sentences')),
                         'sentences': [{'id': f'{tag}.s{i}', 'lang': tgt, 'segments': [{'text': x['text']}], 'translations': L(src, x['translations'][src])} for i, (e, x) in enumerate(exs)]})
    # Farsça için klavye zorluğu nedeniyle yazma yerine seçmeli soru
    write_ex = typed(f'{tag}.type.0', w[4 % len(w)]) if tgt != 'fa' else mc_word(f'{tag}.write.0', w[4 % len(w)], 'writing')
    sections += [
        {'id': 'listening', 'type': 'exercises', 'slot': 'listening', 'title': L(src, fmt('listening')),
         'exercises': [listen(f'{tag}.listen.{i}', e) for i, e in enumerate(w[:2])]},
        {'id': 'rw', 'type': 'exercises', 'slot': 'reading_writing', 'title': L(src, fmt('rw')),
         'exercises': [mc_gloss(f'{tag}.read.{i}', e) for i, e in enumerate(w[2:4])] + [write_ex]},
        {'id': 'speaking', 'type': 'speaking', 'slot': 'speaking', 'title': L(src, fmt('speaking')), 'intro': L(src, fmt('speak_intro')),
         'prompts': [{'text': ', '.join(e['lemma'] for e in words[:5]), 'lang': tgt, 'translation': L(src, ', '.join(gloss(e, src) for e in words[:5]))}]},
        {'id': 'to-target', 'type': 'exercises', 'slot': 'translate_to_target', 'title': L(src, fmt('to_target')),
         'exercises': [mc_word(f'{tag}.tt.{i}', e, 'translation') for i, e in enumerate(w[5:7])]},
        {'id': 'to-source', 'type': 'exercises', 'slot': 'translate_to_source', 'title': L(src, fmt('to_source')),
         'exercises': [{'id': f'{tag}.ts.match', 'type': 'match_pairs', 'skill': 'vocabulary', 'prompt': L(src, fmt('match_p')),
                        'pairs': [{'left': {'text': e['lemma'], 'lang': tgt}, 'right': {'text': gloss(e, src), 'lang': src}} for e in match_words],
                        'explanation': L(src, '; '.join(fmt('expl_word', w=e['lemma'], g=gloss(e, src)) for e in match_words))}]},
        {'id': 'assessment', 'type': 'exercises', 'slot': 'assessment', 'assessment': True, 'title': L(src, fmt('assessment')),
         'exercises': [mc_gloss(f'{tag}.a.g{i}', e) for i, e in enumerate(w[7:9])] + [mc_word(f'{tag}.a.w0', w[9 % len(w)])]},
        {'id': 'summary', 'type': 'summary', 'slot': 'summary', 'title': L(src, fmt('summary')),
         'points': [L(src, fmt('sum1', words=lemmas)), L(src, fmt('sum2'))]},
    ]
    level_label = code if code != 'B1' else f'B1'
    return {'kind': 'lesson', 'formatVersion': 1, 'id': lid, 'courseId': cid, 'version': 1, 'level': code,
            'title': L(src, fmt('title', lv=level_label, n=n, first=words[0]['lemma'])),
            'objective': L(src, fmt('objective', count=len(words), words=lemmas)),
            'outcomes': [L(src, fmt('out1')), L(src, fmt('out2')), L(src, fmt('out3'))],
            'estimatedMinutes': 12, 'difficulty': min(5, grp + 1), 'prerequisites': [prev] if prev else [],
            'targetLetters': [], 'targetWords': [e['id'] for e in words], 'grammarTopics': [], 'sections': sections,
            'provenance': {'authors': info['authors'], 'source': info['source'], 'license': info['license'],
                           'reviewStatus': 'needs_native_review', 'reviewers': [], 'reviewNotes': fmt('notes')}}

if __name__ == '__main__':
    main()
