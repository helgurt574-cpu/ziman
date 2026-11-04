"""Konu sözlükleri (scripts/vocab/*.tsv) → 6 dilde sözlük kayıtları + 30 kursta "Kelime hazinesi" dersleri.

Kullanım:  python3 -I scripts/generate_topic_lessons.py
Her .tsv bir konudur (meslekler, renkler…). Her satır bir kavramı 6 dilde verir; böylece bir satır
her dilde bir sözlük kaydı olur ve öteki 5 dildeki karşılığı da bilinir. Var olan kayıtlar (aynı yazım,
uyumlu anlam) yeniden kullanılır, eksik karşılıkları tamamlanır. Ardından her kursa her konu için
bir ünite eklenir: 12'şer kelimelik dersler (kelime listesi, örnek cümleler, dinleme, okuma, yazma,
eşleştirme, değerlendirme). Yeniden çalıştırmak aynı sonucu verir (idempotent).

.tsv biçimi (sekmeyle ayrılmış):
  #topic  jobs              ← sözlük etiketi ve dosya kimliği
  #level  A1
  #icon   🧑‍🔧
  #title  tr=Meslekler|en=Jobs|kmr=Pîşe|ckb=پیشەکان|ar=الْمِهَن|fa=شغل‌ها
  pos  img  tr  en  kmr  ckb  ar  fa  fa_tl      ← başlık satırı, sonra kavramlar
  #sentences
  tr  en  kmr  ckb  ar  fa                       ← başlık satırı, sonra örnek cümleler
"""
import json, random, re, unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VOCAB = ROOT / 'scripts' / 'vocab'
LANGS = ['tr', 'en', 'kmr', 'ckb', 'ar', 'fa']
PER_LESSON = 12
MIN_LESSON = 6

# Öğrencinin dilinde hedef dilin adı (NAME[açıklama dili][hedef dil])
NAME = {
    'tr': {'tr': 'Türkçe', 'en': 'İngilizce', 'kmr': 'Kurmancî', 'ckb': 'Soranîce', 'ar': 'Arapça', 'fa': 'Farsça'},
    'en': {'tr': 'Turkish', 'en': 'English', 'kmr': 'Kurmanji', 'ckb': 'Sorani', 'ar': 'Arabic', 'fa': 'Persian'},
    'kmr': {'tr': 'tirkî', 'en': 'îngilîzî', 'kmr': 'kurmancî', 'ckb': 'soranî', 'ar': 'erebî', 'fa': 'farisî'},
    'ckb': {'tr': 'تورکی', 'en': 'ئینگلیزی', 'kmr': 'کورمانجی', 'ckb': 'سۆرانی', 'ar': 'عەرەبی', 'fa': 'فارسی'},
    'ar': {'tr': 'التركيّة', 'en': 'الإنجليزيّة', 'kmr': 'الكرمانجيّة', 'ckb': 'السورانيّة', 'ar': 'العربيّة', 'fa': 'الفارسيّة'},
    'fa': {'tr': 'ترکی', 'en': 'انگلیسی', 'kmr': 'کرمانجی', 'ckb': 'سورانی', 'ar': 'عربی', 'fa': 'فارسی'},
}
KEYBOARD = {'kmr': 'çêîûş', 'tr': 'çğıöşü', 'en': ''}

