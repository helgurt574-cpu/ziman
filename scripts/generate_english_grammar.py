"""İngilizce hedefli beş kursa (tr-en, kmr-en, ckb-en, ar-en, fa-en) ek dilbilgisi dersleri yazar.

Kullanım:  python3 -I scripts/generate_english_grammar.py
Her ders tek bir tanımdan (aşağıdaki LESSONS) beş kursa, öğrencinin kendi dilinde açıklamalarla üretilir.
Üniteler: A1 'g2' (there is/are; a/an/the ve çoğul; in/on/at), A1 'g3' (me/my/his; Present Continuous;
this/that), A2 'g3' (Present Perfect; some/any, much/many; phrasal verbs), B1 'g4' (edilgen; used to; -ing / to). Kelimeler sözlükte varsa yeniden kullanılır (eksik çevirileri tamamlanır), yoksa
'en.gr.<kelime>' olarak eklenir. Yeniden çalıştırmak idempotenttir. Hepsi needs_native_review.
"""
import json, random, re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRCS = ['tr', 'kmr', 'ckb', 'ar', 'fa']


def L(tr, kmr, ckb, ar, fa):
    return {'tr': tr, 'kmr': kmr, 'ckb': ckb, 'ar': ar, 'fa': fa}


T = {
    'tr': dict(review='Önceki derslerden', words='Kelimeler', sentences='Örnekler', listening='Dinleme', listen='Dinle. Hangi cümle?',
               rw='Okuma ve yazma', quote='"{}"', build='"{}" cümlesini kur.', speaking='Konuşma', to_target='Türkçeden İngilizceye',
               type='İngilizce yaz: "{}"', to_source='İngilizceden Türkçeye', match='Eşleştir.', assessment='Değerlendirme',
               tf='Doğru mu, yanlış mı?', summary='Özet', name='Türkçe'),
    'kmr': dict(review='Ji dersên berê', words='Peyv', sentences='Mînak', listening='Guhdarî', listen='Guhdarî bike. Kîjan hevok?',
                rw='Xwendin û nivîsandin', quote="'{}'", build="Hevokê ava bike: '{}'", speaking='Axaftin', to_target='Ji kurmancî bo îngilîzî',
                type="Bi îngilîzî binivîse: '{}'", to_source='Ji îngilîzî bo kurmancî', match='Li hev bîne.', assessment='Nirxandin',
                tf='Rast e an şaş e?', summary='Kurte', name='Kurmancî'),
    'ckb': dict(review='لە وانەکانی پێشوو', words='وشەکان', sentences='نموونەکان', listening='گوێگرتن', listen='گوێ بگرە. کام ڕستەیە؟',
                rw='خوێندنەوە و نووسین', quote='«{}»', build='ڕستەی «{}» دروست بکە.', speaking='قسەکردن', to_target='لە سۆرانییەوە بۆ ئینگلیزی',
                type='بە ئینگلیزی بنووسە: «{}»', to_source='لە ئینگلیزییەوە بۆ سۆرانی', match='بیانگونجێنە.', assessment='هەڵسەنگاندن',
                tf='ڕاستە یان هەڵە؟', summary='کورتە', name='Soranî'),
    'ar': dict(review='من الدروس السابقة', words='الكلمات', sentences='أمثلة', listening='الاستماع', listen='استمع. أيّ جملة؟',
               rw='القراءة والكتابة', quote='«{}»', build='كوّن جملة «{}»', speaking='المحادثة', to_target='من العربية إلى الإنجليزية',
               type='اكتب بالإنجليزية: «{}»', to_source='من الإنجليزية إلى العربية', match='طابِق.', assessment='التقييم',
               tf='صح أم خطأ؟', summary='الخلاصة', name='Arapça'),
    'fa': dict(review='از درس‌های پیش', words='واژه‌ها', sentences='نمونه‌ها', listening='شنیدن', listen='گوش کن. کدام جمله؟',
               rw='خواندن و نوشتن', quote='«{}»', build='جملهٔ «{}» را بساز.', speaking='گفتار', to_target='از فارسی به انگلیسی',
               type='به انگلیسی بنویس: «{}»', to_source='از انگلیسی به فارسی', match='جور کن.', assessment='ارزیابی',
               tf='درست یا نادرست؟', summary='خلاصه', name='Farsça'),
}

UNITS = {
    'a1.g2': dict(level='A1', after='a1.g1', icon='🧩',
                  title=L('Dilbilgisi: there is, a/an/the, in/on/at', 'Rêziman: there is, a/an/the, in/on/at',
                          'ڕێزمان: there is، a/an/the، in/on/at', 'القواعد: there is، a/an/the، in/on/at',
                          'دستور زبان: there is، a/an/the، in/on/at'),
                  title_en='Grammar: there is, articles, in/on/at',
                  description=L('var/yok, tanımlıklar ve çoğul, yer ve zaman edatları', 'heye/tune, a/an/the û pirjimar, daçekên cih û demê',
                                'هەیە/نییە، a/an/the و کۆ، ئامرازەکانی شوێن و کات', 'يوجد/لا يوجد، أدوات التعريف والجمع، حروف المكان والزمان',
                                'هست/نیست، حرف تعریف و جمع، حرف‌های اضافهٔ مکان و زمان')),
    'a2.g3': dict(level='A2', after='a2.g2', icon='🔧',
                  title=L('Dilbilgisi: Present Perfect, some/any, phrasal verbs', 'Rêziman: Present Perfect, some/any, phrasal verbs',
                          'ڕێزمان: Present Perfect، some/any، phrasal verbs', 'القواعد: Present Perfect، some/any، phrasal verbs',
                          'دستور زبان: Present Perfect، some/any، phrasal verbs'),
                  title_en='Grammar: Present Perfect, some/any, phrasal verbs',
                  description=L('Hiç … yaptın mı?, some/any, much/many, get up, turn off', 'Te qet … kiriye?, some/any, much/many, get up, turn off',
                                'هەرگیز … کردووە؟، some/any، much/many، get up، turn off', 'هل … من قبل؟، some/any، much/many، get up، turn off',
                                'تا حالا … کرده‌ای؟، some/any، much/many، get up، turn off')),
}

# Kelimeler: (lemma, pos, resim, çeviriler). Sözlükte aynı lemma varsa o kayıt kullanılır.
WORDS = {
    'there': ('adverb', '👉', L(['orada', 'there is: var'], ['li wir', 'there is: heye'], ['لەوێ', 'there is: هەیە'], ['هناك', 'there is: يوجد'], ['آنجا', 'there is: هست'])),
    'table': ('noun', '🪑', None), 'garden': ('noun', '🌷', None), 'bank': ('noun', '🏦', None),
    'man': ('noun', '👨', None), 'woman': ('noun', '👩', None), 'child': ('noun', '🧒', None), 'apple': ('noun', '🍎', None),
    'egg': ('noun', '🥚', L(['yumurta'], ['hêk'], ['هێلکە'], ['بَيْضَة'], ['تخم‌مرغ'])),
    'hour': ('noun', '⏳', None),
    'in': ('preposition', '📦', L(['içinde', '-de'], ['di … de'], ['لە … دا'], ['في'], ['در'])),
    'on': ('preposition', '🔝', None),
    'at': ('preposition', '📍', L(['-de (bir noktada)', 'saat …-de'], ['li', 'saet … de'], ['لە', 'لە کاتژمێر …'], ['في، عند'], ['در، سرِ'])),
    'key': ('noun', '🔑', None), 'bag': ('noun', '👜', None),
    'ever': ('adverb', '❓', L(['hiç (soruda)', 'şimdiye kadar'], ['qet (di pirsê de)'], ['هیچ کات (لە پرسیاردا)'], ['من قبل (في السؤال)'], ['تا حالا (در پرسش)'])),
    'never': ('adverb', '🚫', None),
    'since': ('preposition', '📅', L(['-den beri'], ['ji … ve'], ['لە … ەوە'], ['منذ'], ['از … (تا حالا)'])),
    'some': ('adjective', '🤏', None),
    'any': ('adjective', '❔', L(['hiç', 'herhangi'], ['qet', 'hîç'], ['هیچ'], ['أيّ'], ['هیچ'])),
    'much': ('adjective', '💧', L(['çok (sayılamayan)'], ['gelek (ji bo tiştên nayên jimartin)'], ['زۆر (بۆ ئەوەی ناژمێردرێت)'], ['كثير (لغير المعدود)'], ['زیاد (برای ناشمردنی)'])),
    'many': ('adjective', '🔢', L(['çok (sayılan)'], ['gelek (ji bo tiştên tên jimartin)'], ['زۆر (بۆ ئەوەی دەژمێردرێت)'], ['كثير (للمعدود)'], ['زیاد (برای شمردنی)'])),
    'get up': ('verb', '⏰', L(['kalkmak (yataktan)'], ['rabûn (ji xewê)'], ['هەستان (لە خەو)'], ['ينهض (من النوم)'], ['بلند شدن (از خواب)'])),
    'turn on': ('verb', '💡', L(['açmak (ışık, TV)'], ['vêxistin (ronahî, TV)'], ['هەڵکردن (گڵۆپ، تەلەفزیۆن)'], ['يُشغِّل (الضوء، التلفاز)'], ['روشن کردن (چراغ، تلویزیون)'])),
    'turn off': ('verb', '🌙', L(['kapatmak (ışık, TV)'], ['vemirandin (ronahî, TV)'], ['کوژاندنەوە (گڵۆپ، تەلەفزیۆن)'], ['يُطفئ (الضوء، التلفاز)'], ['خاموش کردن (چراغ، تلویزیون)'])),
    'look for': ('verb', '🔍', L(['aramak'], ['lê gerîn'], ['گەڕان بە دوای … دا'], ['يبحث عن'], ['دنبال … گشتن'])),
    'put on': ('verb', '🧥', None),
}

REVIEW_NOTE = ('İngilizce dilbilgisi ek dersi (2026-12-03, yapay zekâ destekli taslak), {name} açıklamalarla. Açıklamalar ve '
               'çeviriler bir anadili öğretmenince, İngilizce örnekler bir İngilizce öğretmenince gözden geçirilmeli.')

