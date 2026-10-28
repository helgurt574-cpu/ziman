"""OPUS paralel derlemlerinden B2–C1 okuma dersleri üretir.

Kullanım:  python3 -I scripts/generate_parallel_lessons.py /yol/opus_klasörü
Derlemler (Moses biçimi, https://opus.nlpl.eu, 2026-10-27 indirildi):
  - Infopankki v1 (CC BY 4.0): Finlandiya'daki göçmenler için gündelik hayat metinleri — ar, en, fa, tr
  (Bianet Türkçe–Kurmancî haber derlemi denendi ve kullanılmadı: cümle eşleşmeleri çoğu zaman çeviri değil,
   içerik büyük ölçüde gözaltı/darbe haberleri.)
  - InterdialectCorpus (KurdishBLARK, CC BY-NC-SA 4.0, 2026-10-28 indirildi): Soranî–Kurmancî 12.326, İngilizce–Kurmancî 1.796,
    İngilizce–Soranî 649 haber cümlesi; siyaset/şiddet içerikli cümleler Kürtçe sözcük listesiyle elenir (KU_BLOCK).
  - TICO-19 v2020-10-28 (CC0): COVID-19 sağlık metinleri — ar, en, fa, ckb, kmr (Türkçe yok).
    Kurmancî çevirilerde yazım hataları sık olduğundan Kurmancî yalnız açıklama (kaynak) dili olarak kullanılır.
Her ders 8 cümle çifti: okuma, anlam seçme, (kısa cümlelerde) cümle kurma, eşleştirme, dinleme ve değerlendirme.
Seviye hedef cümlenin uzunluğuna göre. Yeniden çalıştırmak idempotenttir.
"""
import json, random, re, sys, unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DL = Path(sys.argv[1])
FILE_LANG = {'ku': 'kmr'}
CORPORA = {
 'ip': dict(name='Infopankki', url='https://www.infopankki.fi', license='cc-by-4.0', icon='🏠',
            files=['infopankki_ar-en/infopankki.ar-en', 'infopankki_en-fa/infopankki.en-fa', 'infopankki_en-tr/infopankki.en-tr',
                   'infopankki_ar-tr/infopankki.ar-tr', 'infopankki_fa-tr/infopankki.fa-tr'],
            levels=[('B2', 11, 18)],
            topic={'tr': 'Gündelik hayat', 'en': 'Everyday life', 'ar': 'الحياة اليومية', 'fa': 'زندگی روزمره', 'kmr': 'Jiyana rojane', 'ckb': 'ژیانی ڕۆژانە'}),
 'tc': dict(name='TICO-19', url='https://tico-19.github.io', license='cc0-1.0', icon='🩺',
            files=['tico-19_ar-en/tico-19.ar-en', 'tico-19_en-fa/tico-19.en-fa', 'tico-19_ckb-en/tico-19.ckb-en',
                   'tico-19_en-ku/tico-19.en-ku', 'tico-19_ckb-ku/tico-19.ckb-ku'],
            levels=[('C1', 10, 24)], no_target={'kmr'},
            topic={'tr': 'Sağlık', 'en': 'Health', 'ar': 'الصحة', 'fa': 'سلامت', 'kmr': 'Tendurustî', 'ckb': 'تەندروستی'}),
 'ic': dict(name='InterdialectCorpus (KurdishBLARK)', url='https://github.com/KurdishBLARK/InterdialectCorpus', license='cc-by-nc-sa-4.0', icon='📰',
            files=['interdialect_ckb-ku/interdialect.ckb-ku', 'interdialect_en-ku/interdialect.en-ku', 'interdialect_ckb-en/interdialect.ckb-en'],
            levels=[('B1', 6, 11), ('B2', 12, 20)],
            topic={'tr': 'Haber dili', 'en': 'News language', 'ar': 'لغة الأخبار', 'fa': 'زبان خبر', 'kmr': 'Zimanê nûçeyan', 'ckb': 'زمانی هەواڵ'}),
}
PER_LESSON, MAX_LESSONS = 8, 15
HAS_AUDIO = {'kmr', 'tr', 'en', 'fa', 'ar'}
# Öğrenme uygulamasına uygun olmayan şiddet/suç sözcükleri (İngilizce/Türkçe tarafında aranır)
BLOCK = re.compile(r'\b(kill\w*|murder\w*|dead|death\w*|die[sd]?|dying|gun\w*|shot|shoot\w*|bomb\w*|terror\w*|attack\w*|massacre\w*|tortur\w*|rap(e|ed|ing)|suicide|war|arm(ed|y)|soldier\w*|militan\w*|guerrilla\w*|PKK|ISIS|blood\w*|drug\w*|alcohol\w*|sex\w*|'
                   r'öldür\w*|ölü\w*|ölüm\w*|silah\w*|bomba\w*|terör\w*|saldırı\w*|katliam\w*|işkence\w*|tecavüz\w*|intihar\w*|savaş\w*|asker\w*|militan\w*|gerilla\w*|kan\b|kanlı|uyuşturucu\w*|alkol\w*|cinsel\w*|şehit\w*|çatışma\w*)\b', re.I)