UI = {
 'tr': dict(unit='Kelime hazinesi: {topic}', unit_desc='{topic} konusunda {count} kelime ve örnek cümleler.',
  title='{topic} {n}', title1='{topic}', objective='{topic} konusunda {count} {T} kelimeyi tanımak, dinlemek ve yazmak: {words}.',
  out1='Bu kelimelerin anlamını bilirim.', out2='Kelimeleri duyduğumda tanırım.', out3='Kelimeleri {T} yazabilirim.',
  review='Önceki derslerden', rev1='Yeni kelimeleri sesli tekrar et ve tekrar kartlarına ekle.',
  intro='Yeni kelimeler', p1='Bu derste «{topic}» konusundan {count} kelime var. Her kelimeyi dinle ve sesli tekrar et.',
  words='Kelimeler', sentences='Örnek cümleler', wordsent='Kelimeler cümlede', listening='Dinleme', rw='Okuma ve yazma', to_target='Türkçe → {T}',
  to_source='{T} → Türkçe', assessment='Değerlendirme', summary='Özet', speaking='Konuşma',
  speak_intro='Kelimeleri sırayla sesli söyle ve kendini kaydet.',
  listen_p='Dinle. Hangi kelime?', mc_p="'{g}' {T} hangisi?", meaning_p="'{w}' ne demek?", type_p="{T} yaz: '{g}'",
  match_p='Eşleştir.', why_word="'{w}' = {g}", why_gloss="Bu, '{o}' kelimesinin anlamı.", expl_word='{w} = {g}',
  sum1='Yeni kelimeler: {words}', sum2='Kelimeleri tekrar kartlarında çalışmaya devam et.',
  notes='Konu sözlüğünden (scripts/vocab) üretilmiş kelime dersi; karşılıklar ve örnek cümleler anadili konuşurunca gözden geçirilmeli.'),
 'en': dict(unit='Word bank: {topic}', unit_desc='{count} words and example sentences about {topic_l}.',
  title='{topic} {n}', title1='{topic}', objective='Recognise, hear and write {count} {T} words about {topic_l}: {words}.',
  out1='I know the meaning of these words.', out2='I recognise the words when I hear them.', out3='I can write the words in {T}.',
  review='From earlier lessons', rev1='Say the new words aloud and add them to your review cards.',
  intro='New words', p1='This lesson has {count} words about {topic_l}. Listen to each word and repeat it aloud.',
  words='Words', sentences='Example sentences', wordsent='Words in sentences', listening='Listening', rw='Reading and writing', to_target='English → {T}',
  to_source='{T} → English', assessment='Assessment', summary='Summary', speaking='Speaking',
  speak_intro='Say the words aloud one by one and record yourself.',
  listen_p='Listen. Which word?', mc_p="Which is '{g}' in {T}?", meaning_p="What does '{w}' mean?", type_p="Write in {T}: '{g}'",
  match_p='Match.', why_word="'{w}' = {g}", why_gloss="That is the meaning of '{o}'.", expl_word='{w} = {g}',
  sum1='New words: {words}', sum2='Keep practising them in your review cards.',
  notes='Vocabulary lesson generated from the topic word lists (scripts/vocab); glosses and example sentences should be reviewed by a native speaker.'),
 'kmr': dict(unit='Xezîneya peyvan: {topic}', unit_desc='Li ser {topic_l} {count} peyv û hevokên mînak.',
  title='{topic} {n}', title1='{topic}', objective='Li ser {topic_l} {count} peyvên {T} nas bike, guhdarî bike û binivîse: {words}.',
  out1='Ez wateya van peyvan dizanim.', out2='Dema ez dibihîzim, ez peyvan nas dikim.', out3='Ez dikarim peyvan bi {T} binivîsim.',
  review='Ji dersên berê', rev1='Peyvên nû bi dengekî bilind dubare bike û li kartên dubarekirinê zêde bike.',
  intro='Peyvên nû', p1='Di vê dersê de li ser {topic_l} {count} peyv hene. Guh bide her peyvê û bi dengekî bilind dubare bike.',
  words='Peyv', sentences='Hevokên mînak', wordsent='Peyv di hevokan de', listening='Guhdarî', rw='Xwendin û nivîsandin', to_target='Kurmancî → {T}',
  to_source='{T} → kurmancî', assessment='Nirxandin', summary='Kurte', speaking='Axaftin',
  speak_intro='Peyvan yek bi yek bi dengekî bilind bêje û xwe tomar bike.',
  listen_p='Guhdarî bike. Kîjan peyv?', mc_p="'{g}' bi {T} kîjan e?", meaning_p="'{w}' çi ye?", type_p="Bi {T} binivîse: '{g}'",
  match_p='Li hev bîne.', why_word="'{w}' = {g}", why_gloss="Ev wateya '{o}' ye.", expl_word='{w} = {g}',
  sum1='Peyvên nû: {words}', sum2='Bi kartên dubarekirinê re berdewam bike.',
  notes='Dersa peyvan ji lîsteyên mijaran (scripts/vocab) hatiye çêkirin; wate û hevok divê ji aliyê axêverekî zimanê dayikê ve werin kontrolkirin.'),
 'ckb': dict(unit='گەنجینەی وشە: {topic}', unit_desc='{count} وشە و ڕستەی نموونە دەربارەی {topic_l}.',
  title='{topic} {n}', title1='{topic}', objective='ناسین، بیستن و نووسینی {count} وشەی {T} دەربارەی {topic_l}: {words}.',
  out1='واتای ئەم وشانە دەزانم.', out2='کاتێک دەیانبیستم، وشەکان دەناسمەوە.', out3='دەتوانم وشەکان بە {T} بنووسم.',
  review='لە وانەکانی پێشوو', rev1='وشە نوێیەکان بە دەنگی بەرز دووبارە بکەرەوە و بیانخەرە ناو کارتەکانی دووبارەکردنەوە.',
  intro='وشە نوێیەکان', p1='لەم وانەیەدا {count} وشە دەربارەی {topic_l} هەیە. گوێ لە هەر وشەیەک بگرە و بە دەنگی بەرز دووبارەی بکەرەوە.',
  words='وشەکان', sentences='ڕستەی نموونە', wordsent='وشەکان لە ڕستەدا', listening='گوێگرتن', rw='خوێندنەوە و نووسین', to_target='سۆرانی → {T}',
  to_source='{T} → سۆرانی', assessment='هەڵسەنگاندن', summary='کورتە', speaking='قسەکردن',
  speak_intro='وشەکان یەک بە یەک بە دەنگی بەرز بڵێ و دەنگی خۆت تۆمار بکە.',
  listen_p='گوێ بگرە. کام وشە؟', mc_p="'{g}' بە {T} کامەیە؟", meaning_p="'{w}' واتای چییە؟", type_p="بە {T} بنووسە: '{g}'",
  match_p='جووت بکە.', why_word="'{w}' = {g}", why_gloss="ئەمە واتای '{o}'ـە.", expl_word='{w} = {g}',
  sum1='وشە نوێیەکان: {words}', sum2='بەردەوام بە لە کارتەکانی دووبارەکردنەوەدا.',
  notes='وانەی وشە لە لیستی بابەتەکانەوە (scripts/vocab) دروستکراوە؛ واتا و ڕستەکان دەبێت قسەکەرێکی زگماک پێیاندا بچێتەوە.'),
 'ar': dict(unit='كنز الكلمات: {topic}', unit_desc='{count} كلمة وجمل أمثلة عن {topic_l}.',
  title='{topic} {n}', title1='{topic}', objective='التعرّف على {count} كلمة {T} عن {topic_l} وسماعها وكتابتها: {words}.',
  out1='أعرف معنى هذه الكلمات.', out2='أتعرّف على الكلمات عندما أسمعها.', out3='أستطيع كتابة الكلمات بـ{T}.',
  review='من الدروس السابقة', rev1='ردّد الكلمات الجديدة بصوت عالٍ وأضفها إلى بطاقات المراجعة.',
  intro='كلمات جديدة', p1='في هذا الدرس {count} كلمة عن {topic_l}. استمع إلى كلّ كلمة وردّدها بصوت عالٍ.',
  words='الكلمات', sentences='جمل أمثلة', wordsent='الكلمات في جمل', listening='الاستماع', rw='القراءة والكتابة', to_target='العربيّة ← {T}',
  to_source='{T} ← العربيّة', assessment='التقييم', summary='الخلاصة', speaking='التحدّث',
  speak_intro='قل الكلمات واحدة واحدة بصوت عالٍ وسجّل صوتك.',
  listen_p='استمع. أيّ كلمة؟', mc_p="ما «{g}» بـ{T}؟", meaning_p="ما معنى «{w}»؟", type_p="اكتب بـ{T}: «{g}»",
  match_p='صِل.', why_word="«{w}» = {g}", why_gloss="هذا معنى «{o}».", expl_word='{w} = {g}',
  sum1='الكلمات الجديدة: {words}', sum2='تابع التدرّب عليها في بطاقات المراجعة.',
  notes='درس مفردات مولَّد من قوائم الموضوعات (scripts/vocab)؛ يجب أن يراجع ناطق أصليّ المعاني والجمل.'),
 'fa': dict(unit='گنجینهٔ واژه: {topic}', unit_desc='{count} واژه و جملهٔ نمونه دربارهٔ {topic_l}.',
  title='{topic} {n}', title1='{topic}', objective='شناختن، شنیدن و نوشتن {count} واژهٔ {T} دربارهٔ {topic_l}: {words}.',
  out1='معنی این واژه‌ها را می‌دانم.', out2='وقتی واژه‌ها را می‌شنوم آن‌ها را می‌شناسم.', out3='می‌توانم واژه‌ها را به {T} بنویسم.',
  review='از درس‌های قبل', rev1='واژه‌های تازه را بلند تکرار کن و به کارت‌های مرور اضافه کن.',
  intro='واژه‌های تازه', p1='در این درس {count} واژه دربارهٔ {topic_l} هست. به هر واژه گوش کن و بلند تکرارش کن.',
  words='واژه‌ها', sentences='جمله‌های نمونه', wordsent='واژه‌ها در جمله', listening='شنیدن', rw='خواندن و نوشتن', to_target='فارسی ← {T}',
  to_source='{T} ← فارسی', assessment='ارزیابی', summary='خلاصه', speaking='صحبت کردن',
  speak_intro='واژه‌ها را یکی‌یکی بلند بگو و صدایت را ضبط کن.',
  listen_p='گوش کن. کدام واژه؟', mc_p="«{g}» به {T} کدام است؟", meaning_p="«{w}» یعنی چه؟", type_p="به {T} بنویس: «{g}»",
  match_p='جفت کن.', why_word="«{w}» = {g}", why_gloss="این معنی «{o}» است.", expl_word='{w} = {g}',
  sum1='واژه‌های تازه: {words}', sum2='تمرین را با کارت‌های مرور ادامه بده.',
  notes='درس واژه از فهرست‌های موضوعی (scripts/vocab) ساخته شده است؛ معنی‌ها و جمله‌ها باید به‌دست گویشور بومی بازبینی شوند.'),
}