LESSONS = [
 # ───────────────────────── A1 · there is / there are
 dict(unit='a1.g2', n=1, prereq='a1.g1.l3', minutes=20, difficulty=2,
  title=L('There is, there are: var ve yok', 'There is, there are: heye û tune', 'There is، there are: هەیە و نییە',
          'There is، there are: يوجد ولا يوجد', 'There is، there are: هست و نیست'),
  objective=L('Bir şeyin bir yerde var ya da yok olduğunu söylerim: There is a cat in the garden.',
              'Dibêjim ku tiştek li cihekî heye an tune: There is a cat in the garden.',
              'دەڵێم شتێک لە شوێنێکدا هەیە یان نییە: There is a cat in the garden.',
              'أقول إن شيئًا موجود أو غير موجود في مكان: There is a cat in the garden.',
              'می‌گویم چیزی جایی هست یا نیست: There is a cat in the garden.'),
  outcomes=[L('Tekilde there is, çoğulda there are derim.', 'Ji bo yekjimarê there is, ji bo pirjimarê there are dibêjim.',
              'بۆ تاک there is و بۆ کۆ there are دەڵێم.', 'أقول there is للمفرد وthere are للجمع.', 'برای مفرد there is و برای جمع there are می‌گویم.'),
            L('Is there…? diye sorarım.', 'Bi Is there…? dipirsim.', 'بە Is there…? پرسیار دەکەم.', 'أسأل بـ Is there…?', 'با Is there…? می‌پرسم.')],
  review=[L('be: I am, it is, they are.', 'be: I am, it is, they are.', 'be: I am، it is، they are.', 'be: I am، it is، they are.', 'be: I am، it is، they are.')],
  intro_title=L('Var ve yok', 'Heye û tune', 'هەیە و نییە', 'يوجد ولا يوجد', 'هست و نیست'),
  paragraphs=[
   L('Türkçedeki "var" ve "yok" için İngilizcede there is / there are kullanılır. Tekil için there is (kısaca there\'s), çoğul için there are: There is a cat. There are two cats.',
     'Ji bo "heye" û "tune" di îngilîzî de there is / there are tê bikaranîn. Ji bo yekjimarê there is (kurt: there\'s), ji bo pirjimarê there are: There is a cat. There are two cats.',
     'بۆ «هەیە» و «نییە» لە ئینگلیزیدا there is / there are بەکاردێت. بۆ تاک there is (بە کورتی there\'s) و بۆ کۆ there are: There is a cat. There are two cats.',
     'للتعبير عن «يوجد» و«لا يوجد» نستخدم في الإنجليزية there is / there are: للمفرد there is (اختصارًا there\'s) وللجمع there are: There is a cat. There are two cats.',
     'برای «هست» و «نیست» (وجود داشتن) در انگلیسی there is / there are به کار می‌رود: برای مفرد there is (کوتاه: there\'s) و برای جمع there are: There is a cat. There are two cats.'),
   L('Olumsuz: there isn\'t / there aren\'t ya da there is no: There is no water (su yok). Soru: Is there…? Are there…? Kısa cevap: Yes, there is. / No, there isn\'t.',
     'Neyînî: there isn\'t / there aren\'t an jî there is no: There is no water (av tune ye). Pirs: Is there…? Are there…? Bersiva kurt: Yes, there is. / No, there isn\'t.',
     'نەرێنی: there isn\'t / there aren\'t یان there is no: There is no water (ئاو نییە). پرسیار: Is there…? Are there…? وەڵامی کورت: Yes, there is. / No, there isn\'t.',
     'النفي: there isn\'t / there aren\'t أو there is no: There is no water (لا يوجد ماء). السؤال: Is there…? Are there…? الجواب القصير: Yes, there is. / No, there isn\'t.',
     'منفی: there isn\'t / there aren\'t یا there is no: There is no water (آب نیست). پرسش: Is there…? Are there…? پاسخ کوتاه: Yes, there is. / No, there isn\'t.'),
   L('Yer bildiren söz genellikle sona gelir: There is a book on the table. Türkçede yer başta ("Masada bir kitap var"), İngilizcede sonda.',
     'Cih bi gelemperî li dawiyê tê: There is a book on the table. Di kurmancî de cih pir caran li destpêkê ye ("Li ser maseyê pirtûkek heye").',
     'شوێن زۆرجار دەکەوێتە کۆتایی ڕستە: There is a book on the table. لە کوردیدا شوێن زۆرجار لە سەرەتایە («لەسەر مێزەکە کتێبێک هەیە»).',
     'يأتي المكان عادةً في آخر الجملة: There is a book on the table.',
     'مکان معمولاً در پایان جمله می‌آید: There is a book on the table. در فارسی مکان اغلب اول است («روی میز یک کتاب هست»).')],
  callout=L('There is + tekil · There are + çoğul', 'There is + yekjimar · There are + pirjimar', 'There is + تاک · There are + کۆ',
            'There is + مفرد · There are + جمع', 'There is + مفرد · There are + جمع'),
  words=['there', 'table', 'garden', 'bank'],
  sentences=[
   ('There is a cat in the garden.', L('Bahçede bir kedi var.', 'Di baxçe de pisîkek heye.', 'پشیلەیەک لە باخچەکەدا هەیە.', 'توجد قطة في الحديقة.', 'یک گربه در باغ هست.')),
   ('There are three books on the table.', L('Masanın üstünde üç kitap var.', 'Li ser maseyê sê pirtûk hene.', 'لەسەر مێزەکە سێ کتێب هەیە.', 'توجد ثلاثة كتب على الطاولة.', 'روی میز سه کتاب هست.')),
   ('Is there a bank near here?', L('Buralarda banka var mı?', 'Li vê derê bankek heye?', 'لێرە نزیک بانکێک هەیە؟', 'هل يوجد بنك قريب من هنا؟', 'این نزدیکی بانک هست؟')),
   ('There is no water.', L('Su yok.', 'Av tune ye.', 'ئاو نییە.', 'لا يوجد ماء.', 'آب نیست.')),
  ],
  listen=('There are three books on the table.', [
   ('There is three books on the table.', L('Çoğul (three books): there are.', 'Pirjimar (three books): there are.', 'کۆیە (three books): there are.', 'جمع (three books): there are.', 'جمع است (three books): there are.')),
   ('There are three boxes on the table.', L('boxes = kutular; duyduğun books.', 'boxes = qutî; te books bihîst.', 'boxes = سندووقەکان؛ ئەوەی بیستت books بوو.', 'boxes = صناديق؛ ما سمعته books.', 'boxes = جعبه‌ها؛ آنچه شنیدی books بود.'))],
   L('three books çoğul: there are.', 'three books pirjimar e: there are.', 'three books کۆیە: there are.', 'three books جمع: there are.', 'three books جمع است: there are.')),
  read=(L('Bahçede bir kedi var.', 'Di baxçe de pisîkek heye.', 'پشیلەیەک لە باخچەکەدا هەیە.', 'توجد قطة في الحديقة.', 'یک گربه در باغ هست.'), 'There is a cat in the garden.', [
   ('There are a cat in the garden.', L('Tek kedi: there is.', 'Yek pisîk: there is.', 'یەک پشیلە: there is.', 'قطة واحدة: there is.', 'یک گربه: there is.')),
   ('In the garden is a cat.', L('İngilizcede "var" için there is gerekir.', 'Ji bo "heye" there is lazim e.', 'بۆ «هەیە» there is پێویستە.', 'لـ«يوجد» نحتاج there is.', 'برای «هست» there is لازم است.'))],
   L('Tekil: There is a cat.', 'Yekjimar: There is a cat.', 'تاک: There is a cat.', 'مفرد: There is a cat.', 'مفرد: There is a cat.')),
  build=(2, 'are', L('Soru: Is there + tekil.', 'Pirs: Is there + yekjimar.', 'پرسیار: Is there + تاک.', 'السؤال: Is there + مفرد.', 'پرسش: Is there + مفرد.')),
  speaking=(L('Odanda ne var? İki cümle söyle.', 'Di odeya te de çi heye? Du hevokan bêje.', 'لە ژوورەکەتدا چی هەیە؟ دوو ڕستە بڵێ.', 'ماذا يوجد في غرفتك؟ قل جملتين.', 'در اتاقت چه هست؟ دو جمله بگو.'),
            'There is a bed in my room. There are two chairs.',
            L('Odamda bir yatak var. İki sandalye var.', 'Di odeya min de nivînek heye. Du kursî hene.', 'لە ژوورەکەمدا جێگایەک هەیە. دوو کورسی هەیە.', 'يوجد سرير في غرفتي. يوجد كرسيان.', 'در اتاقم یک تخت هست. دو صندلی هست.')),
  type=(3, ['There is no water.', "There isn't any water.", "There's no water.", 'There is no water'],
        [('There are no water.', L('water sayılamaz, tekil gibi: there is.', 'water nayê jimartin, wek yekjimar: there is.', 'water ناژمێردرێت، وەک تاک: there is.', 'water غير معدود، كالمفرد: there is.', 'water شمردنی نیست، مثل مفرد: there is.'))],
        L('There is no + isim = … yok.', 'There is no + nav = … tune ye.', 'There is no + ناو = … نییە.', 'There is no + اسم = لا يوجد …', 'There is no + اسم = … نیست.')),
  match=[('there is', L('var (tekil)', 'heye', 'هەیە (تاک)', 'يوجد (مفرد)', 'هست (مفرد)')),
         ('there are', L('var (çoğul)', 'hene', 'هەن (کۆ)', 'يوجد (جمع)', 'هستند (جمع)')),
         ('there is no', L('yok', 'tune ye', 'نییە', 'لا يوجد', 'نیست')),
         ('Is there…?', L('… var mı?', '… heye?', '… هەیە؟', 'هل يوجد…؟', '… هست؟'))],
  assess=(L('Burada iki banka var.', 'Li vir du bank hene.', 'لێرە دوو بانک هەیە.', 'يوجد هنا بنكان.', 'اینجا دو بانک هست.'), 'There are two banks here.', [
   ('There is two banks here.', L('Çoğul: there are.', 'Pirjimar: there are.', 'کۆ: there are.', 'جمع: there are.', 'جمع: there are.')),
   ('There are two bank here.', L('İkiden sonra çoğul: banks.', 'Piştî two pirjimar: banks.', 'دوای two کۆ: banks.', 'بعد two يأتي الجمع: banks.', 'بعد از two جمع: banks.'))],
   L('There are + çoğul.', 'There are + pirjimar.', 'There are + کۆ.', 'There are + جمع.', 'There are + جمع.')),
  tf=(L('"There is two chairs" doğrudur.', '"There is two chairs" rast e.', '«There is two chairs» ڕاستە.', '«There is two chairs» صحيحة.', '«There is two chairs» درست است.'), False,
      L('Yanlış: çoğulda There are two chairs.', 'Şaş e: di pirjimarê de There are two chairs.', 'هەڵەیە: بۆ کۆ There are two chairs.', 'خطأ: مع الجمع There are two chairs.', 'نادرست: برای جمع There are two chairs.')),
  summary=[L('There is + tekil · There are + çoğul', 'There is + yekjimar · There are + pirjimar', 'There is + تاک · There are + کۆ', 'There is + مفرد · There are + جمع', 'There is + مفرد · There are + جمع'),
           L('Soru: Is there…? · Olumsuz: There is no…', 'Pirs: Is there…? · Neyînî: There is no…', 'پرسیار: Is there…? · نەرێنی: There is no…', 'السؤال: Is there…? · النفي: There is no…', 'پرسش: Is there…? · منفی: There is no…')]),

 # ───────────────────────── A1 · a / an / the, çoğul
 dict(unit='a1.g2', n=2, prereq='a1.g2.l1', minutes=20, difficulty=2,
  title=L('a, an, the ve çoğul', 'a, an, the û pirjimar', 'a، an، the و کۆ', 'a وan وthe والجمع', 'a، an، the و جمع'),
  objective=L('a/an ile "bir", the ile "belli olan" şeyi söylerim; çoğul isimleri doğru kurarım.',
              'Bi a/an "yek", bi the tiştê "diyar" dibêjim; navên pirjimar rast çêdikim.',
              'بە a/an «یەک» و بە the شتی «دیاریکراو» دەڵێم؛ ناوی کۆ بە دروستی دروست دەکەم.',
              'أستخدم a/an لـ«واحد» وthe للشيء «المعروف»، وأكوّن الجمع بشكل صحيح.',
              'با a/an «یک» و با the چیز «معین» را می‌گویم و جمع را درست می‌سازم.'),
  outcomes=[L('a book, an apple, an hour derim.', 'a book, an apple, an hour dibêjim.', 'a book، an apple، an hour دەڵێم.', 'أقول a book وan apple وan hour.', 'a book، an apple، an hour می‌گویم.'),
            L('men, women, children gibi düzensiz çoğulları tanırım.', 'Pirjimarên nerêkûpêk wek men, women, children nas dikim.', 'کۆی نارێکی وەک men، women، children دەناسمەوە.', 'أعرف الجموع الشاذة مثل men وwomen وchildren.', 'جمع‌های بی‌قاعده مثل men، women، children را می‌شناسم.')],
  review=[L('There is a cat. There are two cats.', 'There is a cat. There are two cats.', 'There is a cat. There are two cats.', 'There is a cat. There are two cats.', 'There is a cat. There are two cats.')],
  intro_title=L('Bir, belli ve çok', 'Yek, diyar û gelek', 'یەک، دیاریکراو و زۆر', 'واحد ومعروف وكثير', 'یک، معین و چند'),
  paragraphs=[
   L('Tekil sayılabilen isimden önce a/an gelir: a book, a car. Ünlü SESLE başlayan kelimeden önce an: an apple, an egg, an hour (h okunmaz). Kural yazıya değil sese bakar: a university (yu- diye okunur).',
     'Berî navê yekjimar ê ku tê jimartin a/an tê: a book, a car. Berî peyva ku bi DENGekî dengdêr dest pê dike an: an apple, an egg, an hour (h nayê xwendin). Qeyde li dengê dinêre, ne li nivîsê: a university (yu- tê xwendin).',
     'پێش ناوی تاکی ژمێردراو a/an دێت: a book، a car. پێش وشەیەک کە بە دەنگێکی بزوێن دەست پێدەکات an: an apple، an egg، an hour (h ناخوێندرێتەوە). یاساکە سەیری دەنگ دەکات نەک نووسین: a university (yu- دەخوێندرێتەوە).',
     'تأتي a/an قبل الاسم المفرد المعدود: a book وa car. وقبل الكلمة التي تبدأ بصوت علّة نستخدم an: an apple وan egg وan hour (لا تُنطق h). القاعدة تتبع النطق لا الكتابة: a university (تُنطق yu-).',
     'پیش از اسم مفرد شمردنی a/an می‌آید: a book، a car. پیش از واژه‌ای که با صدای مصوت شروع شود an: an apple، an egg، an hour (h خوانده نمی‌شود). قاعده به صدا نگاه می‌کند نه نوشتار: a university (یو- خوانده می‌شود).'),
   L('the "belli olan, bilinen" şeydir: I have a cat. The cat is black. (Bir kedim var. Kedi siyah.) Türkçede bunu çoğu zaman hiçbir şey ya da -ı eki karşılar.',
     'the tiştê "diyar, naskirî" ye: I have a cat. The cat is black. (Pisîkek min heye. Pisîk reş e.) Di kurmancî de ev bi gelemperî bi nîşaneyekê nayê nivîsandin.',
     'the شتی «دیاریکراو، ناسراو»ە: I have a cat. The cat is black. (پشیلەیەکم هەیە. پشیلەکە ڕەشە.) لە سۆرانیدا ئەمە بە «-ەکە» دەردەبڕدرێت.',
     'the تشبه «ال» التعريف: I have a cat. The cat is black. (عندي قطة. القطة سوداء.)',
     'the برای چیز «معین و شناخته» است: I have a cat. The cat is black. (یک گربه دارم. گربه سیاه است.) در فارسی معمولاً نشانه‌ای ندارد.'),
   L('Çoğul çoğunlukla -s: book → books; -s, -sh, -ch, -x ile biten kelimede -es: box → boxes. Düzensizler ezberlenir: man → men, woman → women, child → children, foot → feet, tooth → teeth. Sayıdan sonra çoğul gelir: two books ("iki kitap").',
     'Pirjimar bi gelemperî -s e: book → books; peyvên bi -s, -sh, -ch, -x diqedin -es: box → boxes. Yên nerêkûpêk têne jiberkirin: man → men, woman → women, child → children, foot → feet, tooth → teeth. Piştî hejmarê pirjimar tê: two books.',
     'کۆ زۆرجار بە -s: book → books؛ ئەو وشانەی بە -s، -sh، -ch، -x کۆتایی دێن -es: box → boxes. نارێکەکان لەبەر دەکرێن: man → men، woman → women، child → children، foot → feet، tooth → teeth. دوای ژمارە کۆ دێت: two books (لە کوردیدا «دوو کتێب»).',
     'الجمع غالبًا بـ -s: book → books، والكلمات المنتهية بـ -s و-sh و-ch و-x تأخذ -es: box → boxes. الجموع الشاذة تُحفظ: man → men وwoman → women وchild → children وfoot → feet وtooth → teeth. بعد العدد يأتي الجمع: two books.',
     'جمع معمولاً با -s: book → books؛ واژه‌های مختوم به -s، -sh، -ch، -x با -es: box → boxes. بی‌قاعده‌ها حفظ می‌شوند: man → men، woman → women، child → children، foot → feet، tooth → teeth. بعد از عدد جمع می‌آید: two books (در فارسی «دو کتاب»).')],
  callout=L('a book · an apple · the book · two books · children', 'a book · an apple · the book · two books · children', 'a book · an apple · the book · two books · children',
            'a book · an apple · the book · two books · children', 'a book · an apple · the book · two books · children'),
  words=['man', 'woman', 'child', 'apple', 'egg', 'hour'],
  sentences=[
   ('I have a cat. The cat is black.', L('Bir kedim var. Kedi siyah.', 'Pisîkek min heye. Pisîk reş e.', 'پشیلەیەکم هەیە. پشیلەکە ڕەشە.', 'عندي قطة. القطة سوداء.', 'یک گربه دارم. گربه سیاه است.')),
   ('She eats an apple every day.', L('Her gün bir elma yer.', 'Ew her roj sêvekê dixwe.', 'ئەو هەموو ڕۆژێک سێوێک دەخوات.', 'هي تأكل تفاحة كل يوم.', 'او هر روز یک سیب می‌خورد.')),
   ('There are two children in the park.', L('Parkta iki çocuk var.', 'Li parkê du zarok hene.', 'دوو منداڵ لە پارکەکەدا هەیە.', 'يوجد طفلان في المنتزه.', 'دو بچه در پارک هستند.')),
   ('The women are at work.', L('Kadınlar işte.', 'Jin li kar in.', 'ئافرەتەکان لە سەر کارن.', 'النساء في العمل.', 'زن‌ها سر کار هستند.')),
  ],
  listen=('I need an egg.', [
   ('I need a egg.', L('egg ünlü sesle başlar: an egg.', 'egg bi dengdêrekê dest pê dike: an egg.', 'egg بە بزوێن دەست پێدەکات: an egg.', 'egg تبدأ بصوت علّة: an egg.', 'egg با مصوت شروع می‌شود: an egg.')),
   ('I need two egg.', L('Sayıdan sonra çoğul: two eggs.', 'Piştî hejmarê pirjimar: two eggs.', 'دوای ژمارە کۆ: two eggs.', 'بعد العدد جمع: two eggs.', 'بعد از عدد جمع: two eggs.'))],
   L('an + ünlü ses: an egg.', 'an + dengdêr: an egg.', 'an + بزوێن: an egg.', 'an + صوت علّة: an egg.', 'an + مصوت: an egg.')),
  read=(L('Her gün bir elma yer.', 'Ew her roj sêvekê dixwe.', 'ئەو هەموو ڕۆژێک سێوێک دەخوات.', 'هي تأكل تفاحة كل يوم.', 'او هر روز یک سیب می‌خورد.'), 'She eats an apple every day.', [
   ('She eats a apple every day.', L('apple ünlü sesle başlar: an.', 'apple bi dengdêrekê dest pê dike: an.', 'apple بە بزوێن دەست پێدەکات: an.', 'apple تبدأ بصوت علّة: an.', 'apple با مصوت شروع می‌شود: an.')),
   ('She eats apple every day.', L('Tekil sayılabilen isimde a/an gerekir.', 'Navê yekjimar ê tê jimartin a/an dixwaze.', 'ناوی تاکی ژمێردراو a/an دەوێت.', 'الاسم المفرد المعدود يحتاج a/an.', 'اسم مفرد شمردنی a/an می‌خواهد.'))],
   L('an apple.', 'an apple.', 'an apple.', 'an apple.', 'an apple.')),
  build=(2, 'childs', L('child → children (düzensiz).', 'child → children (nerêkûpêk).', 'child → children (نارێک).', 'child → children (جمع شاذ).', 'child → children (بی‌قاعده).')),
  speaking=(L('Ailende kaç kişi var? Söyle.', 'Di malbata te de çend kes hene? Bêje.', 'لە خێزانەکەتدا چەند کەس هەن؟ بڵێ.', 'كم شخصًا في عائلتك؟ قل ذلك.', 'در خانواده‌ات چند نفر هستند؟ بگو.'),
            'I have two brothers and a sister. The children are at school.',
            L('İki erkek kardeşim ve bir kız kardeşim var. Çocuklar okulda.', 'Du bira û xwişkek min hene. Zarok li dibistanê ne.', 'دوو برا و خوشکێکم هەیە. منداڵەکان لە قوتابخانەن.', 'لي أخوان وأخت. الأطفال في المدرسة.', 'دو برادر و یک خواهر دارم. بچه‌ها در مدرسه هستند.')),
  type=(3, ['The women are at work.', 'The women are at work', 'Women are at work.', 'The women are at work!'],
        [('The womans are at work.', L('woman → women (düzensiz çoğul).', 'woman → women (pirjimara nerêkûpêk).', 'woman → women (کۆی نارێک).', 'woman → women (جمع شاذ).', 'woman → women (جمع بی‌قاعده).'))],
        L('woman → women.', 'woman → women.', 'woman → women.', 'woman → women.', 'woman → women.')),
  match=[('a man', L('bir adam', 'mêrek', 'پیاوێک', 'رجل', 'یک مرد')),
         ('two men', L('iki adam', 'du mêr', 'دوو پیاو', 'رجلان', 'دو مرد')),
         ('a child', L('bir çocuk', 'zarokek', 'منداڵێک', 'طفل', 'یک بچه')),
         ('children', L('çocuklar', 'zarok (pirjimar)', 'منداڵان', 'أطفال', 'بچه‌ها'))],
  assess=(L('bir saat (60 dakika)', 'saetek (60 deqe)', 'کاتژمێرێک (٦٠ خولەک)', 'ساعة (60 دقيقة)', 'یک ساعت (۶۰ دقیقه)'), 'an hour', [
   ('a hour', L('h okunmaz, kelime ünlü sesle başlar: an hour.', 'h nayê xwendin, peyv bi dengdêrekê dest pê dike: an hour.', 'h ناخوێندرێتەوە، وشەکە بە بزوێن دەست پێدەکات: an hour.', 'لا تُنطق h فتبدأ الكلمة بصوت علّة: an hour.', 'h خوانده نمی‌شود و واژه با مصوت شروع می‌شود: an hour.')),
   ('the hours', L('Bu çoğul ve belli: "saatler".', 'Ev pirjimar û diyar e.', 'ئەمە کۆ و دیاریکراوە.', 'هذا جمع ومعرّف.', 'این جمع و معین است.'))],
   L('an hour: h okunmaz.', 'an hour: h nayê xwendin.', 'an hour: h ناخوێندرێتەوە.', 'an hour: لا تُنطق h.', 'an hour: h خوانده نمی‌شود.')),
  tf=(L('İngilizcede "two book" denir.', 'Di îngilîzî de "two book" tê gotin.', 'لە ئینگلیزیدا «two book» دەگوترێت.', 'في الإنجليزية نقول «two book».', 'در انگلیسی «two book» می‌گویند.'), False,
      L('Yanlış: sayıdan sonra çoğul, two books.', 'Şaş e: piştî hejmarê pirjimar, two books.', 'هەڵەیە: دوای ژمارە کۆ، two books.', 'خطأ: بعد العدد جمع، two books.', 'نادرست: بعد از عدد جمع، two books.')),
  summary=[L('a + ünsüz sesi · an + ünlü sesi · the = belli olan', 'a + dengdar · an + dengdêr · the = diyar', 'a + نەبزوێن · an + بزوێن · the = دیاریکراو', 'a + صوت ساكن · an + صوت علّة · the = المعرّف', 'a + صامت · an + مصوت · the = معین'),
           L('Çoğul -s/-es · men, women, children, feet, teeth', 'Pirjimar -s/-es · men, women, children, feet, teeth', 'کۆ -s/-es · men، women، children، feet، teeth', 'الجمع -s/-es · men وwomen وchildren وfeet وteeth', 'جمع -s/-es · men، women، children، feet، teeth')]),

 # ───────────────────────── A1 · in / on / at
 dict(unit='a1.g2', n=3, prereq='a1.g2.l2', minutes=20, difficulty=2,
  title=L('in, on, at: yer ve zaman', 'in, on, at: cih û dem', 'in، on، at: شوێن و کات', 'in وon وat: المكان والزمان', 'in، on، at: مکان و زمان'),
  objective=L('Bir şeyin nerede olduğunu ve bir şeyin ne zaman olduğunu in, on, at ile söylerim.',
              'Bi in, on, at dibêjim tiştek li ku ye û kengê dibe.',
              'بە in، on، at دەڵێم شتێک لە کوێیە و کەی ڕوودەدات.',
              'أقول بـ in وon وat أين يوجد الشيء ومتى يحدث.',
              'با in، on، at می‌گویم چیزی کجاست و کی اتفاق می‌افتد.'),
  outcomes=[L('in the bag, on the table, at home derim.', 'in the bag, on the table, at home dibêjim.', 'in the bag، on the table، at home دەڵێم.', 'أقول in the bag وon the table وat home.', 'in the bag، on the table، at home می‌گویم.'),
            L('at 7 o\'clock, on Monday, in June derim.', 'at 7 o\'clock, on Monday, in June dibêjim.', 'at 7 o\'clock، on Monday، in June دەڵێم.', 'أقول at 7 o\'clock وon Monday وin June.', 'at 7 o\'clock، on Monday، in June می‌گویم.')],
  review=[L('a, an, the: I have a key. The key is in my bag.', 'a, an, the: I have a key. The key is in my bag.', 'a، an، the: I have a key. The key is in my bag.', 'a وan وthe: I have a key. The key is in my bag.', 'a، an، the: I have a key. The key is in my bag.')],
  intro_title=L('Üç küçük kelime', 'Sê peyvên biçûk', 'سێ وشەی بچووک', 'ثلاث كلمات صغيرة', 'سه واژهٔ کوچک'),
  paragraphs=[
   L('Türkçedeki tek ek (-de/-da) İngilizcede birkaç kelimeye ayrılır. Yer için: in = içinde (in the box, in Istanbul), on = üstünde (on the table, on the wall), at = bir noktada (at home, at school, at the bus stop).',
     'Di kurmancî de "di … de", "li ser" û "li" hene; di îngilîzî de jî sê peyv hene. Ji bo cih: in = di … de (in the box, in Istanbul), on = li ser (on the table, on the wall), at = li xalekê (at home, at school, at the bus stop).',
     'بۆ شوێن: in = لە … دا (in the box، in Istanbul)، on = لەسەر (on the table، on the wall)، at = لە خاڵێکدا (at home، at school، at the bus stop).',
     'للمكان: in = داخل (in the box وin Istanbul)، on = على السطح (on the table وon the wall)، at = عند نقطة (at home وat school وat the bus stop). العربية تستخدم «في» لكثير منها.',
     'برای مکان: in = داخلِ (in the box، in Istanbul)، on = روی (on the table، on the wall)، at = در یک نقطه (at home، at school، at the bus stop). فارسی برای بیشترشان «در» می‌گوید.'),
   L('Zaman için: at + saat (at 7 o\'clock), on + gün ve tarih (on Monday, on 5 May), in + ay, yıl, mevsim ve günün bölümleri (in June, in 2025, in summer, in the morning). İstisna: at night (geceleyin).',
     'Ji bo demê: at + saet (at 7 o\'clock), on + roj û dîrok (on Monday, on 5 May), in + meh, sal, demsal û beşên rojê (in June, in 2025, in summer, in the morning). Awarte: at night (bi şev).',
     'بۆ کات: at + کاتژمێر (at 7 o\'clock)، on + ڕۆژ و بەروار (on Monday، on 5 May)، in + مانگ، ساڵ، وەرز و بەشەکانی ڕۆژ (in June، in 2025، in summer، in the morning). جیاواز: at night (بە شەو).',
     'للزمان: at + الساعة (at 7 o\'clock)، on + اليوم والتاريخ (on Monday وon 5 May)، in + الشهر والسنة والفصل وأجزاء اليوم (in June وin 2025 وin summer وin the morning). استثناء: at night (ليلًا).',
     'برای زمان: at + ساعت (at 7 o\'clock)، on + روز و تاریخ (on Monday، on 5 May)، in + ماه، سال، فصل و بخش‌های روز (in June، in 2025، in summer، in the morning). استثنا: at night (شب).')],
  callout=L('at 7 · on Monday · in June · at night', 'at 7 · on Monday · in June · at night', 'at 7 · on Monday · in June · at night', 'at 7 · on Monday · in June · at night', 'at 7 · on Monday · in June · at night'),
  words=['in', 'on', 'at', 'key', 'bag'],
  sentences=[
   ('The keys are in the bag.', L('Anahtarlar çantada.', 'Mifte di çenteyê de ne.', 'کلیلەکان لە جانتاکەدان.', 'المفاتيح في الحقيبة.', 'کلیدها در کیف هستند.')),
   ('Your phone is on the table.', L('Telefonun masanın üstünde.', 'Telefona te li ser maseyê ye.', 'مۆبایلەکەت لەسەر مێزەکەیە.', 'هاتفك على الطاولة.', 'تلفنت روی میز است.')),
   ("I'm at home.", L('Evdeyim.', 'Ez li malê me.', 'لە ماڵەوەم.', 'أنا في البيت.', 'در خانه هستم.')),
   ("The lesson starts at nine o'clock on Monday.", L('Ders pazartesi saat dokuzda başlıyor.', 'Ders roja duşemê saet di nehan de dest pê dike.', 'وانەکە ڕۆژی دووشەممە کاتژمێر نۆ دەست پێدەکات.', 'يبدأ الدرس يوم الاثنين في الساعة التاسعة.', 'درس دوشنبه ساعت نه شروع می‌شود.')),
   ('We go on holiday in summer.', L('Yazın tatile gideriz.', 'Em havînê diçin betlaneyê.', 'هاوینان دەچینە پشوو.', 'نذهب في عطلة في الصيف.', 'تابستان به تعطیلات می‌رویم.')),
  ],
  listen=("I'm at home.", [
   ("I'm in home.", L('home ile at kullanılır: at home.', 'Bi home re at: at home.', 'لەگەڵ home وشەی at: at home.', 'مع home نستخدم at: at home.', 'با home از at استفاده می‌شود: at home.')),
   ("I'm on home.", L('on = üstünde; doğrusu at home.', 'on = li ser; rast at home e.', 'on = لەسەر؛ ڕاستەکەی at home.', 'on = على؛ الصحيح at home.', 'on = روی؛ درستش at home است.'))],
   L('at home = evde.', 'at home = li malê.', 'at home = لە ماڵەوە.', 'at home = في البيت.', 'at home = در خانه.')),
  read=(L('Pazartesi günü', 'Roja duşemê', 'ڕۆژی دووشەممە', 'يوم الاثنين', 'روز دوشنبه'), 'on Monday', [
   ('in Monday', L('Günlerle on kullanılır.', 'Bi rojan re on.', 'لەگەڵ ڕۆژەکان on.', 'مع الأيام نستخدم on.', 'با روزها on.')),
   ('at Monday', L('at saatler içindir; günlerle on.', 'at ji bo saetan e; bi rojan re on.', 'at بۆ کاتژمێرە؛ لەگەڵ ڕۆژەکان on.', 'at للساعات؛ مع الأيام on.', 'at برای ساعت است؛ با روزها on.'))],
   L('on + gün.', 'on + roj.', 'on + ڕۆژ.', 'on + اليوم.', 'on + روز.')),
  build=(1, 'in', L('on = üstünde.', 'on = li ser.', 'on = لەسەر.', 'on = على.', 'on = روی.')),
  speaking=(L('Hafta sonu ne zaman, nerede olursun? Söyle.', 'Dawiya hefteyê kengê li ku yî? Bêje.', 'کۆتایی هەفتە کەی لە کوێیت؟ بڵێ.', 'أين تكون في عطلة نهاية الأسبوع ومتى؟ قل ذلك.', 'آخر هفته کی و کجا هستی؟ بگو.'),
            "On Saturday I'm at home. In the evening I go to the park.",
            L('Cumartesi evdeyim. Akşamleyin parka giderim.', 'Roja şemiyê ez li malê me. Êvarê diçim parkê.', 'ڕۆژی شەممە لە ماڵەوەم. ئێواران دەچمە پارک.', 'يوم السبت أكون في البيت. في المساء أذهب إلى المنتزه.', 'شنبه خانه هستم. عصر به پارک می‌روم.')),
  type=(0, ['The keys are in the bag.', 'The keys are in the bag', 'The keys are in my bag.', 'Keys are in the bag.'],
        [('The keys are on the bag.', L('on = üstünde; içinde → in.', 'on = li ser; di hundir de → in.', 'on = لەسەر؛ لە ناو → in.', 'on = على؛ داخل → in.', 'on = روی؛ داخل → in.'))],
        L('in = içinde.', 'in = di … de.', 'in = لە ناو.', 'in = داخل.', 'in = داخل.')),
  match=[("at 7 o'clock", L("saat 7'de", 'saet di 7an de', 'کاتژمێر حەوت', 'في الساعة السابعة', 'ساعت هفت')),
         ('on Monday', L('pazartesi günü', 'roja duşemê', 'ڕۆژی دووشەممە', 'يوم الاثنين', 'دوشنبه')),
         ('in June', L('haziranda', 'di hezîranê de', 'لە حوزەیراندا', 'في يونيو', 'در ژوئن')),
         ('at night', L('geceleyin', 'bi şev', 'بە شەو', 'ليلًا', 'شب'))],
  assess=(L('sabahleyin', 'serê sibê', 'بەیانیان', 'في الصباح', 'صبح'), 'in the morning', [
   ('on the morning', L('Günün bölümleri: in the morning.', 'Beşên rojê: in the morning.', 'بەشەکانی ڕۆژ: in the morning.', 'أجزاء اليوم: in the morning.', 'بخش‌های روز: in the morning.')),
   ('at the morning', L('Günün bölümleri: in the morning (ama at night).', 'Beşên rojê: in the morning (lê at night).', 'بەشەکانی ڕۆژ: in the morning (بەڵام at night).', 'أجزاء اليوم: in the morning (لكن at night).', 'بخش‌های روز: in the morning (اما at night).'))],
   L('in the morning.', 'in the morning.', 'in the morning.', 'in the morning.', 'in the morning.')),
  tf=(L('"at night" doğrudur.', '"at night" rast e.', '«at night» ڕاستە.', '«at night» صحيحة.', '«at night» درست است.'), True,
      L('Doğru: in the morning, in the evening, ama at night.', 'Rast e: in the morning, in the evening, lê at night.', 'ڕاستە: in the morning، in the evening، بەڵام at night.', 'صحيح: in the morning وin the evening لكن at night.', 'درست: in the morning، in the evening، اما at night.')),
  summary=[L('Yer: in (içinde), on (üstünde), at (bir noktada: at home)', 'Cih: in (di … de), on (li ser), at (li xalekê: at home)', 'شوێن: in (لە ناو)، on (لەسەر)، at (لە خاڵێک: at home)', 'المكان: in (داخل)، on (على)، at (عند نقطة: at home)', 'مکان: in (داخل)، on (روی)، at (در یک نقطه: at home)'),
           L('Zaman: at 7 · on Monday · in June, in summer', 'Dem: at 7 · on Monday · in June, in summer', 'کات: at 7 · on Monday · in June، in summer', 'الزمان: at 7 · on Monday · in June وin summer', 'زمان: at 7 · on Monday · in June، in summer')]),

 # ───────────────────────── A2 · Present Perfect
 dict(unit='a2.g3', n=1, prereq='a2.g2.l2', minutes=25, difficulty=3,
  title=L('Have you ever…? Present Perfect', 'Have you ever…? Present Perfect', 'Have you ever…? Present Perfect', 'Have you ever…? Present Perfect', 'Have you ever…? Present Perfect'),
  objective=L('Hayat deneyimlerimi ve süregelen durumları Present Perfect ile anlatırım: I have been to London.',
              'Bi Present Perfect behsa serpêhatiyên jiyana xwe û rewşên berdewam dikim: I have been to London.',
              'بە Present Perfect باسی ئەزموونەکانی ژیانم و دۆخە بەردەوامەکان دەکەم: I have been to London.',
              'أتحدث عن تجاربي وعن الحالات المستمرة بزمن Present Perfect: I have been to London.',
              'با Present Perfect از تجربه‌های زندگی و حالت‌های ادامه‌دار می‌گویم: I have been to London.'),
  outcomes=[L('Have you ever…? diye sorar, I have never… derim.', 'Bi Have you ever…? dipirsim û I have never… dibêjim.', 'بە Have you ever…? پرسیار دەکەم و I have never… دەڵێم.', 'أسأل Have you ever…? وأقول I have never…', 'Have you ever…? می‌پرسم و I have never… می‌گویم.'),
            L('for ve since ile ne zamandır olduğunu söylerim.', 'Bi for û since dibêjim ji kengê ve ye.', 'بە for و since دەڵێم لە کەیەوەیە.', 'أقول بـ for وsince منذ متى.', 'با for و since می‌گویم از کی.')],
  review=[L('Past Simple: I went, I saw, I ate.', 'Past Simple: I went, I saw, I ate.', 'Past Simple: I went، I saw، I ate.', 'Past Simple: I went وI saw وI ate.', 'Past Simple: I went، I saw، I ate.')],
  intro_title=L('Hiç yaptın mı?', 'Te qet kiriye?', 'هەرگیز کردووتە؟', 'هل فعلتَ من قبل؟', 'تا حالا کرده‌ای؟'),
  paragraphs=[
   L('Present Perfect = have/has + fiilin üçüncü hâli (V3): I have seen, she has eaten. Kısaltma: I\'ve, she\'s. Düzenli fiillerde V3 = -ed (worked); düzensizler ezberlenir: go → gone, see → seen, eat → eaten, be → been.',
     'Present Perfect = have/has + forma sêyemîn a lêkerê (V3): I have seen, she has eaten. Kurt: I\'ve, she\'s. Di lêkerên rêkûpêk de V3 = -ed (worked); yên nerêkûpêk têne jiberkirin: go → gone, see → seen, eat → eaten, be → been.',
     'Present Perfect = have/has + شێوەی سێیەمی کردار (V3): I have seen، she has eaten. کورتکراوە: I\'ve، she\'s. لە کردارە ڕێکەکاندا V3 = -ed (worked)؛ نارێکەکان لەبەر دەکرێن: go → gone، see → seen، eat → eaten، be → been.',
     'Present Perfect = have/has + التصريف الثالث للفعل (V3): I have seen وshe has eaten. الاختصار: I\'ve وshe\'s. في الأفعال القياسية V3 = -ed (worked)، والشاذة تُحفظ: go → gone وsee → seen وeat → eaten وbe → been.',
     'Present Perfect = have/has + شکل سوم فعل (V3): I have seen، she has eaten. کوتاه: I\'ve، she\'s. در فعل‌های باقاعده V3 = -ed (worked)؛ بی‌قاعده‌ها حفظ می‌شوند: go → gone، see → seen، eat → eaten، be → been.'),
   L('Hayat deneyimi için kullanılır ve ZAMAN söylenmez: I have been to Ankara (Ankara\'da bulundum). Have you ever eaten fish? (Hiç balık yedin mi?) — No, I have never eaten fish. Zaman belliyse (yesterday, last year) Past Simple: I went to Ankara last year.',
     'Ji bo serpêhatiyên jiyanê tê bikaranîn û DEM nayê gotin: I have been to Ankara. Have you ever eaten fish? (Te qet masî xwariye?) — No, I have never eaten fish. Heke dem diyar be (yesterday, last year) Past Simple: I went to Ankara last year.',
     'بۆ ئەزموونی ژیان بەکاردێت و کات ناگوترێت: I have been to Ankara. Have you ever eaten fish? (هەرگیز ماسیت خواردووە؟) — No, I have never eaten fish. ئەگەر کات دیار بێت (yesterday، last year) Past Simple: I went to Ankara last year.',
     'يُستخدم لتجارب الحياة ولا يُذكر الوقت: I have been to Ankara. Have you ever eaten fish? (هل أكلت سمكًا من قبل؟) — No, I have never eaten fish. إذا كان الوقت محددًا (yesterday وlast year) نستخدم Past Simple: I went to Ankara last year.',
     'برای تجربهٔ زندگی به کار می‌رود و زمان گفته نمی‌شود: I have been to Ankara. Have you ever eaten fish? (تا حالا ماهی خورده‌ای؟) — No, I have never eaten fish. اگر زمان معلوم باشد (yesterday، last year) Past Simple: I went to Ankara last year.'),
   L('Hâlâ süren durum için for + süre (for ten years), since + başlangıç (since 2015): We have lived here for ten years. Türkçede bunu şimdiki zamanla söyleriz: On yıldır burada yaşıyoruz.',
     'Ji bo rewşa ku hîn berdewam e for + dem (for ten years), since + destpêk (since 2015): We have lived here for ten years. Di kurmancî de em vê bi dema niha dibêjin: Deh sal in em li vir dijîn.',
     'بۆ دۆخێک کە هێشتا بەردەوامە for + ماوە (for ten years)، since + سەرەتا (since 2015): We have lived here for ten years. لە کوردیدا بە ڕانەبردوو دەیڵێین: دە ساڵە لێرە دەژین.',
     'للحالة المستمرة: for + المدة (for ten years) وsince + البداية (since 2015): We have lived here for ten years. بالعربية نقول بالمضارع: نعيش هنا منذ عشر سنوات.',
     'برای حالتی که هنوز ادامه دارد for + مدت (for ten years) و since + آغاز (since 2015): We have lived here for ten years. در فارسی با حال می‌گوییم: ده سال است که اینجا زندگی می‌کنیم.')],
  callout=L('Have you ever…? · I have never… · for ten years · since 2015', 'Have you ever…? · I have never… · for ten years · since 2015',
            'Have you ever…? · I have never… · for ten years · since 2015', 'Have you ever…? · I have never… · for ten years · since 2015',
            'Have you ever…? · I have never… · for ten years · since 2015'),
  words=['ever', 'never', 'since'],
  sentences=[
   ('I have been to London.', L("Londra'da bulundum.", 'Ez çûme Londonê.', 'چوومەتە لەندەن.', 'زرتُ لندن.', 'به لندن رفته‌ام.')),
   ('Have you ever eaten fish?', L('Hiç balık yedin mi?', 'Te qet masî xwariye?', 'هەرگیز ماسیت خواردووە؟', 'هل أكلت سمكًا من قبل؟', 'تا حالا ماهی خورده‌ای؟')),
   ('She has never seen the sea.', L('Denizi hiç görmedi.', 'Wê qet derya nedîtiye.', 'ئەو هەرگیز دەریای نەبینیوە.', 'لم ترَ البحر أبدًا.', 'او هرگز دریا را ندیده است.')),
   ('We have lived here for ten years.', L('On yıldır burada yaşıyoruz.', 'Deh sal in em li vir dijîn.', 'دە ساڵە لێرە دەژین.', 'نعيش هنا منذ عشر سنوات.', 'ده سال است که اینجا زندگی می‌کنیم.')),
  ],
  listen=('She has never seen the sea.', [
   ('She has seen the sea.', L('never yok: "denizi gördü".', 'never tune: "wê derya dîtiye".', 'never نییە: «دەریای بینیوە».', 'لا توجد never: «رأت البحر».', 'never نیست: «دریا را دیده است».')),
   ('She has never seen the tea.', L('tea = çay; duyduğun sea (deniz).', 'tea = çay; te sea (derya) bihîst.', 'tea = چا؛ ئەوەی بیستت sea (دەریا) بوو.', 'tea = شاي؛ ما سمعته sea (البحر).', 'tea = چای؛ آنچه شنیدی sea (دریا) بود.'))],
   L('has never seen = hiç görmedi.', 'has never seen = qet nedîtiye.', 'has never seen = هەرگیز نەیبینیوە.', 'has never seen = لم ترَ أبدًا.', 'has never seen = هرگز ندیده است.')),
  read=(L('Hiç balık yedin mi?', 'Te qet masî xwariye?', 'هەرگیز ماسیت خواردووە؟', 'هل أكلت سمكًا من قبل؟', 'تا حالا ماهی خورده‌ای؟'), 'Have you ever eaten fish?', [
   ('Have you ever ate fish?', L('have + V3: eaten (ate değil).', 'have + V3: eaten (ne ate).', 'have + V3: eaten (نەک ate).', 'have + V3: eaten (وليس ate).', 'have + V3: eaten (نه ate).')),
   ('Did you ever eat fish yesterday?', L('Zaman (yesterday) ile ever kullanılmaz.', 'Bi demê (yesterday) re ever nayê bikaranîn.', 'لەگەڵ کات (yesterday) ever بەکارنایەت.', 'لا نستخدم ever مع وقت محدد (yesterday).', 'با زمان معین (yesterday) ever به کار نمی‌رود.'))],
   L('Have you ever + V3?', 'Have you ever + V3?', 'Have you ever + V3?', 'Have you ever + V3?', 'Have you ever + V3?')),
  build=(0, 'gone', L('been to = bir yerde bulunmuş olmak.', 'been to = çûbûn cihekî.', 'been to = چووبوونە شوێنێک.', 'been to = زار مكانًا.', 'been to = جایی رفته بودن.')),
  speaking=(L('Hiç yapmadığın bir şeyi ve yaptığın bir şeyi söyle.', 'Tiştekî ku te qet nekiriye û tiştekî ku te kiriye bêje.', 'شتێک کە هەرگیز نەتکردووە و شتێک کە کردووتە بڵێ.', 'قل شيئًا لم تفعله أبدًا وشيئًا فعلته.', 'کاری که هرگز نکرده‌ای و کاری که کرده‌ای بگو.'),
            'I have never been to Paris. I have seen the sea.',
            L("Paris'te hiç bulunmadım. Denizi gördüm.", 'Ez qet neçûme Parîsê. Min derya dîtiye.', 'هەرگیز نەچوومەتە پاریس. دەریام بینیوە.', 'لم أزر باريس أبدًا. رأيت البحر.', 'هرگز به پاریس نرفته‌ام. دریا را دیده‌ام.')),
  type=(3, ['We have lived here for ten years.', "We've lived here for ten years.", 'We have lived here for ten years', 'We have been living here for ten years.'],
        [('We have lived here since ten years.', L('Süre için for: for ten years. since başlangıç içindir.', 'Ji bo demdirêjiyê for: for ten years. since ji bo destpêkê ye.', 'بۆ ماوە for: for ten years. since بۆ سەرەتایە.', 'للمدة for: for ten years. since للبداية.', 'برای مدت for: for ten years. since برای آغاز است.')),
         ('We live here for ten years.', L('Süren durum: have lived.', 'Rewşa berdewam: have lived.', 'دۆخی بەردەوام: have lived.', 'الحالة المستمرة: have lived.', 'حالت ادامه‌دار: have lived.'))],
        L('have lived + for + süre.', 'have lived + for + dem.', 'have lived + for + ماوە.', 'have lived + for + المدة.', 'have lived + for + مدت.')),
  match=[('ever', L('hiç (soruda)', 'qet (di pirsê de)', 'هیچ کات (لە پرسیاردا)', 'من قبل (في السؤال)', 'تا حالا (در پرسش)')),
         ('never', L('hiç (olumsuz)', 'qet ne…', 'هەرگیز', 'أبدًا', 'هرگز')),
         ('for ten years', L('on yıldır', 'deh sal in', 'ماوەی دە ساڵ', 'لمدة عشر سنوات', 'به مدت ده سال')),
         ('since 2015', L("2015'ten beri", 'ji 2015an ve', 'لە ٢٠١٥ەوە', 'منذ 2015', 'از ۲۰۱۵'))],
  assess=(L("Geçen yıl Ankara'ya gittim.", 'Par ez çûm Enqereyê.', 'پار چووم بۆ ئەنقەرە.', 'ذهبتُ إلى أنقرة في العام الماضي.', 'پارسال به آنکارا رفتم.'), 'I went to Ankara last year.', [
   ('I have gone to Ankara last year.', L('Zaman belli (last year): Past Simple.', 'Dem diyar e (last year): Past Simple.', 'کات دیارە (last year): Past Simple.', 'الوقت محدد (last year): Past Simple.', 'زمان معین است (last year): Past Simple.')),
   ('I have been to Ankara last year.', L('last year ile Present Perfect olmaz.', 'Bi last year re Present Perfect nabe.', 'لەگەڵ last year، Present Perfect نابێت.', 'لا يأتي Present Perfect مع last year.', 'با last year، Present Perfect نمی‌آید.'))],
   L('last year → Past Simple: I went.', 'last year → Past Simple: I went.', 'last year → Past Simple: I went.', 'last year → Past Simple: I went.', 'last year → Past Simple: I went.')),
  tf=(L('Present Perfect: have/has + fiilin üçüncü hâli (I have eaten).', 'Present Perfect: have/has + forma sêyemîn (I have eaten).', 'Present Perfect: have/has + شێوەی سێیەم (I have eaten).', 'Present Perfect: have/has + التصريف الثالث (I have eaten).', 'Present Perfect: have/has + شکل سوم (I have eaten).'), True,
      L('Doğru: I have eaten, she has seen.', 'Rast e: I have eaten, she has seen.', 'ڕاستە: I have eaten، she has seen.', 'صحيح: I have eaten وshe has seen.', 'درست: I have eaten، she has seen.')),
  summary=[L('have/has + V3: I have seen, she has eaten', 'have/has + V3: I have seen, she has eaten', 'have/has + V3: I have seen، she has eaten', 'have/has + V3: I have seen وshe has eaten', 'have/has + V3: I have seen، she has eaten'),
           L('ever / never · for + süre, since + başlangıç · zaman belliyse Past Simple', 'ever / never · for + dem, since + destpêk · heke dem diyar be Past Simple', 'ever / never · for + ماوە، since + سەرەتا · کات دیار بێت Past Simple', 'ever / never · for + المدة وsince + البداية · مع الوقت المحدد Past Simple', 'ever / never · for + مدت، since + آغاز · با زمان معین Past Simple')]),

 # ───────────────────────── A2 · some / any, much / many
 dict(unit='a2.g3', n=2, prereq='a2.g3.l1', minutes=20, difficulty=3,
  title=L('some, any, much, many', 'some, any, much, many', 'some، any، much، many', 'some وany وmuch وmany', 'some، any، much، many'),
  objective=L('Miktar söylerim: biraz, hiç, çok, kaç, ne kadar.', 'Mîqdarê dibêjim: hinek, qet, gelek, çend, çiqas.', 'بڕ دەڵێم: هەندێک، هیچ، زۆر، چەند.', 'أعبّر عن الكمية: بعض، أيّ، كثير، كم.', 'مقدار را می‌گویم: کمی، هیچ، زیاد، چند، چقدر.'),
  outcomes=[L('Olumluda some, olumsuz ve soruda any kullanırım.', 'Di erênî de some, di neyînî û pirsê de any bi kar tînim.', 'لە ئەرێنیدا some و لە نەرێنی و پرسیاردا any بەکاردەهێنم.', 'أستخدم some في الإثبات وany في النفي والسؤال.', 'در جملهٔ مثبت some و در منفی و پرسش any به کار می‌برم.'),
            L('How many…? ve How much…? diye sorarım.', 'Bi How many…? û How much…? dipirsim.', 'بە How many…? و How much…? پرسیار دەکەم.', 'أسأل How many…? وHow much…?', 'How many…? و How much…? می‌پرسم.')],
  review=[L('There is some water. There are two eggs.', 'There is some water. There are two eggs.', 'There is some water. There are two eggs.', 'There is some water. There are two eggs.', 'There is some water. There are two eggs.')],
  intro_title=L('Ne kadar, kaç tane?', 'Çiqas, çend?', 'چەند، چەندە؟', 'كم؟', 'چقدر، چند تا؟'),
  paragraphs=[
   L('some = biraz/birkaç (olumlu cümlede): I have some money. any = hiç/herhangi (olumsuz ve soruda): I don\'t have any money. Are there any eggs? Teklif ve ricada some: Would you like some tea?',
     'some = hinek (di hevoka erênî de): I have some money. any = qet/tu (di neyînî û pirsê de): I don\'t have any money. Are there any eggs? Di pêşniyar û daxwazê de some: Would you like some tea?',
     'some = هەندێک (لە ڕستەی ئەرێنیدا): I have some money. any = هیچ (لە نەرێنی و پرسیاردا): I don\'t have any money. Are there any eggs? لە پێشنیار و داواکاریدا some: Would you like some tea?',
     'some = بعض (في الجملة المثبتة): I have some money. any = أيّ (في النفي والسؤال): I don\'t have any money. Are there any eggs? وفي العرض والطلب نستخدم some: Would you like some tea?',
     'some = کمی/چند (در جملهٔ مثبت): I have some money. any = هیچ (در منفی و پرسش): I don\'t have any money. Are there any eggs? در تعارف و درخواست some: Would you like some tea?'),
   L('Sayılabilen isimler (apple, book, friend) çoğul olur: many apples, How many…? Sayılamayan isimler (water, money, milk, time) çoğul olmaz: much water, How much…? Olumlu cümlede ikisi için de a lot of: a lot of friends, a lot of time.',
     'Navên ku tên jimartin (apple, book, friend) pirjimar dibin: many apples, How many…? Navên ku nayên jimartin (water, money, milk, time) pirjimar nabin: much water, How much…? Di hevoka erênî de ji bo herduyan a lot of: a lot of friends, a lot of time.',
     'ناوە ژمێردراوەکان (apple، book، friend) کۆ دەبن: many apples، How many…? ناوە نەژمێردراوەکان (water، money، milk، time) کۆ نابن: much water، How much…? لە ڕستەی ئەرێنیدا بۆ هەردووکیان a lot of: a lot of friends، a lot of time.',
     'الأسماء المعدودة (apple وbook وfriend) تُجمع: many apples وHow many…? والأسماء غير المعدودة (water وmoney وmilk وtime) لا تُجمع: much water وHow much…? وفي الإثبات نستخدم للنوعين a lot of: a lot of friends وa lot of time.',
     'اسم‌های شمردنی (apple، book، friend) جمع می‌شوند: many apples، How many…? اسم‌های ناشمردنی (water، money، milk، time) جمع نمی‌شوند: much water، How much…? در جملهٔ مثبت برای هر دو a lot of: a lot of friends، a lot of time.')],
  callout=L('How many apples? · How much water? · a lot of', 'How many apples? · How much water? · a lot of', 'How many apples? · How much water? · a lot of', 'How many apples? · How much water? · a lot of', 'How many apples? · How much water? · a lot of'),
  words=['some', 'any', 'much', 'many'],
  sentences=[
   ('I have some money.', L('Biraz param var.', 'Hinek pereyê min heye.', 'هەندێک پارەم هەیە.', 'عندي بعض المال.', 'کمی پول دارم.')),
   ('Are there any eggs?', L('Hiç yumurta var mı?', 'Qet hêk hene?', 'هیچ هێلکە هەیە؟', 'هل يوجد أيّ بيض؟', 'هیچ تخم‌مرغی هست؟')),
   ('How many brothers do you have?', L('Kaç erkek kardeşin var?', 'Çend birayên te hene?', 'چەند برات هەیە؟', 'كم أخًا لديك؟', 'چند برادر داری؟')),
   ('How much water do you drink?', L('Ne kadar su içiyorsun?', 'Tu çiqas av vedixwî?', 'چەند ئاو دەخۆیتەوە؟', 'كم من الماء تشرب؟', 'چقدر آب می‌نوشی؟')),
   ('She has a lot of friends.', L('Onun çok arkadaşı var.', 'Gelek hevalên wê hene.', 'ئەو زۆر هاوڕێی هەیە.', 'لديها الكثير من الأصدقاء.', 'او دوستان زیادی دارد.')),
  ],
  listen=("I don't have any money.", [
   ("I don't have some money.", L('Olumsuzda any.', 'Di neyînîyê de any.', 'لە نەرێنیدا any.', 'في النفي any.', 'در منفی any.')),
   ('I have any money.', L('Olumluda some; burada olumsuz (don\'t) duydun.', 'Di erênîyê de some; li vir te neyînî (don\'t) bihîst.', 'لە ئەرێنیدا some؛ لێرە نەرێنی (don\'t) بیستت.', 'في الإثبات some؛ وهنا سمعت نفيًا (don\'t).', 'در مثبت some؛ اینجا منفی (don\'t) شنیدی.'))],
   L("don't … any = hiç … yok.", "don't … any = qet … tune.", "don't … any = هیچ … نییە.", "don't … any = ليس لدي أيّ …", "don't … any = هیچ … ندارم.")),
  read=(L('Kaç kitabın var?', 'Çend pirtûkên te hene?', 'چەند کتێبت هەیە؟', 'كم كتابًا لديك؟', 'چند کتاب داری؟'), 'How many books do you have?', [
   ('How much books do you have?', L('book sayılır: many.', 'book tê jimartin: many.', 'book دەژمێردرێت: many.', 'book معدود: many.', 'book شمردنی است: many.')),
   ('How many book do you have?', L('many + çoğul: books.', 'many + pirjimar: books.', 'many + کۆ: books.', 'many + جمع: books.', 'many + جمع: books.'))],
   L('How many + çoğul.', 'How many + pirjimar.', 'How many + کۆ.', 'How many + جمع.', 'How many + جمع.')),
  build=(3, 'many', L('water sayılmaz: much.', 'water nayê jimartin: much.', 'water ناژمێردرێت: much.', 'water غير معدود: much.', 'water شمردنی نیست: much.')),
  speaking=(L('Buzdolabında ne var, ne yok? Söyle.', 'Di sarincê de çi heye, çi tune? Bêje.', 'لە سەلاجەکەدا چی هەیە و چی نییە؟ بڵێ.', 'ماذا يوجد في الثلاجة وماذا لا يوجد؟ قل ذلك.', 'در یخچال چه هست و چه نیست؟ بگو.'),
            "There is some milk. There aren't any eggs.",
            L('Biraz süt var. Hiç yumurta yok.', 'Hinek şîr heye. Qet hêk tune ne.', 'هەندێک شیر هەیە. هیچ هێلکە نییە.', 'يوجد بعض الحليب. لا يوجد أيّ بيض.', 'کمی شیر هست. هیچ تخم‌مرغی نیست.')),
  type=(0, ['I have some money.', 'I have some money', "I've got some money.", 'I have got some money.'],
        [('I have any money.', L('Olumlu cümlede some.', 'Di hevoka erênî de some.', 'لە ڕستەی ئەرێنیدا some.', 'في الجملة المثبتة some.', 'در جملهٔ مثبت some.'))],
        L('some = biraz (olumlu).', 'some = hinek (erênî).', 'some = هەندێک (ئەرێنی).', 'some = بعض (إثبات).', 'some = کمی (مثبت).')),
  match=[('How many?', L('Kaç tane?', 'Çend?', 'چەند دانە؟', 'كم (عددًا)؟', 'چند تا؟')),
         ('How much?', L('Ne kadar?', 'Çiqas?', 'چەند؟ (بۆ ئاو، پارە)', 'كم (كميةً)؟', 'چقدر؟')),
         ('a lot of', L('çok', 'gelek', 'زۆر', 'الكثير من', 'زیاد')),
         ('some', L('biraz', 'hinek', 'هەندێک', 'بعض', 'کمی'))],
  assess=(L('Ne kadar zamanın var?', 'Çiqas wextê te heye?', 'چەند کاتت هەیە؟', 'كم من الوقت لديك؟', 'چقدر وقت داری؟'), 'How much time do you have?', [
   ('How many time do you have?', L('time burada sayılmaz: much.', 'time li vir nayê jimartin: much.', 'time لێرە ناژمێردرێت: much.', 'time هنا غير معدود: much.', 'time اینجا شمردنی نیست: much.')),
   ('How much times do you have?', L('Sayılamayan isim çoğul olmaz: time.', 'Navê ku nayê jimartin pirjimar nabe: time.', 'ناوی نەژمێردراو کۆ نابێت: time.', 'غير المعدود لا يُجمع: time.', 'اسم ناشمردنی جمع نمی‌شود: time.'))],
   L('How much + sayılamayan isim.', 'How much + navê ku nayê jimartin.', 'How much + ناوی نەژمێردراو.', 'How much + اسم غير معدود.', 'How much + اسم ناشمردنی.')),
  tf=(L('water sayılamaz; bu yüzden "much water" denir.', 'water nayê jimartin; loma "much water" tê gotin.', 'water ناژمێردرێت؛ بۆیە «much water» دەگوترێت.', 'water غير معدود؛ لذلك نقول «much water».', 'water ناشمردنی است؛ برای همین «much water» می‌گویند.'), True,
      L('Doğru: much water, ama many bottles.', 'Rast e: much water, lê many bottles.', 'ڕاستە: much water، بەڵام many bottles.', 'صحيح: much water لكن many bottles.', 'درست: much water، اما many bottles.')),
  summary=[L('some (olumlu) · any (olumsuz, soru)', 'some (erênî) · any (neyînî, pirs)', 'some (ئەرێنی) · any (نەرێنی، پرسیار)', 'some (إثبات) · any (نفي، سؤال)', 'some (مثبت) · any (منفی، پرسش)'),
           L('many + sayılan çoğul · much + sayılamayan · a lot of ikisi için', 'many + pirjimara ku tê jimartin · much + ya ku nayê jimartin · a lot of ji bo herduyan', 'many + کۆی ژمێردراو · much + نەژمێردراو · a lot of بۆ هەردووکیان', 'many + جمع معدود · much + غير معدود · a lot of للاثنين', 'many + جمع شمردنی · much + ناشمردنی · a lot of برای هر دو')]),

 # ───────────────────────── A2 · phrasal verbs
 dict(unit='a2.g3', n=3, prereq='a2.g3.l2', minutes=20, difficulty=3,
  title=L('get up, turn off: phrasal verbs', 'get up, turn off: phrasal verbs', 'get up، turn off: phrasal verbs', 'get up وturn off: الأفعال المركّبة', 'get up، turn off: فعل‌های دوبخشی'),
  objective=L('Günlük hayatta en sık kullanılan iki parçalı fiilleri (phrasal verbs) tanır ve kullanırım.',
              'Lêkerên du parçeyî (phrasal verbs) yên herî zêde di jiyana rojane de nas dikim û bi kar tînim.',
              'باوترین کردارە دوو بەشییەکانی (phrasal verbs) ژیانی ڕۆژانە دەناسم و بەکاریان دەهێنم.',
              'أعرف أكثر الأفعال المركّبة (phrasal verbs) استعمالًا في الحياة اليومية وأستخدمها.',
              'رایج‌ترین فعل‌های دوبخشی (phrasal verbs) زندگی روزمره را می‌شناسم و به کار می‌برم.'),
  outcomes=[L('get up, turn on, turn off, look for, put on derim.', 'get up, turn on, turn off, look for, put on dibêjim.', 'get up، turn on، turn off، look for، put on دەڵێم.', 'أقول get up وturn on وturn off وlook for وput on.', 'get up، turn on، turn off، look for، put on می‌گویم.'),
            L('Turn it off derim (Turn off it değil).', 'Turn it off dibêjim (ne Turn off it).', 'Turn it off دەڵێم (نەک Turn off it).', 'أقول Turn it off (وليس Turn off it).', 'Turn it off می‌گویم (نه Turn off it).')],
  review=[L('Present Simple: I get up at seven every day.', 'Present Simple: I get up at seven every day.', 'Present Simple: I get up at seven every day.', 'Present Simple: I get up at seven every day.', 'Present Simple: I get up at seven every day.')],
  intro_title=L('Fiil + küçük kelime = yeni anlam', 'Lêker + peyveke biçûk = wateyeke nû', 'کردار + وشەیەکی بچووک = واتایەکی نوێ', 'فعل + كلمة صغيرة = معنى جديد', 'فعل + واژهٔ کوچک = معنای تازه'),
  paragraphs=[
   L('İngilizcede birçok fiil küçük bir kelimeyle (up, on, off, for, back) yeni bir anlam kazanır: get up (kalkmak), turn on (açmak), turn off (kapatmak), look for (aramak), put on (giymek), give back (geri vermek).',
     'Di îngilîzî de gelek lêker bi peyveke biçûk (up, on, off, for, back) wateyeke nû digirin: get up (rabûn), turn on (vêxistin), turn off (vemirandin), look for (lê gerîn), put on (li xwe kirin), give back (vegerandin).',
     'لە ئینگلیزیدا زۆر کردار بە وشەیەکی بچووک (up، on، off، for، back) واتایەکی نوێ وەردەگرن: get up (هەستان)، turn on (هەڵکردن)، turn off (کوژاندنەوە)، look for (گەڕان بە دوایدا)، put on (لەبەرکردن)، give back (گەڕاندنەوە).',
     'في الإنجليزية يكتسب كثير من الأفعال معنى جديدًا مع كلمة صغيرة (up وon وoff وfor وback): get up (ينهض)، turn on (يُشغّل)، turn off (يُطفئ)، look for (يبحث عن)، put on (يلبس)، give back (يُعيد).',
     'در انگلیسی بسیاری از فعل‌ها با یک واژهٔ کوچک (up، on، off، for، back) معنای تازه می‌گیرند: get up (بلند شدن)، turn on (روشن کردن)، turn off (خاموش کردن)، look for (دنبال … گشتن)، put on (پوشیدن)، give back (پس دادن).'),
   L('Parçaları tek tek çevirmek işe yaramaz: look = bakmak, ama look for = aramak. Bunları yeni kelime gibi ezberle.',
     'Wergerandina parçeyan yek bi yek kêr nake: look = nihêrîn, lê look for = lê gerîn. Wan wek peyvên nû jiber bike.',
     'وەرگێڕانی بەشەکان یەک بە یەک سوودی نییە: look = سەیرکردن، بەڵام look for = گەڕان بە دوایدا. وەک وشەی نوێ لەبەریان بکە.',
     'ترجمة الأجزاء كلٌّ على حدة لا تنفع: look = ينظر، لكن look for = يبحث عن. احفظها ككلمات جديدة.',
     'ترجمهٔ جداگانهٔ بخش‌ها فایده ندارد: look = نگاه کردن، اما look for = دنبال … گشتن. آن‌ها را مثل واژهٔ تازه حفظ کن.'),
   L('Nesne ortaya ya da sona gelebilir: Turn off the light. / Turn the light off. Nesne it, them gibi bir zamirse mutlaka ortaya gelir: Turn it off ("Turn off it" denmez).',
     'Bireser dikare di navê de an li dawiyê be: Turn off the light. / Turn the light off. Heke bireser cînavek be (it, them), divê di navê de be: Turn it off ("Turn off it" nayê gotin).',
     'بەرکار دەتوانێت لە ناوەڕاست یان کۆتایی بێت: Turn off the light. / Turn the light off. ئەگەر بەرکار جێناو بێت (it، them) دەبێت لە ناوەڕاست بێت: Turn it off («Turn off it» ناگوترێت).',
     'يمكن أن يأتي المفعول في الوسط أو في الآخر: Turn off the light. / Turn the light off. وإذا كان المفعول ضميرًا (it وthem) فيجب أن يأتي في الوسط: Turn it off (لا نقول «Turn off it»).',
     'مفعول می‌تواند وسط یا آخر بیاید: Turn off the light. / Turn the light off. اگر مفعول ضمیر باشد (it، them) حتماً وسط می‌آید: Turn it off («Turn off it» گفته نمی‌شود).')],
  callout=L('get up · turn on/off · look for · put on · Turn it off', 'get up · turn on/off · look for · put on · Turn it off', 'get up · turn on/off · look for · put on · Turn it off', 'get up · turn on/off · look for · put on · Turn it off', 'get up · turn on/off · look for · put on · Turn it off'),
  words=['get up', 'turn on', 'turn off', 'look for', 'put on'],
  sentences=[
   ('I get up at seven.', L('Yedide kalkarım.', 'Ez saet di heftan de radibim.', 'کاتژمێر حەوت هەڵدەستم.', 'أنهض في الساعة السابعة.', 'ساعت هفت بیدار می‌شوم.')),
   ('Please turn off the light.', L('Lütfen ışığı kapat.', 'Ji kerema xwe ronahiyê vemirîne.', 'تکایە گڵۆپەکە بکوژێنەوە.', 'من فضلك أطفئ الضوء.', 'لطفاً چراغ را خاموش کن.')),
   ("I'm looking for my keys.", L('Anahtarlarımı arıyorum.', 'Ez li mifteyên xwe digerim.', 'بە دوای کلیلەکانمدا دەگەڕێم.', 'أبحث عن مفاتيحي.', 'دنبال کلیدهایم می‌گردم.')),
   ("Put on your coat, it's cold.", L('Montunu giy, hava soğuk.', 'Qapûtê xwe li xwe bike, sar e.', 'قەمسەڵەکەت لەبەر بکە، سەرمایە.', 'البس معطفك، الجو بارد.', 'کتت را بپوش، هوا سرد است.')),
  ],
  listen=('Turn it off.', [
   ('Turn off it.', L('it ortaya gelir: Turn it off.', 'it di navê de tê: Turn it off.', 'it دەکەوێتە ناوەڕاست: Turn it off.', 'it يأتي في الوسط: Turn it off.', 'it وسط می‌آید: Turn it off.')),
   ('Turn it on.', L('on = aç; duyduğun off (kapat).', 'on = vêxe; te off (vemirîne) bihîst.', 'on = هەڵیکە؛ ئەوەی بیستت off (بیکوژێنەوە) بوو.', 'on = شغّل؛ ما سمعته off (أطفئ).', 'on = روشن کن؛ آنچه شنیدی off (خاموش کن) بود.'))],
   L('Turn it off = onu kapat.', 'Turn it off = wê vemirîne.', 'Turn it off = بیکوژێنەوە.', 'Turn it off = أطفئه.', 'Turn it off = خاموشش کن.')),
  read=(L('Kalk! (yataktan)', 'Rabe! (ji nivînan)', 'هەستە! (لە جێگا)', 'انهض! (من السرير)', 'بلند شو! (از رختخواب)'), 'Get up!', [
   ('Get on!', L('get on = (otobüse) binmek.', 'get on = siwar bûn (otobusê).', 'get on = سواربوون (پاس).', 'get on = يركب (الحافلة).', 'get on = سوار شدن (اتوبوس).')),
   ('Give up!', L('give up = vazgeçmek.', 'give up = dev jê berdan.', 'give up = واز هێنان.', 'give up = يستسلم.', 'give up = دست کشیدن.'))],
   L('get up = kalkmak.', 'get up = rabûn.', 'get up = هەستان.', 'get up = ينهض.', 'get up = بلند شدن.')),
  build=(2, 'at', L('look for = aramak (look at = bakmak).', 'look for = lê gerîn (look at = lê nihêrîn).', 'look for = گەڕان بە دوایدا (look at = سەیرکردن).', 'look for = يبحث عن (look at = ينظر إلى).', 'look for = دنبال … گشتن (look at = نگاه کردن).')),
  speaking=(L('Sabahını anlat: ne zaman kalkarsın, ne giyersin?', 'Sibeha xwe vebêje: kengê radibî, çi li xwe dikî?', 'بەیانیت باس بکە: کەی هەڵدەستیت، چی لەبەر دەکەیت؟', 'صِف صباحك: متى تنهض وماذا تلبس؟', 'صبحت را تعریف کن: کی بلند می‌شوی، چه می‌پوشی؟'),
            'I get up at seven. I put on my coat and turn off the lights.',
            L('Yedide kalkarım. Montumu giyer, ışıkları kapatırım.', 'Ez saet di heftan de radibim. Qapûtê xwe li xwe dikim û ronahiyan vedimirînim.', 'کاتژمێر حەوت هەڵدەستم. قەمسەڵەکەم لەبەر دەکەم و گڵۆپەکان دەکوژێنمەوە.', 'أنهض في السابعة. ألبس معطفي وأطفئ الأضواء.', 'ساعت هفت بلند می‌شوم. کتم را می‌پوشم و چراغ‌ها را خاموش می‌کنم.')),
  type=(1, ['Please turn off the light.', 'Please turn the light off.', 'Turn off the light, please.', 'Turn the light off, please.', 'Please turn off the light'],
        [('Please turn on the light.', L('turn on = aç; kapat → turn off.', 'turn on = vêxe; vemirîne → turn off.', 'turn on = هەڵیکە؛ بکوژێنەوە → turn off.', 'turn on = شغّل؛ أطفئ → turn off.', 'turn on = روشن کن؛ خاموش کن → turn off.'))],
        L('turn off = kapatmak.', 'turn off = vemirandin.', 'turn off = کوژاندنەوە.', 'turn off = يُطفئ.', 'turn off = خاموش کردن.')),
  match=[('get up', L('kalkmak', 'rabûn', 'هەستان', 'ينهض', 'بلند شدن')),
         ('turn on', L('açmak (ışık)', 'vêxistin', 'هەڵکردن', 'يُشغّل', 'روشن کردن')),
         ('look for', L('aramak', 'lê gerîn', 'گەڕان بە دوایدا', 'يبحث عن', 'دنبال … گشتن')),
         ('put on', L('giymek', 'li xwe kirin', 'لەبەرکردن', 'يلبس', 'پوشیدن'))],
  assess=(L('Onu kapat.', 'Wê vemirîne.', 'بیکوژێنەوە.', 'أطفئه.', 'خاموشش کن.'), 'Turn it off.', [
   ('Turn off it.', L('Zamir (it) ortaya gelir: Turn it off.', 'Cînav (it) di navê de tê: Turn it off.', 'جێناو (it) دەکەوێتە ناوەڕاست: Turn it off.', 'الضمير (it) في الوسط: Turn it off.', 'ضمیر (it) وسط می‌آید: Turn it off.')),
   ('Turn it on.', L('on = aç.', 'on = vêxe.', 'on = هەڵیکە.', 'on = شغّل.', 'on = روشن کن.'))],
   L('Turn + it + off.', 'Turn + it + off.', 'Turn + it + off.', 'Turn + it + off.', 'Turn + it + off.')),
  tf=(L('"look for" "bakmak" demektir.', '"look for" tê wateya "nihêrîn".', '«look for» واتای «سەیرکردن»ە.', '«look for» تعني «ينظر».', '«look for» یعنی «نگاه کردن».'), False,
      L('Yanlış: look for = aramak; look at = bakmak.', 'Şaş e: look for = lê gerîn; look at = lê nihêrîn.', 'هەڵەیە: look for = گەڕان بە دوایدا؛ look at = سەیرکردن.', 'خطأ: look for = يبحث عن؛ look at = ينظر إلى.', 'نادرست: look for = دنبال … گشتن؛ look at = نگاه کردن.')),
  summary=[L('get up, turn on/off, look for, put on, give back: yeni kelime gibi ezberle', 'get up, turn on/off, look for, put on, give back: wek peyvên nû jiber bike', 'get up، turn on/off، look for، put on، give back: وەک وشەی نوێ لەبەریان بکە', 'get up وturn on/off وlook for وput on وgive back: احفظها ككلمات جديدة', 'get up، turn on/off، look for، put on، give back: مثل واژهٔ تازه حفظ کن'),
           L('Turn off the light = Turn the light off · ama yalnız Turn it off', 'Turn off the light = Turn the light off · lê tenê Turn it off', 'Turn off the light = Turn the light off · بەڵام تەنها Turn it off', 'Turn off the light = Turn the light off · لكن فقط Turn it off', 'Turn off the light = Turn the light off · اما فقط Turn it off')]),
]


