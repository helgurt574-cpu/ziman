"""Tatoeba (CC BY 2.0 FR) cümle çiftlerinden "cümle pratiği" dersleri üretir.

Kullanım:  python3 -I scripts/generate_sentence_lessons.py /yol/tatoeba_indirmeleri
Her ders 8 kısa cümle çifti: örnek cümleler, anlam seçme, cümle kurma (kelime sıralama),
eşleştirme, (sesi olan dillerde) dinleme ve değerlendirme. Seviye cümle uzunluğuna göre:
≤5 kelime A1, 6–8 kelime A2, 9–12 kelime B1. Kurs başına seviye başına en çok MAX_LESSONS ders.
Her cümlenin Tatoeba kimliği dersin içinde (`tatoeba:<id>`) durur. Yeniden çalıştırmak idempotenttir.
"""
import json, random, re, sys, unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DL = Path(sys.argv[1])
TATOEBA = {'kmr': 'kmr', 'ckb': 'ckb', 'tr': 'tur', 'ar': 'ara', 'fa': 'pes', 'en': 'eng'}
# kurs → (açıklama dili, hedef dil)
COURSES = {'en-ckb': ('en', 'ckb'), 'en-ar': ('en', 'ar'), 'en-fa': ('en', 'fa'), 'en-kmr': ('en', 'kmr'), 'en-tr': ('en', 'tr'),
           'tr-ar': ('tr', 'ar'), 'tr-fa': ('tr', 'fa'), 'tr-kmr': ('tr', 'kmr'), 'kmr-tr': ('kmr', 'tr'),
           'ar-en': ('ar', 'en'), 'ar-tr': ('ar', 'tr'), 'fa-tr': ('fa', 'tr'), 'tr-en': ('tr', 'en'), 'kmr-en': ('kmr', 'en'), 'fa-en': ('fa', 'en'), 'ckb-en': ('ckb', 'en')}
LEVELS = [('A1', 2, 5), ('A2', 6, 8), ('B1', 9, 12)]
PER_LESSON, PER_UNIT, MAX_LESSONS = 8, 10, 20
HAS_AUDIO = {'kmr', 'tr', 'en', 'fa'}  # Arapça yok; Soranî sesleri yalnız önceden üretilmiş metinler için
NAMES = re.compile(r'\b(Tom|Mary|John|Tomu|Tom\'|Mary\')', re.I)
# Tatoeba'daki suç hikâyesi adları ve öğrenme uygulamasına uygun olmayan sözcükler (İngilizce/Türkçe tarafında aranır)
NAMES2 = re.compile(r'\b(Fadil|Layla|Sami|Dania|Salima|Rami|Ziri|Yanni|Skura)\b', re.I)
BLOCK = re.compile(r'\b(kill\w*|murder\w*|dead|die[sd]?|dying|gun\w*|knife|stab\w*|blood\w*|steal\w*|stole\w*|thie\w*|rob\w*|drunk\w*|beer|wine|sex\w*|naked|stupid|idiot\w*|fool\w*|pig|hate\w*|shut up|damn\w*|hell|suicide|war|bomb\w*|prison|jail|police|cop\w*|crim\w*|drug\w*|' \
                   r'öldür\w*|ölü\w*|öl\b|silah\w*|bıçak\w*|kan\b|çal(dı|ıyor|mak)\w*|hırsız\w*|sarhoş\w*|bira|şarap|aptal\w*|salak\w*|nefret\w*|kapa çeneni|lanet\w*|cehennem\w*|intihar\w*|savaş\w*|bomba\w*|hapis\w*|polis\w*|suç\w*|uyuşturucu\w*)\b', re.I)