LANGS_EX = ['tr', 'en', 'kmr', 'ckb', 'ar', 'fa']


def load_topics():
    topics = []
    for f in sorted(VOCAB.glob('*.tsv')):
        meta, rows, sents, mode, header = {}, [], [], 'meta', None
        for raw in f.read_text(encoding='utf-8').splitlines():
            line = raw.rstrip('\n')
            if not line.strip():
                continue
            if line.startswith('#sentences'):
                mode, header = 'sent', None
                continue
            if line.startswith('#') and mode == 'meta':
                k, _, v = line[1:].partition('\t')
                meta[k.strip()] = v.strip()
                continue
            cells = [c.strip() for c in line.split('\t')]
            if header is None:
                header = cells
                if mode == 'meta':
                    mode = 'rows'
                continue
            rec = dict(zip(header, cells))
            missing = [l for l in LANGS if not rec.get(l)]
            if missing:
                raise SystemExit(f'{f.name}: eksik dil {missing}: {line}')
            (rows if mode == 'rows' else sents).append(rec)
        meta['title'] = dict(kv.split('=', 1) for kv in meta['title'].split('|'))
        meta['title_l'] = dict(kv.split('=', 1) for kv in meta.get('title_lower', '').split('|') if '=' in kv)
        # İsteğe bağlı kural açıklamaları: <dosya>.rules — satır başına "hedef<TAB>öğrenci dili<TAB>paragraf"
        rules = {}
        rf = f.with_suffix('.rules')
        if rf.exists():
            for raw in rf.read_text(encoding='utf-8').splitlines():
                if raw.strip() and not raw.startswith('#'):
                    tg, sr, text = raw.split('\t', 2)
                    rules.setdefault((tg, sr), []).append(text.strip())
        # İsteğe bağlı kelime başına örnek cümle: <dosya>.ex — "tr kelime<TAB>tr<TAB>en<TAB>kmr<TAB>ckb<TAB>ar<TAB>fa";
        # <dosya>.ex2 aynı biçimde ikinci örnek (sık kelimeler için)
        keys = {r['tr'] for r in rows}
        for suffix, field in (('.ex', '_ex'), ('.ex2', '_ex2')):
            ex = {}
            ef = f.with_suffix(suffix)
            if ef.exists():
                for raw in ef.read_text(encoding='utf-8').splitlines():
                    if raw.strip() and not raw.startswith('#'):
                        cells = [c.strip() for c in raw.split('\t')]
                        if len(cells) != 7 or not all(cells):
                            raise SystemExit(f'{ef.name}: 7 sütun gerekli: {raw}')
                        ex[cells[0]] = dict(zip(LANGS_EX, cells[1:]))
                bad = [k for k in ex if k not in keys]
                if bad:
                    raise SystemExit(f'{ef.name}: listede olmayan kelime: {bad}')
            for r in rows:
                r[field] = ex.get(r['tr'])
        topics.append({'file': f.stem, 'id': meta['topic'], 'rules': rules, 'level': meta.get('level', 'A1'), 'icon': meta.get('icon', '📚'),
                       'title': meta['title'], 'title_l': meta['title_l'], 'rows': rows, 'sentences': sents})
    return topics