# Kürtçe haber derleminde siyaset/şiddet içerikli cümleler öğrenme uygulamasına alınmaz (Kurmancî Latin + Soranî Arap harfli)
KU_BLOCK = re.compile(r'(gerîla|\bşer(r)?\b|\bşerê|PKK|PYD|YPG|YPJ|HDP|AKP|KCK|DAIŞ|DAEŞ|Daiş|IŞÎD|artêş|leşker|kuşt|\bmir(in|î|in)\b|şehîd|şehad|\bçek\b|çekdar|bomb|êrîş|zindan|girtîgeh|operasyon|qetlîam|teror|gulle|polîs|siyas|partî|hilbijartin|hikûmet|dewlet|serok|komkuj|tank|fûze|esker|'
                      r'گەریلا|شەڕ|کوشت|کوژرا|کوژران|شەهید|چەک|بۆمب|هێرش|زیندان|تیرۆر|سوپا|سەرباز|داعش|پارت|سیاس|هەڵبژاردن|حکوم|دەوڵەت|سەرۆک|پۆلیس|ئۆپەراسیۆن|کۆمەڵکوژ|گولـ|موشەک|تانک)', re.I)
JUNK = re.compile(r'https?://|www\.|@|\d{3,}|[<>{}\[\]|_#]')