UI = {
 'tr': dict(T={'kmr': 'Kurmancî', 'tr': 'Türkçe', 'fa': 'Farsça', 'ar': 'Arapça', 'ckb': 'Soranî', 'en': 'İngilizce'}, S='Türkçe',
  title='Cümle pratiği {lv} · {n}', unit='Cümle pratiği {lv} · {u}', unit_desc='Tatoeba\'dan gerçek, kısa {T} cümleler.',
  objective='{count} kısa {T} cümleyi okumak, anlamak ve kurmak.', out1='Bu cümleleri okuyup anlarım.', out2='Kelimeleri doğru sıraya dizerek cümle kurarım.',
  review='Önceki derslerden', rev1='Bildiğin kelimeleri cümlelerin içinde ara.', intro='Cümleler', p1='Bu dersteki cümleler Tatoeba projesinden; gönüllüler yazdı ve çevirdi. Önce cümleleri oku, sonra alıştırmalara geç.',
  sentences='Örnek cümleler', listening='Dinleme', rw='Okuma ve yazma', to_target='{S} → {T}', to_source='{T} → {S}', assessment='Değerlendirme', summary='Özet', speaking='Konuşma',
  speak_intro='Cümleleri sesli oku ve kendini kaydet.', listen_p='Dinle. Hangi cümle?', meaning_p='Bu cümle ne demek?', choose_p='{T} karşılığı hangisi?', build_p='Cümleyi kur.',
  match_p='Eşleştir.', why_other="Bu başka bir cümlenin anlamı: '{o}'", why_target="Bu cümlenin anlamı: '{g}'", sum1='Bu derste {count} cümle çalıştın.', sum2='Zorlandığın cümleleri yeniden kur.',
  notes='Tatoeba cümle çiftlerinden otomatik üretildi. Cümleler gönüllülerce yazılmıştır; doğallık ve çeviri doğruluğu gözden geçirilmeli.'),
 'en': dict(T={'kmr': 'Kurmanji', 'tr': 'Turkish', 'fa': 'Persian', 'ar': 'Arabic', 'ckb': 'Sorani', 'en': 'English'}, S='English',
  title='Sentence practice {lv} · {n}', unit='Sentence practice {lv} · {u}', unit_desc='Real, short {T} sentences from Tatoeba.',
  objective='Read, understand and build {count} short {T} sentences.', out1='I can read and understand these sentences.', out2='I can build them by putting words in order.',
  review='From earlier lessons', rev1='Look for words you know inside the sentences.', intro='Sentences', p1='These sentences come from the Tatoeba project, written and translated by volunteers. Read them first, then do the exercises.',
  sentences='Example sentences', listening='Listening', rw='Reading and writing', to_target='{S} → {T}', to_source='{T} → {S}', assessment='Assessment', summary='Summary', speaking='Speaking',
  speak_intro='Read the sentences aloud and record yourself.', listen_p='Listen. Which sentence?', meaning_p='What does this sentence mean?', choose_p='Which is the {T} sentence?', build_p='Build the sentence.',
  match_p='Match.', why_other="That is the meaning of another sentence: '{o}'", why_target="That sentence means: '{g}'", sum1='You practised {count} sentences.', sum2='Rebuild the ones you found hard.',
  notes='Automatically generated from Tatoeba sentence pairs. Sentences were written by volunteers; naturalness and translation accuracy should be reviewed.'),
 'kmr': dict(T={'tr': 'tirkî', 'en': 'îngilîzî'}, S='kurmancî',
  title='Hevok {lv} · {n}', unit='Hevok {lv} · {u}', unit_desc='Hevokên kurt ên rastîn ên {T} ji Tatoebayê.',
  objective='{count} hevokên kurt ên {T} bixwîne, fêm bike û ava bike.', out1='Ez van hevokan dixwînim û fêm dikim.', out2='Ez peyvan rêz dikim û hevokê ava dikim.',
  review='Ji dersên berê', rev1='Di hevokan de li peyvên ku tu dizanî bigere.', intro='Hevok', p1='Ev hevok ji projeya Tatoeba ne; dilxwazan nivîsandine û wergerandine. Pêşî bixwîne, paşê here ser hînkirinan.',
  sentences='Hevokên mînak', listening='Guhdarî', rw='Xwendin û nivîsandin', to_target='Ji {S} bo {T}', to_source='Ji {T} bo {S}', assessment='Nirxandin', summary='Kurte', speaking='Axaftin',
  speak_intro='Hevokan bi dengekî bilind bixwîne û xwe tomar bike.', listen_p='Guhdarî bike. Kîjan hevok?', meaning_p='Ev hevok çi tê wateyê?', choose_p='Bi {T} kîjan e?', build_p='Hevokê ava bike.',
  match_p='Li hev bîne.', why_other="Ev wateya hevokeke din e: '{o}'", why_target="Wateya vê hevokê: '{g}'", sum1='Te di vê dersê de {count} hevok xebitandin.', sum2='Hevokên ku zehmet bûn dîsa ava bike.',
  notes='Bi awayekî otomatîk ji cotên hevokan ên Tatoeba hatiye çêkirin. Divê werger û xwezayîbûn werin kontrolkirin.'),
 'ckb': dict(T={'en': 'ئینگلیزی', 'tr': 'تورکی', 'kmr': 'کورمانجی'}, S='کوردی (سۆرانی)',
  title='ڕاهێنانی ڕستە {lv} · {n}', unit='ڕاهێنانی ڕستە {lv} · {u}', unit_desc='ڕستەی کورتی ڕاستەقینەی {T} لە Tatoeba.',
  objective='خوێندنەوە، تێگەیشتن و دروستکردنی {count} ڕستەی کورتی {T}.', out1='ئەم ڕستانە دەخوێنمەوە و تێیان دەگەم.', out2='بە ڕیزکردنی وشەکان ڕستە دروست دەکەم.',
  review='لە وانەکانی پێشوو', rev1='لە ڕستەکاندا بەدوای ئەو وشانەدا بگەڕێ کە دەیانزانیت.', intro='ڕستەکان', p1='ئەم ڕستانە لە پرۆژەی Tatoeba ـەوەن؛ خۆبەخشان نووسیویانن و وەریانگێڕاون. سەرەتا بیانخوێنەوە، پاشان بڕۆ سەر ڕاهێنانەکان.',
  sentences='ڕستەی نموونە', listening='گوێگرتن', rw='خوێندنەوە و نووسین', to_target='لە {S}ـەوە بۆ {T}', to_source='لە {T}ـەوە بۆ {S}', assessment='هەڵسەنگاندن', summary='کورتە', speaking='قسەکردن',
  speak_intro='ڕستەکان بە دەنگی بەرز بخوێنەوە و دەنگی خۆت تۆمار بکە.', listen_p='گوێ بگرە. کام ڕستە؟', meaning_p='واتای ئەم ڕستەیە چییە؟', choose_p='بە {T} کامەیە؟', build_p='ڕستەکە دروست بکە.',
  match_p='بیانگونجێنە.', why_other="ئەمە واتای ڕستەیەکی ترە: '{o}'", why_target="واتای ئەم ڕستەیە: '{g}'", sum1='لەم وانەیەدا {count} ڕستەت ڕاهێنا.', sum2='ڕستە قورسەکان دووبارە دروست بکەوە.',
  notes='Automatically generated from Tatoeba sentence pairs; Sorani interface text and translations should be reviewed.'),
 'ar': dict(T={'en': 'الإنجليزية', 'tr': 'التركية'}, S='العربية',
  title='تدريب على الجمل {lv} · {n}', unit='تدريب على الجمل {lv} · {u}', unit_desc='جمل قصيرة حقيقية باللغة {T} من مشروع Tatoeba.',
  objective='قراءة {count} جمل قصيرة باللغة {T} وفهمها وتركيبها.', out1='أقرأ هذه الجمل وأفهمها.', out2='أركّب الجملة بترتيب الكلمات.',
  review='من الدروس السابقة', rev1='ابحث عن الكلمات التي تعرفها داخل الجمل.', intro='الجمل', p1='هذه الجمل من مشروع Tatoeba، كتبها وترجمها متطوعون. اقرأها أولًا ثم انتقل إلى التمارين.',
  sentences='جمل مثال', listening='الاستماع', rw='القراءة والكتابة', to_target='من {S} إلى {T}', to_source='من {T} إلى {S}', assessment='التقييم', summary='الملخص', speaking='المحادثة',
  speak_intro='اقرأ الجمل بصوت عالٍ وسجّل صوتك.', listen_p='استمع. أي جملة؟', meaning_p='ما معنى هذه الجملة؟', choose_p='أي جملة باللغة {T}؟', build_p='رتّب الجملة.',
  match_p='صِل.', why_other="هذا معنى جملة أخرى: '{o}'", why_target="معنى هذه الجملة: '{g}'", sum1='تدرّبت على {count} جمل.', sum2='أعد تركيب الجمل الصعبة.',
  notes='Automatically generated from Tatoeba sentence pairs; Arabic interface text and translations should be reviewed.'),
 'fa': dict(T={'tr': 'ترکی', 'en': 'انگلیسی'}, S='فارسی',
  title='تمرین جمله {lv} · {n}', unit='تمرین جمله {lv} · {u}', unit_desc='جمله‌های کوتاه واقعی به {T} از پروژهٔ Tatoeba.',
  objective='خواندن، فهمیدن و ساختن {count} جملهٔ کوتاه به {T}.', out1='این جمله‌ها را می‌خوانم و می‌فهمم.', out2='با مرتب کردن کلمه‌ها جمله می‌سازم.',
  review='از درس‌های قبل', rev1='در جمله‌ها دنبال کلمه‌هایی بگرد که می‌دانی.', intro='جمله‌ها', p1='این جمله‌ها از پروژهٔ Tatoeba هستند و داوطلبان آن‌ها را نوشته و ترجمه کرده‌اند. اول بخوان، بعد سراغ تمرین‌ها برو.',
  sentences='جمله‌های نمونه', listening='شنیدن', rw='خواندن و نوشتن', to_target='از {S} به {T}', to_source='از {T} به {S}', assessment='ارزیابی', summary='خلاصه', speaking='گفتار',
  speak_intro='جمله‌ها را بلند بخوان و صدایت را ضبط کن.', listen_p='گوش کن. کدام جمله؟', meaning_p='معنی این جمله چیست؟', choose_p='کدام جمله به {T} است؟', build_p='جمله را بساز.',
  match_p='جفت کن.', why_other="این معنی جملهٔ دیگری است: '{o}'", why_target="معنی این جمله: '{g}'", sum1='در این درس {count} جمله تمرین کردی.', sum2='جمله‌های سخت را دوباره بساز.',
  notes='Automatically generated from Tatoeba sentence pairs; Persian interface text and translations should be reviewed.'),
}