# ───────────────────────── İkinci grup (2026-12-03): A1 'g3' ve B1 'g4'
UNITS.update({
    'a1.g3': dict(level='A1', after='a1.g2', icon='🧷',
                  title=L('Dilbilgisi: me/my, şimdi ve her gün, this/that', 'Rêziman: me/my, niha û her roj, this/that',
                          'ڕێزمان: me/my، ئێستا و هەموو ڕۆژێک، this/that', 'القواعد: me/my، الآن وكل يوم، this/that',
                          'دستور زبان: me/my، الان و هر روز، this/that'),
                  title_en='Grammar: pronouns, present continuous, this/that',
                  description=L('zamirler ve iyelik, Present Continuous, this/these/that/those', 'cînav û xwedîtî, Present Continuous, this/these/that/those',
                                'جێناو و خاوەندارێتی، Present Continuous، this/these/that/those', 'الضمائر والملكية، Present Continuous، this/these/that/those',
                                'ضمیرها و مالکیت، Present Continuous، this/these/that/those')),
    'b1.g4': dict(level='B1', after='b1.g3', icon='🏗️',
                  title=L('Dilbilgisi: edilgen, used to, -ing / to', 'Rêziman: pasîf, used to, -ing / to', 'ڕێزمان: نادیار، used to، -ing / to',
                          'القواعد: المبني للمجهول، used to، -ing / to', 'دستور زبان: مجهول، used to، -ing / to'),
                  title_en='Grammar: passive, used to, -ing or to',
                  description=L('was built, is made; eskiden …-erdim; enjoy swimming / want to swim', 'was built, is made; berê min … dikir; enjoy swimming / want to swim',
                                'was built، is made؛ پێشتر … دەکرد؛ enjoy swimming / want to swim', 'was built وis made؛ كنتُ …؛ enjoy swimming / want to swim',
                                'was built، is made؛ قبلاً …می‌کردم؛ enjoy swimming / want to swim')),
})