NAMES = {
 'tr': {'kmr': 'Kurmancî', 'ckb': 'Soranî', 'tr': 'Türkçe', 'ar': 'Arapça', 'fa': 'Farsça', 'en': 'İngilizce'},
 'en': {'kmr': 'Kurmanji', 'ckb': 'Sorani', 'tr': 'Turkish', 'ar': 'Arabic', 'fa': 'Persian', 'en': 'English'},
 'kmr': {'kmr': 'kurmancî', 'ckb': 'soranî', 'tr': 'tirkî', 'ar': 'erebî', 'fa': 'farisî', 'en': 'îngilîzî'},
 'ckb': {'kmr': 'کورمانجی', 'ckb': 'سۆرانی', 'tr': 'تورکی', 'ar': 'عەرەبی', 'fa': 'فارسی', 'en': 'ئینگلیزی'},
 'ar': {'kmr': 'الكرمانجية', 'ckb': 'السورانية', 'tr': 'التركية', 'ar': 'العربية', 'fa': 'الفارسية', 'en': 'الإنجليزية'},
 'fa': {'kmr': 'کرمانجی', 'ckb': 'سورانی', 'tr': 'ترکی', 'ar': 'عربی', 'fa': 'فارسی', 'en': 'انگلیسی'},
}
UI = {
 'tr': dict(title='{topic} {lv} · {n}', unit='{topic} {lv}', unit_desc='{name}: gerçek metinlerden uzun {T} cümleler.',
  objective='{count} uzun {T} cümleyi okumak ve anlamak.', out1='Gerçek bir metinden alınmış uzun cümleleri anlarım.', out2='Cümlenin anlamını seçeneklerden ayırt ederim.',
  review='Önceki derslerden', rev1='Cümlelerde bildiğin kelimeleri ve kalıpları ara.', intro='Metin hakkında',
  p1='Bu cümleler {name} derleminden ({url}); insan çevirmenler hazırladı. Önce cümleleri oku ve dinle, sonra alıştırmalara geç.',
  sentences='Cümleler', listening='Dinleme', rw='Okuma', to_target='{S} → {T}', to_source='{T} → {S}', assessment='Değerlendirme', summary='Özet', speaking='Konuşma',
  speak_intro='Cümleleri sesli oku ve kendini kaydet.', listen_p='Dinle. Hangi cümle?', meaning_p='Bu cümle ne demek?', choose_p='{T} karşılığı hangisi?', build_p='Cümleyi kur.', match_p='Eşleştir.',
  why_other="Bu başka bir cümlenin anlamı: '{o}'", why_target="Bu cümlenin anlamı: '{g}'", sum1='Bu derste {count} uzun cümle okudun.', sum2='Zorlandığın cümleleri yeniden oku ve dinle.'),
 'en': dict(title='{topic} {lv} · {n}', unit='{topic} {lv}', unit_desc='{name}: longer {T} sentences from real texts.',
  objective='Read and understand {count} longer {T} sentences.', out1='I can understand long sentences taken from real texts.', out2='I can pick out the meaning of a sentence.',
  review='From earlier lessons', rev1='Look for words and patterns you know.', intro='About the text',
  p1='These sentences come from the {name} corpus ({url}), translated by human translators. Read and listen first, then do the exercises.',
  sentences='Sentences', listening='Listening', rw='Reading', to_target='{S} → {T}', to_source='{T} → {S}', assessment='Assessment', summary='Summary', speaking='Speaking',
  speak_intro='Read the sentences aloud and record yourself.', listen_p='Listen. Which sentence?', meaning_p='What does this sentence mean?', choose_p='Which is the {T} sentence?', build_p='Build the sentence.', match_p='Match.',
  why_other="That is the meaning of another sentence: '{o}'", why_target="That sentence means: '{g}'", sum1='You read {count} longer sentences.', sum2='Reread and listen to the ones you found hard.'),
 'kmr': dict(title='{topic} {lv} · {n}', unit='{topic} {lv}', unit_desc='{name}: hevokên dirêj ên {T} ji nivîsên rastîn.',
  objective='{count} hevokên dirêj ên {T} bixwîne û fêm bike.', out1='Ez hevokên dirêj ên ji nivîsên rastîn fêm dikim.', out2='Ez wateya hevokê ji vebijarkan dibînim.',
  review='Ji dersên berê', rev1='Di hevokan de li peyv û qalibên ku tu dizanî bigere.', intro='Derbarê nivîsê de',
  p1='Ev hevok ji korpusa {name} ne ({url}); wergêrên mirov amade kirine. Pêşî bixwîne û guhdarî bike, paşê here ser hînkirinan.',
  sentences='Hevok', listening='Guhdarî', rw='Xwendin', to_target='Ji {S} bo {T}', to_source='Ji {T} bo {S}', assessment='Nirxandin', summary='Kurte', speaking='Axaftin',
  speak_intro='Hevokan bi dengekî bilind bixwîne û xwe tomar bike.', listen_p='Guhdarî bike. Kîjan hevok?', meaning_p='Ev hevok çi tê wateyê?', choose_p='Bi {T} kîjan e?', build_p='Hevokê ava bike.', match_p='Li hev bîne.',
  why_other="Ev wateya hevokeke din e: '{o}'", why_target="Wateya vê hevokê: '{g}'", sum1='Te di vê dersê de {count} hevokên dirêj xwendin.', sum2='Hevokên zehmet dîsa bixwîne û guhdarî bike.'),
 'ckb': dict(title='{topic} {lv} · {n}', unit='{topic} {lv}', unit_desc='{name}: ڕستەی درێژی {T} لە دەقی ڕاستەقینەوە.',
  objective='خوێندنەوە و تێگەیشتن لە {count} ڕستەی درێژی {T}.', out1='لە ڕستە درێژەکانی دەقی ڕاستەقینە تێدەگەم.', out2='واتای ڕستە لە نێو هەڵبژاردەکاندا دەدۆزمەوە.',
  review='لە وانەکانی پێشوو', rev1='لە ڕستەکاندا بەدوای ئەو وشە و قاڵبانەدا بگەڕێ کە دەیانزانیت.', intro='دەربارەی دەقەکە',
  p1='ئەم ڕستانە لە کۆپەسی {name}ـەوەن ({url})؛ وەرگێڕی مرۆڤ ئامادەیان کردوون. سەرەتا بیانخوێنەوە و گوێیان لێ بگرە، پاشان بڕۆ سەر ڕاهێنانەکان.',
  sentences='ڕستەکان', listening='گوێگرتن', rw='خوێندنەوە', to_target='لە {S}ـەوە بۆ {T}', to_source='لە {T}ـەوە بۆ {S}', assessment='هەڵسەنگاندن', summary='کورتە', speaking='قسەکردن',
  speak_intro='ڕستەکان بە دەنگی بەرز بخوێنەوە و دەنگی خۆت تۆمار بکە.', listen_p='گوێ بگرە. کام ڕستە؟', meaning_p='واتای ئەم ڕستەیە چییە؟', choose_p='بە {T} کامەیە؟', build_p='ڕستەکە دروست بکە.', match_p='بیانگونجێنە.',
  why_other="ئەمە واتای ڕستەیەکی ترە: '{o}'", why_target="واتای ئەم ڕستەیە: '{g}'", sum1='لەم وانەیەدا {count} ڕستەی درێژت خوێندەوە.', sum2='ڕستە قورسەکان دووبارە بخوێنەوە و گوێیان لێ بگرە.'),
 'ar': dict(title='{topic} {lv} · {n}', unit='{topic} {lv}', unit_desc='{name}: جمل أطول باللغة {T} من نصوص حقيقية.',
  objective='قراءة {count} جمل طويلة باللغة {T} وفهمها.', out1='أفهم جملًا طويلة مأخوذة من نصوص حقيقية.', out2='أميّز معنى الجملة بين الخيارات.',
  review='من الدروس السابقة', rev1='ابحث عن الكلمات والتراكيب التي تعرفها.', intro='عن النص',
  p1='هذه الجمل من مدوّنة {name} ({url})، وقد ترجمها مترجمون بشريون. اقرأ واستمع أولًا، ثم انتقل إلى التمارين.',
  sentences='الجمل', listening='الاستماع', rw='القراءة', to_target='من {S} إلى {T}', to_source='من {T} إلى {S}', assessment='التقييم', summary='الملخص', speaking='المحادثة',
  speak_intro='اقرأ الجمل بصوت عالٍ وسجّل صوتك.', listen_p='استمع. أي جملة؟', meaning_p='ما معنى هذه الجملة؟', choose_p='أي جملة باللغة {T}؟', build_p='رتّب الجملة.', match_p='صِل.',
  why_other="هذا معنى جملة أخرى: '{o}'", why_target="معنى هذه الجملة: '{g}'", sum1='قرأت {count} جمل طويلة.', sum2='أعد قراءة الجمل الصعبة واستمع إليها.'),
 'fa': dict(title='{topic} {lv} · {n}', unit='{topic} {lv}', unit_desc='{name}: جمله‌های بلندتر به {T} از متن‌های واقعی.',
  objective='خواندن و فهمیدن {count} جملهٔ بلند به {T}.', out1='جمله‌های بلندِ برگرفته از متن‌های واقعی را می‌فهمم.', out2='معنی جمله را از میان گزینه‌ها تشخیص می‌دهم.',
  review='از درس‌های قبل', rev1='در جمله‌ها دنبال کلمه‌ها و الگوهایی بگرد که می‌دانی.', intro='دربارهٔ متن',
  p1='این جمله‌ها از پیکرهٔ {name} هستند ({url}) و مترجمان انسانی آن‌ها را ترجمه کرده‌اند. اول بخوان و گوش کن، بعد سراغ تمرین‌ها برو.',
  sentences='جمله‌ها', listening='شنیدن', rw='خواندن', to_target='از {S} به {T}', to_source='از {T} به {S}', assessment='ارزیابی', summary='خلاصه', speaking='گفتار',
  speak_intro='جمله‌ها را بلند بخوان و صدایت را ضبط کن.', listen_p='گوش کن. کدام جمله؟', meaning_p='معنی این جمله چیست؟', choose_p='کدام جمله به {T} است؟', build_p='جمله را بساز.', match_p='جفت کن.',
  why_other="این معنی جملهٔ دیگری است: '{o}'", why_target="معنی این جمله: '{g}'", sum1='در این درس {count} جملهٔ بلند خواندی.', sum2='جمله‌های سخت را دوباره بخوان و گوش کن.'),
}
NOTES = ('{name} derleminden (OPUS) otomatik üretildi; çeviriler insan çevirmenlerindir ama cümle hizalaması otomatiktir — '
         'nadiren eksik ya da kaymış eşleşmeler olabilir. Arayüz metinleri Ziman taslağıdır ve {S} için gözden geçirilmeli.')