def _fix_script(lang, v):
    if isinstance(v, dict): return {k: _fix_script(lang, x) for k, x in v.items()}
    if lang == 'fa': return v.replace('ي', 'ی').replace('ك', 'ک')
    if lang == 'ar': return v.replace('ی', 'ي').replace('ک', 'ك')
    return v
UI = {k: _fix_script(k, v) for k, v in UI.items()}
UI['ckb'] = {k: (v.replace('ي', 'ی').replace('ك', 'ک') if isinstance(v, str) else v) for k, v in UI['ckb'].items()}

def norm(lang, s):
    s = unicodedata.normalize('NFC', s.strip())
    if lang in ('ckb', 'fa'): s = s.replace('ي', 'ی').replace('ك', 'ک')
    if lang == 'ar': s = s.replace('ی', 'ي').replace('ک', 'ك')
    return re.sub(r'\s+', ' ', s)

def load_sentences(code):
    out = {}
    for line in (DL / f'{TATOEBA[code]}_sentences.tsv').open(encoding='utf-8'):
        p = line.rstrip('\n').split('\t')
        if len(p) >= 3: out[p[0]] = norm(code, p[2])
    return out

def load_links(a, b):
    m = {}
    for x, y, flip in ((a, b, False), (b, a, True)):
        p = DL / f'{TATOEBA[x]}-{TATOEBA[y]}_links.tsv'
        if not p.exists(): continue
        for line in p.open(encoding='utf-8'):
            i, j = line.split()[:2]
            if flip: i, j = j, i
            m.setdefault(i, []).append(j)
    return m