WORDS.update({
    'me': ('pronoun', '🙋', L(['beni', 'bana'], ['min'], ['من'], ['ـني', 'لي'], ['مرا', 'به من'])),
    'his': ('pronoun', '👨', L(['onun (erkek)'], ['wî (yê wî)'], ['هی ئەو (پیاو)'], ['ـه (له)'], ['مالِ او (مرد)'])),
    'her': ('pronoun', '👩', L(['onu, onun (kadın)'], ['wê'], ['ئەو، هی ئەو (ژن)'], ['ـها'], ['او، مالِ او (زن)'])),
    'their': ('pronoun', '👪', L(['onların'], ['wan (yê wan)'], ['هی ئەوان'], ['ـهم'], ['مالِ آن‌ها'])),
    'now': ('adverb', '⏱️', L(['şimdi'], ['niha'], ['ئێستا'], ['الآن'], ['الان'])),
    'usually': ('adverb', '🔁', L(['genellikle'], ['bi gelemperî'], ['زۆرجار'], ['عادةً'], ['معمولاً'])),
    'always': ('adverb', '♾️', L(['her zaman'], ['her tim'], ['هەمیشە'], ['دائمًا'], ['همیشه'])),
    'this': ('pronoun', '👇', L(['bu'], ['ev'], ['ئەم، ئەمە'], ['هذا، هذه'], ['این'])),
    'that': ('pronoun', '👉', L(['şu, o'], ['ew'], ['ئەو، ئەوە'], ['ذلك، تلك'], ['آن'])),
    'these': ('pronoun', '👇', L(['bunlar'], ['ev (pirjimar)'], ['ئەمانە'], ['هؤلاء'], ['این‌ها'])),
    'those': ('pronoun', '👉', L(['şunlar, onlar'], ['ew (pirjimar)'], ['ئەوانە'], ['أولئك'], ['آن‌ها'])),
    'bridge': ('noun', '🌉', L(['köprü'], ['pir'], ['پرد'], ['جِسْر'], ['پل'])),
    'steal': ('verb', '🦹', L(['çalmak'], ['dizîn'], ['دزین'], ['يسرق'], ['دزدیدن'])),
    'send': ('verb', '📨', L(['göndermek'], ['şandin'], ['ناردن'], ['يُرسل'], ['فرستادن'])),
    'village': ('noun', '🏡', L(['köy'], ['gund'], ['گوند'], ['قرية'], ['روستا'])),
    'piano': ('noun', '🎹', L(['piyano'], ['piyano'], ['پیانۆ'], ['بيانو'], ['پیانو'])),
    'enjoy': ('verb', '😊', L(['-den hoşlanmak', 'keyif almak'], ['kêf jê girtin'], ['چێژ وەرگرتن'], ['يستمتع بـ'], ['لذت بردن'])),
    'want': ('verb', '🙏', L(['istemek'], ['xwestin'], ['ویستن'], ['يريد'], ['خواستن'])),
    'decide': ('verb', '🤔', L(['karar vermek'], ['biryar dan'], ['بڕیاردان'], ['يقرّر'], ['تصمیم گرفتن'])),
    'finish': ('verb', '🏁', L(['bitirmek'], ['qedandin'], ['تەواوکردن'], ['يُنهي'], ['تمام کردن'])),
})

