"""Çok dilli resimli hikâyelerden okuma dersleri üretir: LIDA Stories (lidastories.net, CC BY 4.0 / CC BY-NC-SA 4.0)
ve Storybooks Canada (storybookscanada.ca, African Storybook kökenli; CC BY / CC BY-NC).

Kullanım:  python3 -I scripts/generate_story_lessons.py /yol/stories.json /yol/ses_klasörü [lida|sbc]
Storybooks Canada için stories.json, scripts/import_storybooks.py ile global-asp/sbc-source deposundan üretilir.
stories.json: dil → hikâye no → {title, credits, license, pages: [{n, text, en, audio}]}
(LIDA hikâye sayfalarından ayrıştırılmış). Ses klasörü: <dil>/<no>/<NN>.mp3 (LIDA'nın sayfa sesleri).

30 hikâye altı dilde (kmr, ckb, tr, ar, fa, en) aynı sayfa düzeniyle yayımlanmıştır: her ders bir hikâye,
hedef dildeki sayfalar + öğrencinin dilindeki karşılıkları + anadili konuşurunun sayfa kaydı.
Sesler content/audio/<dil>.lida.json içinde "recorded" olarak listelenir ve public/audio/lida/ altına kopyalanır.
Yeniden çalıştırmak idempotenttir.
"""
import json, random, re, shutil, sys, unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
STORIES = json.loads(Path(sys.argv[1]).read_text(encoding='utf-8'))
AUDIO = Path(sys.argv[2])
KIND = sys.argv[3] if len(sys.argv) > 3 else 'lida'
CFG = {
 'lida': dict(name='LIDA Stories', url='https://lidastories.net/uk/stories/{lang}/{sid}/', home='https://lidastories.net', voice='lida-stories', icon='📖'),
 'sbc': dict(name='Storybooks Canada', url='https://storybookscanada.ca/stories/{lang}/{sid}/', home='https://storybookscanada.ca', voice='global-asp', icon='🧒'),
}[KIND]
# Yapay sesi bulunan diller (generate-audio); Soranî yapay sesi yalnız önceden üretilmiş metinler için vardır
SYNTH = {'kmr', 'tr', 'en', 'fa'}
LANGS = ['kmr', 'ckb', 'tr', 'ar', 'fa', 'en']
LEVEL = {'Level 1': 'A1', 'Level 2': 'A2', 'Level 3': 'B1', 'Level 4': 'B1', 'Level 5': 'B2'}
DIFF = {'A1': 2, 'A2': 3, 'B1': 4, 'B2': 5}
LIC = {'https://creativecommons.org/licenses/by/4.0/': 'cc-by-4.0', 'https://creativecommons.org/licenses/by-nc-sa/4.0/': 'cc-by-nc-sa-4.0',
       'https://creativecommons.org/licenses/by/3.0/': 'cc-by-3.0', 'https://creativecommons.org/licenses/by-nc/3.0/': 'cc-by-nc-3.0'}