def fix(lang, s):
    if lang in ('ckb', 'fa'): return s.replace('ي', 'ی').replace('ك', 'ک').replace('ى', 'ی')
    if lang == 'ar': return s.replace('ی', 'ي').replace('ک', 'ك')
    return s

def fix_ui(lang, v):
    if isinstance(v, dict): return {k: fix_ui(lang, x) for k, x in v.items()}
    return fix(lang, v) if lang in ('fa', 'ar') else v

UI = {k: fix_ui(k, v) for k, v in UI.items()}

def norm(lang, s):
    s = unicodedata.normalize('NFC', s.strip())
    return re.sub(r'\s+', ' ', fix(lang, s))

def load_pair(base):
    """Moses dosya çifti → {(dil1, dil2): [(metin1, metin2)]}"""
    stem = DL / base
    a, b_ = stem.name.split('.')[-1].split('-')
    la, lb = FILE_LANG.get(a, a), FILE_LANG.get(b_, b_)
    A = (stem.parent / f'{stem.name}.{a}').read_text(encoding='utf-8').splitlines()
    Bv = (stem.parent / f'{stem.name}.{b_}').read_text(encoding='utf-8').splitlines()
    assert len(A) == len(Bv), base
    return la, lb, [(norm(la, x), norm(lb, y)) for x, y in zip(A, Bv)]