LESSONS += [
 # ───────────────────────── A1 · me, my, his
 dict(unit='a1.g3', n=1, prereq='a1.g2.l3', minutes=20, difficulty=2,
  title=L('me, my, his, her: zamirler ve iyelik', 'me, my, his, her: cînav û xwedîtî', 'me، my، his، her: جێناو و خاوەندارێتی', 'me وmy وhis وher: الضمائر والملكية', 'me، my، his، her: ضمیر و مالکیت'),
  objective=L('"beni, benim, onun" gibi sözleri İngilizcede doğru kelimeyle söylerim.', 'Peyvên wek "min, ya min, ya wî" bi îngilîzî rast dibêjim.',
              'وشەکانی وەک «من، هی من، هی ئەو» بە ئینگلیزی بە دروستی دەڵێم.', 'أقول «ني، لي، ـه» بالكلمة الإنجليزية الصحيحة.', '«مرا، مالِ من، مالِ او» را در انگلیسی درست می‌گویم.'),
  outcomes=[L('She loves me, call him derim.', 'She loves me, call him dibêjim.', 'She loves me، call him دەڵێم.', 'أقول She loves me وcall him.', 'She loves me، call him می‌گویم.'),
            L('his car (erkeğin), her car (kadının), Ali\'s car derim.', 'his car (yê mêr), her car (yê jinê), Ali\'s car dibêjim.', 'his car (پیاو)، her car (ژن)، Ali\'s car دەڵێم.', 'أقول his car (له) وher car (لها) وAli\'s car.', 'his car (مرد)، her car (زن)، Ali\'s car می‌گویم.')],
  review=[L('I, you, he, she, it, we, they', 'I, you, he, she, it, we, they', 'I، you، he، she، it، we، they', 'I وyou وhe وshe وit وwe وthey', 'I، you، he، she، it، we، they')],
  intro_title=L('Beni, benim, onun', 'Min, ya min, ya wî', 'من، هی من، هی ئەو', 'ني، لي، له', 'مرا، مالِ من، مالِ او'),
  paragraphs=[
   L('Türkçede kişi ve iyelik ekleri kelimeye eklenir (beni, kitabım). İngilizcede ayrı kelimelerdir. Özne: I, you, he, she, it, we, they. Nesne: me, you, him, her, it, us, them: She loves me (beni seviyor). Call him (onu ara).',
     'Di îngilîzî de ji bo kirde û bireserê peyvên cuda hene. Kirde: I, you, he, she, it, we, they. Bireser: me, you, him, her, it, us, them: She loves me (ew ji min hez dike). Call him (li wî bigere).',
     'لە ئینگلیزیدا بکەر و بەرکار وشەی جیاوازیان هەیە. بکەر: I، you، he، she، it، we، they. بەرکار: me، you، him، her، it، us، them: She loves me (ئەو منی خۆشدەوێت). Call him (پەیوەندی پێوە بکە).',
     'في العربية تتصل الضمائر بالكلمة (يحبّني، كتابي)، أما في الإنجليزية فهي كلمات منفصلة. الفاعل: I وyou وhe وshe وit وwe وthey. المفعول: me وyou وhim وher وit وus وthem: She loves me (تحبّني). Call him (اتصل به).',
     'در انگلیسی فاعل و مفعول کلمه‌های جدا دارند. فاعل: I، you، he، she، it، we، they. مفعول: me، you، him، her، it، us، them: She loves me (او مرا دوست دارد). Call him (به او زنگ بزن).'),
   L('İyelik: my, your, his, her, its, our, their + isim: my book (kitabım). Türkçede "onun" tek kelimedir; İngilizcede erkek için his (his car), kadın için her (her car).',
     'Xwedîtî: my, your, his, her, its, our, their + nav: my book (pirtûka min). Di kurmancî de jî "wî" (mêr) û "wê" (jin) hene: his car = erebeya wî, her car = erebeya wê.',
     'خاوەندارێتی: my، your، his، her، its، our، their + ناو: my book (کتێبەکەم). لە سۆرانیدا «ـی» بۆ نێر و مێ وەک یەکە؛ لە ئینگلیزیدا بۆ پیاو his (his car) و بۆ ژن her (her car).',
     'الملكية: my وyour وhis وher وits وour وtheir + الاسم: my book (كتابي). his = ـه (للمذكر): his car = سيارته، her = ـها (للمؤنث): her car = سيارتها.',
     'مالکیت: my، your، his، her، its، our، their + اسم: my book (کتابِ من). در فارسی «او» برای مرد و زن یکی است؛ در انگلیسی برای مرد his (his car) و برای زن her (her car).'),
   L('İsimle iyelik \'s ile yapılır: Ali\'s car (Ali\'nin arabası), my mother\'s name (annemin adı).',
     'Xwedîtiya bi navan bi \'s tê çêkirin: Ali\'s car (erebeya Elî), my mother\'s name (navê diya min).',
     'خاوەندارێتی بە ناو بە \'s دەکرێت: Ali\'s car (ئۆتۆمبێلی عەلی)، my mother\'s name (ناوی دایکم).',
     'والملكية مع الأسماء بـ \'s: Ali\'s car (سيارة علي)، my mother\'s name (اسم أمي).',
     'مالکیت با اسم با \'s ساخته می‌شود: Ali\'s car (ماشینِ علی)، my mother\'s name (اسمِ مادرم).')],
  callout=L("I → me → my · he → him → his · she → her · Ali's car", "I → me → my · he → him → his · she → her · Ali's car", "I → me → my · he → him → his · she → her · Ali's car",
            "I → me → my · he → him → his · she → her · Ali's car", "I → me → my · he → him → his · she → her · Ali's car"),
  words=['me', 'his', 'her', 'their'],
  sentences=[
   ('This is my brother. His name is Can.', L('Bu benim erkek kardeşim. Onun adı Can.', 'Ev birayê min e. Navê wî Can e.', 'ئەمە برامە. ناوی جانە.', 'هذا أخي. اسمه جان.', 'این برادر من است. اسمش جان است.')),
   ('Can you help me?', L('Bana yardım eder misin?', 'Tu dikarî alîkariya min bikî?', 'دەتوانیت یارمەتیم بدەیت؟', 'هل يمكنك مساعدتي؟', 'می‌توانی به من کمک کنی؟')),
   ('Her car is red.', L('Onun (kadının) arabası kırmızı.', 'Erebeya wê sor e.', 'ئۆتۆمبێلەکەی ئەو (ژنەکە) سوورە.', 'سيارتها حمراء.', 'ماشینِ او (آن زن) قرمز است.')),
   ('We know them.', L('Onları tanıyoruz.', 'Em wan nas dikin.', 'ئێمە ئەوان دەناسین.', 'نحن نعرفهم.', 'ما آن‌ها را می‌شناسیم.')),
   ("This is Ali's bag.", L("Bu Ali'nin çantası.", 'Ev çenteyê Elî ye.', 'ئەمە جانتای عەلییە.', 'هذه حقيبة علي.', 'این کیفِ علی است.')),
  ],
  listen=('Her car is red.', [
   ('His car is red.', L('his = erkeğin; duyduğun her (kadının).', 'his = yê wî; te her (yê wê) bihîst.', 'his = هی پیاو؛ ئەوەی بیستت her (هی ژن) بوو.', 'his = له (مذكر)؛ ما سمعته her (لها).', 'his = مال مرد؛ آنچه شنیدی her (مال زن) بود.')),
   ('Her cars are red.', L('Çoğul değil: car is.', 'Ne pirjimar e: car is.', 'کۆ نییە: car is.', 'ليست جمعًا: car is.', 'جمع نیست: car is.'))],
   L('her car = onun (kadının) arabası.', 'her car = erebeya wê.', 'her car = ئۆتۆمبێلی ئەو (ژن).', 'her car = سيارتها.', 'her car = ماشینِ او (زن).')),
  read=(L('Bana yardım eder misin?', 'Tu dikarî alîkariya min bikî?', 'دەتوانیت یارمەتیم بدەیت؟', 'هل يمكنك مساعدتي؟', 'می‌توانی به من کمک کنی؟'), 'Can you help me?', [
   ('Can you help I?', L('Nesne: me (I değil).', 'Bireser: me (ne I).', 'بەرکار: me (نەک I).', 'المفعول: me (وليس I).', 'مفعول: me (نه I).')),
   ('Can you help my?', L('my = benim (iyelik); burada me.', 'my = ya min; li vir me.', 'my = هی من؛ لێرە me.', 'my = لي (ملكية)؛ هنا me.', 'my = مالِ من؛ اینجا me.'))],
   L('help me = bana yardım et.', 'help me = alîkariya min bike.', 'help me = یارمەتیم بدە.', 'help me = ساعدني.', 'help me = به من کمک کن.')),
  build=(4, 'Ali', L("Ali'nin = Ali's.", "yê Elî = Ali's.", "هی عەلی = Ali's.", "لعلي = Ali's.", "مالِ علی = Ali's.")),
  speaking=(L('Ailenden birini tanıt.', 'Kesekî ji malbata xwe bide nasîn.', 'کەسێک لە خێزانەکەت بناسێنە.', 'عرّف بفرد من عائلتك.', 'یکی از خانواده‌ات را معرفی کن.'),
            "This is my sister. Her name is Lana. I love her.",
            L('Bu kız kardeşim. Adı Lana. Onu seviyorum.', 'Ev xwişka min e. Navê wê Lana ye. Ez ji wê hez dikim.', 'ئەمە خوشکمە. ناوی لانایە. خۆشم دەوێت.', 'هذه أختي. اسمها لانا. أحبّها.', 'این خواهرم است. اسمش لاناست. دوستش دارم.')),
  type=(3, ['We know them.', 'We know them'],
        [('We know they.', L('Nesne: them (they değil).', 'Bireser: them (ne they).', 'بەرکار: them (نەک they).', 'المفعول: them (وليس they).', 'مفعول: them (نه they).'))],
        L('they → them.', 'they → them.', 'they → them.', 'they → them.', 'they → them.')),
  match=[('me', L('beni, bana', 'min', 'من (بەرکار)', 'ـني / لي', 'مرا، به من')),
         ('him', L('onu (erkek)', 'wî', 'ئەو (پیاو، بەرکار)', 'ـه (هو)', 'او را (مرد)')),
         ('her car', L('onun arabası (kadın)', 'erebeya wê', 'ئۆتۆمبێلی ئەو (ژن)', 'سيارتها', 'ماشینِ او (زن)')),
         ('their', L('onların', 'yê wan', 'هی ئەوان', 'ـهم', 'مالِ آن‌ها'))],
  assess=(L('onun (erkeğin) adı', 'navê wî', 'ناوی ئەو (پیاو)', 'اسمه', 'اسمِ او (مرد)'), 'his name', [
   ('her name', L('her = kadının.', 'her = ya wê (jin).', 'her = هی ژن.', 'her = لها (مؤنث).', 'her = مالِ زن.')),
   ('he name', L('he öznedir; iyelik his.', 'he kirde ye; xwedîtî his.', 'he بکەرە؛ خاوەندارێتی his.', 'he ضمير فاعل؛ الملكية his.', 'he فاعل است؛ مالکیت his.'))],
   L('he → his.', 'he → his.', 'he → his.', 'he → his.', 'he → his.')),
  tf=(L('İngilizcede "onun" için erkekte his, kadında her denir.', 'Di îngilîzî de ji bo mêr his, ji bo jinê her tê gotin.', 'لە ئینگلیزیدا بۆ پیاو his و بۆ ژن her دەگوترێت.', 'في الإنجليزية نقول his للمذكر وher للمؤنث.', 'در انگلیسی برای مرد his و برای زن her گفته می‌شود.'), True,
      L('Doğru: his book (erkek), her book (kadın).', 'Rast e: his book (mêr), her book (jin).', 'ڕاستە: his book (پیاو)، her book (ژن).', 'صحيح: his book (له) وher book (لها).', 'درست: his book (مرد)، her book (زن).')),
  summary=[L('I → me → my · he → him → his · she → her · we → us → our · they → them → their', 'I → me → my · he → him → his · she → her · we → us → our · they → them → their',
             'I → me → my · he → him → his · she → her · we → us → our · they → them → their', 'I → me → my · he → him → his · she → her · we → us → our · they → them → their',
             'I → me → my · he → him → his · she → her · we → us → our · they → them → their'),
           L("İsimle iyelik: Ali's car", "Xwedîtî bi navan: Ali's car", "خاوەندارێتی بە ناو: Ali's car", "الملكية مع الاسم: Ali's car", "مالکیت با اسم: Ali's car")]),

 # ───────────────────────── A1 · I'm working / I work
 dict(unit='a1.g3', n=2, prereq='a1.g3.l1', minutes=20, difficulty=2,
  title=L("I'm working, I work: şimdi ve her gün", "I'm working, I work: niha û her roj", "I'm working، I work: ئێستا و هەموو ڕۆژێک", "I'm working وI work: الآن وكل يوم", "I'm working، I work: الان و هر روز"),
  objective=L('Şu anda olan işi Present Continuous ile, alışkanlığı Present Simple ile söylerim.', 'Karê niha bi Present Continuous, adetê bi Present Simple dibêjim.',
              'کاری ئێستا بە Present Continuous و خوو بە Present Simple دەڵێم.', 'أعبّر عن الحدث الجاري بـ Present Continuous وعن العادة بـ Present Simple.',
              'کار همین حالا را با Present Continuous و عادت را با Present Simple می‌گویم.'),
  outcomes=[L("I'm cooking now derim.", "I'm cooking now dibêjim.", "I'm cooking now دەڵێم.", "أقول I'm cooking now.", "I'm cooking now می‌گویم."),
            L('every day, usually ile Present Simple kullanırım.', 'Bi every day, usually re Present Simple bi kar tînim.', 'لەگەڵ every day و usually، Present Simple بەکاردەهێنم.', 'أستخدم Present Simple مع every day وusually.', 'با every day و usually از Present Simple استفاده می‌کنم.')],
  review=[L('Present Simple: I work, she works.', 'Present Simple: I work, she works.', 'Present Simple: I work، she works.', 'Present Simple: I work وshe works.', 'Present Simple: I work، she works.')],
  intro_title=L('Şimdi mi, her zaman mı?', 'Niha an her tim?', 'ئێستا یان هەمیشە؟', 'الآن أم دائمًا؟', 'الان یا همیشه؟'),
  paragraphs=[
   L("Şu anda olan iş için Present Continuous: am/is/are + fiil-ing: I am working (çalışıyorum), she is reading (okuyor). Kısaca: I'm, she's, they're.",
     "Ji bo karê ku niha dibe Present Continuous: am/is/are + lêker-ing: I am working (ez niha dixebitim), she is reading (ew dixwîne). Kurt: I'm, she's, they're.",
     "بۆ کارێک کە ئێستا ڕوودەدات Present Continuous: am/is/are + کردار-ing: I am working (ئێستا کار دەکەم)، she is reading (دەخوێنێتەوە). کورت: I'm، she's، they're.",
     "للحدث الجاري الآن نستخدم Present Continuous: am/is/are + الفعل-ing: I am working (أعمل الآن)، she is reading (تقرأ الآن). الاختصار: I'm وshe's وthey're.",
     "برای کاری که همین حالا انجام می‌شود Present Continuous: am/is/are + فعل-ing: I am working (دارم کار می‌کنم)، she is reading (دارد می‌خواند). کوتاه: I'm، she's، they're."),
   L("Her zaman, düzenli yapılan iş için Present Simple: I work every day (her gün çalışırım), she reads books. Türkçede ikisi de çoğu zaman '-iyor' ile söylenir; İngilizcede ayrılır.",
     "Ji bo karê ku her tim, bi rêkûpêk tê kirin Present Simple: I work every day (ez her roj dixebitim), she reads books. Di kurmancî de herdu jî bi gelemperî bi 'di-' tên gotin; di îngilîzî de ji hev cuda ne.",
     "بۆ کارێک کە هەمیشە و بە ڕێکی دەکرێت Present Simple: I work every day (هەموو ڕۆژێک کار دەکەم)، she reads books. لە کوردیدا هەردووکیان زۆرجار بە «دە-» دەگوترێن؛ لە ئینگلیزیدا جیاوازن.",
     "للعادة والتكرار نستخدم Present Simple: I work every day (أعمل كل يوم)، she reads books. في العربية يعبّر المضارع عن الاثنين، أما الإنجليزية ففيها زمنان.",
     "برای کار همیشگی و تکراری Present Simple: I work every day (هر روز کار می‌کنم)، she reads books. فارسی برای «همین حالا» «دارم … می‌کنم» دارد؛ انگلیسی هم دو زمان جدا دارد."),
   L("İpucu kelimeler: now, at the moment, Look! → -ing; every day, usually, always, on Mondays → Present Simple. Olumsuz ve soru: I'm not working. Are you working? / I don't work. Do you work?",
     "Peyvên alîkar: now, at the moment, Look! → -ing; every day, usually, always, on Mondays → Present Simple. Neyînî û pirs: I'm not working. Are you working? / I don't work. Do you work?",
     "وشە یارمەتیدەرەکان: now، at the moment، Look! → -ing؛ every day، usually، always، on Mondays → Present Simple. نەرێنی و پرسیار: I'm not working. Are you working? / I don't work. Do you work?",
     "كلمات مساعدة: now وat the moment وLook! → -ing؛ every day وusually وalways وon Mondays → Present Simple. النفي والسؤال: I'm not working. Are you working? / I don't work. Do you work?",
     "کلمه‌های راهنما: now، at the moment، Look! → -ing؛ every day، usually، always، on Mondays → Present Simple. منفی و پرسش: I'm not working. Are you working? / I don't work. Do you work?")],
  callout=L("now: I'm working · every day: I work", "now: I'm working · every day: I work", "now: I'm working · every day: I work", "now: I'm working · every day: I work", "now: I'm working · every day: I work"),
  words=['now', 'usually', 'always'],
  sentences=[
   ("I'm cooking now.", L('Şu anda yemek yapıyorum.', 'Ez niha xwarinê çêdikim.', 'ئێستا خواردن لێدەنێم.', 'أطبخ الآن.', 'الان دارم آشپزی می‌کنم.')),
   ('She works in a hospital.', L('Bir hastanede çalışıyor.', 'Ew li nexweşxaneyekê dixebite.', 'ئەو لە نەخۆشخانەیەک کار دەکات.', 'هي تعمل في مستشفى.', 'او در یک بیمارستان کار می‌کند.')),
   ("Look! It's raining.", L('Bak! Yağmur yağıyor.', 'Binêre! Baran dibare.', 'سەیر بکە! باران دەبارێت.', 'انظر! إنها تمطر.', 'نگاه کن! دارد باران می‌آید.')),
   ('We usually walk to school.', L('Okula genellikle yürüyerek gideriz.', 'Em bi gelemperî bi peyatî diçin dibistanê.', 'ئێمە زۆرجار بە پێ دەچینە قوتابخانە.', 'عادةً نمشي إلى المدرسة.', 'ما معمولاً پیاده به مدرسه می‌رویم.')),
   ('What are you doing?', L('Ne yapıyorsun? (şu an)', 'Tu niha çi dikî?', 'ئێستا چی دەکەیت؟', 'ماذا تفعل الآن؟', 'داری چه کار می‌کنی؟')),
  ],
  listen=("I'm cooking now.", [
   ('I cook now.', L("now ile -ing: I'm cooking.", "Bi now re -ing: I'm cooking.", "لەگەڵ now، -ing: I'm cooking.", "مع now نستخدم -ing: I'm cooking.", "با now، -ing: I'm cooking.")),
   ("I'm looking now.", L('look = bakmak; duyduğun cooking.', 'look = nihêrîn; te cooking bihîst.', 'look = سەیرکردن؛ ئەوەی بیستت cooking بوو.', 'look = ينظر؛ ما سمعته cooking.', 'look = نگاه کردن؛ آنچه شنیدی cooking بود.'))],
   L("I'm cooking = şu an yemek yapıyorum.", "I'm cooking = ez niha xwarinê çêdikim.", "I'm cooking = ئێستا خواردن لێدەنێم.", "I'm cooking = أطبخ الآن.", "I'm cooking = دارم آشپزی می‌کنم.")),
  read=(L('Bak! Yağmur yağıyor.', 'Binêre! Baran dibare.', 'سەیر بکە! باران دەبارێت.', 'انظر! إنها تمطر.', 'نگاه کن! دارد باران می‌آید.'), "Look! It's raining.", [
   ('Look! It rains.', L('Şu an oluyor: -ing.', 'Niha dibe: -ing.', 'ئێستا ڕوودەدات: -ing.', 'يحدث الآن: -ing.', 'همین حالا است: -ing.')),
   ('Look! It raining.', L("is eksik: It's raining.", "is kêm e: It's raining.", "is ونە: It's raining.", "تنقص is: It's raining.", "is جا افتاده: It's raining."))],
   L("is + -ing: It's raining.", "is + -ing: It's raining.", "is + -ing: It's raining.", "is + -ing: It's raining.", "is + -ing: It's raining.")),
  build=(3, 'walking', L('usually = alışkanlık: Present Simple.', 'usually = adet: Present Simple.', 'usually = خوو: Present Simple.', 'usually = عادة: Present Simple.', 'usually = عادت: Present Simple.')),
  speaking=(L('Şu anda ne yapıyorsun, her gün ne yaparsın? Söyle.', 'Tu niha çi dikî, her roj çi dikî? Bêje.', 'ئێستا چی دەکەیت و هەموو ڕۆژێک چی دەکەیت؟ بڵێ.', 'ماذا تفعل الآن وماذا تفعل كل يوم؟ قل ذلك.', 'الان چه می‌کنی و هر روز چه می‌کنی؟ بگو.'),
            "I'm learning English now. I usually read in the evening.",
            L('Şu an İngilizce öğreniyorum. Akşamları genellikle okurum.', 'Ez niha îngilîzî hîn dibim. Ez bi gelemperî êvaran dixwînim.', 'ئێستا ئینگلیزی فێر دەبم. زۆرجار ئێواران دەخوێنمەوە.', 'أتعلم الإنجليزية الآن. عادةً أقرأ في المساء.', 'الان دارم انگلیسی یاد می‌گیرم. معمولاً عصرها می‌خوانم.')),
  type=(4, ['What are you doing?', 'What are you doing', "What're you doing?"],
        [('What do you doing?', L('Şu an için: are you doing.', 'Ji bo niha: are you doing.', 'بۆ ئێستا: are you doing.', 'للآن: are you doing.', 'برای الان: are you doing.'))],
        L('are + you + -ing?', 'are + you + -ing?', 'are + you + -ing?', 'are + you + -ing?', 'are + you + -ing?')),
  match=[("I'm working", L('çalışıyorum (şu an)', 'ez niha dixebitim', 'ئێستا کار دەکەم', 'أعمل الآن', 'دارم کار می‌کنم')),
         ('I work', L('çalışırım (her gün)', 'ez (her roj) dixebitim', '(هەموو ڕۆژێک) کار دەکەم', 'أعمل (كل يوم)', '(هر روز) کار می‌کنم')),
         ('now', L('şimdi', 'niha', 'ئێستا', 'الآن', 'الان')),
         ('usually', L('genellikle', 'bi gelemperî', 'زۆرجار', 'عادةً', 'معمولاً'))],
  assess=(L('Her pazartesi yüzerim.', 'Ez her duşemê avjeniyê dikim.', 'هەموو دووشەممەیەک مەلە دەکەم.', 'أسبح كل يوم اثنين.', 'هر دوشنبه شنا می‌کنم.'), 'I swim every Monday.', [
   ("I'm swimming every Monday.", L('Alışkanlık: Present Simple.', 'Adet: Present Simple.', 'خوو: Present Simple.', 'عادة: Present Simple.', 'عادت: Present Simple.')),
   ('I swimming every Monday.', L('Alışkanlıkta: I swim.', 'Di adetê de: I swim.', 'بۆ خوو: I swim.', 'في العادة: I swim.', 'برای عادت: I swim.'))],
   L('every Monday → I swim.', 'every Monday → I swim.', 'every Monday → I swim.', 'every Monday → I swim.', 'every Monday → I swim.')),
  tf=(L('"I am work" doğru bir cümledir.', '"I am work" hevokeke rast e.', '«I am work» ڕستەیەکی دروستە.', '«I am work» جملة صحيحة.', '«I am work» جملهٔ درستی است.'), False,
      L("Yanlış: I'm working (şu an) ya da I work (her zaman).", "Şaş e: I'm working (niha) an I work (her tim).", "هەڵەیە: I'm working (ئێستا) یان I work (هەمیشە).", "خطأ: I'm working (الآن) أو I work (دائمًا).", "نادرست: I'm working (الان) یا I work (همیشه).")),
  summary=[L("Şu an: am/is/are + -ing (I'm working)", "Niha: am/is/are + -ing (I'm working)", "ئێستا: am/is/are + -ing (I'm working)", "الآن: am/is/are + -ing (I'm working)", "الان: am/is/are + -ing (I'm working)"),
           L('Her zaman: Present Simple (I work, she works)', 'Her tim: Present Simple (I work, she works)', 'هەمیشە: Present Simple (I work، she works)', 'دائمًا: Present Simple (I work وshe works)', 'همیشه: Present Simple (I work، she works)')]),

 # ───────────────────────── A1 · this / that / these / those
 dict(unit='a1.g3', n=3, prereq='a1.g3.l2', minutes=15, difficulty=2,
  title=L('this, that, these, those', 'this, that, these, those', 'this، that، these، those', 'this وthat وthese وthose', 'this، that، these، those'),
  objective=L('Yakındaki ve uzaktaki şeyleri tekil ve çoğul olarak gösteririm.', 'Tiştên nêzîk û dûr bi yekjimar û pirjimar nîşan didim.', 'شتی نزیک و دوور بە تاک و کۆ نیشان دەدەم.', 'أشير إلى القريب والبعيد مفردًا وجمعًا.', 'چیزهای نزدیک و دور را به صورت مفرد و جمع نشان می‌دهم.'),
  outcomes=[L('this book, that house derim.', 'this book, that house dibêjim.', 'this book، that house دەڵێم.', 'أقول this book وthat house.', 'this book، that house می‌گویم.'),
            L('these books, those houses derim.', 'these books, those houses dibêjim.', 'these books، those houses دەڵێم.', 'أقول these books وthose houses.', 'these books، those houses می‌گویم.')],
  review=[L('a, an, the; çoğul: books, children.', 'a, an, the; pirjimar: books, children.', 'a، an، the؛ کۆ: books، children.', 'a وan وthe؛ الجمع: books وchildren.', 'a، an، the؛ جمع: books، children.')],
  intro_title=L('Bu, şu, bunlar, şunlar', 'Ev, ew', 'ئەمە، ئەوە، ئەمانە، ئەوانە', 'هذا، ذلك، هؤلاء، أولئك', 'این، آن، این‌ها، آن‌ها'),
  paragraphs=[
   L("Yakındaki şey için this (bu), uzaktaki için that (şu, o): this book, that house. Çoğulda these (bunlar), those (şunlar): these books, those houses. Dikkat: Türkçede 'bu kitaplar' derken 'bu' değişmez; İngilizcede this → these olur.",
     "Ji bo tiştê nêzîk this (ev), ji bo yê dûr that (ew): this book, that house. Di pirjimarê de these, those: these books, those houses. Di kurmancî de 'ev pirtûk' ji bo yek û gelek jî tê gotin; di îngilîzî de this → these dibe.",
     "بۆ شتی نزیک this (ئەم … ە)، بۆ دوور that (ئەو … ە): this book (ئەم کتێبە)، that house (ئەو خانووە). بۆ کۆ these (ئەمانە)، those (ئەوانە): these books، those houses.",
     "للقريب this (هذا/هذه) وللبعيد that (ذلك/تلك): this book وthat house. وفي الجمع these (هؤلاء/هذه) وthose (أولئك/تلك): these books وthose houses. لا فرق بين المذكر والمؤنث في الإنجليزية.",
     "برای نزدیک this (این) و برای دور that (آن): this book، that house. در جمع these و those: these books، those houses. در فارسی «این کتاب‌ها» می‌گوییم و «این» عوض نمی‌شود؛ در انگلیسی this → these می‌شود."),
   L("Tek başına da kullanılır: What's this? (Bu ne?) — It's a pen. Who's that? (Şu kim?) — That's my teacher.",
     "Bi tenê jî tê bikaranîn: What's this? (Ev çi ye?) — It's a pen. Who's that? (Ew kî ye?) — That's my teacher.",
     "بە تەنیاش بەکاردێت: What's this? (ئەمە چییە؟) — It's a pen. Who's that? (ئەوە کێیە؟) — That's my teacher.",
     "وتُستخدم وحدها أيضًا: What's this? (ما هذا؟) — It's a pen. Who's that? (من ذلك؟) — That's my teacher.",
     "تنها هم می‌آید: What's this? (این چیست؟) — It's a pen. Who's that? (آن کیست؟) — That's my teacher.")],
  callout=L('this / these: yakın · that / those: uzak', 'this / these: nêzîk · that / those: dûr', 'this / these: نزیک · that / those: دوور', 'this / these: قريب · that / those: بعيد', 'this / these: نزدیک · that / those: دور'),
  words=['this', 'that', 'these', 'those'],
  sentences=[
   ('This is my house.', L('Bu benim evim.', 'Ev mala min e.', 'ئەمە ماڵی منە.', 'هذا بيتي.', 'این خانهٔ من است.')),
   ('That man is a doctor.', L('Şu adam doktor.', 'Ew mêr bijîşk e.', 'ئەو پیاوە دکتۆرە.', 'ذلك الرجل طبيب.', 'آن مرد دکتر است.')),
   ('These shoes are new.', L('Bu ayakkabılar yeni.', 'Ev pêlav nû ne.', 'ئەم پێڵاوانە نوێن.', 'هذه الأحذية جديدة.', 'این کفش‌ها نو هستند.')),
   ('Are those your children?', L('Şunlar senin çocukların mı?', 'Ma ew zarokên te ne?', 'ئەوانە منداڵەکانی تۆن؟', 'هل أولئك أطفالك؟', 'آن‌ها بچه‌های تو هستند؟')),
  ],
  listen=('These shoes are new.', [
   ('This shoe is new.', L('Duyduğun çoğul: these shoes.', 'Te pirjimar bihîst: these shoes.', 'ئەوەی بیستت کۆ بوو: these shoes.', 'ما سمعته جمع: these shoes.', 'آنچه شنیدی جمع بود: these shoes.')),
   ('Those shoes are new.', L('those = şunlar (uzak); duyduğun these.', 'those = ew (dûr); te these bihîst.', 'those = ئەوانە (دوور)؛ ئەوەی بیستت these بوو.', 'those = أولئك (بعيد)؛ ما سمعته these.', 'those = آن‌ها (دور)؛ آنچه شنیدی these بود.'))],
   L('these = bunlar (yakın, çoğul).', 'these = ev (nêzîk, pirjimar).', 'these = ئەمانە (نزیک، کۆ).', 'these = هؤلاء/هذه (قريب، جمع).', 'these = این‌ها (نزدیک، جمع).')),
  read=(L('Şu adam doktor.', 'Ew mêr bijîşk e.', 'ئەو پیاوە دکتۆرە.', 'ذلك الرجل طبيب.', 'آن مرد دکتر است.'), 'That man is a doctor.', [
   ('Those man is a doctor.', L('Tekil: that.', 'Yekjimar: that.', 'تاک: that.', 'مفرد: that.', 'مفرد: that.')),
   ('That man is doctor.', L('Meslekten önce a: a doctor.', 'Berî pîşeyê a: a doctor.', 'پێش پیشە a: a doctor.', 'قبل المهنة a: a doctor.', 'قبل از شغل a: a doctor.'))],
   L('that + tekil; a doctor.', 'that + yekjimar; a doctor.', 'that + تاک؛ a doctor.', 'that + مفرد؛ a doctor.', 'that + مفرد؛ a doctor.')),
  build=(2, 'this', L('Çoğul: these.', 'Pirjimar: these.', 'کۆ: these.', 'جمع: these.', 'جمع: these.')),
  speaking=(L('Odandaki iki şeyi göster ve söyle.', 'Du tiştên di odeya xwe de nîşan bide û bêje.', 'دوو شت لە ژوورەکەتدا نیشان بدە و بڵێ.', 'أشر إلى شيئين في غرفتك وقل ما هما.', 'دو چیز را در اتاقت نشان بده و بگو.'),
            'This is my phone. Those are my books.',
            L('Bu benim telefonum. Şunlar benim kitaplarım.', 'Ev telefona min e. Ew pirtûkên min in.', 'ئەمە مۆبایلەکەمە. ئەوانە کتێبەکانمن.', 'هذا هاتفي. تلك كتبي.', 'این تلفن من است. آن‌ها کتاب‌های من هستند.')),
  type=(0, ['This is my house.', 'This is my house', 'This is my home.'],
        [('These is my house.', L('Tekil: this is.', 'Yekjimar: this is.', 'تاک: this is.', 'مفرد: this is.', 'مفرد: this is.'))],
        L('this + is.', 'this + is.', 'this + is.', 'this + is.', 'this + is.')),
  match=[('this', L('bu', 'ev (yek, nêzîk)', 'ئەمە', 'هذا / هذه', 'این')),
         ('these', L('bunlar', 'ev (gelek, nêzîk)', 'ئەمانە', 'هؤلاء', 'این‌ها')),
         ('that', L('şu, o', 'ew (yek, dûr)', 'ئەوە', 'ذلك / تلك', 'آن')),
         ('those', L('şunlar', 'ew (gelek, dûr)', 'ئەوانە', 'أولئك', 'آن‌ها'))],
  assess=(L('Bunlar ne?', 'Ev çi ne?', 'ئەمانە چین؟', 'ما هذه؟', 'این‌ها چیست؟'), 'What are these?', [
   ('What is these?', L('these çoğul: are.', 'these pirjimar e: are.', 'these کۆیە: are.', 'these جمع: are.', 'these جمع است: are.')),
   ('What are this?', L('Çoğul: these.', 'Pirjimar: these.', 'کۆ: these.', 'جمع: these.', 'جمع: these.'))],
   L('these + are.', 'these + are.', 'these + are.', 'these + are.', 'these + are.')),
  tf=(L('"these book" doğrudur.', '"these book" rast e.', '«these book» ڕاستە.', '«these book» صحيحة.', '«these book» درست است.'), False,
      L('Yanlış: these + çoğul: these books.', 'Şaş e: these + pirjimar: these books.', 'هەڵەیە: these + کۆ: these books.', 'خطأ: these + جمع: these books.', 'نادرست: these + جمع: these books.')),
  summary=[L('this (bu) · these (bunlar) · that (şu) · those (şunlar)', 'this · these (nêzîk) · that · those (dûr)', 'this (ئەمە) · these (ئەمانە) · that (ئەوە) · those (ئەوانە)', 'this (هذا) · these (هؤلاء) · that (ذلك) · those (أولئك)', 'this (این) · these (این‌ها) · that (آن) · those (آن‌ها)'),
           L('these / those + çoğul isim + are', 'these / those + navê pirjimar + are', 'these / those + ناوی کۆ + are', 'these / those + اسم جمع + are', 'these / those + اسم جمع + are')]),

 # ───────────────────────── B1 · passive
 dict(unit='b1.g4', n=1, prereq='b1.g3.l2', minutes=25, difficulty=3,
  title=L('It was built in 1950: edilgen yapı', 'It was built in 1950: avaniya pasîf', 'It was built in 1950: پێکهاتەی نادیار', 'It was built in 1950: المبني للمجهول', 'It was built in 1950: ساخت مجهول'),
  objective=L('İşi yapanı değil işin kendisini anlatırım: is made, was built, will be sent.', 'Ne kesê ku kar dike, karê bi xwe vedibêjim: is made, was built, will be sent.',
              'خودی کارەکە باس دەکەم نەک ئەنجامدەرەکەی: is made، was built، will be sent.', 'أصف الحدث لا الفاعل: is made وwas built وwill be sent.', 'خود کار را می‌گویم نه کننده را: is made، was built، will be sent.'),
  outcomes=[L('English is spoken here, it was built in 1950 derim.', 'English is spoken here, it was built in 1950 dibêjim.', 'English is spoken here، it was built in 1950 دەڵێم.', 'أقول English is spoken here وit was built in 1950.', 'English is spoken here، it was built in 1950 می‌گویم.'),
            L('İşi yapanı by ile eklerim.', 'Kesê ku kar kiriye bi by lê zêde dikim.', 'ئەنجامدەر بە by زیاد دەکەم.', 'أضيف الفاعل بـ by.', 'کننده را با by اضافه می‌کنم.')],
  review=[L('V3: made, built, written, stolen, sent', 'V3: made, built, written, stolen, sent', 'V3: made، built، written، stolen، sent', 'V3: made وbuilt وwritten وstolen وsent', 'V3: made، built، written، stolen، sent')],
  intro_title=L('Yapıldı, gönderilir', 'Hate çêkirin, tê şandin', 'دروست کرا، دەنێردرێت', 'بُنِي، يُرسَل', 'ساخته شد، فرستاده می‌شود'),
  paragraphs=[
   L('Edilgen (passive) yapıda işi yapan değil, işin kendisi önemlidir: be + fiilin üçüncü hâli (V3). Şimdi: English is spoken here (burada İngilizce konuşulur). Geçmiş: This house was built in 1990 (bu ev 1990\'da yapıldı).',
     'Di avaniya pasîf (passive) de ne kesê ku kar dike, karê bi xwe girîng e: be + forma sêyemîn a lêkerê (V3). Niha: English is spoken here (li vir bi îngilîzî tê axaftin). Borî: This house was built in 1990 (ev xanî di 1990an de hate çêkirin).',
     'لە پێکهاتەی نادیار (passive) خودی کارەکە گرنگە نەک ئەنجامدەرەکەی: be + شێوەی سێیەمی کردار (V3). ئێستا: English is spoken here (لێرە بە ئینگلیزی قسە دەکرێت). ڕابردوو: This house was built in 1990 (ئەم خانووە لە ١٩٩٠ دروست کرا).',
     'في المبني للمجهول (passive) يهمّنا الحدث لا الفاعل: be + التصريف الثالث (V3). في الحاضر: English is spoken here (تُتكلَّم الإنجليزية هنا). في الماضي: This house was built in 1990 (بُني هذا البيت عام 1990).',
     'در ساخت مجهول (passive) خود کار مهم است نه کننده‌اش: be + شکل سوم فعل (V3). حال: English is spoken here (اینجا انگلیسی صحبت می‌شود). گذشته: This house was built in 1990 (این خانه در ۱۹۹۰ ساخته شد).'),
   L('Türkçedeki -il/-in eki gibidir: yapılır, yapıldı. İşi yapanı söylemek istersek by: The novel was written by Yaşar Kemal.',
     'Wek "tê/hate … kirin" a kurmancî ye. Heke em bixwazin kesê ku kar kiriye bêjin by: The novel was written by Mehmed Uzun.',
     'وەک «دەکرێت / کرا»ی کوردییە. ئەگەر بمانەوێت ئەنجامدەر بڵێین by: The poem was written by Sherko Bekas.',
     'وإذا أردنا ذكر الفاعل نستخدم by: The novel was written by Naguib Mahfouz.',
     'مثل «ساخته می‌شود / ساخته شد» در فارسی است. اگر بخواهیم کننده را بگوییم by: The novel was written by Sadegh Hedayat.'),
   L('Zamanı be gösterir: is/are (şimdi), was/were (geçmiş), will be (gelecek): The results will be announced tomorrow.',
     'Dem bi be tê nîşandan: is/are (niha), was/were (borî), will be (pêşeroj): The results will be announced tomorrow.',
     'کات لە be دەردەکەوێت: is/are (ئێستا)، was/were (ڕابردوو)، will be (داهاتوو): The results will be announced tomorrow.',
     'الزمن يظهر في be: is/are (حاضر)، was/were (ماضٍ)، will be (مستقبل): The results will be announced tomorrow.',
     'زمان را be نشان می‌دهد: is/are (حال)، was/were (گذشته)، will be (آینده): The results will be announced tomorrow.')],
  callout=L('is made · was built · will be sent · by …', 'is made · was built · will be sent · by …', 'is made · was built · will be sent · by …', 'is made · was built · will be sent · by …', 'is made · was built · will be sent · by …'),
  words=['bridge', 'steal', 'send'],
  sentences=[
   ('English is spoken in many countries.', L('İngilizce birçok ülkede konuşulur.', 'Îngilîzî li gelek welatan tê axaftin.', 'ئینگلیزی لە زۆر وڵاتدا قسەی پێدەکرێت.', 'تُتكلَّم الإنجليزية في بلدان كثيرة.', 'انگلیسی در کشورهای زیادی صحبت می‌شود.')),
   ('This bridge was built in 1950.', L("Bu köprü 1950'de yapıldı.", 'Ev pir di 1950an de hate çêkirin.', 'ئەم پردە لە ١٩٥٠ دروست کرا.', 'بُني هذا الجسر عام 1950.', 'این پل در ۱۹۵۰ ساخته شد.')),
   ('My bike was stolen yesterday.', L('Bisikletim dün çalındı.', 'Duh bîsîkleta min hate dizîn.', 'دوێنێ پاسکیلەکەم دزرا.', 'سُرقت دراجتي أمس.', 'دیروز دوچرخه‌ام دزدیده شد.')),
   ('The letters are sent every morning.', L('Mektuplar her sabah gönderilir.', 'Name her sibê têne şandin.', 'نامەکان هەموو بەیانییەک دەنێردرێن.', 'تُرسَل الرسائل كل صباح.', 'نامه‌ها هر صبح فرستاده می‌شوند.')),
  ],
  listen=('My bike was stolen yesterday.', [
   ('My bike is stolen yesterday.', L('yesterday → geçmiş: was.', 'yesterday → borî: was.', 'yesterday → ڕابردوو: was.', 'yesterday → ماضٍ: was.', 'yesterday → گذشته: was.')),
   ('My bike was stole yesterday.', L('be + V3: stolen.', 'be + V3: stolen.', 'be + V3: stolen.', 'be + V3: stolen.', 'be + V3: stolen.'))],
   L('was + stolen = çalındı.', 'was + stolen = hate dizîn.', 'was + stolen = دزرا.', 'was + stolen = سُرِق.', 'was + stolen = دزدیده شد.')),
  read=(L("Bu köprü 1950'de yapıldı.", 'Ev pir di 1950an de hate çêkirin.', 'ئەم پردە لە ١٩٥٠ دروست کرا.', 'بُني هذا الجسر عام 1950.', 'این پل در ۱۹۵۰ ساخته شد.'), 'This bridge was built in 1950.', [
   ('This bridge built in 1950.', L('Edilgende be gerekir: was built.', 'Di pasîfê de be lazim e: was built.', 'لە نادیاردا be پێویستە: was built.', 'المجهول يحتاج be: was built.', 'در مجهول be لازم است: was built.')),
   ('This bridge was build in 1950.', L('V3: built.', 'V3: built.', 'V3: built.', 'V3: built.', 'V3: built.'))],
   L('was + built.', 'was + built.', 'was + built.', 'was + built.', 'was + built.')),
  build=(0, 'speaks', L('is + V3: is spoken.', 'is + V3: is spoken.', 'is + V3: is spoken.', 'is + V3: is spoken.', 'is + V3: is spoken.')),
  speaking=(L('Şehrinde eski bir yapıyı anlat: ne zaman yapıldı?', 'Avahiyeke kevn a bajarê xwe vebêje: kengê hate çêkirin?', 'باڵەخانەیەکی کۆنی شارەکەت باس بکە: کەی دروست کرا؟', 'صِف بناءً قديمًا في مدينتك: متى بُني؟', 'یک بنای قدیمی شهرت را توصیف کن: کی ساخته شد؟'),
            'The old bridge in my city was built a long time ago. It is visited by many tourists.',
            L('Şehrimdeki eski köprü uzun zaman önce yapıldı. Birçok turist tarafından ziyaret edilir.', 'Pira kevn a bajarê min demeke dirêj berê hate çêkirin. Gelek geştyar serdana wê dikin.', 'پردە کۆنەکەی شارەکەم لە مێژە دروست کراوە. زۆر گەشتیار سەردانی دەکەن.', 'بُني الجسر القديم في مدينتي منذ زمن طويل. ويزوره سياح كثيرون.', 'پل قدیمی شهرم مدت‌ها پیش ساخته شد. گردشگران زیادی از آن دیدن می‌کنند.')),
  type=(3, ['The letters are sent every morning.', 'The letters are sent every morning', 'Letters are sent every morning.'],
        [('The letters is sent every morning.', L('letters çoğul: are.', 'letters pirjimar e: are.', 'letters کۆیە: are.', 'letters جمع: are.', 'letters جمع است: are.'))],
        L('are + sent.', 'are + sent.', 'are + sent.', 'are + sent.', 'are + sent.')),
  match=[('is made', L('yapılır', 'tê çêkirin', 'دروست دەکرێت', 'يُصنَع', 'ساخته می‌شود')),
         ('was built', L('inşa edildi', 'hate avakirin', 'بنیات نرا', 'بُنِي', 'بنا شد')),
         ('will be sent', L('gönderilecek', 'dê bê şandin', 'دەنێردرێت (داهاتوو)', 'سيُرسَل', 'فرستاده خواهد شد')),
         ('by', L('tarafından', 'ji aliyê … ve', 'لەلایەن … ەوە', 'من قِبَل', 'توسط'))],
  assess=(L("Bu araba Almanya'da yapılır.", 'Ev erebe li Almanyayê tê çêkirin.', 'ئەم ئۆتۆمبێلە لە ئەڵمانیا دروست دەکرێت.', 'تُصنع هذه السيارة في ألمانيا.', 'این ماشین در آلمان ساخته می‌شود.'), 'This car is made in Germany.', [
   ('This car makes in Germany.', L('Araba kendisi yapmaz: is made.', 'Erebe bi xwe çênake: is made.', 'ئۆتۆمبێل خۆی دروست ناکات: is made.', 'السيارة لا تَصنع: is made.', 'ماشین خودش نمی‌سازد: is made.')),
   ('This car is make in Germany.', L('is + V3: made.', 'is + V3: made.', 'is + V3: made.', 'is + V3: made.', 'is + V3: made.'))],
   L('is + made.', 'is + made.', 'is + made.', 'is + made.', 'is + made.')),
  tf=(L('Edilgen yapı: be + fiilin üçüncü hâli (was built).', 'Avaniya pasîf: be + forma sêyemîn (was built).', 'پێکهاتەی نادیار: be + شێوەی سێیەم (was built).', 'المبني للمجهول: be + التصريف الثالث (was built).', 'ساخت مجهول: be + شکل سوم (was built).'), True,
      L('Doğru: is made, was built, will be sent.', 'Rast e: is made, was built, will be sent.', 'ڕاستە: is made، was built، will be sent.', 'صحيح: is made وwas built وwill be sent.', 'درست: is made، was built، will be sent.')),
  summary=[L('Edilgen: be + V3 (is made, was built, will be sent)', 'Pasîf: be + V3 (is made, was built, will be sent)', 'نادیار: be + V3 (is made، was built، will be sent)', 'المجهول: be + V3 (is made وwas built وwill be sent)', 'مجهول: be + V3 (is made، was built، will be sent)'),
           L('İşi yapan: by …', 'Kesê ku kar kiriye: by …', 'ئەنجامدەر: by …', 'الفاعل: by …', 'کننده: by …')]),

 # ───────────────────────── B1 · used to
 dict(unit='b1.g4', n=2, prereq='b1.g4.l1', minutes=20, difficulty=3,
  title=L('I used to…: eskiden yapardım', 'I used to…: berê min dikir', 'I used to…: پێشتر دەمکرد', 'I used to…: كنتُ أفعل', 'I used to…: قبلاً می‌کردم'),
  objective=L('Geçmişte alışkanlık olan ama artık olmayan şeyleri used to ile anlatırım.', 'Adetên berê yên ku êdî nemane bi used to vedibêjim.', 'خووە کۆنەکان کە ئێستا نەماون بە used to باس دەکەم.', 'أصف عادات الماضي التي انتهت بـ used to.', 'عادت‌های گذشته را که دیگر نیستند با used to می‌گویم.'),
  outcomes=[L('I used to live in a village derim.', 'I used to live in a village dibêjim.', 'I used to live in a village دەڵێم.', 'أقول I used to live in a village.', 'I used to live in a village می‌گویم.'),
            L("didn't use to ve Did you use to…? kurarım.", "didn't use to û Did you use to…? çêdikim.", "didn't use to و Did you use to…? دروست دەکەم.", "أكوّن didn't use to وDid you use to…?", "didn't use to و Did you use to…? می‌سازم.")],
  review=[L('Past Simple: I lived, I didn\'t live, Did you live?', 'Past Simple: I lived, I didn\'t live, Did you live?', 'Past Simple: I lived، I didn\'t live، Did you live?', 'Past Simple: I lived وI didn\'t live وDid you live?', 'Past Simple: I lived، I didn\'t live، Did you live?')],
  intro_title=L('Eskiden', 'Berê', 'پێشتر', 'في الماضي', 'قبلاً'),
  paragraphs=[
   L("used to + yalın fiil, geçmişte alışkanlık olan ama artık olmayan şeyi anlatır: I used to smoke (eskiden sigara içerdim — artık içmiyorum). Türkçedeki '-ardı/-erdi' gibidir: eskiden giderdim.",
     "used to + lêkera xwerû, adeta berê ku êdî nemaye nîşan dide: I used to smoke (berê min cixare dikişand — êdî nakişînim). Wek 'berê ez diçûm' a kurmancî ye.",
     "used to + کرداری سادە، خووێکی ڕابردوو دەردەبڕێت کە ئێستا نەماوە: I used to smoke (پێشتر جگەرەم دەکێشا — ئێستا نایکێشم). وەک «پێشتر دەچووم»ی کوردییە.",
     "used to + الفعل المجرد يعبّر عن عادة في الماضي انتهت: I used to smoke (كنتُ أدخّن — لم أعد أدخّن). يشبه «كان + المضارع» في العربية: كنتُ أذهب.",
     "used to + فعل ساده عادتی در گذشته را نشان می‌دهد که دیگر نیست: I used to smoke (قبلاً سیگار می‌کشیدم — دیگر نمی‌کشم). مثل «قبلاً می‌رفتم» در فارسی است."),
   L("Olumsuz ve soru did ile kurulur, used to → use to olur: I didn't use to like coffee. Did you use to live here? Bugünkü alışkanlık için used to kullanılmaz: I usually get up early.",
     "Neyînî û pirs bi did çêdibin, used to → use to: I didn't use to like coffee. Did you use to live here? Ji bo adeta niha used to nayê bikaranîn: I usually get up early.",
     "نەرێنی و پرسیار بە did دروست دەبن، used to → use to: I didn't use to like coffee. Did you use to live here? بۆ خووی ئێستا used to بەکارنایەت: I usually get up early.",
     "النفي والسؤال بـ did وتصير used to → use to: I didn't use to like coffee. Did you use to live here? ولا تُستخدم للعادة الحالية: I usually get up early.",
     "منفی و پرسش با did ساخته می‌شود و used to → use to: I didn't use to like coffee. Did you use to live here? برای عادت کنونی used to به کار نمی‌رود: I usually get up early."),
   L("Karıştırma: be used to + -ing = bir şeye alışkın olmak: I'm used to getting up early (erken kalkmaya alışkınım).",
     "Tevlihev neke: be used to + -ing = hînî tiştekî bûn: I'm used to getting up early (ez hînî zû rabûnê bûme).",
     "تێکەڵی مەکە: be used to + -ing = ڕاهاتن لەسەر شتێک: I'm used to getting up early (ڕاهاتووم زوو هەستم).",
     "لا تخلط: be used to + -ing = معتاد على: I'm used to getting up early (أنا معتاد على الاستيقاظ مبكرًا).",
     "قاطی نکن: be used to + -ing = عادت داشتن به: I'm used to getting up early (به زود بیدار شدن عادت دارم).")],
  callout=L('I used to … = eskiden …-erdim', 'I used to … = berê min … dikir', 'I used to … = پێشتر … دەمکرد', 'I used to … = كنتُ …', 'I used to … = قبلاً …می‌کردم'),
  words=['village', 'piano'],
  sentences=[
   ('I used to live in a village.', L('Eskiden bir köyde yaşardım.', 'Berê ez li gundekî dijiyam.', 'پێشتر لە گوندێک دەژیام.', 'كنتُ أعيش في قرية.', 'قبلاً در یک روستا زندگی می‌کردم.')),
   ('She used to play the piano.', L('Eskiden piyano çalardı.', 'Berê wê piyano lêdixist.', 'پێشتر پیانۆی دەژەند.', 'كانت تعزف على البيانو.', 'او قبلاً پیانو می‌زد.')),
   ("We didn't use to have a car.", L('Eskiden arabamız yoktu.', 'Berê erebeya me tune bû.', 'پێشتر ئۆتۆمبێلمان نەبوو.', 'لم تكن لدينا سيارة من قبل.', 'قبلاً ماشین نداشتیم.')),
   ('Did you use to walk to school?', L('Eskiden okula yürüyerek mi giderdin?', 'Berê tu bi peyatî diçûyî dibistanê?', 'پێشتر بە پێ دەچوویتە قوتابخانە؟', 'هل كنت تمشي إلى المدرسة؟', 'قبلاً پیاده به مدرسه می‌رفتی؟')),
  ],
  listen=('She used to play the piano.', [
   ('She uses to play the piano.', L('used to geçmiş alışkanlıktır; "uses to" denmez.', 'used to adeta berê ye; "uses to" nayê gotin.', 'used to خووی ڕابردووە؛ «uses to» ناگوترێت.', 'used to لعادة الماضي؛ لا نقول «uses to».', 'used to برای عادت گذشته است؛ «uses to» گفته نمی‌شود.')),
   ('She used to play the guitar.', L('guitar = gitar; duyduğun piano.', 'guitar = gîtar; te piano bihîst.', 'guitar = گیتار؛ ئەوەی بیستت piano بوو.', 'guitar = غيتار؛ ما سمعته piano.', 'guitar = گیتار؛ آنچه شنیدی piano بود.'))],
   L('used to play = eskiden çalardı.', 'used to play = berê lêdixist.', 'used to play = پێشتر دەیژەند.', 'used to play = كانت تعزف.', 'used to play = قبلاً می‌زد.')),
  read=(L('Eskiden bir köyde yaşardım.', 'Berê ez li gundekî dijiyam.', 'پێشتر لە گوندێک دەژیام.', 'كنتُ أعيش في قرية.', 'قبلاً در یک روستا زندگی می‌کردم.'), 'I used to live in a village.', [
   ('I used to living in a village.', L('used to + yalın fiil: live.', 'used to + lêkera xwerû: live.', 'used to + کرداری سادە: live.', 'used to + الفعل المجرد: live.', 'used to + فعل ساده: live.')),
   ('I use to live in a village.', L('Olumlu cümlede used to (-d ile).', 'Di hevoka erênî de used to (bi -d).', 'لە ڕستەی ئەرێنیدا used to (بە -d).', 'في الإثبات used to (مع -d).', 'در جملهٔ مثبت used to (با -d).'))],
   L('used to + live.', 'used to + live.', 'used to + live.', 'used to + live.', 'used to + live.')),
  build=(2, 'used', L("didn't'ten sonra use to (d yok).", "Piştî didn't use to (bê d).", "دوای didn't، use to (بێ d).", "بعد didn't تأتي use to (بلا d).", "بعد از didn't، use to (بدون d).")),
  speaking=(L('Çocukken ne yapardın? İki şey söyle.', 'Dema tu zarok bûyî te çi dikir? Du tiştan bêje.', 'کاتێک منداڵ بوویت چیت دەکرد؟ دوو شت بڵێ.', 'ماذا كنت تفعل عندما كنت طفلًا؟ قل شيئين.', 'بچه که بودی چه کار می‌کردی؟ دو چیز بگو.'),
            "When I was a child, I used to play football every day. I didn't use to like vegetables.",
            L('Çocukken her gün futbol oynardım. Sebze sevmezdim.', 'Dema ez zarok bûm, min her roj futbol dilîst. Min ji sebzeyan hez nedikir.', 'کاتێک منداڵ بووم، هەموو ڕۆژێک تۆپی پێم دەکرد. حەزم لە سەوزە نەدەکرد.', 'عندما كنت طفلًا، كنت ألعب كرة القدم كل يوم. لم أكن أحب الخضار.', 'بچه که بودم هر روز فوتبال بازی می‌کردم. سبزیجات دوست نداشتم.')),
  type=(0, ['I used to live in a village.', 'I used to live in a village'],
        [('I used to living in a village.', L('used to + yalın fiil.', 'used to + lêkera xwerû.', 'used to + کرداری سادە.', 'used to + الفعل المجرد.', 'used to + فعل ساده.'))],
        L('used to + live.', 'used to + live.', 'used to + live.', 'used to + live.', 'used to + live.')),
  match=[('I used to', L('eskiden …-erdim', 'berê min … dikir', 'پێشتر … دەمکرد', 'كنتُ …', 'قبلاً …می‌کردم')),
         ("I didn't use to", L('eskiden …-mezdim', 'berê min … nedikir', 'پێشتر … نەمدەکرد', 'لم أكن …', 'قبلاً …نمی‌کردم')),
         ("I'm used to", L('…-e alışkınım', 'ez hînî … bûme', 'ڕاهاتووم لەسەر …', 'أنا معتاد على …', 'به … عادت دارم')),
         ('I usually', L('genellikle …-irim', 'bi gelemperî ez …', 'زۆرجار …', 'عادةً …', 'معمولاً …'))],
  assess=(L('Eskiden kahve sevmezdim.', 'Berê min ji qehweyê hez nedikir.', 'پێشتر حەزم لە قاوە نەدەکرد.', 'لم أكن أحب القهوة.', 'قبلاً قهوه دوست نداشتم.'), "I didn't use to like coffee.", [
   ("I didn't used to like coffee.", L("didn't'ten sonra use (d yok).", "Piştî didn't use (bê d).", "دوای didn't، use (بێ d).", "بعد didn't تأتي use (بلا d).", "بعد از didn't، use (بدون d).")),
   ('I used to not liking coffee.', L("Olumsuz did ile: didn't use to like.", "Neyînî bi did: didn't use to like.", "نەرێنی بە did: didn't use to like.", "النفي بـ did: didn't use to like.", "منفی با did: didn't use to like."))],
   L("didn't use to + yalın fiil.", "didn't use to + lêkera xwerû.", "didn't use to + کرداری سادە.", "didn't use to + الفعل المجرد.", "didn't use to + فعل ساده.")),
  tf=(L('"I used to get up early" bugünkü alışkanlığı anlatır.', '"I used to get up early" adeta niha vedibêje.', '«I used to get up early» خووی ئێستا باس دەکات.', '«I used to get up early» تصف عادة حالية.', '«I used to get up early» عادت کنونی را می‌گوید.'), False,
      L('Yanlış: geçmişteki, artık olmayan alışkanlık. Bugün için: I usually get up early.', 'Şaş e: adeta berê ye ku êdî nemaye. Ji bo niha: I usually get up early.', 'هەڵەیە: خووی ڕابردووە کە ئێستا نەماوە. بۆ ئێستا: I usually get up early.', 'خطأ: عادة في الماضي انتهت. للحاضر: I usually get up early.', 'نادرست: عادت گذشته است که دیگر نیست. برای حال: I usually get up early.')),
  summary=[L('used to + yalın fiil = eskiden …-erdi (artık değil)', 'used to + lêkera xwerû = berê … dikir (êdî na)', 'used to + کرداری سادە = پێشتر … دەکرد (ئێستا نا)', 'used to + الفعل المجرد = كان … (لم يعد)', 'used to + فعل ساده = قبلاً …می‌کرد (دیگر نه)'),
           L("didn't use to · Did you use to …? · be used to + -ing = alışkın olmak", "didn't use to · Did you use to …? · be used to + -ing = hînbûyî bûn", "didn't use to · Did you use to …? · be used to + -ing = ڕاهاتوو بوون", "didn't use to · Did you use to …? · be used to + -ing = معتاد على", "didn't use to · Did you use to …? · be used to + -ing = عادت داشتن")]),

 # ───────────────────────── B1 · -ing / to
 dict(unit='b1.g4', n=3, prereq='b1.g4.l2', minutes=20, difficulty=3,
  title=L('enjoy swimming, want to swim: -ing mi, to mu?', 'enjoy swimming, want to swim: -ing an to?', 'enjoy swimming، want to swim: -ing یان to؟', 'enjoy swimming وwant to swim: -ing أم to؟', 'enjoy swimming، want to swim: -ing یا to؟'),
  objective=L('Fiilden sonra -ing mi to mu geleceğini bilirim.', 'Dizanim piştî lêkerê -ing an to tê.', 'دەزانم دوای کردار -ing یان to دێت.', 'أعرف متى يأتي بعد الفعل -ing ومتى to.', 'می‌دانم بعد از فعل -ing می‌آید یا to.'),
  outcomes=[L('I enjoy cooking, she wants to learn derim.', 'I enjoy cooking, she wants to learn dibêjim.', 'I enjoy cooking، she wants to learn دەڵێم.', 'أقول I enjoy cooking وshe wants to learn.', 'I enjoy cooking، she wants to learn می‌گویم.'),
            L('Edatlardan sonra -ing kullanırım: before going out.', 'Piştî daçekan -ing bi kar tînim: before going out.', 'دوای ئامرازەکان -ing بەکاردەهێنم: before going out.', 'أستخدم -ing بعد حروف الجر: before going out.', 'بعد از حرف اضافه -ing به کار می‌برم: before going out.')],
  review=[L('used to + yalın fiil; be used to + -ing', 'used to + lêkera xwerû; be used to + -ing', 'used to + کرداری سادە؛ be used to + -ing', 'used to + الفعل المجرد؛ be used to + -ing', 'used to + فعل ساده؛ be used to + -ing')],
  intro_title=L('İki fiil yan yana', 'Du lêker li cem hev', 'دوو کردار لە پاڵ یەک', 'فعلان متتاليان', 'دو فعل پشت سر هم'),
  paragraphs=[
   L('Bazı fiillerden sonra -ing gelir: enjoy, like, love, hate, finish, stop, mind: I enjoy swimming (yüzmekten hoşlanırım). Bazılarından sonra to + fiil: want, need, decide, hope, plan, learn, would like: I want to swim (yüzmek istiyorum).',
     'Piştî hin lêkeran -ing tê: enjoy, like, love, hate, finish, stop, mind: I enjoy swimming (ez ji avjeniyê kêf digirim). Piştî hinan to + lêker: want, need, decide, hope, plan, learn, would like: I want to swim (ez dixwazim avjeniyê bikim).',
     'دوای هەندێک کردار -ing دێت: enjoy، like، love، hate، finish، stop، mind: I enjoy swimming (چێژ لە مەلەکردن وەردەگرم). دوای هەندێکی تر to + کردار: want، need، decide، hope، plan، learn، would like: I want to swim (دەمەوێت مەلە بکەم).',
     'بعد بعض الأفعال يأتي -ing: enjoy وlike وlove وhate وfinish وstop وmind: I enjoy swimming (أستمتع بالسباحة). وبعد أخرى to + الفعل: want وneed وdecide وhope وplan وlearn وwould like: I want to swim (أريد أن أسبح).',
     'بعد از بعضی فعل‌ها -ing می‌آید: enjoy، like، love، hate، finish، stop، mind: I enjoy swimming (از شنا لذت می‌برم). بعد از بعضی دیگر to + فعل: want، need، decide، hope، plan، learn، would like: I want to swim (می‌خواهم شنا کنم).'),
   L('Edatlardan (in, of, about, without, before, after) sonra hep -ing gelir: I\'m interested in learning English. Before going out, close the window.',
     'Piştî daçekan (in, of, about, without, before, after) her tim -ing tê: I\'m interested in learning English. Before going out, close the window.',
     'دوای ئامرازەکان (in، of، about، without، before، after) هەمیشە -ing دێت: I\'m interested in learning English. Before going out, close the window.',
     'وبعد حروف الجر (in وof وabout وwithout وbefore وafter) يأتي دائمًا -ing: I\'m interested in learning English. Before going out, close the window.',
     'بعد از حرف اضافه (in، of، about، without، before، after) همیشه -ing می‌آید: I\'m interested in learning English. Before going out, close the window.'),
   L('Ezber ipucu: istek, plan, karar → to (want to, decide to); zevk, bitiş → -ing (enjoy -ing, finish -ing). like ve love ikisini de alabilir: I like swimming / I like to swim.',
     'Şîreta jiberkirinê: xwestin, plan, biryar → to (want to, decide to); kêf, qedandin → -ing (enjoy -ing, finish -ing). like û love herduyan digirin: I like swimming / I like to swim.',
     'ئامۆژگاری: ویستن، پلان، بڕیار → to (want to، decide to)؛ چێژ، تەواوکردن → -ing (enjoy -ing، finish -ing). like و love هەردووکیان وەردەگرن: I like swimming / I like to swim.',
     'نصيحة للحفظ: الرغبة والخطة والقرار → to (want to وdecide to)؛ المتعة والانتهاء → -ing (enjoy -ing وfinish -ing). أما like وlove فتقبلان الاثنين: I like swimming / I like to swim.',
     'نکتهٔ حفظ: خواستن، برنامه، تصمیم → to (want to، decide to)؛ لذت، تمام کردن → -ing (enjoy -ing، finish -ing). like و love هر دو را می‌گیرند: I like swimming / I like to swim.')],
  callout=L('enjoy swimming · want to swim · interested in learning', 'enjoy swimming · want to swim · interested in learning', 'enjoy swimming · want to swim · interested in learning', 'enjoy swimming · want to swim · interested in learning', 'enjoy swimming · want to swim · interested in learning'),
  words=['enjoy', 'want', 'decide', 'finish'],
  sentences=[
   ('I enjoy cooking for my friends.', L('Arkadaşlarım için yemek yapmaktan hoşlanırım.', 'Ez ji çêkirina xwarinê ji bo hevalên xwe kêf digirim.', 'چێژ لە خواردن لێنان بۆ هاوڕێکانم وەردەگرم.', 'أستمتع بالطبخ لأصدقائي.', 'از آشپزی برای دوستانم لذت می‌برم.')),
   ('She wants to learn Kurdish.', L('Kürtçe öğrenmek istiyor.', 'Ew dixwaze kurdî hîn bibe.', 'دەیەوێت کوردی فێر ببێت.', 'تريد أن تتعلم الكردية.', 'او می‌خواهد کردی یاد بگیرد.')),
   ('We decided to move to a new city.', L('Yeni bir şehre taşınmaya karar verdik.', 'Me biryar da ku em biçin bajarekî nû.', 'بڕیارماندا بگوازینەوە بۆ شارێکی نوێ.', 'قرّرنا الانتقال إلى مدينة جديدة.', 'تصمیم گرفتیم به شهر جدیدی نقل مکان کنیم.')),
   ('He finished writing his report.', L('Raporunu yazmayı bitirdi.', 'Wî nivîsandina rapora xwe qedand.', 'نووسینی ڕاپۆرتەکەی تەواو کرد.', 'أنهى كتابة تقريره.', 'او نوشتن گزارشش را تمام کرد.')),
   ("I'm interested in learning languages.", L('Dil öğrenmekle ilgileniyorum.', 'Ez bi hînbûna zimanan re eleqedar im.', 'حەزم لە فێربوونی زمانەکانە.', 'أنا مهتم بتعلم اللغات.', 'به یادگیری زبان‌ها علاقه دارم.')),
  ],
  listen=('She wants to learn Kurdish.', [
   ('She wants learning Kurdish.', L('want + to + fiil.', 'want + to + lêker.', 'want + to + کردار.', 'want + to + الفعل.', 'want + to + فعل.')),
   ('She wants to learn English.', L('Duyduğun Kurdish.', 'Te Kurdish bihîst.', 'ئەوەی بیستت Kurdish بوو.', 'ما سمعته Kurdish.', 'آنچه شنیدی Kurdish بود.'))],
   L('wants to learn = öğrenmek istiyor.', 'wants to learn = dixwaze hîn bibe.', 'wants to learn = دەیەوێت فێر ببێت.', 'wants to learn = تريد أن تتعلم.', 'wants to learn = می‌خواهد یاد بگیرد.')),
  read=(L('Raporunu yazmayı bitirdi.', 'Wî nivîsandina rapora xwe qedand.', 'نووسینی ڕاپۆرتەکەی تەواو کرد.', 'أنهى كتابة تقريره.', 'او نوشتن گزارشش را تمام کرد.'), 'He finished writing his report.', [
   ('He finished to write his report.', L('finish + -ing.', 'finish + -ing.', 'finish + -ing.', 'finish + -ing.', 'finish + -ing.')),
   ('He finished write his report.', L('finish + -ing: writing.', 'finish + -ing: writing.', 'finish + -ing: writing.', 'finish + -ing: writing.', 'finish + -ing: writing.'))],
   L('finish + writing.', 'finish + writing.', 'finish + writing.', 'finish + writing.', 'finish + writing.')),
  build=(2, 'moving', L('decide + to + fiil.', 'decide + to + lêker.', 'decide + to + کردار.', 'decide + to + الفعل.', 'decide + to + فعل.')),
  speaking=(L('Neyi yapmaktan hoşlanırsın, gelecek yıl ne yapmak istersin?', 'Tu ji çi kêf digirî, sala bê dixwazî çi bikî?', 'چێژ لە چی وەردەگریت و ساڵی داهاتوو دەتەوێت چی بکەیت؟', 'ماذا تستمتع بفعله، وماذا تريد أن تفعل في السنة القادمة؟', 'از انجام چه کاری لذت می‌بری و سال آینده می‌خواهی چه کنی؟'),
            'I enjoy reading books. Next year I want to travel to Spain.',
            L("Kitap okumaktan hoşlanırım. Gelecek yıl İspanya'ya gitmek istiyorum.", 'Ez ji xwendina pirtûkan kêf digirim. Sala bê ez dixwazim biçim Spanyayê.', 'چێژ لە خوێندنەوەی کتێب وەردەگرم. ساڵی داهاتوو دەمەوێت گەشت بکەم بۆ ئیسپانیا.', 'أستمتع بقراءة الكتب. في السنة القادمة أريد أن أسافر إلى إسبانيا.', 'از کتاب خواندن لذت می‌برم. سال آینده می‌خواهم به اسپانیا سفر کنم.')),
  type=(4, ["I'm interested in learning languages.", 'I am interested in learning languages.', "I'm interested in learning languages"],
        [("I'm interested in learn languages.", L('Edattan (in) sonra -ing: learning.', 'Piştî daçekê (in) -ing: learning.', 'دوای ئامراز (in)، -ing: learning.', 'بعد حرف الجر (in) يأتي -ing: learning.', 'بعد از حرف اضافه (in)، -ing: learning.'))],
        L('in + -ing.', 'in + -ing.', 'in + -ing.', 'in + -ing.', 'in + -ing.')),
  match=[('enjoy', L('-den hoşlanmak (+ -ing)', 'kêf jê girtin (+ -ing)', 'چێژ وەرگرتن (+ -ing)', 'يستمتع بـ (+ -ing)', 'لذت بردن (+ -ing)')),
         ('want', L('istemek (+ to)', 'xwestin (+ to)', 'ویستن (+ to)', 'يريد (+ to)', 'خواستن (+ to)')),
         ('finish', L('bitirmek (+ -ing)', 'qedandin (+ -ing)', 'تەواوکردن (+ -ing)', 'يُنهي (+ -ing)', 'تمام کردن (+ -ing)')),
         ('decide', L('karar vermek (+ to)', 'biryar dan (+ to)', 'بڕیاردان (+ to)', 'يقرّر (+ to)', 'تصمیم گرفتن (+ to)'))],
  assess=(L('Çıkmadan önce ışığı kapat.', 'Berî derketinê ronahiyê vemirîne.', 'پێش چوونە دەرەوە گڵۆپەکە بکوژێنەوە.', 'أطفئ الضوء قبل الخروج.', 'قبل از بیرون رفتن چراغ را خاموش کن.'), 'Turn off the light before going out.', [
   ('Turn off the light before go out.', L('Edattan (before) sonra -ing.', 'Piştî daçekê (before) -ing.', 'دوای ئامراز (before)، -ing.', 'بعد حرف الجر (before) يأتي -ing.', 'بعد از حرف اضافه (before)، -ing.')),
   ('Turn off the light before to go out.', L('before + -ing (to yok).', 'before + -ing (bê to).', 'before + -ing (بێ to).', 'before + -ing (بلا to).', 'before + -ing (بدون to).'))],
   L('before + going.', 'before + going.', 'before + going.', 'before + going.', 'before + going.')),
  tf=(L('"I want swimming" doğru bir cümledir.', '"I want swimming" hevokeke rast e.', '«I want swimming» ڕستەیەکی دروستە.', '«I want swimming» جملة صحيحة.', '«I want swimming» جملهٔ درستی است.'), False,
      L('Yanlış: want + to: I want to swim.', 'Şaş e: want + to: I want to swim.', 'هەڵەیە: want + to: I want to swim.', 'خطأ: want + to: I want to swim.', 'نادرست: want + to: I want to swim.')),
  summary=[L('-ing: enjoy, finish, stop, mind + edatlardan sonra (in, before, after…)', '-ing: enjoy, finish, stop, mind + piştî daçekan (in, before, after…)', '-ing: enjoy، finish، stop، mind + دوای ئامرازەکان (in، before، after…)', '-ing: enjoy وfinish وstop وmind + بعد حروف الجر (in وbefore وafter…)', '-ing: enjoy، finish، stop، mind + بعد از حرف اضافه (in، before، after…)'),
           L('to + fiil: want, need, decide, hope, plan, would like', 'to + lêker: want, need, decide, hope, plan, would like', 'to + کردار: want، need، decide، hope، plan، would like', 'to + الفعل: want وneed وdecide وhope وplan وwould like', 'to + فعل: want، need، decide، hope، plan، would like')]),
]