LIC_ORDER = ['cc-by-nc-sa-4.0', 'cc-by-nc-3.0', 'cc-by-4.0', 'cc-by-3.0']  # en kısıtlayıcıdan başlayarak
LIC_NAME = {'cc-by-4.0': 'CC BY 4.0', 'cc-by-nc-sa-4.0': 'CC BY-NC-SA 4.0', 'cc-by-3.0': 'CC BY 3.0', 'cc-by-nc-3.0': 'CC BY-NC 3.0'}
NAMES = {
 'tr': {'kmr': 'Kurmancî', 'ckb': 'Soranî', 'tr': 'Türkçe', 'ar': 'Arapça', 'fa': 'Farsça', 'en': 'İngilizce'},
 'en': {'kmr': 'Kurmanji', 'ckb': 'Sorani', 'tr': 'Turkish', 'ar': 'Arabic', 'fa': 'Persian', 'en': 'English'},
 'kmr': {'kmr': 'kurmancî', 'ckb': 'soranî', 'tr': 'tirkî', 'ar': 'erebî', 'fa': 'farisî', 'en': 'îngilîzî'},
 'ckb': {'kmr': 'کورمانجی', 'ckb': 'سۆرانی', 'tr': 'تورکی', 'ar': 'عەرەبی', 'fa': 'فارسی', 'en': 'ئینگلیزی'},
 'ar': {'kmr': 'الكرمانجية', 'ckb': 'السورانية', 'tr': 'التركية', 'ar': 'العربية', 'fa': 'الفارسية', 'en': 'الإنجليزية'},
 'fa': {'kmr': 'کرمانجی', 'ckb': 'سورانی', 'tr': 'ترکی', 'ar': 'عربی', 'fa': 'فارسی', 'en': 'انگلیسی'},
}
UI = {
 'tr': dict(unit_sbc='Resimli hikâyeler {lv}', unit_desc_sbc='Storybooks Canada / African Storybook: kısa, resimli hikâyeler.', p1_sbc='Bu hikâye Storybooks Canada projesinden (storybookscanada.ca); aslı African Storybook\'tan. Önce her sayfayı oku ve varsa sesini dinle, sonra alıştırmalara geç.',
  unit='Hikâyeler {lv}', unit_desc='LIDA Stories: anadili konuşurlarının seslendirdiği kısa hikâyeler.',
  title='Hikâye: {t}', objective='“{t}” hikâyesini {T} dinleyip okumak ve anlamak.', out1='Kısa bir {T} hikâyeyi dinleyip anlarım.', out2='Hikâyedeki cümleleri anlamlarıyla eşleştiririm.',
  review='Önceki derslerden', rev1='Hikâyede bildiğin kelimeleri ara.', intro='Hikâye hakkında',
  p1='Bu hikâye LIDA Stories projesinden (lidastories.net). Sesler yapay değil: hikâyeyi anadili konuşuru okudu. Önce her sayfayı dinle ve oku, sonra alıştırmalara geç.',
  p2='Yazan: {w} · Resimleyen: {i} · {T} çeviri: {tt} · Seslendiren: {r} · Lisans: {lic}',
  sentences='Hikâye', listening='Dinleme', rw='Okuma', to_target='{S} → {T}', to_source='{T} → {S}', assessment='Değerlendirme', summary='Özet', speaking='Konuşma',
  speak_intro='Sayfaları dinle, sonra sesli oku ve kendini kaydet.', listen_p='Dinle. Hangi sayfa?', meaning_p='Bu ne demek?', choose_p='{T} karşılığı hangisi?', build_p='Cümleyi kur.', match_p='Eşleştir.',
  why_other="Bu başka bir sayfanın anlamı: '{o}'", why_target="Bu sayfanın anlamı: '{g}'", sum1='“{t}” hikâyesini {n} sayfa boyunca okudun ve dinledin.', sum2='Hikâyeyi bir kez de çeviriye bakmadan dinle.'),
 'en': dict(unit_sbc='Picture stories {lv}', unit_desc_sbc='Storybooks Canada / African Storybook: short illustrated stories.', p1_sbc='This story comes from Storybooks Canada (storybookscanada.ca), originally from the African Storybook. Read each page first and listen where audio is available, then do the exercises.',
  unit='Stories {lv}', unit_desc='LIDA Stories: short stories read by native speakers.',
  title='Story: {t}', objective='Listen to, read and understand the {T} story “{t}”.', out1='I can follow a short {T} story by ear and on the page.', out2='I can match the story’s sentences with their meaning.',
  review='From earlier lessons', rev1='Look for words you already know in the story.', intro='About the story',
  p1='This story comes from LIDA Stories (lidastories.net). The audio is not synthetic: a native speaker read the story. Listen to and read each page first, then do the exercises.',
  p2='Written by: {w} · Illustrated by: {i} · {T} translation: {tt} · Read by: {r} · Licence: {lic}',
  sentences='Story', listening='Listening', rw='Reading', to_target='{S} → {T}', to_source='{T} → {S}', assessment='Assessment', summary='Summary', speaking='Speaking',
  speak_intro='Listen to the pages, then read them aloud and record yourself.', listen_p='Listen. Which page is it?', meaning_p='What does this mean?', choose_p='Which is the {T} version?', build_p='Build the sentence.', match_p='Match.',
  why_other="That is the meaning of another page: '{o}'", why_target="That page means: '{g}'", sum1='You read and listened to “{t}”, {n} pages.', sum2='Listen to the story once more without looking at the translation.'),
 'kmr': dict(unit='Çîrok {lv}', unit_desc='LIDA Stories: çîrokên kurt ku axêverên zikmakî xwendine.',
  title='Çîrok: {t}', objective='Guhdarîkirin, xwendin û fêmkirina çîroka {T} “{t}”.', out1='Ez çîrokeke kurt a {T} bi guh û bi xwendinê fêm dikim.', out2='Ez hevokên çîrokê bi wateya wan re li hev tînim.',
  review='Ji dersên berê', rev1='Di çîrokê de li peyvên ku tu dizanî bigere.', intro='Derbarê çîrokê de',
  p1='Ev çîrok ji projeya LIDA Stories e (lidastories.net). Deng ne çêkirî ye: axêverekî zikmakî çîrok xwendiye. Pêşî guhdarî bike û her rûpelî bixwîne, paşê here ser hînkirinan.',
  p2='Nivîskar: {w} · Wêne: {i} · Wergera {T}: {tt} · Xwendin: {r} · Lîsans: {lic}',
  sentences='Çîrok', listening='Guhdarî', rw='Xwendin', to_target='Ji {S} bo {T}', to_source='Ji {T} bo {S}', assessment='Nirxandin', summary='Kurte', speaking='Axaftin',
  speak_intro='Guhdarî li rûpelan bike, paşê wan bi dengekî bilind bixwîne û xwe tomar bike.', listen_p='Guhdarî bike. Kîjan rûpel e?', meaning_p='Ev çi tê wateyê?', choose_p='Bi {T} kîjan e?', build_p='Hevokê ava bike.', match_p='Li hev bîne.',
  why_other="Ev wateya rûpeleke din e: '{o}'", why_target="Wateya vê rûpelê: '{g}'", sum1='Te çîroka “{t}” ({n} rûpel) xwend û guhdarî kir.', sum2='Carekê din bêyî ku li wergerê binêrî guhdarî li çîrokê bike.'),
 'ckb': dict(unit_sbc='چیرۆکی وێنەدار {lv}', unit_desc_sbc='Storybooks Canada / African Storybook: چیرۆکی کورتی وێنەدار.', p1_sbc='ئەم چیرۆکە لە پرۆژەی Storybooks Canada ـەوەیە (storybookscanada.ca)، بنەڕەتەکەی لە African Storybook ـەوەیە. سەرەتا هەر لاپەڕەیەک بخوێنەوە و ئەگەر دەنگ هەبوو گوێی لێ بگرە، پاشان بڕۆ سەر ڕاهێنانەکان.',
  unit='چیرۆک {lv}', unit_desc='LIDA Stories: چیرۆکی کورت کە ئاخێوەرانی زمانی دایک خوێندوویانەتەوە.',
  title='چیرۆک: {t}', objective='گوێگرتن، خوێندنەوە و تێگەیشتن لە چیرۆکی {T} «{t}».', out1='لە چیرۆکێکی کورتی {T} بە گوێگرتن و خوێندنەوە تێدەگەم.', out2='ڕستەکانی چیرۆکەکە لەگەڵ واتاکانیان دەگونجێنم.',
  review='لە وانەکانی پێشوو', rev1='لە چیرۆکەکەدا بەدوای ئەو وشانەدا بگەڕێ کە دەیانزانیت.', intro='دەربارەی چیرۆکەکە',
  p1='ئەم چیرۆکە لە پرۆژەی LIDA Stories ـەوەیە (lidastories.net). دەنگەکە دەستکرد نییە: ئاخێوەرێکی زمانی دایک چیرۆکەکەی خوێندۆتەوە. سەرەتا گوێ لە هەر لاپەڕەیەک بگرە و بیخوێنەوە، پاشان بڕۆ سەر ڕاهێنانەکان.',
  p2='نووسەر: {w} · وێنەکێش: {i} · وەرگێڕانی {T}: {tt} · خوێنەر: {r} · مۆڵەت: {lic}',
  sentences='چیرۆک', listening='گوێگرتن', rw='خوێندنەوە', to_target='لە {S}ـەوە بۆ {T}', to_source='لە {T}ـەوە بۆ {S}', assessment='هەڵسەنگاندن', summary='کورتە', speaking='قسەکردن',
  speak_intro='گوێ لە لاپەڕەکان بگرە، پاشان بە دەنگی بەرز بیانخوێنەوە و دەنگی خۆت تۆمار بکە.', listen_p='گوێ بگرە. کام لاپەڕەیە؟', meaning_p='ئەمە واتای چییە؟', choose_p='بە {T} کامەیە؟', build_p='ڕستەکە دروست بکە.', match_p='بیانگونجێنە.',
  why_other="ئەمە واتای لاپەڕەیەکی ترە: '{o}'", why_target="واتای ئەم لاپەڕەیە: '{g}'", sum1='چیرۆکی «{t}» ({n} لاپەڕە)ت خوێندەوە و گوێت لێ گرت.', sum2='جارێکی تر بێ سەیرکردنی وەرگێڕانەکە گوێ لە چیرۆکەکە بگرە.'),
 'ar': dict(unit_sbc='قصص مصوّرة {lv}', unit_desc_sbc='Storybooks Canada / African Storybook: قصص قصيرة مصوّرة.', p1_sbc='هذه القصة من مشروع Storybooks Canada (storybookscanada.ca)، وأصلها من African Storybook. اقرأ كل صفحة أولًا واستمع إليها إن توفّر الصوت، ثم انتقل إلى التمارين.',
  unit='قصص {lv}', unit_desc='LIDA Stories: قصص قصيرة يقرؤها متحدثون أصليون.',
  title='قصة: {t}', objective='الاستماع إلى القصة «{t}» باللغة {T} وقراءتها وفهمها.', out1='أفهم قصة قصيرة باللغة {T} سماعًا وقراءةً.', out2='أطابق جمل القصة مع معانيها.',
  review='من الدروس السابقة', rev1='ابحث في القصة عن كلمات تعرفها.', intro='عن القصة',
  p1='هذه القصة من مشروع LIDA Stories (lidastories.net). الصوت ليس اصطناعيًا: قرأ القصةَ متحدثٌ أصلي. استمع إلى كل صفحة واقرأها أولًا، ثم انتقل إلى التمارين.',
  p2='تأليف: {w} · رسوم: {i} · الترجمة إلى {T}: {tt} · قراءة: {r} · الترخيص: {lic}',
  sentences='القصة', listening='الاستماع', rw='القراءة', to_target='من {S} إلى {T}', to_source='من {T} إلى {S}', assessment='التقييم', summary='الملخص', speaking='المحادثة',
  speak_intro='استمع إلى الصفحات، ثم اقرأها بصوت عالٍ وسجّل صوتك.', listen_p='استمع. أي صفحة هذه؟', meaning_p='ما معنى هذا؟', choose_p='أيّها باللغة {T}؟', build_p='رتّب الجملة.', match_p='صِل.',
  why_other="هذا معنى صفحة أخرى: '{o}'", why_target="معنى هذه الصفحة: '{g}'", sum1='قرأت قصة «{t}» واستمعت إليها ({n} صفحات).', sum2='استمع إلى القصة مرة أخرى دون النظر إلى الترجمة.'),
 'fa': dict(unit_sbc='داستان‌های مصور {lv}', unit_desc_sbc='Storybooks Canada / African Storybook: داستان‌های کوتاه مصور.', p1_sbc='این داستان از پروژهٔ Storybooks Canada است (storybookscanada.ca) و اصل آن از African Storybook است. اول هر صفحه را بخوان و اگر صدا هست گوش کن، بعد سراغ تمرین‌ها برو.',
  unit='داستان‌ها {lv}', unit_desc='LIDA Stories: داستان‌های کوتاه با صدای گویشوران بومی.',
  title='داستان: {t}', objective='گوش دادن، خواندن و فهمیدن داستان «{t}» به {T}.', out1='یک داستان کوتاه به {T} را با شنیدن و خواندن می‌فهمم.', out2='جمله‌های داستان را با معنی‌شان جفت می‌کنم.',
  review='از درس‌های قبل', rev1='در داستان دنبال کلمه‌هایی بگرد که می‌دانی.', intro='دربارهٔ داستان',
  p1='این داستان از پروژهٔ LIDA Stories است (lidastories.net). صدا مصنوعی نیست: یک گویشور بومی داستان را خوانده است. اول به هر صفحه گوش کن و آن را بخوان، بعد سراغ تمرین‌ها برو.',
  p2='نویسنده: {w} · تصویرگر: {i} · ترجمهٔ {T}: {tt} · راوی: {r} · مجوز: {lic}',
  sentences='داستان', listening='شنیدن', rw='خواندن', to_target='از {S} به {T}', to_source='از {T} به {S}', assessment='ارزیابی', summary='خلاصه', speaking='گفتار',
  speak_intro='به صفحه‌ها گوش کن، بعد آن‌ها را بلند بخوان و صدایت را ضبط کن.', listen_p='گوش کن. کدام صفحه است؟', meaning_p='معنی این چیست؟', choose_p='کدام به {T} است؟', build_p='جمله را بساز.', match_p='جفت کن.',
  why_other="این معنی صفحهٔ دیگری است: '{o}'", why_target="معنی این صفحه: '{g}'", sum1='داستان «{t}» را ({n} صفحه) خواندی و شنیدی.', sum2='یک بار دیگر بدون نگاه به ترجمه به داستان گوش کن.'),
}
NOTES = {
 'needs': '{N} metinleri ve kayıtları yayımcıdan olduğu gibi alındı; sayfalar diller arasında sayfa numarasına göre eşleştirildi. '
          'Arayüz metinleri (başlık, yönerge) Ziman taslağıdır ve {S} için gözden geçirilmeli.',
}
NOTES['lida-fa'] = ' Farsça metinler LIDA\'da konuşma diliyle (Tahran ağzı, ör. "منه" = "من است") yazılmıştır; yazı dilinden farklı biçimler olabilir.'
NOTES['sbc-fa'] = ' Farsça metinler tam harekelidir (ör. مَردِ خِیلی قَد بُلَند); harekeler yayımcının, doğrulanmalı.'
NOTES['sbc-ar'] = ' Arapça sayfa sesleri Global ASP gönüllü kayıtlarıdır (global-asp/gasp-audio); kayıt harekesiz metinden yapıldığından harekeli metinle i‘rab sonlarında küçük farklar olabilir.'
NOTES['audio-ar'] = NOTES['sbc-ar']
COURSES = {}
for d in (ROOT / 'content/courses').iterdir():
    c = json.loads((d / 'course.json').read_text(encoding='utf-8'))
    COURSES[c['id']] = (c['source'], c['target'])