LATIN = re.compile(r'[A-Za-z]')
ACRO = re.compile(r'\b[A-Z]{2,}\b')
DIGITS = re.compile(r'\d+')

def ok_pair(t, s, tgt, src):
    if not t or not s or JUNK.search(t) or JUNK.search(s): return False
    # Hizalama denetimi: kısaltmalar (HSL, KELA) ve sayılar iki tarafta aynı olmalı
    at, as_ = set(ACRO.findall(t)), set(ACRO.findall(s))
    if at != as_ and (LATIN.search(t) and LATIN.search(s) or (at and as_)): return False
    if set(DIGITS.findall(t)) != set(DIGITS.findall(s)): return False
    if any(BLOCK.search(x) for x, l in ((t, tgt), (s, src)) if l in ('en', 'tr')): return False
    if any(KU_BLOCK.search(x) for x, l in ((t, tgt), (s, src)) if l in ('kmr', 'ckb')): return False
    # Hizalama denetimi: uzunluk oranı makul olmalı; cümle sonu noktalaması
    r = len(t) / max(1, len(s))
    if r < 0.5 or r > 2.0: return False
    if not re.search(r'[.!?؟。]$', t) or not re.search(r'[.!?؟。]$', s): return False
    return True

def main():
    courses = {}
    for d in (ROOT / 'content/courses').iterdir():
        c = json.loads((d / 'course.json').read_text(encoding='utf-8'))
        courses[c['id']] = (c['source'], c['target'])
    data = {}
    for key, cfg in CORPORA.items():
        for base in cfg['files']:
            la, lb, pairs = load_pair(base)
            data[(key, la, lb)] = pairs
            data[(key, lb, la)] = [(y, x) for x, y in pairs]
    for cid, (src, tgt) in sorted(courses.items()):
        cdir = ROOT / 'content/courses' / cid
        course = json.loads((cdir / 'course.json').read_text(encoding='utf-8'))
        for f in (cdir / 'lessons').glob('*-op*-l*.json'): f.unlink()
        for lvl in course['levels']: lvl['units'] = [u for u in lvl['units'] if not re.search(r'\.op(ip|bn|tc|ic)\d*$', u['id'])]
        total = 0
        for key, cfg in CORPORA.items():
            pairs = data.get((key, tgt, src))  # (hedef, kaynak)
            if not pairs or tgt in cfg.get('no_target', ()): continue
            seen_t, seen_s, good = set(), set(), []
            for t, s in pairs:
                if t in seen_t or s in seen_s or not ok_pair(t, s, tgt, src): continue
                seen_t.add(t); seen_s.add(s); good.append((t, s))
            prev = last_lesson(course)
            for code, lo, hi in cfg['levels']:
                cand = [p for p in good if lo <= len(p[0].split()) <= hi]
                n = min(MAX_LESSONS, len(cand) // PER_LESSON)
                if n < 2: continue
                rnd = random.Random(f'{cid}-{key}-{code}')
                chosen = rnd.sample(cand, n * PER_LESSON)
                chosen.sort(key=lambda p: len(p[0]))
                level = next(l for l in course['levels'] if l['code'] == code)
                uid = f'{cid}.{code.lower()}.op{key}'
                lessons = []
                for i in range(n):
                    lid = f'{uid}.l{i + 1}'
                    group = chosen[i * PER_LESSON:(i + 1) * PER_LESSON]
                    lesson = make_lesson(cid, src, tgt, cfg, key, lid, code, i + 1, group, chosen, prev)
                    (cdir / 'lessons' / f'{code.lower()}-op{key}-l{i + 1}.json').write_text(json.dumps(lesson, ensure_ascii=False, indent=1), encoding='utf-8')
                    lessons.append({'id': lid, 'status': 'available'}); prev = lid; total += 1
                T = UI[src]
                level['units'].append({'id': uid, 'icon': cfg['icon'], 'title': {src: T['unit'].format(topic=cfg['topic'][src], lv=code)},
                                       'description': {src: T['unit_desc'].format(name=cfg['name'], T=NAMES[src][tgt])}, 'lessons': lessons})
                if level['status'] == 'planned': level['status'] = 'partial'
        for lvl in course['levels']:
            if not lvl['units'] and lvl['status'] != 'planned': lvl['status'] = 'planned'
        (cdir / 'course.json').write_text(json.dumps(course, ensure_ascii=False, indent=1), encoding='utf-8')
        if total: print(cid, total, 'derlem dersi')

def last_lesson(course):
    """Ön koşul: kursun B1 seviyesindeki son dersi (yoksa daha alt seviyelerden)."""
    for code in ('B1', 'A2', 'A1'):
        lvl = next((l for l in course['levels'] if l['code'] == code), None)
        ids = [x['id'] for u in (lvl['units'] if lvl else []) for x in u['lessons'] if x['status'] == 'available']
        if ids: return ids[-1]
    return None

def make_lesson(cid, src, tgt, cfg, key, lid, code, n, group, pool, prev):
    T = UI[src]
    rnd = random.Random(lid)
    tname = NAMES[src][tgt]
    fmt = lambda k, **kw: T[k].format(T=tname, S=NAMES[src][src], name=cfg['name'], url=cfg['url'], topic=cfg['topic'][src], **kw)
    L = lambda s: {src: s}
    tag = lid.replace(f'{cid}.', '').replace('.', '-')
    others = lambda p, k=2: rnd.sample([q for q in pool if q[0] != p[0] and q[1] != p[1]], k)
    def opt(i, text, lang, why=None):
        o = {'id': 'abcd'[i], 'text': text, 'lang': lang}
        if why: o['why'] = L(why)
        return o
    def shuffled(ex):
        opts = ex['options']; rnd.shuffle(opts)
        correct = next(i for i, o in enumerate(opts) if o['id'] == 'a')
        for i, o in enumerate(opts): o['id'] = 'abcd'[i]
        ex['correct'] = 'abcd'[correct]
        return ex
    def meaning(eid, p):
        return shuffled({'id': eid, 'type': 'multiple_choice', 'skill': 'reading', 'stimulus': {'text': p[0], 'lang': tgt}, 'prompt': L(fmt('meaning_p')),
                'options': [opt(0, p[1], src)] + [opt(i + 1, d[1], src, fmt('why_other', o=d[0])) for i, d in enumerate(others(p))],
                'correct': 'a', 'explanation': L(f'{p[0]} = {p[1]}')})
    def choose(eid, p):
        return shuffled({'id': eid, 'type': 'multiple_choice', 'skill': 'translation', 'stimulus': {'text': p[1], 'lang': src}, 'prompt': L(fmt('choose_p')),
                'options': [opt(0, p[0], tgt)] + [opt(i + 1, d[0], tgt, fmt('why_target', g=d[1])) for i, d in enumerate(others(p))],
                'correct': 'a', 'explanation': L(f'{p[1]} = {p[0]}')})
    def listen(eid, p):
        return shuffled({'id': eid, 'type': 'listen_choose', 'skill': 'listening', 'prompt': L(fmt('listen_p')), 'audio': {'text': p[0], 'lang': tgt},
                'options': [opt(0, p[0], tgt)] + [opt(i + 1, d[0], tgt, fmt('why_target', g=d[1])) for i, d in enumerate(others(p))],
                'correct': 'a', 'explanation': L(f'{p[0]} = {p[1]}')})
    def build(eid, p):
        words = p[0].split()
        extra = rnd.choice([w for q in pool for w in q[0].split() if w not in words] or ['…'])
        tiles = words + [extra]; rnd.shuffle(tiles)
        return {'id': eid, 'type': 'build', 'skill': 'writing', 'unit': 'words', 'lang': tgt, 'prompt': L(fmt('build_p')),
                'stimulus': {'text': p[1], 'lang': src}, 'tiles': tiles, 'answers': [words], 'explanation': L(f'{p[0]} = {p[1]}')}
    g = group
    shortest = sorted(g, key=lambda p: len(p[0].split()))
    sections = [
        {'id': 'review', 'type': 'review', 'slot': 'review', 'title': L(fmt('review')), 'points': [L(fmt('rev1'))]},
        {'id': 'intro', 'type': 'explanation', 'slot': 'explanation', 'title': L(fmt('intro')), 'paragraphs': [L(fmt('p1'))]},
        {'id': 'sentences', 'type': 'sentences', 'slot': 'sentences', 'title': L(fmt('sentences')),
         'sentences': [{'id': f'{tag}.s{i}', 'lang': tgt, 'segments': [{'text': p[0]}], 'translations': L(p[1])} for i, p in enumerate(g)]},
    ]
    if tgt in HAS_AUDIO:
        sections.append({'id': 'listening', 'type': 'exercises', 'slot': 'listening', 'title': L(fmt('listening')), 'exercises': [listen(f'{tag}.listen.0', g[0]), listen(f'{tag}.listen.1', g[1])]})
    rw = [meaning(f'{tag}.read.0', g[2])]
    rw.append(build(f'{tag}.build.0', shortest[0]) if len(shortest[0][0].split()) <= 12 else meaning(f'{tag}.read.1', g[3]))
    sections += [
        {'id': 'rw', 'type': 'exercises', 'slot': 'reading_writing', 'title': L(fmt('rw')), 'exercises': rw},
        {'id': 'speaking', 'type': 'speaking', 'slot': 'speaking', 'title': L(fmt('speaking')), 'intro': L(fmt('speak_intro')),
         'prompts': [{'text': p[0], 'lang': tgt, 'translation': L(p[1])} for p in shortest[:2]]},
        {'id': 'to-target', 'type': 'exercises', 'slot': 'translate_to_target', 'title': L(fmt('to_target')), 'exercises': [choose(f'{tag}.tt.0', g[4])]},
        {'id': 'to-source', 'type': 'exercises', 'slot': 'translate_to_source', 'title': L(fmt('to_source')), 'exercises': [meaning(f'{tag}.ts.0', g[5])]},
        {'id': 'assessment', 'type': 'exercises', 'slot': 'assessment', 'assessment': True, 'title': L(fmt('assessment')),
         'exercises': [meaning(f'{tag}.a.0', g[6]), choose(f'{tag}.a.1', g[7]), meaning(f'{tag}.a.2', g[1])]},
        {'id': 'summary', 'type': 'summary', 'slot': 'summary', 'title': L(fmt('summary')), 'points': [L(fmt('sum1', count=len(g))), L(fmt('sum2'))]},
    ]
    return {'kind': 'lesson', 'formatVersion': 1, 'id': lid, 'courseId': cid, 'version': 1, 'level': code,
            'title': L(fmt('title', lv=code, n=n)), 'objective': L(fmt('objective', count=len(g))),
            'outcomes': [L(fmt('out1')), L(fmt('out2'))],
            'estimatedMinutes': 15, 'difficulty': {'B2': 4, 'C1': 5}[code], 'prerequisites': [prev] if prev else [],
            'targetLetters': [], 'targetWords': [], 'grammarTopics': [], 'sections': sections,
            'provenance': {'authors': [f"{cfg['name']} çevirmenleri", 'OPUS (opus.nlpl.eu)', 'Ziman (otomatik)'], 'source': cfg['url'],
                           'license': cfg['license'], 'reviewStatus': 'needs_native_review', 'reviewers': [],
                           'reviewNotes': NOTES.format(name=cfg['name'], S=NAMES['tr'][src])}}

if __name__ == '__main__':
    main()