def slug(s):
    return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')


def segments(text):
    out = []
    for i, w in enumerate(text.split(' ')):
        if i: out.append({'text': ' '})
        out.append({'text': w})
    return out


def words_of(sentence):
    return re.sub(r'[.!?]+$', '', sentence).replace(',', '').split(' ')


def opts(src, correct, wrong, lang='en'):
    o = [{'id': 'a', 'text': correct, 'lang': lang}]
    for i, (t, why) in enumerate(wrong):
        o.append({'id': 'bc'[i], 'text': t, 'lang': lang, 'why': {src: why[src]}})
    return o


def ensure_words(lex):
    by = {}
    for e in lex['entries']: by.setdefault(e['lemma'].lower(), []).append(e)
    ids, changed = {}, 0
    for lemma, (pos, image, glosses) in WORDS.items():
        full = [e for e in by.get(lemma, []) if all(e['senses'][0]['glosses'].get(s) for s in SRCS)]
        if full:
            ids[lemma] = full[0]['id']; continue
        part = by.get(lemma, [])
        if part and glosses:
            g = part[0]['senses'][0]['glosses']
            for s in SRCS:
                if not g.get(s): g[s] = glosses[s]; changed += 1
            ids[lemma] = part[0]['id']; continue
        if not glosses: raise SystemExit(f'Sözlükte eksik ve çevirisiz: {lemma}')
        eid = f'en.gr.{slug(lemma)}'
        if not any(e['id'] == eid for e in lex['entries']):
            lex['entries'].append({'id': eid, 'lemma': lemma, 'pos': pos,
                                   'senses': [{'id': f'{eid}.1', 'glosses': {s: glosses[s] for s in SRCS}}],
                                   'tags': ['grammar'], 'image': image})
            changed += 1
        ids[lemma] = eid
    return ids, changed