def slug(s):
    s = unicodedata.normalize('NFKD', s.lower()).encode('ascii', 'ignore').decode()
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-') or 'x'


SPELLING = {'colour': 'color', 'grey': 'gray', 'favourite': 'favorite', 'theatre': 'theater', 'centre': 'center'}


def words_of(s):
    return {SPELLING.get(w, w) for w in re.split(r'[\s,;()/]+', s.lower()) if len(w) > 1}


def compatible(entry, row, lang):
    """Var olan kayıt aynı kavram mı? Aynı yazım + İngilizce karşılıkta ortak kelime (İngilizce
    kayıtlar için Türkçe). Türkçe karşılık tek başına yetmez: «açık» hem «open» hem «light» olabilir."""
    ref = 'tr' if lang == 'en' else 'en'
    have = entry['senses'][0]['glosses'].get(ref) or []
    if not have:
        return False
    return bool(set().union(*[words_of(x) for x in have]) & words_of(row[ref]))


def bare(s):
    return re.sub(r'\s*\([^)]*\)', '', s).strip() or s


def build_lexicons(topics):
    lex = {l: json.loads((ROOT / f'content/lexicon/{l}.json').read_text(encoding='utf-8')) for l in LANGS}
    by_lemma = {l: {} for l in LANGS}
    for l in LANGS:
        for e in lex[l]['entries']:
            by_lemma[l].setdefault(e['lemma'], []).append(e)
    ids = {l: {e['id'] for e in lex[l]['entries']} for l in LANGS}
    resolved = {}  # (topic, row index, lang) -> entry
    for t in topics:
        for i, row in enumerate(t['rows']):
            for l in LANGS:
                # Ayraç içi yalnız anlamı ayırt eder ("ay (takvim)"); kelimenin kendisine girmez
                lemma = bare(row[l])
                entry = next((e for e in by_lemma[l].get(lemma, []) if compatible(e, row, l)), None)
                if entry is None:
                    base = f'{l}.v.{slug(row["en"])}'
                    eid, n = base, 2
                    while eid in ids[l]:
                        eid, n = f'{base}-{n}', n + 1
                    entry = {'id': eid, 'lemma': lemma, 'pos': row.get('pos') or 'noun',
                             'senses': [{'id': f'{eid}.1', 'glosses': {}}], 'tags': []}
                    if row.get('img'):
                        entry['image'] = row['img']
                    if l == 'fa' and row.get('fa_tl'):
                        entry['translit'] = row['fa_tl']
                    lex[l]['entries'].append(entry)
                    ids[l].add(eid)
                    by_lemma[l].setdefault(lemma, []).append(entry)
                g = entry['senses'][0]['glosses']
                for o in LANGS:
                    if o != l and not g.get(o):
                        g[o] = [row[o]]
                for tag in (t['id'], t['level'].lower()):
                    if tag not in entry.setdefault('tags', []):
                        entry['tags'].append(tag)
                if row.get('img') and not entry.get('image'):
                    entry['image'] = row['img']
                for x in (row.get('_ex'), row.get('_ex2')):
                    if x and not any(e.get('text') == x[l] for e in entry.setdefault('examples', [])):
                        entry['examples'].append({'text': x[l], 'translations': {o: x[o] for o in LANGS if o != l}})
                resolved[(t['id'], i, l)] = entry
    for l in LANGS:
        (ROOT / f'content/lexicon/{l}.json').write_text(json.dumps(lex[l], ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    return resolved


def courses():
    out = []
    for d in sorted((ROOT / 'content/courses').iterdir()):
        if (d / 'course.json').exists():
            c = json.loads((d / 'course.json').read_text(encoding='utf-8'))
            out.append((c['id'], c['source'], c['target']))
    return out


# Konu ünitesi ilgili ünitenin hemen ardından açılır (kursun sonunda kilitli kalmasın).
# Değer: o ünitenin son dersi ön koşul olur; ünite kursta yoksa seviyenin ilk dersi.
# Bağlandığı ünite önceki seviyedeyse bu konular yeni seviyenin EN BAŞINA konur: ör. 11'den milyona
# sayılar, A0'daki 1–10 sayılarının hemen arkasından gelsin (proje sahibinin isteği, 2026-11-04).
FIRST_IN_LEVEL = {'numbers'}

ANCHOR = {
    'numbers': 'a0.u2', 'family': 'a0.u3', 'colours': 'a0.u3', 'house': 'a0.u3', 'animals': 'a0.u3',
    'adjectives': 'a0.u3', 'food': 'a0.u4', 'fruitveg': 'a0.u4', 'time': 'a0.u5', 'countries': 'a0.u2',
    'smallwords': 'a0.u2', 'calendar': 'a1.u11', 'weather': 'a1.u5', 'jobs': 'a1.u6', 'body': 'a1.u4',
    'clothes': 'a1.u10', 'transport': 'a1.u7', 'city': 'a1.u3', 'hobbies': 'a1.u8', 'school': 'a1.u1',
    'verbs': 'a1.u1', 'feelings': 'a1.u1',
    'shopping': 'a1.u3', 'travel': 'a1.u12', 'health': 'a2.u6', 'nature': 'a1.u5', 'technology': 'a2.u1',
    'kitchen': 'a0.u4', 'work': 'a2.u2', 'chores': 'a1.u9', 'people': 'a0.u3', 'restaurant': 'a0.u4',
    'routine': 'a1.u1',
    'environment': 'b1.u11', 'media': 'b1.u17', 'society': 'b1.u7', 'education': 'b1.u15', 'money': 'b1.u28',
    'life': 'b1.u24', 'culture': 'b1.u25', 'opinions': 'b1.u4', 'lifestyle': 'b1.u9', 'crime': 'b1.u2',
    'science': 'b1.u15',
    'services': 'a2.u7', 'actions': 'a1.u8', 'materials': 'a1.u10', 'village': 'a1.u9', 'geography': 'a1.u12',
    'quantities': 'a1.u3', 'problems': 'b1.u8', 'housing': 'b1.u6', 'hospital': 'b1.u9', 'digital': 'b1.u10',
    'economy': 'b1.u28', 'abstract': 'b1.u4', 'communication': 'b1.u18', 'driving': 'b1.u23',
    'morefood': 'a0.u4', 'sports': 'a1.u8', 'body2': 'a1.u4', 'accessories': 'a1.u10', 'tools': 'a1.u9',
    'animals2': 'a0.u3', 'plants': 'a1.u5', 'character': 'b1.u24', 'emotions2': 'b1.u5', 'arts': 'b1.u27',
    'migration': 'b1.u7', 'timewords': 'b1.u13', 'adverbs': 'b1.u4', 'verbs2': 'b1.u4', 'adjectives2': 'b1.u4',
    'people2': 'a1.u6', 'home2': 'a1.u9', 'verbs3': 'a1.u8', 'senses': 'a1.u4', 'history': 'b1.u25',
    'abstract2': 'b1.u4', 'adjectives3': 'b1.u24', 'verbs4': 'b1.u18', 'phrases': 'a1.u1', 'shops': 'a1.u3',
    'fun': 'a1.u12', 'music': 'a1.u8', 'traditions': 'b1.u25', 'transport2': 'a1.u7', 'nature3': 'b1.u11',
    'business': 'b1.u28', 'food3': 'a0.u4', 'linkers': 'b1.u18', 'city2': 'a1.u3', 'relations': 'b1.u24',
}


def build_course(cid, src, tgt, topics, resolved):
    cdir = ROOT / 'content/courses' / cid
    course = json.loads((cdir / 'course.json').read_text(encoding='utf-8'))
    for f in (cdir / 'lessons').glob('*-vt-*.json'):
        f.unlink()
    for lvl in course['levels']:
        lvl['units'] = [u for u in lvl['units'] if '.vt-' not in u['id']]
        # Önceki üretimde asıl ünitelere katılmış konu dersleri de çıkarılır
        for u in lvl['units']:
            u['lessons'] = [x for x in u['lessons'] if '.vt-' not in x['id']]
    total = 0
    units = {u['id']: (lvl, u) for lvl in course['levels'] for u in lvl['units']}
    first_by_level = {}
    for lvl in course['levels']:
        avail = [x['id'] for u in lvl['units'] for x in u['lessons'] if x['status'] == 'available' and '.lida' not in u['id'] and '.sbc' not in u['id']]
        if avail:
            first_by_level[lvl['code']] = avail[0]
    after = {}  # bağlanan ünite kimliği -> o seviyede en son eklenen konu ünitesi (sıra korunur)
    groups = {}  # (seviye, bağ noktası) -> önceki seviyeye bağlı konuların toplandığı ünite
    for t in topics:
        level = next(l for l in course['levels'] if l['code'] == t['level'])
        anchor = f'{cid}.{ANCHOR.get(t["id"], "")}'
        alvl, au = units.get(anchor, (None, None))
        aless = [x['id'] for x in au['lessons'] if x['status'] == 'available'] if au else []
        prev = aless[-1] if aless else first_by_level.get(t['level'])
        items = [(resolved[(t['id'], i, tgt)], row) for i, row in enumerate(t['rows'])]
        chunks = [items[i:i + PER_LESSON] for i in range(0, len(items), PER_LESSON)]
        if len(chunks) > 1 and len(chunks[-1]) < MIN_LESSON:
            tail = chunks.pop()
            chunks[-1] = chunks[-1] + tail
        sents = t['sentences']
        per = max(1, -(-len(sents) // len(chunks))) if sents else 0
        uid = f'{cid}.{t["level"].lower()}.vt-{t["id"]}'
        lessons = []
        for n, chunk in enumerate(chunks, 1):
            lid = f'{uid}.l{n}'
            fname = f'{t["level"].lower()}-vt-{t["id"]}-l{n}.json'
            lesson = make_lesson(cid, src, tgt, t, lid, n, len(chunks), chunk, items, sents[(n - 1) * per:n * per], prev)
            (cdir / 'lessons' / fname).write_text(json.dumps(lesson, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
            lessons.append({'id': lid, 'status': 'available'})
            prev, total = lid, total + 1
        T = UI[src]
        topic = t['title'][src]
        # Duolingo tarzı büyük üniteler (proje sahibinin isteği, 2026-11-04): ünitelerin çoğu 2 dersten
        # oluşuyordu. Konu aynı seviyedeki asıl üniteye bağlıysa derslerini o ünitenin içine kat.
        if alvl is level and au is not None:
            au['lessons'].extend(lessons)
            continue
        # Önceki seviyedeki bir üniteye bağlı konular aynı bağ noktasında tek ünitede toplanır
        gkey = (t['level'], anchor)
        if t['id'] not in FIRST_IN_LEVEL and gkey in groups:
            g = groups[gkey]
            g['lessons'].extend(lessons)
            g['_topics'].append((topic, topic_lower(t, src)))
            g['_count'] += len(items)
            continue
        unit = {'id': uid, 'icon': t['icon'], 'title': {src: T['unit'].format(topic=topic)},
                'description': {src: T['unit_desc'].format(topic=topic, topic_l=topic_lower(t, src), count=len(items))},
                'lessons': lessons}
        if t['id'] not in FIRST_IN_LEVEL:
            unit.update({'_topics': [(topic, topic_lower(t, src))], '_count': len(items)})
            groups[gkey] = unit
        ids = [u['id'] for u in level['units']]
        key = (t['level'], '')
        if t['id'] in FIRST_IN_LEVEL:  # önceki seviyedeki konunun devamı: seviyenin en başına
            pos = 0
        else:  # bağlanan ünite başka seviyede: seviyenin ilk (asıl) ünitesinden sonra
            lead = sum(1 for i in ids if i.rsplit('.vt-', 1)[-1] in FIRST_IN_LEVEL and '.vt-' in i)
            pos = min(lead + 1, len(ids))
            if after.get(key) in ids:
                pos = ids.index(after[key]) + 1
        level['units'].insert(pos, unit)
        if t['id'] not in FIRST_IN_LEVEL:
            after[key] = uid
    # Toplanan ünitelerin başlığı: konu adları (en çok üç, sonra "…")
    T = UI[src]
    for g in groups.values():
        tps = g.pop('_topics')
        names = [n for n, _ in tps]
        lows = ', '.join(lw for _, lw in tps)
        count = g.pop('_count')
        label = ', '.join(names[:3]) + ('…' if len(names) > 3 else '')
        g['title'] = {src: T['unit'].format(topic=label)}
        g['description'] = {src: T['unit_desc'].format(topic=label, topic_l=lows, count=count)}
    # Hâlâ çok küçük kalan konu ünitelerini (3 dersten az) bir önceki üniteye kat (hikâye/Kurdîzan hariç)
    for lvl in course['levels']:
        kept = []
        for u in lvl['units']:
            small = '.vt-' in u['id'] and len(u['lessons']) < 3 and u['id'].rsplit('.vt-', 1)[-1] not in FIRST_IN_LEVEL
            prev_ok = kept and not any(k in kept[-1]['id'] for k in ('.lida', '.sbc', '.kz'))
            if small and prev_ok:
                kept[-1]['lessons'].extend(u['lessons'])
            else:
                kept.append(u)
        lvl['units'] = kept
    (cdir / 'course.json').write_text(json.dumps(course, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    return total


def topic_lower(t, src):
    if src in t['title_l']:
        return t['title_l'][src]
    s = t['title'][src]
    return s[:1].lower() + s[1:] if src in ('en', 'kmr') else s


def make_lesson(cid, src, tgt, t, lid, n, nlessons, chunk, all_items, sentences, prev):
    rnd = random.Random(lid)
    T = UI[src]
    tname = NAME[src][tgt]
    topic = t['title'][src]
    fmt = lambda k, **kw: T[k].format(T=tname, topic=topic, topic_l=topic_lower(t, src), **kw)
    tag = lid.replace(f'{cid}.', '').replace('.', '-')
    L = lambda s: {src: s}
    lemma = lambda it: it[0]['lemma']
    gl = lambda it: it[1][src]
    words = chunk[:]

    def others(it, k=2):
        cands = [o for o in all_items if lemma(o) != lemma(it) and gl(o).lower() != gl(it).lower()]
        same = [o for o in cands if o[0].get('pos') == it[0].get('pos')]
        pool = same if len(same) >= k else cands
        uniq, seen = [], set()
        for o in rnd.sample(pool, len(pool)):
            if lemma(o) in seen or gl(o).lower() in {gl(u).lower() for u in uniq}:
                continue
            seen.add(lemma(o)); uniq.append(o)
            if len(uniq) == k:
                break
        return uniq

    def opt(i, text, lang, why=None):
        o = {'id': 'abcd'[i], 'text': text, 'lang': lang}
        if why:
            o['why'] = L(why)
        return o

    def mc_word(eid, it, skill='vocabulary'):
        ds = others(it)
        return {'id': eid, 'type': 'multiple_choice', 'skill': skill, 'prompt': L(fmt('mc_p', g=gl(it))),
                'options': [opt(0, lemma(it), tgt)] + [opt(i + 1, lemma(d), tgt, fmt('why_word', w=lemma(d), g=gl(d))) for i, d in enumerate(ds)],
                'correct': 'a', 'explanation': L(fmt('expl_word', w=lemma(it), g=gl(it)))}

    def mc_gloss(eid, it):
        ds = others(it)
        return {'id': eid, 'type': 'multiple_choice', 'skill': 'vocabulary', 'stimulus': {'text': lemma(it), 'lang': tgt},
                'prompt': L(fmt('meaning_p', w=lemma(it))),
                'options': [opt(0, gl(it), src)] + [opt(i + 1, gl(d), src, fmt('why_gloss', o=lemma(d))) for i, d in enumerate(ds)],
                'correct': 'a', 'explanation': L(fmt('expl_word', w=lemma(it), g=gl(it)))}

    def listen(eid, it):
        ds = others(it)
        return {'id': eid, 'type': 'listen_choose', 'skill': 'listening', 'prompt': L(fmt('listen_p')), 'audio': {'text': lemma(it), 'lang': tgt},
                'options': [opt(0, lemma(it), tgt)] + [opt(i + 1, lemma(d), tgt, fmt('why_word', w=lemma(d), g=gl(d))) for i, d in enumerate(ds)],
                'correct': 'a', 'explanation': L(fmt('expl_word', w=lemma(it), g=gl(it)))}

    def typed(eid, it):
        kb = sorted({ch for ch in lemma(it).lower() if ch in KEYBOARD.get(tgt, '')})
        return {'id': eid, 'type': 'type_answer', 'skill': 'writing', 'mode': 'translate_to_target', 'lang': tgt,
                'prompt': L(fmt('type_p', g=gl(it))), 'stimulus': {'text': gl(it), 'lang': src},
                'answers': [lemma(it)], 'nearMisses': [], 'keyboard': kb, 'explanation': L(fmt('expl_word', w=lemma(it), g=gl(it)))}

    w = words[:]
    rnd.shuffle(w)
    match, seen_g, seen_l = [], set(), set()
    for it in w:
        if gl(it).lower() in seen_g or lemma(it) in seen_l:
            continue
        seen_g.add(gl(it).lower()); seen_l.add(lemma(it)); match.append(it)
        if len(match) == 5:
            break
    lemmas = ', '.join(lemma(it) for it in words)
    # Arap harfli dillerde yazma alıştırması yerine seçmeli soru (klavye)
    write_ex = typed(f'{tag}.type.0', w[4 % len(w)]) if tgt in ('tr', 'en', 'kmr') else mc_word(f'{tag}.write.0', w[4 % len(w)], 'writing')
    sections = [
        {'id': 'review', 'type': 'review', 'slot': 'review', 'title': L(fmt('review')), 'points': [L(fmt('rev1'))]},
        {'id': 'intro', 'type': 'explanation', 'slot': 'explanation', 'title': L(fmt('intro')), 'paragraphs': [L(fmt('p1', count=len(words)))] + [L(x) for x in t['rules'].get((tgt, src), [])]},
        {'id': 'words', 'type': 'vocabulary', 'slot': 'vocabulary', 'title': L(fmt('words')), 'words': [{'entryId': it[0]['id']} for it in words]},
    ]
    if sentences:
        sections.append({'id': 'sentences', 'type': 'sentences', 'slot': 'sentences', 'title': L(fmt('sentences')),
                         'sentences': [{'id': f'{tag}.s{i}', 'lang': tgt, 'segments': [{'text': s[tgt]}], 'translations': L(s[src])}
                                       for i, s in enumerate(sentences)]})
    wex = [(it, it[1][k]) for it in words for k in ('_ex', '_ex2') if it[1].get(k)]
    if wex:
        sections.append({'id': 'word-sentences', 'type': 'sentences', 'slot': 'sentences', 'title': L(fmt('wordsent')),
                         'sentences': [{'id': f'{tag}.w{i}', 'lang': tgt, 'segments': [{'text': x[tgt]}], 'translations': L(x[src])}
                                       for i, (it, x) in enumerate(wex)]})
    sections += [
        {'id': 'listening', 'type': 'exercises', 'slot': 'listening', 'title': L(fmt('listening')),
         'exercises': [listen(f'{tag}.listen.{i}', it) for i, it in enumerate(w[:3])]},
        {'id': 'rw', 'type': 'exercises', 'slot': 'reading_writing', 'title': L(fmt('rw')),
         'exercises': [mc_gloss(f'{tag}.read.{i}', it) for i, it in enumerate(w[3:5])] + [write_ex]},
        {'id': 'speaking', 'type': 'speaking', 'slot': 'speaking', 'title': L(fmt('speaking')), 'intro': L(fmt('speak_intro')),
         'prompts': [{'text': ', '.join(lemma(it) for it in words[i:i + 6]), 'lang': tgt, 'translation': L(', '.join(gl(it) for it in words[i:i + 6]))}
                     for i in range(0, len(words), 6)]},
        {'id': 'to-target', 'type': 'exercises', 'slot': 'translate_to_target', 'title': L(fmt('to_target')),
         'exercises': [mc_word(f'{tag}.tt.{i}', it, 'translation') for i, it in enumerate(w[5:8])]},
        {'id': 'to-source', 'type': 'exercises', 'slot': 'translate_to_source', 'title': L(fmt('to_source')),
         'exercises': [{'id': f'{tag}.ts.match', 'type': 'match_pairs', 'skill': 'vocabulary', 'prompt': L(fmt('match_p')),
                        'pairs': [{'left': {'text': lemma(it), 'lang': tgt}, 'right': {'text': gl(it), 'lang': src}} for it in match],
                        'explanation': L('; '.join(fmt('expl_word', w=lemma(it), g=gl(it)) for it in match))}]},
        {'id': 'assessment', 'type': 'exercises', 'slot': 'assessment', 'assessment': True, 'title': L(fmt('assessment')),
         'exercises': [mc_gloss(f'{tag}.a.g{i}', it) for i, it in enumerate(w[8:10])] + [mc_word(f'{tag}.a.w{i}', it) for i, it in enumerate(w[10:12] or w[:1])]},
        {'id': 'summary', 'type': 'summary', 'slot': 'summary', 'title': L(fmt('summary')),
         'points': [L(fmt('sum1', words=lemmas)), L(fmt('sum2'))]},
    ]
    title = fmt('title', n=n) if nlessons > 1 else fmt('title1')
    return {'kind': 'lesson', 'formatVersion': 1, 'id': lid, 'courseId': cid, 'version': 1, 'level': t['level'],
            'title': L(title), 'objective': L(fmt('objective', count=len(words), words=lemmas)),
            'outcomes': [L(fmt('out1')), L(fmt('out2')), L(fmt('out3'))],
            'estimatedMinutes': 15, 'difficulty': 2 if t['level'] in ('A0', 'A1') else 3, 'prerequisites': [prev] if prev else [],
            'targetLetters': [], 'targetWords': [it[0]['id'] for it in words], 'grammarTopics': [], 'sections': sections,
            'provenance': {'authors': ['Ziman içerik ekibi (yapay zekâ destekli taslak)'], 'license': 'cc-by-sa-4.0',
                           'reviewStatus': 'needs_native_review', 'reviewers': [], 'reviewNotes': fmt('notes')}}


MORE = {
    'tr': ('Daha fazla kelime: {topic}', 'Daha fazla örnek cümle: {topic}'),
    'en': ('More words: {topic}', 'More example sentences: {topic}'),
    'kmr': ('Bêtir peyv: {topic}', 'Bêtir hevokên mînak: {topic}'),
    'ckb': ('وشەی زیاتر: {topic}', 'ڕستەی نموونەی زیاتر: {topic}'),
    'ar': ('كلمات أكثر: {topic}', 'جمل أمثلة أكثر: {topic}'),
    'fa': ('واژه‌های بیشتر: {topic}', 'جمله‌های نمونهٔ بیشتر: {topic}'),
}
MORE_WORDS, MORE_SENTS, MAX_TOPICS, MORE_WORD_SENTS = 24, 3, 2, 6


def enrich_old_lessons(cid, src, tgt, topics, resolved):
    """Eski (elle yazılmış) tematik derslere ilgili konudan ek kelime ve örnek cümle ekler."""
    cdir = ROOT / 'content/courses' / cid
    course = json.loads((cdir / 'course.json').read_text(encoding='utf-8'))
    units = {u['id']: u for lvl in course['levels'] for u in lvl['units']}
    files = {}
    for f in (cdir / 'lessons').glob('*.json'):
        if '-vt-' in f.name:
            continue
        d = json.loads(f.read_text(encoding='utf-8'))
        if d.get('kind') == 'lesson':
            d['sections'] = [x for x in d['sections'] if not str(x.get('id', '')).startswith('more-')]
            files[d['id']] = (f, d)
    rank = {'A0': 0, 'A1': 1, 'A2': 2, 'B1': 3, 'B2': 4}
    used = {}  # ders kimliği -> eklenen konu sayısı (en çok MAX_TOPICS)
    for t in topics:
        u = units.get(f'{cid}.{ANCHOR.get(t["id"], "")}')
        cands = [files[x['id']] for x in u['lessons'] if x['id'] in files] if u else []
        if not cands:
            continue
        ids = [resolved[(t['id'], i, tgt)]['id'] for i in range(len(t['rows']))]
        def have(d):
            hs = set(d.get('targetWords', []))
            for sec in d['sections']:
                hs |= {w.get('entryId') for w in sec.get('words', [])}
            return hs
        # Üst seviye konular alt seviye derse girmez (A0 derslerine yalnız A1 konuları)
        cands = [c for c in cands if rank[t['level']] <= max(rank.get(c[1].get('level'), 1), 1)
                 and used.get(c[1]['id'], 0) < MAX_TOPICS]
        if not cands:
            continue
        f, d = max(cands, key=lambda c: (len(set(ids) & have(c[1])), -used.get(c[1]['id'], 0), cands.index(c)))
        used[d['id']] = used.get(d['id'], 0) + 1
        extra = [i for i in dict.fromkeys(ids) if i not in have(d)][:MORE_WORDS]
        if not extra:
            continue
        topic = t['title'][src]
        wt, st = (x.format(topic=topic) for x in MORE[src])
        new = [{'id': f'more-{t["id"]}', 'type': 'vocabulary', 'slot': 'vocabulary', 'title': {src: wt},
                'words': [{'entryId': i} for i in extra]}]
        exs = {resolved[(t['id'], i, tgt)]['id']: r['_ex'] for i, r in enumerate(t['rows']) if r.get('_ex')}
        sents = t['sentences'][:MORE_SENTS] + [exs[i] for i in extra if i in exs][:MORE_WORD_SENTS]
        if sents:
            new.append({'id': f'more-{t["id"]}-s', 'type': 'sentences', 'slot': 'sentences', 'title': {src: st},
                        'sentences': [{'id': f'{d["id"]}.more-{t["id"]}.s{i}', 'lang': tgt, 'segments': [{'text': x[tgt]}],
                                       'translations': {src: x[src]}} for i, x in enumerate(sents)]})
        secs = d['sections']
        pos = max((k for k, x in enumerate(secs) if x.get('type') in ('vocabulary', 'sentences')), default=None)
        if pos is None:
            pos = next((k for k, x in enumerate(secs) if x.get('type') == 'summary'), len(secs)) - 1
        d['sections'] = secs[:pos + 1] + new + secs[pos + 1:]
    n = 0
    for f, d in files.values():
        old = f.read_text(encoding='utf-8')
        out = json.dumps(d, ensure_ascii=False, indent=1) + '\n'
        if out != old and json.loads(old) != d:
            f.write_text(out, encoding='utf-8')
            n += 1
    return n


def main():
    topics = load_topics()
    resolved = build_lexicons(topics)
    total = enriched = 0
    for cid, src, tgt in courses():
        total += build_course(cid, src, tgt, topics, resolved)
        enriched += enrich_old_lessons(cid, src, tgt, topics, resolved)
    print(f'{enriched} eski derse ek kelime ve cümle eklendi')
    print(f'{len(topics)} konu, {sum(len(t["rows"]) for t in topics)} kavram, {total} ders')


if __name__ == '__main__':
    main()