def norm(lang, s):
    s = unicodedata.normalize('NFC', s.strip())
    if lang in ('ckb', 'fa'): s = s.replace('ي', 'ی').replace('ك', 'ک').replace('ى', 'ی')
    if lang == 'ar': s = s.replace('ی', 'ي').replace('ک', 'ك')
    return re.sub(r'\s+', ' ', s)

def fix_ui(lang, v):
    if isinstance(v, dict): return {k: fix_ui(lang, x) for k, x in v.items()}
    if lang == 'fa': return v.replace('ي', 'ی').replace('ك', 'ک')
    if lang == 'ar': return v.replace('ی', 'ي').replace('ک', 'ك')
    return v

UI = {k: fix_ui(k, v) for k, v in UI.items()}

def page_text(lang, story, n):
    """Bir dildeki sayfa metni; İngilizce, her sayfanın yanındaki çeviriden de alınabilir."""
    for p in story['pages']:
        if p['n'] == n: return norm(lang, p['text'])
    return None

def license_of(*stories):
    ids = {LIC.get(s['license'], 'cc-by-nc-sa-4.0') for s in stories}
    return next(l for l in LIC_ORDER if l in ids)

# --- Sesler ---------------------------------------------------------------
RECORDED = {}  # dil → kaydı olan metinler