def lesson_json(src, spec, word_ids):
    t = T[src]
    unit = spec['unit']
    lvl, u = unit.split('.')
    lid = f'{src}-en.{unit}.l{spec["n"]}'
    xp = f'{src}en.{lvl}{u}l{spec["n"]}'
    q = lambda s: t['quote'].format(s)
    sents = spec['sentences']
    secs = []
    secs.append({'id': 'review', 'type': 'review', 'slot': 'review', 'title': {src: t['review']}, 'points': [{src: p[src]} for p in spec['review']]})
    secs.append({'id': 'intro', 'type': 'explanation', 'slot': 'explanation', 'title': {src: spec['intro_title'][src]},
                 'paragraphs': [{src: p[src]} for p in spec['paragraphs']], 'callout': {src: spec['callout'][src]}})
    secs.append({'id': 'words', 'type': 'vocabulary', 'slot': 'vocabulary', 'title': {src: t['words']}, 'words': [{'entryId': word_ids[w]} for w in spec['words']]})
    secs.append({'id': 'sentences', 'type': 'sentences', 'slot': 'sentences', 'title': {src: t['sentences']},
                 'sentences': [{'id': f'{xp}.s{i + 1}', 'lang': 'en', 'segments': segments(en), 'translations': {src: tr[src]}} for i, (en, tr) in enumerate(sents)]})
    audio, wrong, expl = spec['listen']
    secs.append({'id': 'listening', 'type': 'exercises', 'slot': 'listening', 'title': {src: t['listening']}, 'exercises': [
        {'id': f'{xp}.listen', 'type': 'listen_choose', 'skill': 'listening', 'prompt': {src: t['listen']}, 'audio': {'text': audio, 'lang': 'en'},
         'options': opts(src, audio, wrong), 'correct': 'a', 'explanation': {src: expl[src]}}]})
    rprompt, rcorrect, rwrong, rexpl = spec['read']
    bi, extra, bexpl = spec['build']
    ben, btr = sents[bi]
    tiles = words_of(ben) + [extra]
    random.Random(lid).shuffle(tiles)
    secs.append({'id': 'rw', 'type': 'exercises', 'slot': 'reading_writing', 'title': {src: t['rw']}, 'exercises': [
        {'id': f'{xp}.read', 'type': 'multiple_choice', 'skill': 'grammar', 'prompt': {src: q(rprompt[src])},
         'options': opts(src, rcorrect, rwrong), 'correct': 'a', 'explanation': {src: rexpl[src]}},
        {'id': f'{xp}.build', 'type': 'build', 'skill': 'grammar', 'unit': 'words', 'lang': 'en', 'prompt': {src: t['build'].format(btr[src])},
         'tiles': tiles, 'answers': [words_of(ben)], 'explanation': {src: bexpl[src]}, 'stimulus': {'text': btr[src], 'lang': src}}]})
    sintro, sen, str_ = spec['speaking']
    secs.append({'id': 'speaking', 'type': 'speaking', 'slot': 'speaking', 'title': {src: t['speaking']}, 'intro': {src: sintro[src]},
                 'prompts': [{'text': sen, 'lang': 'en', 'translation': {src: str_[src]}}]})
    ti, answers, near, texpl = spec['type']
    ten, ttr = sents[ti]
    assert ten in answers, ten
    ex = {'id': f'{xp}.tt', 'type': 'type_answer', 'skill': 'translation', 'mode': 'translate_to_target', 'lang': 'en',
          'prompt': {src: t['type'].format(ttr[src])}, 'answers': answers, 'explanation': {src: texpl[src]}, 'stimulus': {'text': ttr[src], 'lang': src}}
    if near: ex['nearMisses'] = [{'answer': a, 'why': {src: w[src]}} for a, w in near]
    secs.append({'id': 'to-target', 'type': 'exercises', 'slot': 'translate_to_target', 'title': {src: t['to_target']}, 'exercises': [ex]})
    secs.append({'id': 'to-source', 'type': 'exercises', 'slot': 'translate_to_source', 'title': {src: t['to_source']}, 'exercises': [
        {'id': f'{xp}.ts', 'type': 'match_pairs', 'skill': 'vocabulary', 'prompt': {src: t['match']},
         'pairs': [{'left': {'text': en, 'lang': 'en'}, 'right': {'text': g[src], 'lang': src}} for en, g in spec['match']],
         'explanation': {src: spec['callout'][src]}}]})
    aprompt, acorrect, awrong, aexpl = spec['assess']
    stmt, ans, tfexpl = spec['tf']
    secs.append({'id': 'assessment', 'type': 'exercises', 'slot': 'assessment', 'title': {src: t['assessment']}, 'assessment': True, 'exercises': [
        {'id': f'{xp}.a1', 'type': 'multiple_choice', 'skill': 'grammar', 'prompt': {src: q(aprompt[src])},
         'options': opts(src, acorrect, awrong), 'correct': 'a', 'explanation': {src: aexpl[src]}},
        {'id': f'{xp}.a2', 'type': 'true_false', 'skill': 'grammar', 'prompt': {src: t['tf']}, 'statement': {src: stmt[src]},
         'answer': ans, 'explanation': {src: tfexpl[src]}}]})
    secs.append({'id': 'summary', 'type': 'summary', 'slot': 'summary', 'title': {src: t['summary']}, 'points': [{src: p[src]} for p in spec['summary']]})
    return lid, {
        'kind': 'lesson', 'formatVersion': 1, 'id': lid, 'courseId': f'{src}-en', 'version': 1, 'level': UNITS[unit]['level'],
        'title': {src: spec['title'][src]}, 'objective': {src: spec['objective'][src]}, 'outcomes': [{src: o[src]} for o in spec['outcomes']],
        'estimatedMinutes': spec['minutes'], 'difficulty': spec['difficulty'], 'prerequisites': [f'{src}-en.{spec["prereq"]}'],
        'targetLetters': [], 'targetWords': [word_ids[w] for w in spec['words']], 'grammarTopics': [],
        'provenance': {'authors': ['Ziman içerik ekibi (yapay zekâ destekli taslak)'], 'license': 'cc-by-sa-4.0', 'reviewStatus': 'needs_native_review',
                       'reviewers': [], 'reviewNotes': REVIEW_NOTE.format(name=t['name'])},
        'sections': secs,
    }