def main():
    sent = {}
    for cid, (src, tgt) in COURSES.items():
        for l in (src, tgt):
            if l not in sent: sent[l] = load_sentences(l)
        links = load_links(tgt, src)
        pairs, seen_t, seen_s = [], set(), set()
        for tid, t in sent[tgt].items():
            sids = [j for j in links.get(tid, []) if j in sent[src]]
            if not sids: continue
            s = sent[src][sids[0]]
            if t in seen_t or s in seen_s or NAMES.search(t) or NAMES.search(s) or NAMES2.search(t) or NAMES2.search(s): continue
            if any(BLOCK.search(x) for x, l in ((t, tgt), (s, src)) if l in ('en', 'tr')): continue
            if len(t) > 80 or len(s) > 90: continue
            seen_t.add(t); seen_s.add(s)
            pairs.append((tid, t, s))
        pairs.sort(key=lambda p: int(p[0]))
        build_course(cid, src, tgt, pairs)

def build_course(cid, src, tgt, pairs):
    T = UI[src]
    cdir = ROOT / 'content/courses' / cid
    course = json.loads((cdir / 'course.json').read_text(encoding='utf-8'))
    for f in (cdir / 'lessons').glob('*-tb-u*-l*.json'): f.unlink()
    for lvl in course['levels']: lvl['units'] = [u for u in lvl['units'] if '.tb' not in u['id']]
    # Cümle dersleri kelime derslerinden bağımsızdır: ön koşul, A1'in el yazımı son dersi
    a1 = next(l for l in course['levels'] if l['code'] == 'A1')
    manual = [x['id'] for u in a1['units'] if '.kz' not in u['id'] and '.ls' not in u['id'] for x in u['lessons'] if x['status'] == 'available']
    prev = manual[-1] if manual else None
    total = 0
    for code, lo, hi in LEVELS:
        cand = [p for p in pairs if lo <= len(p[1].split()) <= hi]
        n_lessons = min(MAX_LESSONS, len(cand) // PER_LESSON)
        if n_lessons < 2: continue
        rnd = random.Random(f'{cid}-{code}')
        chosen = rnd.sample(cand, n_lessons * PER_LESSON)
        chosen.sort(key=lambda p: len(p[1]))  # kısadan uzuna
        level = next(l for l in course['levels'] if l['code'] == code)
        for ui in range(0, n_lessons, PER_UNIT):
            u_no = ui // PER_UNIT + 1
            uid = f'{cid}.{code.lower()}.tbu{u_no}'
            lessons = []
            for li in range(ui, min(ui + PER_UNIT, n_lessons)):
                lid = f'{uid}.l{li - ui + 1}'
                group = chosen[li * PER_LESSON:(li + 1) * PER_LESSON]
                lesson = make_lesson(cid, src, tgt, T, lid, code, li + 1, group, chosen, prev)
                (cdir / 'lessons' / f'{code.lower()}-tb-u{u_no}-l{li - ui + 1}.json').write_text(json.dumps(lesson, ensure_ascii=False, indent=1), encoding='utf-8')
                lessons.append({'id': lid, 'status': 'available'}); prev = lid; total += 1
            level['units'].append({'id': uid, 'icon': '💬', 'title': {src: T['unit'].format(lv=code, u=u_no)},
                                   'description': {src: T['unit_desc'].format(T=T['T'][tgt])}, 'lessons': lessons})
        if level['status'] == 'planned' and level['units']: level['status'] = 'partial'
    (cdir / 'course.json').write_text(json.dumps(course, ensure_ascii=False, indent=1), encoding='utf-8')
    print(cid, total, 'cümle dersi', f'({len(pairs)} cümle çifti)')

def make_lesson(cid, src, tgt, T, lid, code, n, group, pool, prev):
    rnd = random.Random(lid)
    tname = T['T'][tgt]
    fmt = lambda k, **kw: T[k].format(T=tname, S=T['S'], **kw)
    L = lambda s: {src: s}
    tag = lid.replace(f'{cid}.', '').replace('.', '-')
    others = lambda p, k=2: rnd.sample([q for q in pool if q[0] != p[0] and q[2] != p[2] and q[1] != p[1]], k)
    def opt(i, text, lang, why=None):
        o = {'id': 'abcd'[i], 'text': text, 'lang': lang}
        if why: o['why'] = L(why)
        return o
    def meaning(eid, p):
        ds = others(p)
        return {'id': eid, 'type': 'multiple_choice', 'skill': 'reading', 'stimulus': {'text': p[1], 'lang': tgt}, 'prompt': L(fmt('meaning_p')),
                'options': [opt(0, p[2], src)] + [opt(i + 1, d[2], src, fmt('why_other', o=d[1])) for i, d in enumerate(ds)],
                'correct': 'a', 'explanation': L(f'{p[1]} = {p[2]}')}
    def choose(eid, p):
        ds = others(p)
        return {'id': eid, 'type': 'multiple_choice', 'skill': 'translation', 'stimulus': {'text': p[2], 'lang': src}, 'prompt': L(fmt('choose_p')),
                'options': [opt(0, p[1], tgt)] + [opt(i + 1, d[1], tgt, fmt('why_target', g=d[2])) for i, d in enumerate(ds)],
                'correct': 'a', 'explanation': L(f'{p[2]} = {p[1]}')}
    def build(eid, p):
        words = p[1].split()
        extra = rnd.choice([w for q in pool for w in q[1].split() if w not in words] or ['…'])
        tiles = words + [extra]; rnd.shuffle(tiles)
        return {'id': eid, 'type': 'build', 'skill': 'writing', 'unit': 'words', 'lang': tgt, 'prompt': L(fmt('build_p')),
                'stimulus': {'text': p[2], 'lang': src}, 'tiles': tiles, 'answers': [words], 'explanation': L(f'{p[1]} = {p[2]}')}
    def listen(eid, p):
        ds = others(p)
        return {'id': eid, 'type': 'listen_choose', 'skill': 'listening', 'prompt': L(fmt('listen_p')), 'audio': {'text': p[1], 'lang': tgt},
                'options': [opt(0, p[1], tgt)] + [opt(i + 1, d[1], tgt, fmt('why_target', g=d[2])) for i, d in enumerate(ds)],
                'correct': 'a', 'explanation': L(f'{p[1]} = {p[2]}')}
    g = group
    match = []
    for p in g:
        if len(match) == 4: break
        if all(p[1] != m[1] and p[2] != m[2] for m in match) and len(p[1]) <= 40: match.append(p)
    sections = [
        {'id': 'review', 'type': 'review', 'slot': 'review', 'title': L(fmt('review')), 'points': [L(fmt('rev1'))]},
        {'id': 'intro', 'type': 'explanation', 'slot': 'explanation', 'title': L(fmt('intro')), 'paragraphs': [L(fmt('p1'))]},
        {'id': 'sentences', 'type': 'sentences', 'slot': 'sentences', 'title': L(fmt('sentences')),
         'sentences': [{'id': f'{tag}.s{i}', 'lang': tgt, 'segments': [{'text': p[1]}], 'translations': L(p[2]), 'note': L(f'Tatoeba #{p[0]}')} for i, p in enumerate(g)]},
    ]
    if tgt in HAS_AUDIO:
        sections.append({'id': 'listening', 'type': 'exercises', 'slot': 'listening', 'title': L(fmt('listening')), 'exercises': [listen(f'{tag}.listen.0', g[0]), listen(f'{tag}.listen.1', g[1])]})
    sections += [
        {'id': 'rw', 'type': 'exercises', 'slot': 'reading_writing', 'title': L(fmt('rw')), 'exercises': [meaning(f'{tag}.read.0', g[2]), build(f'{tag}.build.0', g[3])]},
        {'id': 'speaking', 'type': 'speaking', 'slot': 'speaking', 'title': L(fmt('speaking')), 'intro': L(fmt('speak_intro')),
         'prompts': [{'text': p[1], 'lang': tgt, 'translation': L(p[2])} for p in g[:2]]},
        {'id': 'to-target', 'type': 'exercises', 'slot': 'translate_to_target', 'title': L(fmt('to_target')), 'exercises': [choose(f'{tag}.tt.0', g[4]), build(f'{tag}.build.1', g[5])]},
        {'id': 'to-source', 'type': 'exercises', 'slot': 'translate_to_source', 'title': L(fmt('to_source')),
         'exercises': [{'id': f'{tag}.ts.match', 'type': 'match_pairs', 'skill': 'reading', 'prompt': L(fmt('match_p')),
                        'pairs': [{'left': {'text': p[1], 'lang': tgt}, 'right': {'text': p[2], 'lang': src}} for p in match],
                        'explanation': L(' · '.join(f'{p[1]} = {p[2]}' for p in match))}] if len(match) >= 3 else [meaning(f'{tag}.ts.0', g[1])]},
        {'id': 'assessment', 'type': 'exercises', 'slot': 'assessment', 'assessment': True, 'title': L(fmt('assessment')),
         'exercises': [meaning(f'{tag}.a.0', g[6]), choose(f'{tag}.a.1', g[7]), build(f'{tag}.a.2', g[0])]},
        {'id': 'summary', 'type': 'summary', 'slot': 'summary', 'title': L(fmt('summary')), 'points': [L(fmt('sum1', count=len(g))), L(fmt('sum2'))]},
    ]
    return {'kind': 'lesson', 'formatVersion': 1, 'id': lid, 'courseId': cid, 'version': 1, 'level': code,
            'title': L(fmt('title', lv=code, n=n)), 'objective': L(fmt('objective', count=len(g))),
            'outcomes': [L(fmt('out1')), L(fmt('out2'))],
            'estimatedMinutes': 10, 'difficulty': {'A1': 2, 'A2': 3, 'B1': 4}[code], 'prerequisites': [prev] if prev else [],
            'targetLetters': [], 'targetWords': [], 'grammarTopics': [], 'sections': sections,
            'provenance': {'authors': ['Ziman (otomatik)', 'Tatoeba katkıcıları'], 'source': 'https://tatoeba.org',
                           'license': 'cc-by-2.0-fr', 'reviewStatus': 'needs_native_review', 'reviewers': [], 'reviewNotes': fmt('notes')}}

if __name__ == '__main__':
    main()