def write_audio():
    for lang in LANGS:
        out_dir = ROOT / 'public/audio' / KIND / lang
        man_file = ROOT / 'content/audio' / f'{lang}.{KIND}.json'
        if out_dir.exists(): shutil.rmtree(out_dir)
        assets, seen, narrators, lics = [], set(), set(), set()
        for sid, st in sorted(STORIES.get(lang, {}).items()):
            reader = st['credits'].get('Read by', '').strip()
            for p in st['pages']:
                src = Path(p['audio_file']) if p.get('audio_file') else AUDIO / lang / sid / f"{p['n']}.mp3"
                text = norm(lang, p['text'])
                if not src.exists() or not text or text in seen: continue
                seen.add(text); lics.add(LIC.get(st['license'], 'cc-by-nc-sa-4.0'))
                out_dir.mkdir(parents=True, exist_ok=True)
                shutil.copyfile(src, out_dir / f"{sid}-{p['n']}.mp3")
                a = {'id': f'{lang}.{KIND}.{sid}.{p["n"]}', 'text': text, 'file': f'{KIND}/{lang}/{sid}-{p["n"]}.mp3', 'origin': 'recorded', 'voice': CFG['voice']}
                if reader: a['speaker'] = reader; narrators.add(reader)
                assets.append(a)
        RECORDED[lang] = seen
        if not assets:
            man_file.unlink(missing_ok=True); continue
        lic = next(l for l in LIC_ORDER if l in lics)
        who = ' — seslendirenler: ' + ', '.join(sorted(narrators)) if narrators else ' — gönüllü anadili konuşurları (Global Storybooks)'
        man = {'kind': 'audio', 'formatVersion': 1, 'language': lang, 'assets': assets,
               'provenance': {'authors': [f"{CFG['name']} ({CFG['home']}){who}"],
                              'source': CFG['home'], 'license': lic, 'reviewStatus': 'draft', 'reviewers': [],
                              'reviewNotes': f"Anadili konuşuru kayıtları ({CFG['name']}). Hikâyelerin lisansı farklı olabilir; "
                                             f"en kısıtlayıcı olanı ({LIC_NAME[lic]}) tüm dosyalar için geçerli sayıldı. Ticari olmayan kullanım."
                                             + (NOTES.get(f'audio-{lang}', '') if KIND == 'sbc' else '')}}
        man_file.write_text(json.dumps(man, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
        print(lang, len(assets), 'kayıt')

def has_audio(lang, text):
    return lang in SYNTH or text in RECORDED.get(lang, set())

# --- Dersler --------------------------------------------------------------
def make_lesson(cid, src, tgt, lid, code, sid, pages, prev):
    T, nm = UI[src], NAMES[src]
    st_t, st_s = STORIES[tgt][sid], STORIES[src][sid]
    title = norm(tgt, st_t['title'])
    title_s = norm(src, st_s['title'])
    fmt = lambda k, **kw: T[k].format(T=nm[tgt], S=nm[src], **kw)
    L = lambda s: {src: s}
    rnd = random.Random(lid)
    tag = lid.replace(f'{cid}.', '').replace('.', '-')
    # pages: [(n, hedef metin, kaynak metin)]
    short = sorted(pages, key=lambda p: len(p[1]))
    others = lambda p, k=2: rnd.sample([q for q in pages if q[0] != p[0] and q[1] != p[1] and q[2] != p[2]], k)
    def opt(i, text, lang, why=None):
        o = {'id': 'abcd'[i], 'text': text, 'lang': lang}
        if why: o['why'] = L(why)
        return o
    def shuffled(ex):
        opts = ex['options']; rnd.shuffle(opts)
        ids = 'abcd'
        correct = next(i for i, o in enumerate(opts) if o['id'] == 'a')
        for i, o in enumerate(opts): o['id'] = ids[i]
        ex['correct'] = ids[correct]
        return ex
    def meaning(eid, p):
        return shuffled({'id': eid, 'type': 'multiple_choice', 'skill': 'reading', 'stimulus': {'text': p[1], 'lang': tgt}, 'prompt': L(fmt('meaning_p')),
                'options': [opt(0, p[2], src)] + [opt(i + 1, d[2], src, fmt('why_other', o=d[1])) for i, d in enumerate(others(p))],
                'correct': 'a', 'explanation': L(f'{p[1]} = {p[2]}')})
    def choose(eid, p):
        return shuffled({'id': eid, 'type': 'multiple_choice', 'skill': 'translation', 'stimulus': {'text': p[2], 'lang': src}, 'prompt': L(fmt('choose_p')),
                'options': [opt(0, p[1], tgt)] + [opt(i + 1, d[1], tgt, fmt('why_target', g=d[2])) for i, d in enumerate(others(p))],
                'correct': 'a', 'explanation': L(f'{p[2]} = {p[1]}')})
    def listen(eid, p):
        return shuffled({'id': eid, 'type': 'listen_choose', 'skill': 'listening', 'prompt': L(fmt('listen_p')), 'audio': {'text': p[1], 'lang': tgt},
                'options': [opt(0, p[1], tgt)] + [opt(i + 1, d[1], tgt, fmt('why_target', g=d[2])) for i, d in enumerate(others(p))],
                'correct': 'a', 'explanation': L(f'{p[1]} = {p[2]}')})
    def build(eid, p):
        words = p[1].split()
        extra = rnd.choice([w for q in pages for w in q[1].split() if w not in words] or ['…'])
        tiles = words + [extra]; rnd.shuffle(tiles)
        return {'id': eid, 'type': 'build', 'skill': 'writing', 'unit': 'words', 'lang': tgt, 'prompt': L(fmt('build_p')),
                'stimulus': {'text': p[2], 'lang': src}, 'tiles': tiles, 'answers': [words], 'explanation': L(f'{p[1]} = {p[2]}')}
    # Alıştırmalar için kısa sayfalar öncelikli; sırayla farklı sayfalar kullanılır
    used = set()
    def take(cands=None):
        cands = cands if cands is not None else short
        p = next((q for q in cands if q[0] not in used), None) or next((q for q in short if q[0] not in used), None) or rnd.choice(short)
        used.add(p[0]); return p
    nxt = take
    buildable = [p for p in short if 2 <= len(p[1].split()) <= 9]
    cr = st_t['credits']
    lic = license_of(st_t, st_s)
    lic_name = LIC_NAME[lic]
    k = lambda key: f'{key}_sbc' if KIND == 'sbc' else key
    sections = [
        {'id': 'review', 'type': 'review', 'slot': 'review', 'title': L(fmt('review')), 'points': [L(fmt('rev1'))]},
        {'id': 'intro', 'type': 'explanation', 'slot': 'explanation', 'title': L(fmt('intro')),
         'paragraphs': [L(fmt(k('p1'))), L(fmt('p2', w=cr.get('Written by', '—'), i=cr.get('Illustrated by', '—'), tt=cr.get('Translated by', '—'), r=cr.get('Read by', '—'), lic=lic_name))]},
        {'id': 'story', 'type': 'sentences', 'slot': 'sentences', 'title': L(f"{fmt('sentences')}: {title}"),
         'sentences': [{'id': f'{tag}.p{p[0]}', 'lang': tgt, 'segments': [{'text': p[1]}], 'translations': L(p[2])} for p in pages]},
    ]
    listen_pages = [p for p in short if len(p[1]) <= 220 and has_audio(tgt, p[1])][:2]
    used.update(p[0] for p in listen_pages)
    if len(listen_pages) == 2:
        sections.append({'id': 'listening', 'type': 'exercises', 'slot': 'listening', 'title': L(fmt('listening')),
                         'exercises': [listen(f'{tag}.listen.{i}', p) for i, p in enumerate(listen_pages)]})
    rw = [meaning(f'{tag}.read.0', nxt())]
    if [p for p in buildable if p[0] not in used]: rw.append(build(f'{tag}.build.0', take(buildable)))
    else: rw.append(meaning(f'{tag}.read.1', nxt()))
    sections.append({'id': 'rw', 'type': 'exercises', 'slot': 'reading_writing', 'title': L(fmt('rw')), 'exercises': rw})
    sections.append({'id': 'speaking', 'type': 'speaking', 'slot': 'speaking', 'title': L(fmt('speaking')), 'intro': L(fmt('speak_intro')),
                     'prompts': [{'text': p[1], 'lang': tgt, 'translation': L(p[2])} for p in short[:2]]})
    tt = [choose(f'{tag}.tt.0', nxt())]
    if [p for p in buildable if p[0] not in used]: tt.append(build(f'{tag}.build.1', take(buildable)))
    sections.append({'id': 'to-target', 'type': 'exercises', 'slot': 'translate_to_target', 'title': L(fmt('to_target')), 'exercises': tt})
    match = [p for p in short if len(p[1]) <= 60 and len(p[2]) <= 70]
    uniq = []
    for p in match:
        if all(p[1] != m[1] and p[2] != m[2] for m in uniq): uniq.append(p)
    uniq = uniq[:4]
    sections.append({'id': 'to-source', 'type': 'exercises', 'slot': 'translate_to_source', 'title': L(fmt('to_source')),
                     'exercises': [{'id': f'{tag}.ts.match', 'type': 'match_pairs', 'skill': 'reading', 'prompt': L(fmt('match_p')),
                                    'pairs': [{'left': {'text': p[1], 'lang': tgt}, 'right': {'text': p[2], 'lang': src}} for p in uniq],
                                    'explanation': L(' · '.join(f'{p[1]} = {p[2]}' for p in uniq))}] if len(uniq) >= 3 else [meaning(f'{tag}.ts.0', nxt())]})
    def last_check(eid):
        audible = [q for q in short if q[0] not in used and has_audio(tgt, q[1])]
        return listen(eid, take(audible)) if audible else meaning(eid, nxt())
    sections.append({'id': 'assessment', 'type': 'exercises', 'slot': 'assessment', 'assessment': True, 'title': L(fmt('assessment')),
                     'exercises': [meaning(f'{tag}.a.0', nxt()), choose(f'{tag}.a.1', nxt()), last_check(f'{tag}.a.2')]})
    sections.append({'id': 'summary', 'type': 'summary', 'slot': 'summary', 'title': L(fmt('summary')), 'points': [L(fmt('sum1', t=title, n=len(pages))), L(fmt('sum2'))]})
    authors = [f"{CFG['name']} — {key}: {v}" for key, v in st_t['credits'].items() if key in ('Written by', 'Illustrated by', 'Translated by', 'Read by')]
    if st_s['credits'].get('Translated by') and src != 'en':
        authors.append(f"{CFG['name']} — {NAMES['en'][src]} translation: {st_s['credits']['Translated by']}")
    authors.append('Ziman (otomatik ders düzeni)')
    return {'kind': 'lesson', 'formatVersion': 1, 'id': lid, 'courseId': cid, 'version': 1, 'level': code,
            'title': L(fmt('title', t=f'{title} ({title_s})' if title != title_s else title)), 'objective': L(fmt('objective', t=title)),
            'outcomes': [L(fmt('out1')), L(fmt('out2'))],
            'estimatedMinutes': max(8, len(pages) + 6), 'difficulty': DIFF[code], 'prerequisites': [prev] if prev else [],
            'targetLetters': [], 'targetWords': [], 'grammarTopics': [], 'sections': sections,
            'provenance': {'authors': authors, 'source': CFG['url'].format(lang=tgt, sid=sid),
                           'license': lic, 'reviewStatus': 'needs_native_review', 'reviewers': [],
                           'reviewNotes': NOTES['needs'].format(N=CFG['name'], S=NAMES['tr'][src]) + ''.join(NOTES.get(f'{KIND}-{l}', '') for l in sorted({src, tgt}))}}

def build_course(cid, src, tgt):
    cdir = ROOT / 'content/courses' / cid
    course = json.loads((cdir / 'course.json').read_text(encoding='utf-8'))
    for f in (cdir / 'lessons').glob(f'*-{KIND}-*.json'): f.unlink()
    for lvl in course['levels']: lvl['units'] = [u for u in lvl['units'] if not u['id'].endswith(f'.{KIND}')]
    a1 = next(l for l in course['levels'] if l['code'] == 'A1')
    manual = [x['id'] for u in a1['units'] if not re.search(r'\.(kz|ls|tb|lida|sbc)', u['id']) for x in u['lessons'] if x['status'] == 'available']
    prev = manual[-1] if manual else None
    by_level = {}
    for sid in sorted(set(STORIES.get(tgt, {})) & set(STORIES.get(src, {}))):
        st_t, st_s = STORIES[tgt][sid], STORIES[src][sid]
        code = LEVEL.get(st_t['credits'].get('Level', ''))
        if not code: continue
        pages = []
        for p in st_t['pages']:
            t = norm(tgt, p['text'])
            s = norm('en', p['en']) if src == 'en' else page_text(src, st_s, p['n'])
            if t and s: pages.append((p['n'], t, s))
        # Sayfa sayıları tutmuyorsa eşleştirme güvenilmez: hikâye atlanır
        if len(pages) < 5 or len(pages) != len(st_t['pages']) or len(st_s['pages']) != len(st_t['pages']):
            print('  atlandı', cid, sid, len(st_t['pages']), len(st_s['pages'])); continue
        # Aynı metni tekrar eden sayfalar (ör. baştaki ve sondaki "Teşekkürler!") bir kez gösterilir
        uniq, seen_t, seen_s = [], set(), set()
        for p in pages:
            if p[1] in seen_t or p[2] in seen_s: continue
            seen_t.add(p[1]); seen_s.add(p[2]); uniq.append(p)
        pages = uniq
        by_level.setdefault(code, []).append((sid, pages))
    total = 0
    for code in ('A1', 'A2', 'B1', 'B2'):
        items = by_level.get(code, [])
        if not items: continue
        level = next(l for l in course['levels'] if l['code'] == code)
        uid = f'{cid}.{code.lower()}.{KIND}'
        lessons = []
        for sid, pages in items:
            lid = f'{uid}.s{sid}'
            lesson = make_lesson(cid, src, tgt, lid, code, sid, pages, prev)
            (cdir / 'lessons' / f'{code.lower()}-{KIND}-{sid}.json').write_text(json.dumps(lesson, ensure_ascii=False, indent=1), encoding='utf-8')
            lessons.append({'id': lid, 'status': 'available'}); prev = lid; total += 1
        kk = (lambda key: f'{key}_sbc') if KIND == 'sbc' else (lambda key: key)
        level['units'].append({'id': uid, 'icon': CFG['icon'], 'title': {src: UI[src][kk('unit')].format(lv=code)},
                               'description': {src: UI[src][kk('unit_desc')]}, 'lessons': lessons})
        if level['status'] == 'planned': level['status'] = 'partial'
    (cdir / 'course.json').write_text(json.dumps(course, ensure_ascii=False, indent=1), encoding='utf-8')
    print(cid, total, 'hikâye dersi')

if __name__ == '__main__':
    write_audio()
    for cid, (src, tgt) in sorted(COURSES.items()):
        if src in LANGS and tgt in LANGS: build_course(cid, src, tgt)