def write_json(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')


def main():
    lex_path = ROOT / 'content' / 'lexicon' / 'en.json'
    lex = json.loads(lex_path.read_text(encoding='utf-8'))
    word_ids, changed = ensure_words(lex)
    if changed: write_json(lex_path, lex)
    n = 0
    for src in SRCS:
        cdir = ROOT / 'content' / 'courses' / f'{src}-en'
        course = json.loads((cdir / 'course.json').read_text(encoding='utf-8'))
        for key, u in UNITS.items():
            uid = f'{src}-en.{key}'
            lessons = [x for x in LESSONS if x['unit'] == key]
            unit = {'id': uid, 'icon': u['icon'], 'title': {src: u['title'][src], 'en': u['title_en']},
                    'description': {src: u['description'][src]},
                    'lessons': [{'id': f'{uid}.l{x["n"]}', 'status': 'available'} for x in lessons]}
            level = next(lv for lv in course['levels'] if lv['code'] == u['level'])
            level['units'] = [x for x in level['units'] if x['id'] != uid]
            at = next(i for i, x in enumerate(level['units']) if x['id'] == f'{src}-en.{u["after"]}')
            level['units'].insert(at + 1, unit)
        write_json(cdir / 'course.json', course)
        for spec in LESSONS:
            lid, data = lesson_json(src, spec, word_ids)
            write_json(cdir / 'lessons' / f'{spec["unit"].replace(".", "-")}-l{spec["n"]}.json', data)
            n += 1
    print(f'{n} ders yazıldı; sözlükte {changed} değişiklik')


if __name__ == '__main__':
    main()
