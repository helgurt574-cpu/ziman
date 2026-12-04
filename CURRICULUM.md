# Müfredat

## Seviyeler

A0 (mutlak başlangıç) → A1 → A2 → B1 → B2 → C1 → C2. Her kursun her seviyesi `available` (hazır), `partial` (kısmen hazır) ya da `planned` (içerik yok) olarak işaretlenir. **İçerik bulunmayan seviyeler hiçbir zaman tamamlanmış gibi gösterilmez**; doğrulayıcı, hazır dersi olmayan bir seviyenin "hazır" ya da "kısmi" işaretlenmesine izin vermez.

## Aşamalar

1. **Alfabe, sesler, ilk okuma** — harflerin adı, ses değeri, büyük/küçük biçimleri; Arap yazılı dillerde konum biçimleri ve bitişme kuralları; ana dilde olmayan sesler; heceden kelimeye.
2. **Kelime oluşturma ve temel sözcük bilgisi** — görsel, telaffuz, sözcük türü, cinsiyet, çekimler, örnekler, sahte eşler.
3. **Cümle** — özne/yüklem, dizilim, olumlu/olumsuz/soru; renklendirilmiş yapı.
4. **Dilbilgisi** — her dil için ayrı program (aşağıdaki şablonla).
5. **Dört beceri** — okuma, yazma, dinleme, konuşma.

## Standart ders şablonu (16 bölüm)

Her ders bölümleri şu şablon yuvalarına (`slot`) bağlanır; ders girişinde öğrenciye hangilerinin bulunduğu gösterilir:

| # | Yuva (`slot`) | İçerik |
|---|---|---|
| 1 | `objective` | Ders adı ve öğrenme hedefi (ders üst bilgisinden) |
| 2 | `review` | Önceki bilgilerin kısa tekrarı |
| 3 | `explanation` | Yeni konunun ana dilde açıklaması |
| 4 | `interactive` | Görsel / etkileşimli anlatım (harf kartları) |
| 5 | `audio` | Sesli örnekler (harften kelimeye) |
| 6 | `vocabulary` | Yeni kelimeler |
| 7 | `grammar` | Dilbilgisi açıklaması |
| 8 | `sentences` | Cümle örnekleri |
| 9 | `listening` | Dinleme alıştırmaları |
| 10 | `reading_writing` | Okuma ve yazma alıştırmaları |
| 11 | `speaking` | Konuşma uygulaması |
| 12 | `translate_to_target` | Ana dilden hedef dile çeviri |
| 13 | `translate_to_source` | Hedef dilden ana dile çeviri |
| 14 | `assessment` | Konu değerlendirme testi (geçme puanı buradan) |
| 15 | `feedback` | Yanlış cevapların gerekçeli açıklaması (motor her alıştırmada sağlar) |
| 16 | `summary` | Öğrenme özeti ve tekrar kartları |

Dilbilgisi konuları ayrıca şu düzeni izler: ana dilde açıklama → kural → örnekler → ana dille karşılaştırma → sık hatalar → istisnalar → tablo → alıştırma → değerlendirme → eksiklerin tekrarı (yanlışlar dersin sonunda yeniden sorulur).

## Pedagojik kurallar (doğrulayıcı tarafından zorunlu)

- Her yanlış seçeneğin bir **gerekçesi** (`why`) olmalı ve bu gerekçe öğrencinin ana dilinde yazılmalı.
- Bütün başlık, açıklama, soru ve gerekçeler kursun açıklama dilini (öğrencinin ana dili) içermeli.
- Çeviri sorularında birden çok doğru cevap (`answers[]`) ve bilinen hatalar (`nearMisses[]`) tanımlanabilir.
- Metinler Unicode NFC biçiminde olmalı; Soranî/Farsça metinlerde Arapça ك/ي yerine ک/ی kullanılmalı.
- Kelime anatomisindeki harf dökümü, kelimenin gerçek yazımıyla birebir eşleşmeli.

## Puanlama ve beceri ölçümü

- Ders puanı, **değerlendirme bölümündeki soruların ilk denemesine** göre hesaplanır (varsayılan geçme sınırı %70).
- Ses gerektiren alıştırmalar cihazda ses yoksa atlanır ve **puana katılmaz**.
- Her deneme bir beceriye bağlıdır: harf tanıma, telaffuz, kelime, dilbilgisi, okuma, dinleme, yazma, konuşma, çeviri, uzun süreli hatırlama. İlerleme sayfası bunları ayrı gösterir.
- Konuşma ve telaffuz **otomatik ölçülmez**; çevrimdışı ve doğrulanmış bir ses tanıma motoru eklenene kadar sahte puan verilmez.
- Uygulama resmî CEFR seviyesi ya da sertifika vermez.

## Mevcut içerik (A0)

| Kurs | Ders | Odak | Alfabe kapsamı |
|---|---|---|---|
| Türkçe → Kurmancî | 1. İlk Harfler | a b d i j n o r ş; Kurmancî i ≈ Türkçe ı; roj, baş, **rojbaş**; sahte eşler (bira, dar, baş); "Ev ... e" | |
| | 2. Şapkalı ünlüler | e/ê, i/î, u/û; kur ≠ kûr; **izafe** dilbilgisi konusu | |
| | 3. x, q, w | x/h, q/k, w/v karşıtlıkları; xw; kalem→qelem, kahve→qehwe; sahte eşler av, dev | |
| | 4. Hece okuma ve ilk metin | kalan 11 harf; heceleme; "Ev bavê min e" ile aile metni | **31/31** |
| | Ünite 2 · 1. Selamlaşma | Silav, Rojbaş, Êvarbaş, Şevbaş; Tu çawa yî?; Bi xêr hatî / Bi xêr bimînî; Oxir be | |
| | Ünite 3 · 3. Mala me | ev eşyaları; **heye/hene/tune** (var/yok) dilbilgisi konusu | |
| | Ünite 4 · 1. Xwarin | yiyecek-içecek; **dixwazim / naxwazim** (di- / na- + kök + -im; fiil sonda, Türkçe gibi); Ez birçî me, Ez tî me | |
| | Ünite 4 · 2. Li xwaringehê | yazdeh…bîst (11–19 tek kelime, -deh); ji kerema xwe; Bi çiqasî ye?; Hesab, ji kerema xwe | |
| | Ünite 5 · 1. Rojên hefteyê | yekşem…pêncşem (sayı + şem) ↔ çarşamba/perşembe; în, şemî; îro, sibê, duh; Îro çi roj e? | |
| | Ünite 5 · 2. Saet çend e? | saet = saat; Saet sê ye / deh e (e/ye); û nîv (buçuk); sibeh, nîvro, êvar, şev | |
| | Ünite 3 · 1–2. Malbat; Reng | aile kelimeleri + iyelik (xwişka min, bavê min, diya min); renkler (sêva sor / Sêv sor e) | |
| | Ünite 2 · 3. Sayılar 1–10 | yek…deh; heft ≠ heşt; sayı + tekil isim (du pirtûk); düşeş/çarşamba bağlantıları | |
| | Ünite 2 · 2. Kendini tanıtma | Navê min ... e/ye; Navê te çi ye?; **'olmak' ek-fiili** (ez -im, tu -î, ew -e...) dilbilgisi konusu | |
| | **A1** · Ünite 1 · 1. Rojeke min | **şimdiki zaman** di- + kök + kişi eki (dixwînim/dixwînî/dixwîne/dixwînin) ↔ oku-yor-um; olumsuz na-; düzensiz têm (hatin), radibim (rabûn) | |
| | **A1** · Ünite 1 · 2. Tu diçî ku derê? | Türkçe hâl ekleri ↔ Kurmancî edat + eğik hâl -ê: eve = malê, evde = li malê, evden = ji malê; ku derê; dibistan, bazar | |
| | **A1** · Ünite 2 · 1. Duh | geçmiş zaman: geçişsiz **Ez çûm / hatim / rabûm** ↔ geçişli **ergatif Min nan xwar** (özne eğik hâl, fiil nesneye uyar: Min sêv xwarin); olumsuz ne- | |
| | A1 Dilbilgisi · Gelecek, emir, soru | Ez ê biçim (ê + bi-), Ez ê neyêm; Bixwîne!/Bixwînin!, Biçe!/Here!, Meke!/Neke!; kî, çi, li ku, kengî, çima, çawa, çend, ma | |
| | A2 Dilbilgisi · Karîn, divê, berawird | Ez dikarim biçim / nikarim; Divê ez biçim; mezintir, ji … -tir, herî mezin | |
| | A2 dilbilgisi 2 · Geçmişte süren olaylar (2 ders) | di- + geçmiş kök: ez diçûm, Min pirtûk dixwend (ergatif); dema (ku) … = -dığında/-ken | taslak (needs_native_review) |
| | A1–B2 hikâyeler (`*.lida.s0001`–`s0030`) | LIDA Stories: 30 hikâye, sayfa sayfa metin + karşılığı + anadili konuşuru kaydı; dinleme, okuma, eşleştirme, cümle kurma | taslak (needs_native_review) |
| | A1 ünite 3 · Şehirde (2 ders) | yol sorma ve alışveriş: … li ku ye?, li aliyê çepê/rastê, rasterast; Ev bi çiqasî ye?, biha/erzan | taslak (needs_native_review) |
| | A1 ünite 4 · Sağlık (2 ders) | Serê min diêşe; Ez nexweş im; Divê ez herim cem bijîşk; dermanxane; Derbas be! | taslak (needs_native_review) |
| | A1 ünite 5 · Hava ve mevsimler (2 ders) | Hewa çawa ye?, Hewa germ/sar e, Berf dibare; bihar, havîn, payîz, zivistan; di zivistanê de | taslak (needs_native_review) |
| | A1 ünite 6 · Meslekler ve iş (2 ders) | Karê te çi ye?, Ez mamoste me / xwendekar im (me ↔ im); Tu li ku dixebitî?, li dibistanê (nexweşxane = hasta + hane) | taslak (needs_native_review) |
| | A1 ünite 7 · Ulaşım (2 ders) | Tu bi çi diçî?, bi otobûsê / bi trênê (bi … -ê), bi peyatî; Rawestgeha otobûsê li ku ye?, Biletek bo Amedê, ji kerema xwe | taslak (needs_native_review) |
| | A1 ünite 8 · Boş zaman (2 ders) | Tu ji çi hez dikî?, Ez ji muzîkê hez dikim, ji xwendinê; Dawiya hefteyê, hergav / carinan / qet | taslak (needs_native_review) |
| | A1 ünite 9 · Evde (2 ders) | Diya te li ku ye? li mitbaxê (li … -ê); Kî firaxan dişo?, paqij dikim, çê dikim | taslak (needs_native_review) |
| | A1 ünite 10 · Giysiler (2 ders) | Tu çi li xwe dikî? kirasekî sor (li xwe kirin, -ekî + izafe); Qapûtê xwe li xwe bike!, derxe! (xwe) | taslak (needs_native_review) |
| | A1 ünite 11 · Aylar ve kutlamalar (2 ders) | Rojbûna te kengî ye? 5ê Adarê (ay adları); Rojbûna te pîroz be!, Tu dixwazî werî şahiya min? | taslak (needs_native_review) |
| | A1 ünite 12 · Tatil (2 ders) | Tu çûyî ku derê? ez çûm / em çûn; Çawa bû? Pir xweş bû!, me avjenî kir (ergatif geçmiş) | taslak (needs_native_review) |
| | A2 ünite 1 · Ev kiralamak (2 ders) | Ez li xaniyekî digerim, du odeyî, Kirê mehê çiqas e?; ji yê din mezintir, lê bihatir (ji … -tir) | taslak (needs_native_review) |
| | A2 ünite 2 · İş görüşmesi (2 ders) | Sê sal in ku ez aşpêj im, Ez dikarim bi kurdî biaxivim, Ez dixwazim li vir bixebitim; ji saet heştan heta saet pêncan, Meaş çiqas e?, Ez dikarim duşemê dest pê bikim | taslak (needs_native_review) |
| | A2 ünite 3 · Kayıp eşya (2 ders) | Min çenteyê xwe winda kir (ergatif), Dema ku ez diçûm malê; Çente reş û biçûk e, tê de bûn, Heke hûn bibînin … (sıfırdan) | taslak (needs_native_review) |
| | A2 ünite 4 · Randevu almak (2 ders) | Ez dixwazim randevûyekê bigirim, Sibê saet deh guncav e?, bila … be; Ez nikarim bêm, em dikarin bibin duşemê?, ez ê dereng bimînim (sıfırdan) | taslak (needs_native_review) |
| | A2 ünite 5 · Bankada (2 ders) | Ez dixwazim hesabekî bankê vekim, Çi belge pêwîst in?; vê formê tije bikin, binivîsin, îmze bikin (kibar emir -in) (sıfırdan) | taslak (needs_native_review) |
| | A2 ünite 6 · Doktorda (2 ders) | Sê roj in ku serê min diêşe, ta min heye, ji kengê ve?; divê hûn bêhna xwe vedin, rojê du caran, gelek av vexwin (sıfırdan) | taslak (needs_native_review) |
| | A2 ünite 7 · Postanede (2 ders) | Ez dixwazim vê pakêtê bişînim, Bihayê wê çiqas e?, digihîje; Pakêta min nehat, Min … berê şand (ergatif) (sıfırdan) | taslak (needs_native_review) |
| | B1 dilbilgisi · b1.g1 koşul cümleleri (gerçek / gerçek dışı), b1.g2 ilgi cümleleri (özne / nesne-yer), b1.g3 dolaylı anlatım (bildirme / soru-rica) (6 ders) | yan oturumda yazıldı, A2 üretici + fdrv uyarlama | taslak (needs_native_review) |
| | B1 ünite 1 · İş yerinde (2 ders) | Ez dereng mam civînê, ji ber ku …, Divê ez … heta sibê biqedînim; resmî e-name: Rêzdar birêz …, ji we re dinivîsim, di pêvekê de, bi rêz û silav (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 2 · Olaylar ve haberler (2 ders) | dema ku ez vedigeriyam …, min qezayek dît, bi kêfxweşî kes birîndar nebû; di nûçeyan de gotin ku …, dibe ku … bin, ji ber vê yekê (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 3 · Seyahat (2 ders) | em difikirin ku biçin …, ji trênê erzantir e, lê hêdîtir e, em ê … bimînin; Hûn dikarin … bişînin?, heke nebe (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 4 · Fikirler (2 ders) | bi ya min, ez wisa nafikirim, dibe ku tu rast bibêjî, lê …; em çi bikin?, em biçin …, tu çi dibêjî?, pêşî em … binêrin (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 5 · Duygular (2 ders) | ez xemgîn im, ji ber ku …, ez ê bêriya … bikim, em ê … biaxivin; min ezmûn derbas kir, çi xweş e, pîroz be, tu heqdar î (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 6 · Ev arama ve ev sahibi (2 ders) | ez li xaniyekî … digerim, divê … ne … be, heke … be, dê çêtir be; kengî dikarim … bibînim?, depozîto çiqas e?, ma … di nav kirêyê de ne? (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 7 · Resmî işler (2 ders) | ez dixwazim … bişînim, çiqas dem digire?, nêzîkî …; min … winda kir, divê ez çi bikim?, pêşî divê hûn biçin … (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 8 · Şikâyet ve iade (2 ders) | ji min re biçûk in, ez dikarim … biguherînim?, fîşa we heye?; xwarina min sar e, hûn dikarin yeke din bînin?, em lêborînê dixwazin (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 9 · Sağlıklı yaşam (2 ders) | rojê çend caran bixwim?, piştî xwarinê, dibe ku xewê bîne; tenduristtir bijîm, min dest pê kir ku …, divê ez … kêm bikim (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 10 · Teknoloji sorunları (2 ders) | ekrana telefona min şikest, tamîr bi çiqasî ye?, heta sibê dê amade be; girêdana min a înternetê hêdî ye, vemirand û dîsa vêxist?, tiştek neguherî (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 11 · Çevre (2 ders) | em … diavêjin qutiyeke cuda, bi vî awayî zibil kêmtir dibe, divê her kes baldar be; germ û hişk derbas bû, ava golê kêm bû, kêmtir av (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 12 · Gelecek ve hayaller (2 ders) | piştî pênc salan ez dixwazim karê xwe vekim, pere berhev dikim, hêvîdar im ku …; heke te piyango qezenc bikira, min ê xaniyek bikiriya, ez ê li dinyayê bigeriyama (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 13 · Deneyimler (2 ders) | qet tu li derveyî welat jiyayî, sê salan li Almanyayê jiyam, gelek tiştan fêr bûm; roja herî xweş a jiyana min, hemû xizmên min, qet ji bîr nekim (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 14 · Gelenekler ve anılar (2 ders) | di cejnê de hemû malbat li hev dicive, serdana mezinan dikin, cilên nû li xwe dike; dema ez zarok bûm em diçûn gund, bapîrê min çîrok digotin, bêriya wan rojan dikim (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 15 · Eğitim (2 ders) | li zanîngehê endezyariyê dixwînim, dersên min zor in lê balkêş in, îmtîhan dest pê dikin; qursa zimên, hefteyê du caran, mamosteyê me bêhnfireh e (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 16 · Spor ve boş zaman (2 ders) | di dema xwe ya vala de futbolê dilîzim, rojên yekşemê maç, tîma me bi ser ket; min dest bi nîgarkêşiyê kir, ev hobî min rehet dike, tu çi dikî (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 17 · Medya ve internet (2 ders) | nûçeyan ji înternetê dixwînim, her nûçe ne rast e, divê mirov çavkaniyê kontrol bike; rojê sê saetan, divê ez kêm bikim, hewl didim telefonê vemirînim (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 18 · Rica ve kibarlık (2 ders) | tu dikarî alîkariya min bikî, divê ez vê nameyê wergerînim, ez deyndarê te me; tu dê îşev werî, min gelek dixwest lê mixabin, rojeke din dibe (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 19 · İş arama (2 ders) | min ev agahiya kar dît, li hesabdarekî bi tecrûbe digerin, min jînenîgariya xwe şand; ji xebata bi tîmê hez dikim, aram dimînim, xwe pêş bixim (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 20 · Komşular (2 ders) | malbateke nû bar kir mala kêleka me, min kekek ji wan re bir, mirovên pir dilgerm; cîranê qata jorîn şevê dereng muzîk, bi nezaket axivîm, niha bêdengtir e (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 21 · Yemek pişirmek (2 ders) | pêşî pîvazan hûr hûr bibire, deh deqeyan bipêje, xwê û bîber lê bike; min xwarin şewitand, min ji bîr kiribû, bextê me hebû (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 22 · Evcil hayvanlar (2 ders) | par me ji stargehekê kûçikek xwedî kir, ez wî dibim parkê, zarok hez dikin ku pê re bilîzin; du roj in pisîka min naxwe, derman da wê, baştir xuya dike (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 23 · Şehirde ulaşım (2 ders) | ez bi metroyê diçim kar, metro qelebalix dibe, siwarbûna otobusê zûtir e; saetekê di trafîkê de mam, qezayek çêbûbû, ji civînê dereng mam (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 24 · Arkadaşlık (2 ders) | rastî hevalekî xwe yê kevn hatim, ji dibistanê ve me hev nedîtibû, hejmarên xwe dan hev; li hev ketin, em qet neaxivîn, min lêborîn xwest û em li hev hatin (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 25 · Kutlamalar (2 ders) | dotmama min meha bê dizewice, wê em vexwendin dawetê, nizanim çi diyariyê bikirim; partiyeke surprîz amade kir, hemû xizm vexwendin, ecêbmayî ma û giriya (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 26 · Doğada (2 ders) | li ber golê kamp kir, vegirtina konê saetekê dom kir, li dora agir stran gotin; me rêya xwe winda kir, me nikaribû li nexşeyê binêrin, gundiyekî rê nîşanî me da (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 27 · Müzik ve hobiler (2 ders) | şeş meh in ez fêrî lêdana gîtarê dibim, her roj pratîk dikim, tiliyên min diêşiyan; konsera stranbêjê, bilêt qediyabûn, ewqas qelebalix bû ku … (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 28 · Para ve tasarruf (2 ders) | ji bo betlaneyê pere berhev dikim, dehyeka meaşê datînim aliyekî, êdî kêmtir li derve dixwim; min deyn da hevalekî, wî soz dabû, hê jî venegerandiye (sıfırdan) | taslak (needs_native_review) |
| Kurmancî → Türkçe | 1. ı, ö, ü, ğ | Kurmancî açıklamalarla; Türkçe ı = Kurmancî i; ğ sessiz | |
| | 2. Ortak harfler ve ünlü uyumu | 24 ortak harf; kalın/ince ünlüler; -lar/-ler | **29/29** |
| Kurmancî → Türkçe | Ünite 2 · 1. Silav bi tirkî | Kurmancî açıklamalı selamlaşma; Hoşça kal ↔ Güle güle | |
| | Ünite 3 · 1. Malbat bi tirkî | annem, babam; iyelik eki -(ı)m (Kurmancî izafe ile karşılaştırmalı) | |
| | Ünite 3 · 2. Var û yok | var/yok (pirjimarî de 'var' naguhere — Kurmancî 'hene' ile karşılaştırmalı); bulunma eki -de/-da/-te/-ta (evde, odada, mutfakta) | |
| | Ünite 3 · 3. Reng bi tirkî | kırmızı elma (reng pêşî, izafe tune) ↔ sêva sor; Elma kırmızı; kara / siyah | |
| | Ünite 4 · 1. Xwarin bi tirkî | ekmek, su, peynir…; istiyorum / **istemiyorum (-me- lêkerê de)**; Acıktım / Susadım (geçmiş biçimle şimdiki durum) | |
| | Ünite 4 · 2. Li xwaringehê | on bir…yirmi (iki kelime); lütfen; Ne kadar?; Hesap, lütfen | |
| | Ünite 5 · 1. Rojên hefteyê bi tirkî | pazar-ertesi, cuma-ertesi; çarşamba ↔ çarşem; bugün, yarın, dün | |
| | Ünite 5 · 2. Saat kaç? | Saat üç (e/ye yok); buçuk ↔ û nîv; sabah, öğle, akşam, gece | |
| | Ünite 2 · 2–3. Hejmar; Xwe danasîn | bir…on; Benim adım…, Senin adın ne?; Türkçe ek-fiil -(y)ım/-sın (Kurmancî 'im' ile karşılaştırmalı) | |
| | **A1** · Ünite 1 · 1. Rojeke min | Türkçe şimdiki zaman kök + -(i)yor + kişi eki ↔ di-…-im; ünlü uyumu (-ıyor/-uyor); git→gidiyorum, ye→yiyorum; olumsuz -m- (okumuyorum) | |
| | **A1** · Ünite 2 · 1. Dün | -di/-ti + kişi eki; **Türkçe ergatif değil**: Min nan xwar = BEN ekmek yedim (yaygın hata: "Bana ekmek yedi"); olumsuz -me- | |
| | A1 Rêziman · Dema bê, ferman, pirs | gideceğim (k→ğ, git→gid-), gelmeyeceğim; Gel!/Gelin!/Gelme!; mi/mı/mu/mü + kes, kim/ne/nerede… | |
| | A2 Rêziman · Karîn, divê, berawird | -(y)abil, -(y)eme, -malı; daha, -den daha, en | |
| | A2 dilbilgisi 2 · Geçmişte süren olaylar (2 ders) | -(I)yor + -du: okuyordum (= min dixwend, ergatîv tune); geldiğimde, okurken | taslak (needs_native_review) |
| | A1–B2 hikâyeler (`*.lida.s0001`–`s0030`) | LIDA Stories: 30 hikâye, sayfa sayfa metin + karşılığı + anadili konuşuru kaydı; dinleme, okuma, eşleştirme, cümle kurma | taslak (needs_native_review) |
| | A1 ünite 3 · Şehirde (2 ders) | yol sorma ve alışveriş — en-tr kursundan uyarlama | taslak (needs_native_review) |
| | A1 ünite 4 · Sağlık (2 ders) | Başım ağrıyor (= Serê min diêşe, -ım = min); Hastayım; Doktora gitmem lazım; eczane; Geçmiş olsun! | taslak (needs_native_review) |
| | A1 ünite 5 · Hava ve mevsimler (2 ders) | Hava nasıl?, Kar yağıyor; ilkbahar, yaz, sonbahar, kış; kışın (= di zivistanê de) | taslak (needs_native_review) |
| | A1 ünite 6 · Meslekler ve iş (2 ders) | Ne iş yapıyorsun?, Öğretmenim (= ez mamoste me); Nerede çalışıyorsun?, okulda (= li dibistanê) | taslak (needs_native_review) |
| | A1 ünite 7 · Ulaşım (2 ders) | İşe neyle gidiyorsun?, otobüsle (-(y)lA = bi … -ê); Ankara'ya bir bilet (-(y)A = bo) | taslak (needs_native_review) |
| | A1 ünite 8 · Boş zaman (2 ders) | Ne yapmayı seversin?, Müziği / okumayı severim (-(y)I); hafta sonu, her zaman / bazen / hiç + olumsuz fiil (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 9 · Evde (2 ders) | Annen nerede? Mutfakta (-DA); Bulaşıkları kim yıkar?, evi (-(y)I) (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 10 · Giysiler (2 ders) | Ne giyiyorsun? Kırmızı bir gömlek (renk + bir); Montunu giy!, çıkar! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 11 · Aylar ve kutlamalar (2 ders) | Doğum günün ne zaman? 5 Mart'ta, martta; Doğum günün kutlu olsun! / İyi ki doğdun!, Partime gelir misin? (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 12 · Tatil (2 ders) | Tatilde nereye gittin? gittim (-DI); Nasıldı? Çok güzeldi!, yüzdük (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 1 · Ev kiralamak (2 ders) | Kiralık ev arıyorum, iki yatak odası var; ötekinden daha büyük ama daha pahalı (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 2 · İş görüşmesi (2 ders) | Üç yıldır aşçıyım, Burada çalışmak istiyorum; sekizden beşe kadar, Maaş ne kadar? (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 3 · Kayıp eşya (2 ders) | Çantamı kaybettim, eve giderken; küçük, siyah bir çanta, içinde … vardı, Bulursanız lütfen beni arayın (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 4 · Randevu almak (2 ders) | Randevu almak istiyorum, uygun mu?, olur / olsun; gelemem, pazartesiye alabilir miyiz?, geç kalacağım (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 5 · Bankada (2 ders) | Banka hesabı açmak istiyorum, Hangi belgeler gerekiyor?; doldurun, yazın, imzalayın (-(y)In) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 6 · Doktorda (2 ders) | Üç gündür başım ağrıyor, -den beri; dinlenmelisiniz (-meli), günde iki kez, bol su için (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 7 · Postanede (2 ders) | Bu paketi Erbil'e göndermek istiyorum, Ne kadar tutar?, varır; Paketim gelmedi, iki hafta önce (uyarlama) | taslak (needs_native_review) |
| | B1 dilbilgisi · b1.g1 koşul cümleleri (gerçek / gerçek dışı), b1.g2 ilgi cümleleri (özne / nesne-yer), b1.g3 dolaylı anlatım (bildirme / soru-rica) (6 ders) | yan oturumda yazıldı, A2 üretici + fdrv uyarlama | taslak (needs_native_review) |
| | B1 ünite 1 · İş yerinde (2 ders) | Toplantıya geç kaldım çünkü …, bitirmem gerekiyor; resmî e-posta: Sayın … Bey, … hakkında yazıyorum, Ekte …, Saygılarımla (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 2 · Olaylar ve haberler (2 ders) | eve dönerken …, bir kaza gördüm, neyse ki kimse yaralanmadı; haberlerde … yağacağını söylediler, kapalı olabilir, bu yüzden (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 3 · Seyahat (2 ders) | … gitmeyi düşünüyoruz, trenden daha ucuz ama daha yavaş, kalacağız; gönderebilir misiniz?, olmazsa (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 4 · Fikirler (2 ders) | bence, öyle düşünmüyorum, belki haklısın ama …; ne yapalım?, … gitsek nasıl olur?, önce … bakalım (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 5 · Duygular (2 ders) | üzgünüm çünkü …, -I özleyeceğim, konuşacağız; sınavı geçtim, ne güzel, sevindim, tebrikler, hak ettin (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 6 · Ev arama ve ev sahibi (2 ders) | … arıyorum, olmamalı, -sa daha iyi olur; ne zaman görebilirim?, depozito ne kadar?, kiraya dahil mi? (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 7 · Resmî işler (2 ders) | … göndermek istiyorum, ne kadar sürer?, yaklaşık; … kaybettim, ne yapmam gerekiyor?, önce … gitmeniz gerekiyor (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 8 · Şikâyet ve iade (2 ders) | bana küçük geldi, değiştirebilir miyim?, fişiniz var mı?; yemeğim soğuk, getirebilir misiniz?, özür dileriz (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 9 · Sağlıklı yaşam (2 ders) | günde kaç kez almalıyım?, yemekten sonra, uyku yapabilir; daha sağlıklı yaşamak, yürümeye başladım, azaltmam gerekiyor (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 10 · Teknoloji sorunları (2 ders) | ekranı kırıldı, tamiri kaça olur?, yarına kadar hazır; bağlantım yavaş, kapatıp açtınız mı?, hiçbir şey değişmedi (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 11 · Çevre (2 ders) | ayrı bir kutuya, daha az çöp, herkes dikkat etmeli; sıcak ve kurak geçti, göldeki su azaldı, daha az su (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 12 · Gelecek ve hayaller (2 ders) | beş yıl sonra kendi işimi kurmak istiyorum, para biriktiriyorum, umarım başarırım; piyangoyu kazansaydın, alırdım, gezerdim (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 13 · Deneyimler (2 ders) | hiç yurt dışında yaşadın mı, üç yıl Almanya'da yaşadım, çok şey öğrendim; hayatımın en güzel günü, bütün akrabalarım, hiç unutmayacağım (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 14 · Gelenekler ve anılar (2 ders) | bayramda bütün aile bir araya gelir, büyükleri ziyaret ederiz, yeni kıyafetler; çocukken köye giderdik, dedem masallar anlatırdı, o günleri özlüyorum (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 15 · Eğitim (2 ders) | üniversitede mühendislik okuyorum, zor ama ilginç, sınavlarım başlıyor; dil kursu, haftada iki kez, öğretmenimiz sabırlı (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 16 · Spor ve boş zaman (2 ders) | boş zamanlarımda futbol oynarım, pazar günleri maç, takımımız kazandı; resim yapmaya başladım, bu hobi beni rahatlatıyor, ne yaparsın (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 17 · Medya ve internet (2 ders) | haberleri internetten okurum, her haber doğru değil, kaynağını kontrol etmek gerekir; günde üç saat, azaltmalıyım, telefonu kapatmayı deniyorum (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 18 · Rica ve kibarlık (2 ders) | yardım edebilir misin, mektubu çevirmem gerekiyor, sana borçluyum; bu akşam bize gelir misin, çok isterdim ama maalesef, başka bir gün (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 19 · İş arama (2 ders) | bu ilanı gördüm, deneyimli bir muhasebeci, özgeçmişimi gönderdim; takım çalışması, sakin kalırım, kendimi geliştirmek (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 20 · Komşular (2 ders) | yan daireye yeni bir aile taşındı, kek götürdüm, sıcakkanlı; üst kattaki komşu, kibarca konuştum, artık daha sessiz (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 21 · Yemek pişirmek (2 ders) | soğanları doğra, on dakika pişir, tuz ve biber koy; yemeği yaktım, unutmuşum, neyse ki (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 22 · Evcil hayvanlar (2 ders) | barınaktan köpek sahiplendik, parka götürüyorum, onunla oynamayı seviyor; iki gündür yemiyor, veteriner ilaç verdi, daha iyi görünüyor (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 23 · Şehirde ulaşım (2 ders) | işe metroyla gidiyorum, metro kalabalık oluyor, otobüse binmek daha hızlı; trafikte kaldım, kaza olmuş, toplantıya geç kaldım (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 24 · Arkadaşlık (2 ders) | eski bir arkadaşıma rastladım, birbirimizi görmemiştik, numaralarımızı paylaştık; tartıştık, hiç konuşmadık, özür diledim ve barıştık (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 25 · Kutlamalar (2 ders) | kuzenim evleniyor, düğününe davet etti, ne hediye alacağımı bilmiyorum; sürpriz parti, bütün akrabalar, şaşırdı ve ağladı (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 26 · Doğada (2 ders) | göl kenarında kamp, çadırı kurmak, ateşin başında şarkı; yürürken yolumuzu kaybettik, haritaya bakamadık, köylü yolu gösterdi (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 27 · Müzik ve hobiler (2 ders) | altı aydır gitar öğreniyorum, her gün pratik yapıyorum, parmaklarım acıyordu; sevdiğim şarkıcının konseri, biletler tükenmişti, o kadar kalabalıktı ki … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 28 · Para ve tasarruf (2 ders) | yaz tatili için para biriktiriyorum, maaşımın onda birini kenara koyuyorum, daha az dışarıda yiyorum; borç verdim, söz vermişti, hâlâ geri vermedi (uyarlama) | taslak (needs_native_review) |
| Türkçe → Soranî | 1. Sağdan sola: ilk harfler | yön, bitişme, konum biçimleri, ئ, ڕ | |
| | 2. Ünlüler | ە ێ ی و وو ۆ; yazılmayan kısa i (bizroke); شێر ≠ شیر | |
| | 3. Boğaz sesleri ve ڵ | ح ع غ خ ق; ince ل / kalın ڵ | |
| | 4. Tanıdık harfler ve ilk okuma | پ ج ز ف ڤ گ م; sahte eş زۆر (çok); ئەم ... ـە ve ـە/یە | **33/33** |
| | Ünite 2 · 1. Selamlaşma | سڵاو، چۆنی؟ — باشم، سوپاس; باش-م ↔ iyi-yim; بەیانیت/ئێوارەت/شەو باش (ـت = senin); بەخێربێیت, خوات لەگەڵ | |
| | Ünite 2 · 2. Sayılar 1–10 | یەک…دە; sayı + tekil isim (سێ کچ = üç kız); سێ ≠ سێو | |
| | Ünite 2 · 3. Tanışma | ناوت چییە؟ — ناوم ...ە/...یە; من خوێندکارم; ـم'nin iki görevi (adım / öğrenciyim) | |
| | Ünite 3 · 1. Aile | باوک، دایک، برا، خوشک; باوکم / باوکت (ـم/ـت); ئەمە دایکمە | |
| | Ünite 3 · 2. Renkler | سوور…ڕەش; izafe ـی: گوڵی سوور; cümle: سێو سوورە; sebze/zerde | |
| | Ünite 4 · 1. Yemek | ئاوم دەوێت (**kişi eki istenen şeye**: su-m isteniyor), گۆشتم ناوێت, چیت دەوێت؟; برسیمە، تینوومە | |
| | Ünite 4 · 2. Lokantada | یازدە…بیست (-de); تکایە; ئەمە بە چەندە؟; حیساب = hesap; dinar | |
| | Ünite 5 · 1. Günler | شەممە başlangıç; sayı + شەممە; هەینی; ئەمڕۆ، سبەینێ، دوێنێ | |
| | Ünite 5 · 2. Saat kaç? | کاتژمێر چەندە؟ (kat + jimêr; سەعات da yaygın); کاتژمێر سێیە; و نیوە; بەیانی، نیوەڕۆ، ئێوارە، شەو | |
| | **A1** · Ünite 1 · 1. Rojêkî min | şimdiki zaman دە + kök + kişi eki (دەخوێنم ↔ oku-yor-um: Soranî zamanı başa koyar); -ات (دەخوات); düzensiz دێم; olumsuz نا; کار دەکەم | |
| | **A1** · Ünite 2 · 1. Dwênê | geçişsiz چووم/هاتم (ek fiilde) ↔ geçişli **نانم خوارد** (kişi eki nesnede); خواردم, کارم کرد; olumsuz نە- (نا değil) | |
| | A1 Dilbilgisi · Gelecek, emir, soru | ayrı gelecek eki yok (سبەینێ دەچم), دەمەوێت بچم; بـ + kök, وەرە, -ن çoğul, مە- olumsuz; کێ، لە کوێ، کەی، بۆچی، چۆن | |
| | A1–B2 hikâyeler (`*.lida.s0001`–`s0030`) | LIDA Stories: 30 hikâye, sayfa sayfa metin + karşılığı + anadili konuşuru kaydı; dinleme, okuma, eşleştirme, cümle kurma | taslak (needs_native_review) |
| | A1–B1 resimli hikâyeler (`*.sbc.s<no>`) | Storybooks Canada (African Storybook): 40 hikâye, sayfa sayfa metin + karşılığı; Arapça hedefte gönüllü anadili kaydı, diğerlerinde yapay ses (Soranîde ses yok) | taslak (needs_native_review) |
| | A2 dilbilgisi (2 ders) | yapabilmek, gerekmek, karşılaştırma: دەتوانم / دەبێت + istek kipi; لە … -تر, -ترین | taslak (needs_native_review) |
| | A2 dilbilgisi 2 · Geçmişte süren olaylar (2 ders) | دە + geçmiş kök: دەچووم، کتێبم دەخوێندەوە; کاتێک = -dığında/-ken | taslak (needs_native_review) |
| | A0 · Latin harflerle Soranî (1 ders) | ř ł ḧ ẍ ʿ · ê î û · و = w/u, ی = y/î · yazılmayan kısa i (کردن = kirdin) | taslak (needs_native_review) |
| | A1 ünite 3 · Şehirde (2 ders) | yol sorma ve alışveriş: … لە کوێیە؟، لای ڕاست/چەپ؛ ئەمە بە چەندە؟، گران/هەرزان | taslak (needs_native_review) |
| | A1 ünite 4 · Sağlık (2 ders) | سەرم دێشێت؛ نەخۆشم؛ دەبێت بچم بۆ لای دکتۆر؛ دەرمانخانە؛ خوا شیفات بدات | taslak (needs_native_review) |
| | A1 ünite 5 · Hava ve mevsimler (2 ders) | هەوا چۆنە؟، هەوا گەرمە/ساردە، بەفر دەبارێت؛ بەهار، هاوین، پاییز، زستان؛ لە زستاندا | taslak (needs_native_review) |
| | A1 ünite 6 · Meslekler ve iş (2 ders) | کارت چییە؟، من مامۆستام (ـم = -ım); لە کوێ کار دەکەیت؟، لە قوتابخانە (نەخۆشخانە = hastane) | taslak (needs_native_review) |
| | A1 ünite 7 · Ulaşım (2 ders) | بە چی دەچیت؟، بە پاس، بە پێ؛ وێستگەی پاس لە کوێیە؟، بلیتێک بۆ هەولێر، تکایە | taslak (needs_native_review) |
| | A1 ünite 8 · Boş zaman (2 ders) | حەزت لە چییە؟، حەزم لە مۆسیقایە؛ کۆتایی هەفتە، هەمیشە / هەندێک جار / هەرگیز | taslak (needs_native_review) |
| | A1 ünite 9 · Evde (2 ders) | دایکت لە کوێیە؟ لە چێشتخانەیە؛ کێ قاپەکان دەشوات؟، ـەکە / ـەکان | taslak (needs_native_review) |
| | A1 ünite 10 · Giysiler (2 ders) | چی لەبەر دەکەیت؟ کراسێکی سوور؛ پاڵتۆکەت لەبەر بکە!، دابکەنە! (ـەکەت) | taslak (needs_native_review) |
| | A1 ünite 11 · Aylar ve kutlamalar (2 ders) | ڕۆژی لەدایکبوونت کەیە؟ ٥ی ئازار (Irak ay adları + Kürt güneş takvimi notu)؛ پیرۆز بێت!، دەتەوێت بێیت بۆ ئاهەنگەکەم؟ | taslak (needs_native_review) |
| | A1 ünite 12 · Tatil (2 ders) | چوویت بۆ کوێ؟ چووم / چووین؛ چۆن بوو؟ زۆر خۆش بوو!، مەلەمان کرد (geçişli geçmişte ek yer değiştirir) | taslak (needs_native_review) |
| | A2 ünite 1 · Ev kiralamak (2 ders) | بەدوای خانوویەکدا دەگەڕێم، کرێی مانگانە چەندە؟؛ لەوی تر گەورەترە، بەڵام گرانترە | taslak (needs_native_review) |
| | A2 ünite 2 · İş görüşmesi (2 ders) | سێ ساڵە چێشتلێنەرم، دەمەوێت لێرە کار بکەم؛ لە کاتژمێر هەشتەوە تا پێنج، مووچە چەندە؟، دەتوانم دووشەممە دەست پێ بکەم | taslak (needs_native_review) |
| | A2 ünite 3 · Kayıp eşya (2 ders) | جانتاکەم ون کرد، کاتێک دەچوومەوە؛ جانتاکە ڕەشە و بچووکە، تێیدا بوون، ئەگەر بیدۆزنەوە … (sıfırdan) | taslak (needs_native_review) |
| | A2 ünite 4 · Randevu almak (2 ders) | دەمەوێت مەوعیدێک وەربگرم، گونجاوە؟، با … بێت؛ ناتوانم بێم، بگوازینەوە بۆ …؟، دوا دەکەوم (sıfırdan) | taslak (needs_native_review) |
| | A2 ünite 5 · Bankada (2 ders) | دەمەوێت هەژمارێکی بانکی بکەمەوە، چ بەڵگەنامەیەکم پێویستە؟؛ پڕ بکەنەوە، بنووسن، واژۆ بکەن (ـن) (sıfırdan) | taslak (needs_native_review) |
| | A2 ünite 6 · Doktorda (2 ders) | سێ ڕۆژە سەرم دێشێت، تام هەیە، لە کەیەوە؟؛ دەبێت پشوو بدەن، ڕۆژی دوو جار، ئاوی زۆر بخۆنەوە (sıfırdan) | taslak (needs_native_review) |
| | A2 ünite 7 · Postanede (2 ders) | دەمەوێت ئەم پاکێتە بنێرم، نرخەکەی چەندە؟، دەگات؛ پاکێتەکەم نەگەیشت، … لەمەوبەر ناردم (sıfırdan) | taslak (needs_native_review) |
| | B1 dilbilgisi · b1.g1 koşul cümleleri (gerçek / gerçek dışı), b1.g2 ilgi cümleleri (özne / nesne-yer), b1.g3 dolaylı anlatım (bildirme / soru-rica) (6 ders) | yan oturumda yazıldı, A2 üretici + fdrv uyarlama | taslak (needs_native_review) |
| | B1 ünite 1 · İş yerinde (2 ders) | درەنگ گەیشتمە کۆبوونەوەکە، چونکە …، دەبێت … تا سبەینێ تەواو بکەم؛ نامەی فەرمی: بەڕێز …، بۆتان دەنووسم، لەگەڵ ڕێزدا (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 2 · Olaylar ve haberler (2 ders) | کاتێک دەگەڕامەوە …، ڕووداوێکم بینی، کەس بریندار نەبوو؛ لە هەواڵەکاندا گوتیان …، لەوانەیە … بن، بۆیە (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 3 · Seyahat (2 ders) | بیر لەوە دەکەینەوە بچین …، لە شەمەندەفەر هەرزانترە، دەمێنینەوە؛ دەتوانن … بنێرن؟، ئەگەر نەبێت (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 4 · Fikirler (2 ders) | بە بڕوای من، من وا بیر ناکەمەوە، لەوانەیە ڕاست بکەیت؛ چی بکەین؟، بچین بۆ …، چی دەڵێیت؟، با سەرەتا … (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 5 · Duygular (2 ders) | خەمبارم، چونکە …، بیری … دەکەم، قسە دەکەین؛ دەرچووم، چەند خۆشە، دڵخۆش بووم، پیرۆزە (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 6 · Ev arama ve ev sahibi (2 ders) | بەدوای شوقەیەکدا دەگەڕێم، نابێت … بێت، ئەگەر … بێت باشترە؛ کەی دەتوانم … ببینم؟، بارمتەکە چەندە؟، ئایا … لەناو کرێکەدایە؟ (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 7 · Resmî işler (2 ders) | دەمەوێت … بنێرم، چەند دەخایەنێت؟، نزیکەی …؛ …م ون کرد، دەبێت چی بکەم؟، سەرەتا دەبێت بچن … (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 8 · Şikâyet ve iade (2 ders) | بۆم بچووکن، دەتوانم بیانگۆڕم؟، پسوولەکەتان پێیە؟؛ خواردنەکەم ساردە، دەتوانن یەکێکی تر بهێنن؟، ببورن (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 9 · Sağlıklı yaşam (2 ders) | ڕۆژی چەند جار بخۆم؟، دوای نان خواردن، خەوت بهێنێت؛ تەندروستتر بژیم، دەستم کرد بە …، کەم بکەمەوە (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 10 · Teknoloji sorunları (2 ders) | شاشەی مۆبایلەکەم شکا، بە چەندە؟، تا سبەینێ ئامادە دەبێت؛ پەیوەندیی ئینتەرنێت هێواشە، کوژاندەوە و هەڵتان کردەوە؟، هیچ شتێک نەگۆڕا (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 11 · Çevre (2 ders) | فڕێ دەدەینە ناو سندوقێکی جیاواز، زبڵ کەمتر دەبێت، هەموو کەس ئاگادار بێت؛ گەرم و وشک بوو، ئاوی دەریاچەکە کەمی کرد، ئاوی کەمتر (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 12 · Gelecek ve hayaller (2 ders) | دوای پێنج ساڵ دەمەوێت کاری خۆم دابمەزرێنم، پارە کۆ دەکەمەوە، هیوادارم …؛ ئەگەر لۆتۆت ببردایەتەوە، خانوویەکم دەکڕی، بە جیهاندا دەگەڕام (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 13 · Deneyimler (2 ders) | هیچ کاتێک لە دەرەوەی وڵات ژیاویت، سێ ساڵ لە ئەڵمانیا ژیام، زۆر شت فێر بووم؛ خۆشترین ڕۆژی ژیانم، هەموو خزمەکانم، هەرگیز لە بیر ناکەم (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 14 · Gelenekler ve anılar (2 ders) | لە جەژندا هەموو خێزان کۆ دەبێتەوە، سەردانی گەورەکان، جلی نوێ؛ کاتێک منداڵ بووم دەچووینە گوند، باپیرم چیرۆکی دەگێڕایەوە، بیری ئەو ڕۆژانە دەکەم (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 15 · Eğitim (2 ders) | لە زانکۆ ئەندازیاری دەخوێنم، وانەکانم قورسن بەڵام سەرنجڕاکێشن، تاقیکردنەوەکانم؛ خولی زمان، هەفتەی دوو جار، مامۆستاکەمان پشوودرێژە (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 16 · Spor ve boş zaman (2 ders) | لە کاتی بەتاڵیمدا تۆپی پێ دەکەم، ڕۆژانی یەکشەممە یاری، تیمەکەمان بردییەوە؛ دەستم بە وێنەکێشان کرد، ئەم خولیایە ئارامم دەکاتەوە، چی دەکەیت (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 17 · Medya ve internet (2 ders) | هەواڵەکان لە ئینتەرنێت دەخوێنمەوە، هەموو هەواڵێک ڕاست نییە، سەرچاوەکەی بپشکنیت؛ سێ کاتژمێر، کەمی بکەمەوە، مۆبایلەکە بکوژێنمەوە (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 18 · Rica ve kibarlık (2 ders) | دەتوانیت یارمەتیم بدەیت، ئەم نامەیە وەربگێڕم، قەرزاری تۆم؛ ئەمشەو دێیتە ماڵمان، بەڵام بەداخەوە کارم هەیە، ڕۆژێکی تر دەبێت (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 19 · İş arama (2 ders) | ئەم ئاگادارییەی کارم بینی، ژمێریارێکی بە ئەزموون، ژیاننامەکەم نارد؛ حەزم لە کاری بە کۆمەڵە، ئارام دەمێنمەوە، خۆم پەرە پێ بدەم (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 20 · Komşular (2 ders) | خێزانێکی نوێ گواستیانەوە، کێکێکم بۆ بردن، گەرم و گوڕن؛ دراوسێی نهۆمی سەرەوە، بە ڕێزەوە قسەم کرد، ئێستا بێدەنگترە (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 21 · Yemek pişirmek (2 ders) | سەرەتا پیازەکان ورد ورد بکە، دە خولەک لێی بنێ، خوێ و بیبەر تێ بکە؛ نانەکەم سووتاند، بیرم چووبوو، خۆشبەختانە (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 22 · Evcil hayvanlar (2 ders) | سەگێکمان لە پەناگە بەخێو کرد، دەیبەمە پارکەکە، یاری لەگەڵدا بکەن؛ دوو ڕۆژە پشیلەکەم ناخوات، دەرمانی پێدا، باشتر دیارە (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 23 · Şehirde ulaşım (2 ders) | بە مێترۆ دەچمە سەر کار، مێترۆ قەرەباڵغ دەبێت، سواربوونی پاس خێراترە؛ لە ترافیکدا مامەوە، ڕووداوێک ڕوویدابوو، درەنگ گەیشتمە کۆبوونەوەکە (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 24 · Arkadaşlık (2 ders) | تووشی هاوڕێیەکی کۆنم بووم، یەکترمان نەبینیبوو، ژمارەمان دا بە یەکتر؛ دەمەقاڵێمان کرد، قسەمان نەکرد، داوای لێبوردنم کرد و ئاشت بووینەوە (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 25 · Kutlamalar (2 ders) | ئامۆزاکەم هاوسەرگیری دەکات، بانگهێشتی کردین، نازانم چ دیارییەک بکڕم؛ ئاهەنگێکی سوپرایز، هەموو خزمەکان، سەری سوڕما و گریا (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 26 · Doğada (2 ders) | لە کەناری دەریاچەکە لە چادردا ماینەوە، هەڵدانی چادرەکە، لە دەوری ئاگرەکە گۆرانیمان گوت؛ ڕێگاکەمان ون کرد، نەخشە، گوندنشینێک ڕێگاکەی پیشان داین (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 27 · Müzik ve hobiler (2 ders) | شەش مانگە فێری ژەنینی گیتار دەبم، ڕۆژانە ڕاهێنان دەکەم، پەنجەکانم دەیانئێشا؛ کۆنسێرتی گۆرانیبێژ، بلیتەکان تەواو ببوون، ئەوەندە قەرەباڵغ بوو کە … (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 28 · Para ve tasarruf (2 ders) | بۆ پشووی هاوین پارە پاشەکەوت دەکەم، یەک لە دەی مووچەکەم لا دەنێم، کەمتر لە دەرەوە نان دەخۆم؛ قەرزم دا، بەڵێنی دابوو، هێشتا نەداوەتەوە (sıfırdan) | taslak (needs_native_review) |
| Arapça → İngilizce | 1. P, B, F, V | yazı yönü, büyük/küçük harf, p≠b, v≠f | |
| | 2. Kısa ünlüler | pen/pin, bed/bad; u = /ʌ/; c = k | |
| | 3. th, sh, ch | th = ث/ذ, sh = ش, ch; h r l w y k; sıfat isimden önce | |
| | 4. j, q, x, z | qu = /kw/, x = /ks/; ilk okuma metni (The fox is in the box) | **26/26** |
| | Ünite 2 · 1. Selamlaşma | Hello, How are you? — **I am fine (am atlanmaz; Arapça isim cümlesiyle karşılaştırmalı)**; tek 'you'; Good night yalnız vedada | |
| | Ünite 2 · 2. Sayılar 1–10 | one…ten; sessiz harfler (two, eight); ikil yok: two books; 'Arap rakamları' / 'Hint rakamları' adlandırması | |
| | Ünite 2 · 3. Tanışma | My name is ...; **I am a student (am + a; Arapçada belirsizlik edatı yok)**; my/your isimden önce | |
| | Ünite 3 · 1–2. Aile; Renkler | my/your/his/her isimden önce (his ≠ her, Arapça ـه/ـها gibi); th = ذ (father, mother); tek 'this'; renk isimden önce ve hiç değişmez (a red car, red cars) | |
| | Ünite 4 · 1. Yiyecek | I want (özne I atlanmaz — 'أريد' tek kelime); I don't want; I am hungry; an egg / some water | |
| | Ünite 4 · 2. Lokanta | eleven…twenty; **fif-TEEN / FIF-ty vurgusu**; please tek biçim; two teas (çoğul; Arapça temyizin tersine); How much is it? | |
| | Ünite 5 · 1. Günler | Monday…Sunday (büyük harf; gezegen/tanrı adları ↔ Arapça sayı adları); Wednesday'de sessiz d; It's Monday (is gerekli) | |
| | Ünite 5 · 2. Saat | What time is it? — It's three o'clock (**sıra sayısı değil: three, not third**); half past three (yarım önce); o'clock yalnız tam saatte | |
| | **A1** · Unit 1 · 1. يومي | المضارع العربي ↔ present simple (عادة) / present continuous (الآن); الضمير إلزامي; ‎-s مع he/she; don't / am not | |
| | **A1** · Unit 2 · 1. أمس | -ed / went, ate, saw…; **no person endings** (I went = she went ↔ ذهبتُ/ذهبتْ); didn't + base (not didn't went) | |
| | Ünite · Gelecek, emir, soru | will + yalın fiil / won't / going to; tek emir biçimi + Don't; do/does ile soru (Where you live? ✗) | |
| | A1–B2 hikâyeler (`*.lida.s0001`–`s0030`) | LIDA Stories: 30 hikâye, sayfa sayfa metin + karşılığı + anadili konuşuru kaydı; dinleme, okuma, eşleştirme, cümle kurma | taslak (needs_native_review) |
| | A1–B1 resimli hikâyeler (`*.sbc.s<no>`) | Storybooks Canada (African Storybook): 40 hikâye, sayfa sayfa metin + karşılığı; Arapça hedefte gönüllü anadili kaydı, diğerlerinde yapay ses (Soranîde ses yok) | taslak (needs_native_review) |
| | A2 dilbilgisi (2 ders) | yapabilmek, gerekmek, karşılaştırma — Arapça açıklamalı uyarlama | taslak (needs_native_review) |
| | A2 dilbilgisi 2 · Geçmişte süren olaylar (2 ders) | was/were + -ing; when + simple past, while + past continuous (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 3 · Şehirde (2 ders) | yol sorma ve alışveriş — tr-en kursundan uyarlama | taslak (needs_native_review) |
| | A1 ünite 4 · Sağlık (2 ders) | My head hurts / I have a headache; I'm ill; I need a doctor; pharmacy; Get well soon! | taslak (needs_native_review) |
| | A1 ünite 5 · Hava ve mevsimler (2 ders) | What's the weather like?, It's snowing (boş it); spring, summer, autumn, winter; in winter (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 6 · Meslekler ve iş (2 ders) | What do you do?, I'm a teacher (a/an); Where do you work?, at a school, she works (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 7 · Ulaşım (2 ders) | How do you get to work?, by bus (the yok), on foot; Where is the bus stop?, A ticket to London (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 8 · Boş zaman (2 ders) | What do you like doing?, I like reading (-ing); at the weekend, always / sometimes / never (+ olumlu fiil) (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 9 · Evde (2 ders) | Where's your mum? In the kitchen (is gerekli); Who washes the dishes? — My dad does (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 10 · Giysiler (2 ders) | What are you wearing? I'm wearing a red shirt (renk önde, trousers çoğul); Put on / Take off your coat! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 11 · Aylar ve kutlamalar (2 ders) | When's your birthday? on the 5th of March / in March; Happy birthday!, Can you come to my party? (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 12 · Tatil (2 ders) | Where did you go? I went to the seaside; How was it? It was great! (went/swam/ate) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 1 · Ev kiralamak (2 ders) | I'm looking for a flat, It has two bedrooms; bigger than / more expensive (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 2 · İş görüşmesi (2 ders) | I've been a cook for three years, I'd like to work here; from eight to five, When can you start? (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 3 · Kayıp eşya (2 ders) | I lost my bag (lose → lost), while I was going home; a small black bag (sıfat sırası), If you find it, please call me (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 4 · Randevu almak (2 ders) | I'd like to make an appointment, Is tomorrow at ten OK?; I can't come, Can we move it to Monday?, I'll be ten minutes late (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 5 · Bankada (2 ders) | I'd like to open a bank account, What documents do I need?; fill in, write, sign (imperative + please) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 6 · Doktorda (2 ders) | I've had a headache for three days, for / since; You should rest, twice a day, plenty of water (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 7 · Postanede (2 ders) | I'd like to send this package, How much does it cost?, When will it arrive?; didn't arrive, two weeks ago (uyarlama) | taslak (needs_native_review) |
| | B1 dilbilgisi · b1.g1 koşul cümleleri (gerçek / gerçek dışı), b1.g2 ilgi cümleleri (özne / nesne-yer), b1.g3 dolaylı anlatım (bildirme / soru-rica) (6 ders) | yan oturumda yazıldı, A2 üretici + fdrv uyarlama | taslak (needs_native_review) |
| | B1 ünite 1 · İş yerinde (2 ders) | I was late for the meeting because …, need to … by tomorrow; formal email: Dear Mr …, I am writing to you about, attached, Kind regards (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 2 · Olaylar ve haberler (2 ders) | while I was going home …, I saw an accident, nobody was hurt; they said on the news that …, may be closed, so (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 3 · Seyahat (2 ders) | we are thinking of going …, cheaper than the train, but slower, we will stay; Could you send someone?, If not, I would like … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 4 · Fikirler (2 ders) | I think …, I don't think so, maybe you're right, but …; What shall we do?, How about going …?, let's … first (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 5 · Duygular (2 ders) | I'm a bit sad, because …, I'll miss …, we will talk; I passed the exam, How wonderful!, Congratulations, you deserved it (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 6 · Ev arama ve ev sahibi (2 ders) | I'm looking for a flat, shouldn't be too high, it would be better if …; When can I see …?, How much is the deposit?, Are … included? (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 7 · Resmî işler (2 ders) | I'd like to send …, How long does it take?, about …; I've lost my …, What do I need to do?, First you need to … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 8 · Şikâyet ve iade (2 ders) | they're too small for me, Can I exchange them?, Do you have the receipt?; My food is cold, Could you bring another one?, We're sorry (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 9 · Sağlıklı yaşam (2 ders) | How many times a day should I take …?, after meals, may make you sleepy; live more healthily, I've started walking, cut down on sugar (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 10 · Teknoloji sorunları (2 ders) | My phone's screen is broken, How much does the repair cost?, by tomorrow; connection is slow, turned it off and on again?, nothing has changed (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 11 · Çevre (2 ders) | a separate bin, less rubbish, everyone should pay attention; hot and dry, the lake has dropped, use less water (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 12 · Gelecek ve hayaller (2 ders) | in five years I want to start my own business, saving money, I hope I'll succeed; what would you do if you won the lottery, I would buy, I would travel (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 13 · Deneyimler (2 ders) | have you ever lived abroad, for three years, I learned a lot; the best day of my life, all my relatives, I will never forget (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 14 · Gelenekler ve anılar (2 ders) | during the festival the family gets together, we visit the elders, new clothes; we used to go to the village, my grandfather used to tell stories, I miss those days (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 15 · Eğitim (2 ders) | I study engineering at university, hard but interesting, my exams start next month; a language course, twice a week, our teacher is patient (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 16 · Spor ve boş zaman (2 ders) | in my free time I play football, a match on Sundays, our team won; I started painting, this hobby relaxes me, what do you do (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 17 · Medya ve internet (2 ders) | I usually read the news on the internet, not every piece of news is true, check the source; three hours a day, cut down, turn off my phone (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 18 · Rica ve kibarlık (2 ders) | could you help me, I need to translate this letter, I owe you one; will you come this evening, I'd love to but unfortunately, another day (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 19 · İş arama (2 ders) | I saw this job ad, an experienced accountant, I sent my CV; I like teamwork, I stay calm, develop myself (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 20 · Komşular (2 ders) | a new family moved in next door, I took them a cake, warm people; the upstairs neighbour, I talked politely, now it's quieter (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 21 · Yemek pişirmek (2 ders) | chop the onions, cook for ten minutes, add salt and pepper; I burned the dinner, I'd forgotten, luckily (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 22 · Evcil hayvanlar (2 ders) | we adopted a dog from a shelter, I take him to the park, love playing with him; hasn't eaten for two days, the vet gave her medicine, she looks better (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 23 · Şehirde ulaşım (2 ders) | I go to work by metro, the metro gets crowded, taking the bus is faster; stuck in traffic, there had been an accident, late for the meeting (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 24 · Arkadaşlık (2 ders) | I ran into an old friend, we hadn't seen each other since school, we exchanged numbers; we argued, didn't speak, I apologised and we made up (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 25 · Kutlamalar (2 ders) | my cousin is getting married, she has invited us, what gift to buy; a surprise party, all the relatives, surprised and cried (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 26 · Doğada (2 ders) | went camping by the lake, putting up the tent, sang around the fire; we lost our way, couldn't look at the map, a villager showed us the way (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 27 · Müzik ve hobiler (2 ders) | I've been learning the guitar for six months, I practise every day, my fingers hurt; my favourite singer's concert, tickets had sold out, so crowded that … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 28 · Para ve tasarruf (2 ders) | I'm saving for the summer holiday, I put a tenth of my salary aside, I eat out less; I lent money to a friend, he had promised, he still hasn't paid it back (uyarlama) | taslak (needs_native_review) |
| | A1 dilbilgisi 2 · there is/are, a/an/the ve çoğul, in/on/at (3 ders, 2026-12-03) | There is a cat / There are three books, Is there…?, There is no…; an apple, an hour, the; men, women, children; in/on/at yer ve zaman (at 7, on Monday, in June, at night) — beş İngilizce kursa aynı tanımdan (`scripts/generate_english_grammar.py`) | taslak (needs_native_review) |
| | A2 dilbilgisi 3 · Present Perfect, some/any, phrasal verbs (3 ders, 2026-12-03) | Have you ever…?, never, for/since, belli zamanda Past Simple; some/any, much/many, a lot of; get up, turn on/off, look for, put on, Turn it off | taslak (needs_native_review) |
| | A1 dilbilgisi 3 · me/my/his/her, Present Continuous, this/that (3 ders, 2026-12-03) | me, him, them; my, his, her, their, Ali's; I'm working (şu an) ↔ I work (her gün); this/these, that/those | taslak (needs_native_review) |
| | B1 dilbilgisi 4 · edilgen, used to, -ing / to (3 ders, 2026-12-03) | is made, was built, will be sent, by; I used to…, didn't use to, be used to + -ing; enjoy/finish + -ing, want/decide + to, edattan sonra -ing | taslak (needs_native_review) |
| | A2 dilbilgisi 4 · should/have to, -ly zarflar, too/enough (3 ders, 2026-12-03) | should, have to, had to, don't have to ≠ mustn't; slowly, carefully, good → well, hard; too hot ≠ very hot, old enough, enough money, too many | taslak (needs_native_review) |
| | B1 dilbilgisi 5 · might/may, Present Perfect Continuous, onay soruları (3 ders, 2026-12-03) | It might rain, may not, can't be, Maybe; I've been waiting for an hour, How long have you been…?, I've known (know -ing almaz); isn't it?, don't you?, doesn't she?, aren't I? | taslak (needs_native_review) |
| | A1 dilbilgisi 4 · was/were, sıklık zarfları, like / would like (3 ders, 2026-12-03) | I was, they were, wasn't, Was…?, there was/were; always > usually > often > sometimes > never (fiilden önce, be'den sonra), How often…?; I like tea ≠ I'd like a tea, Would you like…? | taslak (needs_native_review) |
| | B1 dilbilgisi 6 · although/however/despite, So do I / Neither do I, I wish (3 ders, 2026-12-03) | Although + cümle, However, …, Despite + isim/-ing; So do I, So am I, Neither can I, Me too / Me neither; I wish I had / were / could, I wish I had done | taslak (needs_native_review) |
| | A2 dilbilgisi 5 · already/yet/just, mine/yours/whose, into/across/through (3 ders, 2026-12-03) | I've already…, I haven't … yet, has just left; mine, yours, hers, Whose…? (whose ≠ who's); into ↔ out of, across, through, up/down, along | taslak (needs_native_review) |
| | B1 dilbilgisi 7 · If I had known, make/do, so/such … that (3 ders, 2026-12-03) | If + had + V3, would have + V3 (üç koşul karşılaştırması); make a mistake/decision/money ↔ do homework/the dishes/the shopping; so tired that…, such a nice day that…, so ≠ too | taslak (needs_native_review) |
| | A2 dilbilgisi 6 · gelecek planları, myself/each other, one/ones (3 ders, 2026-12-03) | I'm meeting Ali tomorrow (am/is/are + -ing + zaman sözcüğü) ↔ will (tahmin, anlık karar); myself…themselves, by myself, I did it myself, each other ≠ themselves; the red one, bigger ones, Which one? | taslak (needs_native_review) |
| | B1 dilbilgisi 8 · must be/can't be, have something done, had better/would rather (3 ders, 2026-12-03) | must be (≈kesin) > might/may/could be > can't be (mustn't değil); have/get + nesne + V3 (I had my hair cut ≠ I cut my hair); You'd better (not) + yalın fiil, I'd rather + fiil (than + fiil) | taslak (needs_native_review) |
| | A2 dilbilgisi 7 · bored/boring, edat + -ing, both/either/neither (3 ders, 2026-12-03) | -ed (hissettiğim) ↔ -ing (hissettiren), I'm boring tuzağı; good at / afraid of / thanks for / instead of / before + -ing; both + çoğul, neither (+ olumlu fiil), either, either … or, neither … nor | taslak (needs_native_review) |
| | B1 dilbilgisi 9 · should have/could have, will be -ing / will have done, be/get used to (3 ders, 2026-12-03) | should(n't) have + V3 (pişmanlık), could have + V3, 'should of' hatası; This time tomorrow I'll be -ing, By six I'll have + V3, Will you be using…?; be used to + -ing ↔ get used to ↔ used to + fiil | taslak (needs_native_review) |
| | A1 dilbilgisi 5 · 's, have got, Let's (3 ders, 2026-12-04) | Ali's bag, my parents' house, the children's toys, Ali's = Ali is; I've got / She's got, Have you got…? — Yes, I have; Let's (not) + fiil, Shall we…?, Why don't we…?, Good idea! | taslak (needs_native_review) |
| | B1 dilbilgisi 10 · , who …, / unless, in case, as long as / to, in order to, so that (3 ders, 2026-12-04) | virgüllü ilgi cümlesi (that yok; which = bütün cümle); unless = if … not, in case (önlem) ≠ if, as long as / provided that + şimdiki zaman; to / in order to + fiil ('for buy' yok), so that + can/could, so as not to | taslak (needs_native_review) |
| | A2 dilbilgisi 8 · want you to, the best … ever, a few/a little (3 ders, 2026-12-04) | want/ask/tell + kişi + (not) to + fiil ('want that you' yok); the best/worst … I've ever + V3, It's the first time I've + V3; a few/a little (olumlu) ↔ few/little (yetersiz) | taslak (needs_native_review) |
| | B1 dilbilgisi 11 · edilgen zamanlar, be supposed to, dolaylı sorular (3 ders, 2026-12-04) | is being / has been / will be / must be + V3, by …; be supposed to (kural/plan), was supposed to (olmadı), not supposed to; Can you tell me where the station is?, do/does düşer, if/whether, I wonder… | taslak (needs_native_review) |
| | A1 dilbilgisi 6 · Did you…?, there was/were, ago/last (3 ders, 2026-12-04) | Did + yalın fiil, Yes, I did; Where/What/When did…?, was/were ile did yok; There was/were, wasn't/weren't, Was there…?; two days ago, last night/week (the/on yok), yesterday morning | taslak (needs_native_review) |
| | B1 dilbilgisi 12 · Past Perfect, phrasal verbs 2, as … as / the more … (3 ders, 2026-12-04) | had + V3 (önceki geçmiş), When I arrived she left ≠ had left; give up, look after, find out, put off, turn down (turn it down; look after her); as … as, not as … as, the same as, the more …, the better … | taslak (needs_native_review) |
| | A2 dilbilgisi 9 · özne/nesne soruları, will (teklif/söz), go + -ing (3 ders, 2026-12-04) | Who called you? (did yok) ↔ Who did you call?, What happened?; I'll carry it, Shall I…?, I promise I won't…, anlık karar ↔ going to; go swimming/shopping/fishing (to yok), play football, do yoga | taslak (needs_native_review) |
| | B1 dilbilgisi 13 · mustn't / don't have to, make/let, wish + would (3 ders, 2026-12-04) | mustn't (yasak) ≠ don't have to / needn't (gerek yok), didn't have to, wasn't allowed to; make/let + kişi + yalın fiil, allow + to, be allowed to; I wish you would(n't)…, I wish I could, If only…! | taslak (needs_native_review) |
| | A2 dilbilgisi 10 · Present Perfect / Past Simple, much bigger, for/during/while/until (3 ders, 2026-12-04) | I've been (deneyim) ↔ I went in 2020 (belli zaman), yesterday/ago ile Present Perfect yok; much / a lot / a bit + -er ('very bigger' yok), quite/really; for + süre, during + isim, while + cümle, until | taslak (needs_native_review) |
| | B1 dilbilgisi 14 · was going to, fiil + edat, Would you mind -ing? (3 ders, 2026-12-04) | was/were going to … but (gerçekleşmeyen plan); depend on, apologise for, complain about, belong to, soruda edat sonda; Would you mind + -ing? — No, not at all; suggest/avoid/finish/keep + -ing ↔ decide/want + to | taslak (needs_native_review) |
| | A1 dilbilgisi 7 · and/but/because/so, next to/between/behind, How long/often/far (3 ders, 2026-12-04) | because (neden) ↔ so (sonuç), but (zıtlık); next to, between … and …, behind, in front of, opposite (of yok); How long (süre), How often (twice a week), How far (20 km) | taslak (needs_native_review) |
| | B1 dilbilgisi 15 · must have / can't have, stop doing / stop to do, because of / as a result (3 ders, 2026-12-04) | must / might / can't have + V3 (geçmişe tahmin), must have been; stop doing ≠ stop to do, remember to do ≠ remember doing, try to / try -ing; because + cümle, because of / due to + isim, so, As a result, | taslak (needs_native_review) |
| | A2 dilbilgisi 11 · faster / more carefully, Could you / May I, first/then/finally (3 ders, 2026-12-04) | fast → faster, carefully → more carefully, well → better, badly → worse; Can/Could you…? (rica), Can/Could/May I…? (izin), 'May you' yok; First, Then, After that, Finally (then ≠ than) | taslak (needs_native_review) |
| | B1 dilbilgisi 16 · when I arrive, all/most/none of, could / managed to (3 ders, 2026-12-04) | when / as soon as / before / until + şimdiki zaman (gelecek anlamı); all/most/some/none/each of + the/my/us, Most people (of yok), none of + olumlu fiil; could (genel yetenek) ↔ was able to / managed to (tek başarı), will be able to | taslak (needs_native_review) |
| | A1 dilbilgisi 8 · düzensiz çoğullar, tarihler, like -ing / want to (3 ders, 2026-12-04) | men, women, children, people, teeth, feet, mice, sheep; first/second/third … twenty-first, on the 5th of May, in May; like/love/hate + -ing, want + to | taslak (needs_native_review) |
| | B1 dilbilgisi 17 · the man I spoke to, even though / even if, get (3 ders, 2026-12-04) | edatla biten ilgi cümlesi (the house I grew up in; resmî: in which / to whom); even though (gerçek) ↔ even if (olası); get + isim (almak), + sıfat (olmak), + yer (varmak: get home) | taslak (needs_native_review) |
| | A2 dilbilgisi 12 · decide to, a friend of mine, too many / not enough (3 ders, 2026-12-04) | decide/hope/plan/learn/agree/refuse + to, decide not to; a friend of mine ('a my friend' yok), a cousin of Ali's; too many + çoğul, too much + sayılamayan, enough + isim, a lot of | taslak (needs_native_review) |
| | B1 dilbilgisi 18 · It's easy to…, özne olarak -ing, whatever/wherever (3 ders, 2026-12-04) | It's easy/hard/important to…, It's kind of you to…, I'm happy to…; Swimming is good for you (tekil fiil), No smoking; whatever/wherever/whenever/whoever + şimdiki zaman | taslak (needs_native_review) |
| | A1 dilbilgisi 9 · can/can't, -s/-es yazımı, sıfat sırası (3 ders, 2026-12-04) | can + yalın fiil (-s/to yok), can't, Can you…? — Yes, I can; works, watches, goes, studies, plays, has; a big red car, two blue shirts (sıfat çoğul olmaz), very + sıfat | taslak (needs_native_review) |
| | B1 dilbilgisi 19 · prefer … to, birleşik sıfatlar, bağlayıcılar (3 ders, 2026-12-04) | prefer X to Y, prefer -ing to -ing, I'd prefer to … rather than; a ten-minute walk, a five-year-old boy (tekil + tire); In addition, Also, What's more, On the other hand, However, | taslak (needs_native_review) |
| | A2 dilbilgisi 13 · I think it'll…, something/anything/nothing, somebody/everywhere (3 ders, 2026-12-04) | I think + will, I don't think + will, will probably / probably won't; something (+), anything (?/not), nothing (not yok), something nice; somebody/anybody/nobody/everybody, somewhere/anywhere/nowhere/everywhere + tekil fiil | taslak (needs_native_review) |
| | B1 dilbilgisi 20 · phrasal verbs 3, It is said that…, would (geçmiş alışkanlık) (3 ders, 2026-12-04) | run out of, come up with, get on with, look forward to + -ing; It is said / believed / thought that…, He is said to be…; would + eylem (anı), used to (eylem ve durum), durum fiilleriyle would yok | taslak (needs_native_review) |
| | A1 dilbilgisi 10 · by bus / on foot, kısa cevaplar, sınıf dili (3 ders, 2026-12-04) | by bus/car/train/plane (the yok), on foot ('by foot' yok), How do you get to…?; Yes, I do / No, he isn't / Yes, I can ('Yes, I'm' yok); How do you spell…?, What does … mean?, How do you say … in English?, Can you repeat that? | taslak (needs_native_review) |
| | B1 dilbilgisi 21 · algı fiilleri, sonekler, önekler (3 ders, 2026-12-04) | see/hear/watch + kişi + yalın fiil (tamamı) / -ing (süren), to yok; -tion/-sion/-ment (fiilden isim), -ness/-ity (sıfattan isim); un-/im-/in-/dis- (değil), re- (yeniden) | taslak (needs_native_review) |
| Türkçe → Arapça | 1. İlk harfler ve harekeler | üstün/esre/ötre/cezm; noktalar (ب ت ث ن ي); ث = th; Türkçedeki Arapça kelimeler | |
| | 2. ج ح خ / د ذ ر ز | iki harf ailesi; ذ = /ð/; şedde; الْ ve وَ; dar, rical, zeytin bağlantıları | |
| | 3. Kalın sesler | ص ض ط ظ (ince/kalın eşler), ع غ ق; sabır, tabip, ilim, kalem | |
| | 4. Son harfler, güneş/ay harfleri | س ش ف ك ل م ه ء; aş-şams / al-qamar; Darülaceze ↔ Darüşşafaka | **29/29** |
| | Ünite 2 · 1. Selamlaşma | merhaba ← مَرْحَبًا, selamünaleyküm; **حَالُكَ / حَالُكِ (erkeğe/kadına 'sen')**; صَبَاحُ الْخَيْرِ → صَبَاحُ النُّورِ; عَفْوًا, مَعَ السَّلَامَةِ | |
| | Ünite 2 · 2. Sayılar ve rakamlar | وَاحِد…عَشَرَة; ١–١٠; vahdet, erbain, aşure, müselles; **3–10'dan sonra çoğul isim** (ثَلَاثَةُ كُتُبٍ) | |
| | Ünite 2 · 3. Tanışma | مَا اسْمُكَ/اسْمُكِ؟ — اِسْمِي ...; **fiilsiz isim cümlesi** (أَنَا طَالِبٌ); طَالِب/طَالِبَة ↔ talebe, مُعَلِّم ↔ muallim; تَشَرَّفْنَا | |
| | Ünite 3 · 1. Aile | أَب، أُمّ، أَخ، أُخْت، اِبْن، بِنْت، عَائِلَة (aile); أَبِي; **هَذَا / هَذِهِ**; ة → ت (عَائِلَتِي) | |
| | Ünite 3 · 2. Renkler | أَفْعَل / فَعْلَاء (eril/dişil); isim + renk, cinsiyet uyumu; Bahr-i Ahmer/Esved, beyaz, Hızır | |
| | Ünite 4 · 1. Yemek | **أُرِيدُ خُبْزًا (fiil başta, nesne -an)**; لَا أُرِيدُ; lahmacun ← لَحْم; جَائِعٌ/جَائِعَةٌ | |
| | Ünite 4 · 2. Lokantada | أَحَدَ عَشَرَ، اِثْنَا عَشَرَ (İsnâaşeriyye)، عِشْرُونَ; مِنْ فَضْلِكَ/كِ; بِكَمْ هَذَا؟; 11–99 + tekil -an; حِسَاب = hesap | |
| | Ünite 5 · 1. Günler | الْأَحَد…الْخَمِيس sayı köklerinden; الْجُمُعَة (cuma), السَّبْت (sebt); الْيَوْم، غَدًا، أَمْسِ | |
| | Ünite 5 · 2. Saat kaç? | كَمِ السَّاعَةُ؟; **saat sıra sayısıyla** (السَّاعَةُ الثَّالِثَةُ = 'üçüncü saat'); وَالنِّصْفُ (nısıf); صَبَاحًا / مَسَاءً | |
| | **A1** · Ünite 1 · 1. Yawmī | muzari: **kişi başta** (أَ/تَ/يَ/نَ) ↔ Türkçede sonda; üç harfli kök; aqraʾu/aktubu (kök ünlüsü); آكُلُ; olumsuz لا | |
| | **A1** · Ünite 2 · 1. Ams | mazi: kişi **sonda** (katab-tu ↔ yaz-dı-m), muzariden farkı; -tu/-ta/-ti/-at/-nā; olumsuz ما (لَمْ ileride) | |
| | A1 Dilbilgisi · Gelecek, emir, soru | سَـ/سَوْفَ + muzari, لَنْ; اُكْتُبْ (erkek/kadın/çoğul), لا تَفْعَلْ; هَلْ ve soru kelimeleri başta, مَا / مَاذَا | |
| | A1–B2 hikâyeler (`*.lida.s0001`–`s0030`) | LIDA Stories: 30 hikâye, sayfa sayfa metin + karşılığı + anadili konuşuru kaydı; dinleme, okuma, eşleştirme, cümle kurma | taslak (needs_native_review) |
| | A1–B1 resimli hikâyeler (`*.sbc.s<no>`) | Storybooks Canada (African Storybook): 40 hikâye, sayfa sayfa metin + karşılığı; Arapça hedefte gönüllü anadili kaydı, diğerlerinde yapay ses (Soranîde ses yok) | taslak (needs_native_review) |
| | A2 dilbilgisi (2 ders) | yapabilmek, gerekmek, karşılaştırma: أَسْتَطِيعُ أَنْ / يَجِبُ أَنْ (+ mansub muzari); أَفْعَلُ مِنْ, الْأَفْعَلُ | taslak (needs_native_review) |
| | A2 dilbilgisi 2 · Geçmişte süren olaylar (2 ders) | كَانَ + muzari: كُنْتُ أَقْرَأُ; عِنْدَمَا + mazi = -dığında, بَيْنَمَا = -ken | taslak (needs_native_review) |
| | A1 ünite 3 · Şehirde (2 ders) | yol sorma ve alışveriş: أَيْنَ …؟، عَلَى الْيَمِينِ/الْيَسَارِ؛ بِكَمْ هَذَا؟، غَالٍ/رَخِيص (dükkân ← دُكَّان) | taslak (needs_native_review) |
| | A1 ünite 4 · Sağlık (2 ders) | رَأْسِي يُؤْلِمُنِي؛ أَنَا مَرِيضٌ؛ أَحْتَاجُ إِلَى طَبِيبٍ؛ صَيْدَلِيَّة؛ سَلَامَتُكَ (tabip, deva, maraz) | taslak (needs_native_review) |
| | A1 ünite 5 · Hava ve mevsimler (2 ders) | كَيْفَ الطَّقْسُ؟، حَارٌّ/بَارِدٌ، تُثْلِجُ؛ الرَّبِيع، الصَّيْف، الْخَرِيف، الشِّتَاء؛ فِي الشِّتَاءِ (sayfiye ← صَيْف) | taslak (needs_native_review) |
| | A1 ünite 6 · Meslekler ve iş (2 ders) | مَا عَمَلُكَ/عَمَلُكِ؟، أَنَا مُعَلِّمٌ / مُعَلِّمَةٌ (muallim, talebe, amele); أَيْنَ تَعْمَلُ؟، فِي مَدْرَسَةٍ (medrese, mektep) | taslak (needs_native_review) |
| | A1 ünite 7 · Ulaşım (2 ders) | كَيْفَ تَذْهَبُ؟، بِالْحَافِلَةِ، مَشْيًا؛ أَيْنَ مَوْقِفُ الْحَافِلَاتِ؟، تَذْكِرَةٌ إِلَى بَغْدَادَ (tezkere) | taslak (needs_native_review) |
| | A1 ünite 8 · Boş zaman (2 ders) | مَاذَا تُحِبُّ؟، أُحِبُّ القِرَاءَةَ (masdar)؛ نِهَايَةُ الأُسْبُوعِ، دَائِمًا / أَحْيَانًا / لَا … أَبَدًا | taslak (needs_native_review) |
| | A1 ünite 9 · Evde (2 ders) | أَيْنَ أُمُّكَ؟ فِي الْمَطْبَخِ؛ مَنْ يَغْسِلُ الصُّحُونَ؟ (matbah, nezafet) | taslak (needs_native_review) |
| | A1 ünite 10 · Giysiler (2 ders) | مَاذَا تَلْبَسُ؟ قَمِيصًا أَحْمَرَ (dişil حَمْرَاء)؛ اِلْبَسْ مِعْطَفَكَ!، اِخْلَعْ! (libas) | taslak (needs_native_review) |
| | A1 ünite 11 · Aylar ve kutlamalar (2 ders) | مَتَى عِيدُ مِيلَادِكَ؟ (آذَار / مَارِس iki dizi)؛ عِيدُ مِيلَادٍ سَعِيدٌ!، هَلْ تَأْتِي إِلَى حَفْلَتِي؟ | taslak (needs_native_review) |
| | A1 ünite 12 · Tatil (2 ders) | إِلَى أَيْنَ ذَهَبْتَ؟ ذَهَبْتُ / ذَهَبْنَا؛ كَيْفَ كَانَتْ؟ كَانَ الْجَوُّ حَارًّا، سَبَحْنَا (cebel, karye) | taslak (needs_native_review) |
| | A2 ünite 1 · Ev kiralamak (2 ders) | أَبْحَثُ عَنْ شَقَّةٍ، غُرْفَتَا نَوْمٍ (ikil)؛ أَكْبَرُ مِنْ تِلْكَ، أَرْخَصُ / أَغْلَى | taslak (needs_native_review) |
| | A2 ünite 2 · İş görüşmesi (2 ders) | أَعْمَلُ طَبَّاخًا مُنْذُ ثَلَاثِ سَنَوَاتٍ، أُرِيدُ أَنْ أَعْمَلَ هُنَا؛ مِنَ الثَّامِنَةِ إِلَى الْخَامِسَةِ (sıra sayısıyla saat)، كَمِ الرَّاتِبُ؟ | taslak (needs_native_review) |
| | A2 ünite 3 · Kayıp eşya (2 ders) | فَقَدْتُ حَقِيبَتِي، بَيْنَمَا كُنْتُ عَائِدًا؛ سَوْدَاءُ (أَفْعَل → فَعْلَاء)، كَانَتْ فِيهَا، إِذَا وَجَدْتُمُوهَا … (sıfırdan) | taslak (needs_native_review) |
| | A2 ünite 4 · Randevu almak (2 ders) | أُرِيدُ أَنْ آخُذَ مَوْعِدًا، مُنَاسِبٌ؟، يُمْكِنُ؛ لَا أَسْتَطِيعُ أَنْ آتِيَ، تَأْجِيلُ الْمَوْعِدِ، سَأَتَأَخَّرُ (sıfırdan) | taslak (needs_native_review) |
| | A2 ünite 5 · Bankada (2 ders) | أُرِيدُ أَنْ أَفْتَحَ حِسَابًا مَصْرِفِيًّا، تَحْتَاجُ إِلَى …؛ امْلَأْ، اُكْتُبْ، وَقِّعْ (emir) (sıfırdan) | taslak (needs_native_review) |
| | A2 ünite 6 · Doktorda (2 ders) | عِنْدِي صُدَاعٌ مُنْذُ ثَلَاثَةِ أَيَّامٍ، مُنْذُ مَتَى؟؛ يَجِبُ أَنْ تَرْتَاحَ، مَرَّتَيْنِ (ikil)، اِشْرَبْ (sıfırdan) | taslak (needs_native_review) |
| | A2 ünite 7 · Postanede (2 ders) | أُرِيدُ أَنْ أُرْسِلَ هٰذَا الطَّرْدَ، كَمْ تَكْلِفَتُهُ؟، يَصِلُ؛ لَمْ يَصِلْ طَرْدِي، قَبْلَ أُسْبُوعَيْنِ (sıfırdan) | taslak (needs_native_review) |
| | B1 dilbilgisi · b1.g1 koşul cümleleri (gerçek / gerçek dışı), b1.g2 ilgi cümleleri (özne / nesne-yer), b1.g3 dolaylı anlatım (bildirme / soru-rica) (6 ders) | yan oturumda yazıldı, A2 üretici + fdrv uyarlama | taslak (needs_native_review) |
| | B1 ünite 1 · İş yerinde (2 ders) | تَأَخَّرْتُ عَنِ الِاجْتِمَاعِ لِأَنَّ …، بِحُلُولِ الْغَدِ؛ رِسَالَة رَسْمِيَّة: السَّيِّدُ … الْمُحْتَرَمُ، بِخُصُوصِ، مُرْفَقَة، مَعَ فَائِقِ الِاحْتِرَامِ (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 2 · Olaylar ve haberler (2 ders) | بَيْنَمَا كُنْتُ عَائِدًا …، رَأَيْتُ حَادِثًا، لَمْ يُصَبْ أَحَدٌ؛ قَالُوا فِي الْأَخْبَارِ إِنَّ …، قَدْ تَكُونُ …، لِذٰلِكَ (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 3 · Seyahat (2 ders) | نُفَكِّرُ فِي الذَّهَابِ …، أَرْخَصُ مِنَ الْقِطَارِ، أَبْطَأُ، سَنَبْقَى؛ هَلْ يُمْكِنُكُمْ أَنْ …؟، وَإِلَّا (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 4 · Fikirler (2 ders) | فِي رَأْيِي، لَا أَظُنُّ ذٰلِكَ، رُبَّمَا أَنْتَ عَلَى حَقٍّ؛ مَاذَا نَفْعَلُ؟، مَا رَأْيُكَ أَنْ …؟، لِنَنْظُرْ أَوَّلًا (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 5 · Duygular (2 ders) | أَنَا حَزِينٌ لِأَنَّ …، سَأَشْتَاقُ إِلَى …، سَنَتَحَدَّثُ؛ نَجَحْتُ، مَا أَجْمَلَ هٰذَا!، فَرِحْتُ، مَبْرُوكٌ (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 6 · Ev arama ve ev sahibi (2 ders) | أَبْحَثُ عَنْ شَقَّةٍ، يَجِبُ أَلَّا يَكُونَ …، سَيَكُونُ أَفْضَلَ إِذَا …؛ مَتَى يُمْكِنُنِي …؟، كَمِ التَّأْمِينُ؟، هَلْ … مَشْمُولَانِ؟ (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 7 · Resmî işler (2 ders) | أُرِيدُ أَنْ أُرْسِلَ …، كَمْ يَسْتَغْرِقُ؟، حَوَالَيْ …؛ أَضَعْتُ …، مَاذَا يَجِبُ أَنْ أَفْعَلَ؟، أَوَّلًا يَجِبُ أَنْ … (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 8 · Şikâyet ve iade (2 ders) | صَغِيرٌ عَلَيَّ، هَلْ يُمْكِنُنِي أَنْ أُبَدِّلَهُ؟، هَلْ مَعَكَ الْإِيصَالُ؟؛ طَعَامِي بَارِدٌ، تُحْضِرُوا وَاحِدًا آخَرَ، نَعْتَذِرُ (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 9 · Sağlıklı yaşam (2 ders) | كَمْ مَرَّةً فِي الْيَوْمِ؟، بَعْدَ الْأَكْلِ، قَدْ يُسَبِّبُ النُّعَاسَ؛ بِشَكْلٍ صِحِّيٍّ أَكْثَرَ، بَدَأْتُ أَمْشِي، أُقَلِّلَ مِنْ (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 10 · Teknoloji sorunları (2 ders) | انْكَسَرَتْ شَاشَةُ هَاتِفِي، كَمْ تُكَلِّفُ الصِّيَانَةُ؟، بِحُلُولِ الْغَدِ؛ الِاتِّصَالُ بَطِيءٌ، أَطْفَأْتُمْ … شَغَّلْتُمُوهُ؟، لَمْ يَتَغَيَّرْ شَيْءٌ (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 11 · Çevre (2 ders) | سَلَّةٌ مُنْفَصِلَةٌ، تَقِلُّ النُّفَايَاتُ، يَنْتَبِهَ الْجَمِيعُ؛ حَارًّا وَجَافًّا، انْخَفَضَ مَاءُ الْبُحَيْرَةِ، مَاءً أَقَلَّ (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 12 · Gelecek ve hayaller (2 ders) | بَعْدَ خَمْسِ سَنَوَاتٍ أُرِيدُ أَنْ …، أَدَّخِرُ الْمَالَ، أَتَمَنَّى أَنْ أَنْجَحَ؛ لَوْ رَبِحْتَ الْيَانَصِيبَ، كُنْتُ سَأَشْتَرِي، كُنْتُ سَأُسَافِرُ (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 13 · Deneyimler (2 ders) | هَلْ عِشْتَ فِي الْخَارِجِ مِنْ قَبْلُ، ثَلَاثَ سَنَوَاتٍ، تَعَلَّمْتُ؛ أَجْمَلُ يَوْمٍ فِي حَيَاتِي، كُلُّ أَقَارِبِي، لَنْ أَنْسَى … أَبَدًا (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 14 · Gelenekler ve anılar (2 ders) | فِي الْعِيدِ تَجْتَمِعُ الْعَائِلَةُ، نَزُورُ الْكِبَارَ، مَلَابِسَ جَدِيدَةً؛ كُنَّا نَذْهَبُ إِلَى الْقَرْيَةِ، كَانَ جَدِّي يَحْكِي، أَشْتَاقُ إِلَى تِلْكَ الْأَيَّامِ (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 15 · Eğitim (2 ders) | أَدْرُسُ الْهَنْدَسَةَ فِي الْجَامِعَةِ، صَعْبَةٌ لٰكِنَّهَا مُمْتِعَةٌ، امْتِحَانَاتِي؛ دَوْرَةُ لُغَةٍ، مَرَّتَيْنِ فِي الْأُسْبُوعِ، مُعَلِّمُنَا صَبُورٌ (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 16 · Spor ve boş zaman (2 ders) | فِي وَقْتِ فَرَاغِي أَلْعَبُ كُرَةَ الْقَدَمِ، مُبَارَاة، فَازَ فَرِيقُنَا؛ بَدَأْتُ الرَّسْمَ، الْهِوَايَةُ تُرِيحُنِي، مَاذَا تَفْعَلُ (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 17 · Medya ve internet (2 ders) | أَقْرَأُ الْأَخْبَارَ عَلَى الْإِنْتَرْنِتِ، لَيْسَ كُلُّ خَبَرٍ صَحِيحًا، التَّحَقُّقُ مِنَ الْمَصْدَرِ؛ ثَلَاثَ سَاعَاتٍ، أُقَلِّلَ، أُطْفِئَ الْهَاتِفَ (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 18 · Rica ve kibarlık (2 ders) | هَلْ يُمْكِنُكَ أَنْ تُسَاعِدَنِي، تَرْجَمَةِ الرِّسَالَةِ، أَنَا مَدِينٌ لَكَ؛ هَلْ تَأْتِي إِلَيْنَا، لٰكِنْ لِلْأَسَفِ، فِي يَوْمٍ آخَرَ (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 19 · İş arama (2 ders) | رَأَيْتُ هٰذَا الْإِعْلَانَ، مُحَاسِبٍ ذِي خِبْرَةٍ، سِيرَتِي الذَّاتِيَّةَ؛ الْعَمَلَ الْجَمَاعِيَّ، أَبْقَى هَادِئًا، أُطَوِّرَ نَفْسِي (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 20 · Komşular (2 ders) | اِنْتَقَلَتْ عَائِلَةٌ جَدِيدَةٌ، أَخَذْتُ لَهُمْ كَعْكَةً، وَدُودُونَ؛ جَارُ الطَّابِقِ الْعُلْوِيِّ، تَحَدَّثْتُ مَعَهُ بِلُطْفٍ، صَارَ أَهْدَأَ (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 21 · Yemek pişirmek (2 ders) | قَطِّعِ الْبَصَلَ، اطْبُخْ عَشْرَ دَقَائِقَ، ضَعِ الْمِلْحَ؛ أَحْرَقْتُ الْعَشَاءَ، كُنْتُ قَدْ نَسِيتُ، لِحُسْنِ الْحَظِّ (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 22 · Evcil hayvanlar (2 ders) | تَبَنَّيْنَا كَلْبًا مِنْ مَأْوًى، آخُذُهُ إِلَى الْحَدِيقَةِ، اللَّعِبَ مَعَهُ؛ مُنْذُ يَوْمَيْنِ، أَعْطَاهَا دَوَاءً، تَبْدُو أَفْضَلَ (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 23 · Şehirde ulaşım (2 ders) | أَذْهَبُ إِلَى الْعَمَلِ بِالْمِتْرُو، مُزْدَحِمًا، رُكُوبُ الْحَافِلَةِ أَسْرَعَ؛ زَحْمَةِ السَّيْرِ، كَانَ قَدْ وَقَعَ حَادِثٌ، تَأَخَّرْتُ عَنِ الِاجْتِمَاعِ (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 24 · Arkadaşlık (2 ders) | صَادَفْتُ صَدِيقًا قَدِيمًا، لَمْ نَرَ بَعْضَنَا، تَبَادَلْنَا أَرْقَامَ الْهَوَاتِفِ؛ تَشَاجَرْتُ مَعَ أَخِي، لَمْ نَتَكَلَّمْ، اعْتَذَرْتُ وَتَصَالَحْنَا (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 25 · Kutlamalar (2 ders) | سَتَتَزَوَّجُ ابْنَةُ عَمِّي، دَعَتْنَا إِلَى حَفْلِ زِفَافِهَا، أَيَّ هَدِيَّةٍ أَشْتَرِي؛ حَفْلَةً مُفَاجِئَةً، كُلَّ الْأَقَارِبِ، تَفَاجَأَتْ وَبَكَتْ (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 26 · Doğada (2 ders) | خَيَّمْتُ قُرْبَ الْبُحَيْرَةِ، نَصْبُ الْخَيْمَةِ، غَنَّيْنَا حَوْلَ النَّارِ؛ ضَلَلْنَا الطَّرِيقَ، الْخَرِيطَة، دَلَّنَا قَرَوِيٌّ (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 27 · Müzik ve hobiler (2 ders) | أَتَعَلَّمُ الْعَزْفَ عَلَى الْغِيتَارِ مُنْذُ سِتَّةِ أَشْهُرٍ، أَتَدَرَّبُ، أَصَابِعِي تُؤْلِمُنِي؛ حَفْلَةُ مُغَنِّيَّ الْمُفَضَّلِ، نَفِدَتِ التَّذَاكِرُ، لِدَرَجَةِ أَنَّنِي … (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 28 · Para ve tasarruf (2 ders) | أَدَّخِرُ الْمَالَ لِعُطْلَةِ الصَّيْفِ، أَضَعُ عُشْرَ رَاتِبِي جَانِبًا، آكُلُ خَارِجَ الْبَيْتِ أَقَلَّ؛ أَقْرَضْتُ صَدِيقًا، كَانَ قَدْ وَعَدَ، لَمْ يُعِدْهُ حَتَّى الْآنَ (sıfırdan) | taslak (needs_native_review) |
| Türkçe → Farsça | 1. Tanıdık kelimeler | yazılmayan kısa ünlüler; پ; â niteliği; **abdest = âb + dast** | |
| | 2. چ ژ گ ve ilk cümle | Farsça ک/ی; sondaki ه = e; این ... است; Nevruz, mert, gül | |
| | 3. Aynı sesi yazan harfler | s: ث س ص, z: ذ ز ض ظ, t: ت ط, h: ح ه, ğ: غ ق; ج خ ع ف; can, aşk, hamam | **32/32** |
| | Ünite 2 · 1. Selamlaşma | سلام، خوبی؟ — خوبم، ممنون; خوب-م ↔ iyi-yim; **sahte eş ممنون ≠ memnun**; hoş ← خوش; صبح/عصر/شب بخیر | |
| | Ünite 2 · 2. Sayılar ve rakamlar | یک…ده; ۱–۱۰ (۴ ۵ ۶ Farsçaya özgü); düşeş, hafta ← هفت, çarşamba/perşembe; sayı + tekil isim | |
| | Ünite 2 · 3. Tanışma | اسم شما چیست؟ — اسم من ... است; **izafe** esm-e man (yazılmaz, okunur); هستم/است; شما/تو; معلم ↔ muallim | |
| | Ünite 3 · 1. Aile | پدر، مادر، برادر (birader), خواهر (sessiz و); مادرم = مادرِ من | |
| | Ünite 3 · 2. Renkler | قرمز, آبی (← آب), سبز (sebze), زرد (zerde), سفید, سیاه; گلِ قرمز | |
| | Ünite 4 · 1. Yemek | می‌خواهم / نمی‌خواهم (mi- + sessiz و); peynir ← پنیر, teşne ← تشنه; شیر = süt / aslan | |
| | Ünite 4 · 2. Lokantada | یازده…بیست (-dah); لطفاً = lütfen, حساب = hesap, تومان = tümen; چقدر است؟ | |
| | Ünite 5 · 1. Günler | hafta شنبه ile başlar; sayı + شنبه; çarşamba ← چهارشنبه, perşembe ← پنجشنبه; امروز چندشنبه است؟ | |
| | Ünite 5 · 2. Saat kaç? | ساعت چند است؟; ساعت سه است; و نیم (buçuk; 'nim'); صبح، ظهر، عصر، شب | |
| | **A1** · Ünite 1 · 1. Yek ruz-e man | şimdiki zaman می‌ + kök + kişi eki (-am/-i/-ad…); yarım boşluk; kökler ezber (رفتن → رو); olumsuz نمی‌; konuşma biçimleri (miram) | |
| | **A1** · Ünite 2 · 1. Diruz | geçmiş kök = mastar − ن (رفتن → رفت); رفتم = gittim, 3. tekil eksiz (رفت ↔ gitti); را (belirli nesne); olumsuz نـ | |
| | A1 Dilbilgisi · Gelecek, emir, soru | خواهم + geçmiş kök (نخواهم رفت), konuşmada فردا می‌روم; بـ + şimdiki kök, -ید kibar, نـ olumsuz, بفرمایید; آیا, کی ki/key | |
| | A1–B2 hikâyeler (`*.lida.s0001`–`s0030`) | LIDA Stories: 30 hikâye, sayfa sayfa metin + karşılığı + anadili konuşuru kaydı; dinleme, okuma, eşleştirme, cümle kurma | taslak (needs_native_review) |
| | A1–B1 resimli hikâyeler (`*.sbc.s<no>`) | Storybooks Canada (African Storybook): 40 hikâye, sayfa sayfa metin + karşılığı; Arapça hedefte gönüllü anadili kaydı, diğerlerinde yapay ses (Soranîde ses yok) | taslak (needs_native_review) |
| | A2 dilbilgisi (2 ders) | yapabilmek, gerekmek, karşılaştırma: می‌توانم / باید + istek kipi; -تر از, -ترین (isimden önce); خوب → بهتر | taslak (needs_native_review) |
| | A2 dilbilgisi 2 · Geçmişte süren olaylar (2 ders) | می + geçmiş kök: می‌رفتم، داشتم … می‌خواندم; وقتی (که) = -dığında/-ken | taslak (needs_native_review) |
| | A1 ünite 3 · Şehirde (2 ders) | yol sorma ve alışveriş: … کجاست؟، سمت راست/چپ؛ این چقدر است؟، گران/ارزان (pazar ← بازار) | taslak (needs_native_review) |
| | A1 ünite 4 · Sağlık (2 ders) | سرم درد می‌کند؛ مریضم؛ باید پیش دکتر بروم؛ داروخانه؛ خدا بد نده (dert ← درد) | taslak (needs_native_review) |
| | A1 ünite 5 · Hava ve mevsimler (2 ders) | هوا چطور است؟، هوا گرم/سرد است، برف می‌بارد؛ بهار، تابستان، پاییز، زمستان؛ در زمستان (bahar ← بهار) | taslak (needs_native_review) |
| | A1 ünite 6 · Meslekler ve iş (2 ders) | شغلت چیست؟، من معلم هستم (muallim); کجا کار می‌کنی؟، در مدرسه (medrese), اداره (idare) | taslak (needs_native_review) |
| | A1 ünite 7 · Ulaşım (2 ders) | با چی می‌روی؟، با اتوبوس، پیاده (piyade)؛ ایستگاه اتوبوس کجاست؟، یک بلیت به تبریز، لطفاً (lütfen) | taslak (needs_native_review) |
| | A1 ünite 8 · Boş zaman (2 ders) | چه چیزی دوست داری؟، موسیقی را دوست دارم (را)؛ آخر هفته، همیشه / گاهی / هرگز | taslak (needs_native_review) |
| | A1 ünite 9 · Evde (2 ders) | مادرت کجاست؟ در آشپزخانه؛ چه کسی ظرف‌ها را می‌شوید؟ (را) | taslak (needs_native_review) |
| | A1 ünite 10 · Giysiler (2 ders) | چه پوشیده‌ای؟ یک پیراهن قرمز پوشیده‌ام (پوشیده‌ام / می‌پوشم)؛ پالتویت را بپوش!، دربیاور! | taslak (needs_native_review) |
| | A1 ünite 11 · Aylar ve kutlamalar (2 ders) | تولدت کی است؟ پانزدهم فروردین (İran güneş takvimi)؛ تولدت مبارک!، به جشن تولدم می‌آیی؟ | taslak (needs_native_review) |
| | A1 ünite 12 · Tatil (2 ders) | کجا رفتی؟ رفتم کنار دریا؛ چطور بود؟ خیلی خوب بود!، شنا کردیم (tatil ← تعطیل) | taslak (needs_native_review) |
| | A2 ünite 1 · Ev kiralamak (2 ders) | دنبال آپارتمان می‌گردم، … دارد، رهن و اجاره؛ از آن یکی بزرگ‌تر، ولی گران‌تر | taslak (needs_native_review) |
| | A2 ünite 2 · İş görüşmesi (2 ders) | سه سال است که آشپزم، می‌خواهم اینجا کار کنم (صحبت ~ sohbet)؛ از ساعت هشت تا پنج، حقوق چقدر است؟، می‌توانم دوشنبه شروع کنم | taslak (needs_native_review) |
| | A2 ünite 3 · Kayıp eşya (2 ders) | کیفم را گم کردم / گم شد، وقتی داشتم می‌رفتم؛ مشکی و کوچک، تویش بود، اگر پیدایش کردید … (sıfırdan) | taslak (needs_native_review) |
| | A2 ünite 4 · Randevu almak (2 ders) | می‌خواهم وقت بگیرم، مناسب است؟، می‌شود؛ نمی‌توانم بیایم، می‌شود عوض کنید؟، دیر می‌رسم (sıfırdan) | taslak (needs_native_review) |
| | A2 ünite 5 · Bankada (2 ders) | می‌خواهم حساب باز کنم، چه مدارکی لازم است؟؛ پر کنید، بنویسید، امضا کنید (ـید) (sıfırdan) | taslak (needs_native_review) |
| | A2 ünite 6 · Doktorda (2 ders) | سه روز است که سرم درد می‌کند، تب دارم، از کی؟؛ باید استراحت کنید، روزی دو بار، زیاد آب بنوشید (sıfırdan) | taslak (needs_native_review) |
| | A2 ünite 7 · Postanede (2 ders) | می‌خواهم این بسته را بفرستم، هزینه‌اش چقدر است؟، می‌رسد؛ بسته‌ام نرسید، دو هفته پیش فرستادمش (sıfırdan) | taslak (needs_native_review) |
| | B1 dilbilgisi · b1.g1 koşul cümleleri (gerçek / gerçek dışı), b1.g2 ilgi cümleleri (özne / nesne-yer), b1.g3 dolaylı anlatım (bildirme / soru-rica) (6 ders) | yan oturumda yazıldı, A2 üretici + fdrv uyarlama | taslak (needs_native_review) |
| | B1 ünite 1 · İş yerinde (2 ders) | به جلسه دیر رسیدم، چون …، باید … تا فردا تمام کنم؛ نامهٔ رسمی: جناب آقای …، پیوست، منتظر پاسخ شما هستم، با احترام (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 2 · Olaylar ve haberler (2 ders) | وقتی داشتم برمی‌گشتم …، یک تصادف دیدم، کسی زخمی نشد؛ در اخبار گفتند …، ممکن است … باشند، برای همین (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 3 · Seyahat (2 ders) | به فکر رفتن به … هستیم، از قطار ارزان‌تر، کندتر، می‌مانیم؛ می‌توانید … بفرستید؟، اگر نشد (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 4 · Fikirler (2 ders) | به نظر من، این‌طور فکر نمی‌کنم، شاید حق با تو باشد؛ چه کار کنیم؟، به … برویم، نظرت چیست؟، اول … ببینیم (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 5 · Duygular (2 ders) | ناراحتم، چون …، دلم برای … تنگ می‌شود، حرف می‌زنیم؛ قبول شدم، چه خوب، خوشحال شدم، تبریک می‌گویم (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 6 · Ev arama ve ev sahibi (2 ders) | دنبال آپارتمان می‌گردم، نباید … باشد، اگر … باشد بهتر است؛ کی می‌توانم … ببینم؟، ودیعه چقدر است؟، آیا … حساب شده است؟ (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 7 · Resmî işler (2 ders) | می‌خواهم … بفرستم، چقدر طول می‌کشد؟، حدود …؛ … را گم کردم، باید چه کار کنم؟، اول باید … بروید (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 8 · Şikâyet ve iade (2 ders) | برایم کوچک است، می‌توانم عوضشان کنم؟، رسیدش را دارید؟؛ غذایم سرد است، یکی دیگر بیاورید، عذر می‌خواهیم (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 9 · Sağlıklı yaşam (2 ders) | روزی چند بار باید بخورم؟، بعد از غذا، خواب‌آلود؛ سالم‌تر زندگی کنم، شروع کرده‌ام …، کم کنم (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 10 · Teknoloji sorunları (2 ders) | صفحه‌ی گوشی‌ام شکست، تعمیرش چقدر می‌شود؟، تا فردا آماده؛ اینترنتم کند است، خاموش و روشن کردید؟، هیچ چیز عوض نشد (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 11 · Çevre (2 ders) | سطل جداگانه، زباله کمتر می‌شود، همه باید دقت کنند؛ گرم و خشک بود، آب دریاچه کم شد، آب کمتری مصرف کنیم (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 12 · Gelecek ve hayaller (2 ders) | پنج سال دیگر می‌خواهم … راه بیندازم، پول پس‌انداز می‌کنم، امیدوارم …؛ اگر برنده می‌شدی، می‌خریدم، دور دنیا را می‌گشتم (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 13 · Deneyimler (2 ders) | تا حالا خارج از کشور زندگی کرده‌ای، سه سال در آلمان، یاد گرفتم؛ بهترین روز زندگی‌ام، همهٔ فامیلم، هیچ‌وقت فراموش نمی‌کنم (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 14 · Gelenekler ve anılar (2 ders) | در عید دور هم جمع می‌شوند، به دیدن بزرگ‌ترها، لباس نو؛ هر تابستان به روستا می‌رفتیم، پدربزرگم قصه تعریف می‌کرد، دلم تنگ شده (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 15 · Eğitim (2 ders) | در دانشگاه مهندسی می‌خوانم، سخت ولی جالب، امتحان‌هایم؛ کلاس زبان، هفته‌ای دو بار، معلممان صبور است (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 16 · Spor ve boş zaman (2 ders) | در وقت آزادم فوتبال بازی می‌کنم، مسابقه، تیم ما برد؛ نقاشی را شروع کرده‌ام، سرگرمی آرامم می‌کند، چه کار می‌کنی (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 17 · Medya ve internet (2 ders) | اخبار را از اینترنت می‌خوانم، هر خبری درست نیست، باید منبعش را بررسی کرد؛ روزی سه ساعت، باید کمش کنم، گوشی را خاموش کنم (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 18 · Rica ve kibarlık (2 ders) | می‌توانی کمکم کنی، این نامه را ترجمه کنم، به تو مدیونم؛ امشب می‌آیی، ولی متأسفانه کار دارم، روز دیگری می‌شود (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 19 · İş arama (2 ders) | این آگهی را دیدم، حسابدار باتجربه، رزومه‌ام را فرستادم؛ کار گروهی، آرام می‌مانم، خودم را رشد بدهم (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 20 · Komşular (2 ders) | یک خانوادهٔ جدید اسباب‌کشی کرد، برایشان کیک بردم، خونگرم؛ همسایهٔ طبقهٔ بالا، مؤدبانه صحبت کردم، ساکت‌تر است (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 21 · Yemek pişirmek (2 ders) | پیازها را ریز خرد کن، ده دقیقه بپز، نمک و فلفل بریز؛ شام را سوزاندم، یادم رفته بود، خوشبختانه (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 22 · Evcil hayvanlar (2 ders) | یک سگ از پناهگاه به سرپرستی گرفتیم، به پارک می‌برم، با او بازی کنند؛ دو روز است نمی‌خورد، دارو داد، بهتر به نظر می‌رسد (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 23 · Şehirde ulaşım (2 ders) | با مترو سر کار می‌روم، مترو شلوغ می‌شود، سوار اتوبوس شدن سریع‌تر است؛ در ترافیک ماندم، تصادفی شده بود، به جلسه دیر رسیدم (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 24 · Arkadaşlık (2 ders) | به یک دوست قدیمی برخوردم، همدیگر را ندیده بودیم، شماره‌هایمان را به هم دادیم؛ بحثمان شد، حرف نزدیم، عذرخواهی کردم و آشتی کردیم (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 25 · Kutlamalar (2 ders) | دخترعمویم ازدواج می‌کند، ما را به عروسی‌اش دعوت کرده، چه هدیه‌ای بخرم؛ جشن غافلگیری، همهٔ فامیل، غافلگیر شد و گریه کرد (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 26 · Doğada (2 ders) | کنار دریاچه کمپ زدیم، برپا کردن چادر، دور آتش آواز خواندیم؛ راه را گم کردیم، نقشه، یک روستایی راه را نشان داد (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 27 · Müzik ve hobiler (2 ders) | شش ماه است که گیتار زدن یاد می‌گیرم، تمرین می‌کنم، انگشت‌هایم درد می‌گرفت؛ کنسرت خوانندهٔ محبوبم، بلیت‌ها تمام شده بود، آن‌قدر شلوغ بود که … (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 28 · Para ve tasarruf (2 ders) | برای تعطیلات پول پس‌انداز می‌کنم، یک‌دهم حقوقم را کنار می‌گذارم، کمتر بیرون غذا می‌خورم؛ پول قرض دادم، قول داده بود، هنوز پس نداده است (sıfırdan) | taslak (needs_native_review) |

| İngilizce → Kurmancî | 3. The ezafe | roja baş, bavê min, diya min | |
| | Unit 3 · 1. Family and colours | diya min, xwişka min; sêva sor / Sêv sor e | |
| | Unit 3 · 2. Our home | home words; heye/hene/tune at the end of the sentence (vs English 'there is' first) | |
| | Unit 4 · 1. Food | dixwazim / naxwazim (verb last); Ez birçî me, Ez tî me | |
| | Unit 4 · 2. At the restaurant | yazdeh…bîst (-deh ~ '-teen'); ji kerema xwe; Bi çiqasî ye?; Hesab | |
| | Unit 5 · 1. Days of the week | number + şem (vs English gods/planets); în, şemî; îro, sibê, duh | |
| | Unit 5 · 2. What time is it? | Saet çend e?; Saet du ye / deh e; 'half past three' = sê û nîv ('three and a half'); sibeh, nîvro, êvar, şev | |
| | Unit 2 · 1–3. Greetings; Numbers 1–10; Introducing yourself | Silav…Şevbaş, Tu çawa yî?; yek…deh, İngilizceyle akraba sayılar | |
| | 1. Familiar letters, unfamiliar sounds | c = j, ç = ch, ş = sh, j = s (measure), x = loch; pure vowels, tapped r | |
| | 2. Long and short vowels, q, w | e/ê, i/î, u/û (kur ≠ kûr), q, w, kalan ünsüzler | **31/31** |
| | **A1** · Unit 1 · 1. My day | di- + stem + ending; one form for "I read / I am reading"; every person has an ending (pronoun droppable); na- negative; têm, radibim | |
| | **A1** · Unit 2 · 1. Yesterday | intransitive Ez çûm ↔ **ergative Min nan xwar** (oblique subject, verb agrees with object); "min ≈ me" mnemonic; negative ne- | |
| | A1 Grammar · Future, commands, questions | Ez ê biçim; Bixwîne!, Biçe!/Here!, Meke!/Neke!; question words stay before the verb | |
| | A2 Grammar · Can, must, comparison | Ez dikarim biçim, Divê ez biçim; mezintir, ji … -tir, herî | |
| | A2 dilbilgisi 2 · Geçmişte süren olaylar (2 ders) | di- + past stem: ez diçûm, Min pirtûk dixwend (ergative); dema (ku) = when/while | taslak (needs_native_review) |
| | A1–B2 hikâyeler (`*.lida.s0001`–`s0030`) | LIDA Stories: 30 hikâye, sayfa sayfa metin + karşılığı + anadili konuşuru kaydı; dinleme, okuma, eşleştirme, cümle kurma | taslak (needs_native_review) |
| | A1 ünite 3 · Şehirde (2 ders) | yol sorma ve alışveriş — Türkçe kaynaklı kurstan İngilizce açıklamalı uyarlama | taslak (needs_native_review) |
| | A1 ünite 4 · Sağlık (2 ders) | Serê min diêşe (my head hurts); Ez nexweş im; Divê ez herim cem bijîşk; dermanxane; Derbas be! | taslak (needs_native_review) |
| | A1 ünite 5 · Hava ve mevsimler (2 ders) | Hewa çawa ye?, Berf dibare; bihar, havîn, payîz, zivistan; di zivistanê de | taslak (needs_native_review) |
| | A1 ünite 6 · Meslekler ve iş (2 ders) | Karê te çi ye?, Ez mamoste me / xwendekar im; Tu li ku dixebitî?, li dibistanê | taslak (needs_native_review) |
| | A1 ünite 7 · Ulaşım (2 ders) | Tu bi çi diçî?, bi otobûsê, bi peyatî; Rawestgeha otobûsê li ku ye?, Biletek bo Amedê | taslak (needs_native_review) |
| | A1 ünite 8 · Boş zaman (2 ders) | Tu ji çi hez dikî?, Ez ji muzîkê hez dikim; dawiya hefteyê, hergav / carinan / qet + olumsuz fiil (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 9 · Evde (2 ders) | Diya te li ku ye? li mitbaxê; Kî firaxan dişo? (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 10 · Giysiler (2 ders) | Tu çi li xwe dikî? kirasekî sor; Qapûtê xwe li xwe bike! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 11 · Aylar ve kutlamalar (2 ders) | Rojbûna te kengî ye? 5ê Adarê; Rojbûna te pîroz be! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 12 · Tatil (2 ders) | Tu çûyî ku derê? ez çûm; Çawa bû? me avjenî kir (ergatif) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 1 · Ev kiralamak (2 ders) | Ez li xaniyekî digerim; ji yê din mezintir, lê bihatir (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 2 · İş görüşmesi (2 ders) | Sê sal in ku ez aşpêj im, Ez dixwazim li vir bixebitim; ji saet heştan heta pêncan, Meaş çiqas e?, dest pê kirin (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 3 · Kayıp eşya (2 ders) | Min çenteyê xwe winda kir (ergatif), Dema ku ez diçûm malê; Çente reş û biçûk e, tê de bûn, Heke hûn bibînin … (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 4 · Randevu almak (2 ders) | Ez dixwazim randevûyekê bigirim, Sibê saet deh guncav e?, bila … be; Ez nikarim bêm, em dikarin bibin duşemê?, ez ê dereng bimînim (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 5 · Bankada (2 ders) | Ez dixwazim hesabekî bankê vekim, Çi belge pêwîst in?; vê formê tije bikin, binivîsin, îmze bikin (kibar emir -in) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 6 · Doktorda (2 ders) | Sê roj in ku serê min diêşe, ta min heye, ji kengê ve?; divê hûn bêhna xwe vedin, rojê du caran, gelek av vexwin (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 7 · Postanede (2 ders) | Ez dixwazim vê pakêtê bişînim, Bihayê wê çiqas e?, digihîje; Pakêta min nehat, Min … berê şand (ergatif) (uyarlama) | taslak (needs_native_review) |
| | B1 dilbilgisi · b1.g1 koşul cümleleri (gerçek / gerçek dışı), b1.g2 ilgi cümleleri (özne / nesne-yer), b1.g3 dolaylı anlatım (bildirme / soru-rica) (6 ders) | yan oturumda yazıldı, A2 üretici + fdrv uyarlama | taslak (needs_native_review) |
| | B1 ünite 1 · İş yerinde (2 ders) | Ez dereng mam civînê, ji ber ku …, Divê ez … heta sibê biqedînim; resmî e-name: Rêzdar birêz …, ji we re dinivîsim, di pêvekê de, bi rêz û silav (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 2 · Olaylar ve haberler (2 ders) | dema ku ez vedigeriyam …, min qezayek dît, bi kêfxweşî kes birîndar nebû; di nûçeyan de gotin ku …, dibe ku … bin, ji ber vê yekê (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 3 · Seyahat (2 ders) | em difikirin ku biçin …, ji trênê erzantir e, lê hêdîtir e, em ê … bimînin; Hûn dikarin … bişînin?, heke nebe (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 4 · Fikirler (2 ders) | bi ya min, ez wisa nafikirim, dibe ku tu rast bibêjî, lê …; em çi bikin?, em biçin …, tu çi dibêjî?, pêşî em … binêrin (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 5 · Duygular (2 ders) | ez xemgîn im, ji ber ku …, ez ê bêriya … bikim, em ê … biaxivin; min ezmûn derbas kir, çi xweş e, pîroz be, tu heqdar î (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 6 · Ev arama ve ev sahibi (2 ders) | ez li xaniyekî … digerim, divê … ne … be, heke … be, dê çêtir be; kengî dikarim … bibînim?, depozîto çiqas e?, ma … di nav kirêyê de ne? (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 7 · Resmî işler (2 ders) | ez dixwazim … bişînim, çiqas dem digire?, nêzîkî …; min … winda kir, divê ez çi bikim?, pêşî divê hûn biçin … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 8 · Şikâyet ve iade (2 ders) | ji min re biçûk in, ez dikarim … biguherînim?, fîşa we heye?; xwarina min sar e, hûn dikarin yeke din bînin?, em lêborînê dixwazin (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 9 · Sağlıklı yaşam (2 ders) | rojê çend caran bixwim?, piştî xwarinê, dibe ku xewê bîne; tenduristtir bijîm, min dest pê kir ku …, divê ez … kêm bikim (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 10 · Teknoloji sorunları (2 ders) | ekrana telefona min şikest, tamîr bi çiqasî ye?, heta sibê dê amade be; girêdana min a înternetê hêdî ye, vemirand û dîsa vêxist?, tiştek neguherî (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 11 · Çevre (2 ders) | em … diavêjin qutiyeke cuda, bi vî awayî zibil kêmtir dibe, divê her kes baldar be; germ û hişk derbas bû, ava golê kêm bû, kêmtir av (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 12 · Gelecek ve hayaller (2 ders) | piştî pênc salan ez dixwazim karê xwe vekim, pere berhev dikim, hêvîdar im ku …; heke te piyango qezenc bikira, min ê xaniyek bikiriya, ez ê li dinyayê bigeriyama (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 13 · Deneyimler (2 ders) | qet tu li derveyî welat jiyayî, sê salan li Almanyayê jiyam, gelek tiştan fêr bûm; roja herî xweş a jiyana min, hemû xizmên min, qet ji bîr nekim (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 14 · Gelenekler ve anılar (2 ders) | di cejnê de hemû malbat li hev dicive, serdana mezinan dikin, cilên nû li xwe dike; dema ez zarok bûm em diçûn gund, bapîrê min çîrok digotin, bêriya wan rojan dikim (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 15 · Eğitim (2 ders) | li zanîngehê endezyariyê dixwînim, dersên min zor in lê balkêş in, îmtîhan dest pê dikin; qursa zimên, hefteyê du caran, mamosteyê me bêhnfireh e (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 16 · Spor ve boş zaman (2 ders) | di dema xwe ya vala de futbolê dilîzim, rojên yekşemê maç, tîma me bi ser ket; min dest bi nîgarkêşiyê kir, ev hobî min rehet dike, tu çi dikî (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 17 · Medya ve internet (2 ders) | nûçeyan ji înternetê dixwînim, her nûçe ne rast e, divê mirov çavkaniyê kontrol bike; rojê sê saetan, divê ez kêm bikim, hewl didim telefonê vemirînim (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 18 · Rica ve kibarlık (2 ders) | tu dikarî alîkariya min bikî, divê ez vê nameyê wergerînim, ez deyndarê te me; tu dê îşev werî, min gelek dixwest lê mixabin, rojeke din dibe (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 19 · İş arama (2 ders) | min ev agahiya kar dît, li hesabdarekî bi tecrûbe digerin, min jînenîgariya xwe şand; ji xebata bi tîmê hez dikim, aram dimînim, xwe pêş bixim (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 20 · Komşular (2 ders) | malbateke nû bar kir mala kêleka me, min kekek ji wan re bir, mirovên pir dilgerm; cîranê qata jorîn şevê dereng muzîk, bi nezaket axivîm, niha bêdengtir e (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 21 · Yemek pişirmek (2 ders) | pêşî pîvazan hûr hûr bibire, deh deqeyan bipêje, xwê û bîber lê bike; min xwarin şewitand, min ji bîr kiribû, bextê me hebû (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 22 · Evcil hayvanlar (2 ders) | par me ji stargehekê kûçikek xwedî kir, ez wî dibim parkê, zarok hez dikin ku pê re bilîzin; du roj in pisîka min naxwe, derman da wê, baştir xuya dike (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 23 · Şehirde ulaşım (2 ders) | ez bi metroyê diçim kar, metro qelebalix dibe, siwarbûna otobusê zûtir e; saetekê di trafîkê de mam, qezayek çêbûbû, ji civînê dereng mam (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 24 · Arkadaşlık (2 ders) | rastî hevalekî xwe yê kevn hatim, ji dibistanê ve me hev nedîtibû, hejmarên xwe dan hev; li hev ketin, em qet neaxivîn, min lêborîn xwest û em li hev hatin (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 25 · Kutlamalar (2 ders) | dotmama min meha bê dizewice, wê em vexwendin dawetê, nizanim çi diyariyê bikirim; partiyeke surprîz amade kir, hemû xizm vexwendin, ecêbmayî ma û giriya (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 26 · Doğada (2 ders) | li ber golê kamp kir, vegirtina konê saetekê dom kir, li dora agir stran gotin; me rêya xwe winda kir, me nikaribû li nexşeyê binêrin, gundiyekî rê nîşanî me da (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 27 · Müzik ve hobiler (2 ders) | şeş meh in ez fêrî lêdana gîtarê dibim, her roj pratîk dikim, tiliyên min diêşiyan; konsera stranbêjê, bilêt qediyabûn, ewqas qelebalix bû ku … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 28 · Para ve tasarruf (2 ders) | ji bo betlaneyê pere berhev dikim, dehyeka meaşê datînim aliyekî, êdî kêmtir li derve dixwim; min deyn da hevalekî, wî soz dabû, hê jî venegerandiye (uyarlama) | taslak (needs_native_review) |
| İngilizce → Türkçe | Unit 2 · 2. Family and home | iyelik -(ı)m, dörtlü ünlü uyumu (evim, okulum, gözüm, oğlum) | |
| | Unit 2 · 3. Colours | colour before noun (as in English); kırmızı ~ crimson, mavi, beyaz, siyah borrowed; kara (Karadeniz); no plural on colours | |
| | Unit 3 · 1. Food | istiyorum / istemiyorum (-me- inside the verb); verb last; Acıktım = I'm hungry | |
| | Unit 3 · 2. At the restaurant | on bir…yirmi (regular, unlike eleven/twelve); lütfen; Ne kadar?; Hesap; Afiyet olsun | |
| | Unit 4 · 1. Days of the week | pazartesi = pazar + ertesi; cuma (gathering); Persian 4th/5th; no capitals; bugün, yarın, dün | |
| | Unit 4 · 2. What time is it? | Saat kaç?; Saat üç; buçuk after the hour; sabah, öğle, akşam, gece | |
| | Unit 2 · 1. Numbers 1–10 | bir…on; sayıdan sonra çoğul yok (iki kitap) | |
| | 3. Greetings and introductions | Merhaba…İyi geceler; Hoş geldin/Hoş bulduk; Hoşça kal (giden) ↔ Güle güle (kalan) | |
| | 1. Six special letters | c ç ş ğ ı ö ü, İ/I büyük harfleri | |
| | 2. The other letters and vowel harmony | kalan 20 harf, -lar/-ler | **29/29** |
| | **A1** · Unit 1 · 1. My day | -(i)yor: one word for "I am reading"; vowel harmony -ıyor/-iyor/-uyor/-üyor; git→gid, ye→yi; negative -m- | |
| | **A1** · Unit 2 · 1. Yesterday | -di/-ti + ending; no irregular verbs (went/ate ↔ gittim/yedim); voiceless consonant → -ti; negative -me- | |
| | A1 Grammar · Future, commands, questions | -(y)acak/-(y)ecek; Gel!/Gelin!/Gelme!; question particle mi (separate, harmony) | |
| | A2 Grammar · Can, must, comparison | gidebilirim, gidemem, gitmeliyim; daha, -den daha, en | |
| | A1–B2 hikâyeler (`*.lida.s0001`–`s0030`) | LIDA Stories: 30 hikâye, sayfa sayfa metin + karşılığı + anadili konuşuru kaydı; dinleme, okuma, eşleştirme, cümle kurma | taslak (needs_native_review) |
| | A1–B1 resimli hikâyeler (`*.sbc.s<no>`) | Storybooks Canada (African Storybook): 40 hikâye, sayfa sayfa metin + karşılığı; Arapça hedefte gönüllü anadili kaydı, diğerlerinde yapay ses (Soranîde ses yok) | taslak (needs_native_review) |
| | A1 ünite 3 · Şehirde (2 ders) | yol sorma ve alışveriş — sıfırdan (… nerede?, sağda/solda; Bu ne kadar?, pahalı/ucuz) | taslak (needs_native_review) |
| | A1 ünite 4 · Sağlık (2 ders) | Başım ağrıyor; Hastayım; Doktora gitmem lazım; eczane; Geçmiş olsun! (sıfırdan) | taslak (needs_native_review) |
| | A1 ünite 5 · Hava ve mevsimler (2 ders) | Hava nasıl?, Hava sıcak/soğuk, Kar yağıyor; ilkbahar, yaz, sonbahar, kış; kışın, yazın; Kışın kar yağar (sıfırdan) | taslak (needs_native_review) |
| | A1 ünite 6 · Meslekler ve iş (2 ders) | Ne iş yapıyorsun?, Öğretmenim / Öğrenciyim (-(y)Im); Nerede çalışıyorsun?, okulda / ofiste (-DA) (sıfırdan) | taslak (needs_native_review) |
| | A1 ünite 7 · Ulaşım (2 ders) | İşe neyle gidiyorsun?, otobüsle / arabayla (-(y)lA); Otobüs durağı nerede?, Ankara'ya bir bilet (-(y)A) (sıfırdan) | taslak (needs_native_review) |
| | A1 ünite 8 · Boş zaman (2 ders) | Ne yapmayı seversin?, Müziği / okumayı severim (-(y)I); hafta sonu, her zaman / bazen / hiç + olumsuz fiil (sıfırdan) | taslak (needs_native_review) |
| | A1 ünite 9 · Evde (2 ders) | Annen nerede? Mutfakta (-DA, -ta/-te); Bulaşıkları kim yıkar?, evi (-(y)I) (sıfırdan) | taslak (needs_native_review) |
| | A1 ünite 10 · Giysiler (2 ders) | Ne giyiyorsun? Kırmızı bir gömlek (renk + bir); Montunu giy!, çıkar! (-(I)n + -I) (sıfırdan) | taslak (needs_native_review) |
| | A1 ünite 11 · Aylar ve kutlamalar (2 ders) | Doğum günün ne zaman? 5 Mart'ta, martta; Doğum günün kutlu olsun! / İyi ki doğdun!, Partime gelir misin? (sıfırdan) | taslak (needs_native_review) |
| | A1 ünite 12 · Tatil (2 ders) | Tatilde nereye gittin? gittim (-DI); Nasıldı? Çok güzeldi!, yüzdük (sıfırdan) | taslak (needs_native_review) |
| | A2 ünite 1 · Ev kiralamak (2 ders) | Kiralık ev arıyorum, iki yatak odası var, Kirası ne kadar?; ötekinden daha büyük ama daha pahalı (sıfırdan) | taslak (needs_native_review) |
| | A2 ünite 2 · İş görüşmesi (2 ders) | Aşçıyım, Üç yıldır aşçıyım, Burada çalışmak istiyorum; sekizden beşe kadar, Maaş ne kadar?, Pazartesi başlayabilirim (sıfırdan) | taslak (needs_native_review) |
| | A2 ünite 3 · Kayıp eşya (2 ders) | Çantamı kaybettim, eve giderken; küçük, siyah bir çanta, içinde … vardı, Bulursanız lütfen beni arayın (sıfırdan) | taslak (needs_native_review) |
| | A2 ünite 4 · Randevu almak (2 ders) | Randevu almak istiyorum, uygun mu?, olur / olsun; gelemem, pazartesiye alabilir miyiz?, geç kalacağım (sıfırdan) | taslak (needs_native_review) |
| | A2 ünite 5 · Bankada (2 ders) | Banka hesabı açmak istiyorum, Hangi belgeler gerekiyor?; doldurun, yazın, imzalayın (-(y)In) (sıfırdan) | taslak (needs_native_review) |
| | A2 ünite 6 · Doktorda (2 ders) | Üç gündür başım ağrıyor, -den beri; dinlenmelisiniz (-meli), günde iki kez, bol su için (sıfırdan) | taslak (needs_native_review) |
| | A2 ünite 7 · Postanede (2 ders) | Bu paketi Erbil'e göndermek istiyorum, Ne kadar tutar?, varır; Paketim gelmedi, iki hafta önce (sıfırdan) | taslak (needs_native_review) |
| | B1 dilbilgisi · b1.g1 koşul cümleleri (gerçek / gerçek dışı), b1.g2 ilgi cümleleri (özne / nesne-yer), b1.g3 dolaylı anlatım (bildirme / soru-rica) (6 ders) | yan oturumda yazıldı, A2 üretici + fdrv uyarlama | taslak (needs_native_review) |
| | B1 ünite 1 · İş yerinde (2 ders) | Toplantıya geç kaldım çünkü …, bitirmem gerekiyor; resmî e-posta: Sayın … Bey, … hakkında yazıyorum, Ekte …, Saygılarımla (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 2 · Olaylar ve haberler (2 ders) | eve dönerken …, bir kaza gördüm, neyse ki kimse yaralanmadı; haberlerde … yağacağını söylediler, kapalı olabilir, bu yüzden (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 3 · Seyahat (2 ders) | … gitmeyi düşünüyoruz, trenden daha ucuz ama daha yavaş, kalacağız; gönderebilir misiniz?, olmazsa (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 4 · Fikirler (2 ders) | bence, öyle düşünmüyorum, belki haklısın ama …; ne yapalım?, … gitsek nasıl olur?, önce … bakalım (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 5 · Duygular (2 ders) | üzgünüm çünkü …, -I özleyeceğim, konuşacağız; sınavı geçtim, ne güzel, sevindim, tebrikler, hak ettin (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 6 · Ev arama ve ev sahibi (2 ders) | … arıyorum, olmamalı, -sa daha iyi olur; ne zaman görebilirim?, depozito ne kadar?, kiraya dahil mi? (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 7 · Resmî işler (2 ders) | … göndermek istiyorum, ne kadar sürer?, yaklaşık; … kaybettim, ne yapmam gerekiyor?, önce … gitmeniz gerekiyor (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 8 · Şikâyet ve iade (2 ders) | bana küçük geldi, değiştirebilir miyim?, fişiniz var mı?; yemeğim soğuk, getirebilir misiniz?, özür dileriz (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 9 · Sağlıklı yaşam (2 ders) | günde kaç kez almalıyım?, yemekten sonra, uyku yapabilir; daha sağlıklı yaşamak, yürümeye başladım, azaltmam gerekiyor (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 10 · Teknoloji sorunları (2 ders) | ekranı kırıldı, tamiri kaça olur?, yarına kadar hazır; bağlantım yavaş, kapatıp açtınız mı?, hiçbir şey değişmedi (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 11 · Çevre (2 ders) | ayrı bir kutuya, daha az çöp, herkes dikkat etmeli; sıcak ve kurak geçti, göldeki su azaldı, daha az su (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 12 · Gelecek ve hayaller (2 ders) | beş yıl sonra kendi işimi kurmak istiyorum, para biriktiriyorum, umarım başarırım; piyangoyu kazansaydın, alırdım, gezerdim (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 13 · Deneyimler (2 ders) | hiç yurt dışında yaşadın mı, üç yıl Almanya'da yaşadım, çok şey öğrendim; hayatımın en güzel günü, bütün akrabalarım, hiç unutmayacağım (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 14 · Gelenekler ve anılar (2 ders) | bayramda bütün aile bir araya gelir, büyükleri ziyaret ederiz, yeni kıyafetler; çocukken köye giderdik, dedem masallar anlatırdı, o günleri özlüyorum (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 15 · Eğitim (2 ders) | üniversitede mühendislik okuyorum, zor ama ilginç, sınavlarım başlıyor; dil kursu, haftada iki kez, öğretmenimiz sabırlı (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 16 · Spor ve boş zaman (2 ders) | boş zamanlarımda futbol oynarım, pazar günleri maç, takımımız kazandı; resim yapmaya başladım, bu hobi beni rahatlatıyor, ne yaparsın (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 17 · Medya ve internet (2 ders) | haberleri internetten okurum, her haber doğru değil, kaynağını kontrol etmek gerekir; günde üç saat, azaltmalıyım, telefonu kapatmayı deniyorum (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 18 · Rica ve kibarlık (2 ders) | yardım edebilir misin, mektubu çevirmem gerekiyor, sana borçluyum; bu akşam bize gelir misin, çok isterdim ama maalesef, başka bir gün (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 19 · İş arama (2 ders) | bu ilanı gördüm, deneyimli bir muhasebeci, özgeçmişimi gönderdim; takım çalışması, sakin kalırım, kendimi geliştirmek (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 20 · Komşular (2 ders) | yan daireye yeni bir aile taşındı, kek götürdüm, sıcakkanlı; üst kattaki komşu, kibarca konuştum, artık daha sessiz (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 21 · Yemek pişirmek (2 ders) | soğanları doğra, on dakika pişir, tuz ve biber koy; yemeği yaktım, unutmuşum, neyse ki (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 22 · Evcil hayvanlar (2 ders) | barınaktan köpek sahiplendik, parka götürüyorum, onunla oynamayı seviyor; iki gündür yemiyor, veteriner ilaç verdi, daha iyi görünüyor (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 23 · Şehirde ulaşım (2 ders) | işe metroyla gidiyorum, metro kalabalık oluyor, otobüse binmek daha hızlı; trafikte kaldım, kaza olmuş, toplantıya geç kaldım (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 24 · Arkadaşlık (2 ders) | eski bir arkadaşıma rastladım, birbirimizi görmemiştik, numaralarımızı paylaştık; tartıştık, hiç konuşmadık, özür diledim ve barıştık (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 25 · Kutlamalar (2 ders) | kuzenim evleniyor, düğününe davet etti, ne hediye alacağımı bilmiyorum; sürpriz parti, bütün akrabalar, şaşırdı ve ağladı (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 26 · Doğada (2 ders) | göl kenarında kamp, çadırı kurmak, ateşin başında şarkı; yürürken yolumuzu kaybettik, haritaya bakamadık, köylü yolu gösterdi (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 27 · Müzik ve hobiler (2 ders) | altı aydır gitar öğreniyorum, her gün pratik yapıyorum, parmaklarım acıyordu; sevdiğim şarkıcının konseri, biletler tükenmişti, o kadar kalabalıktı ki … (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 28 · Para ve tasarruf (2 ders) | yaz tatili için para biriktiriyorum, maaşımın onda birini kenara koyuyorum, daha az dışarıda yiyorum; borç verdim, söz vermişti, hâlâ geri vermedi (sıfırdan) | taslak (needs_native_review) |
| | A2 dilbilgisi 2 · Geçmişte süren olaylar (2 ders) | -(I)yor + -du: okuyordum; -DIğImdA (geldiğimde), -ken (okurken) (sıfırdan) | taslak (needs_native_review) |
| İngilizce → Soranî | 1–4 | yön ve bitişme; ünlüler; boğaz sesleri ve ڵ ('full'daki kalın l); son harfler ve ilk cümle | **33/33** |
| | Unit 2 · 1–2. Greetings; Numbers 1–10 | باش-م = fine-I.am; noun-first greetings; goodbye ↔ 'God be with ye'; Hint-Avrupa akrabalığı (dû ~ two, de ~ decem); ١–١٠ rakamları; sayı + tekil isim | |
| | Unit 2 · 3. Introductions | ناوت چییە؟ — ناوم ...ە/...یە; ـم = my / I am (English order mirrored) | |
| | Unit 3 · 1. Family | باوکم / باوکت / باوکی (ـی = his OR her) | |
| | Unit 3 · 2. Colours | noun + ـی + colour (گوڵی سوور); statement سێو سوورە | |
| | Unit 4 · 1. Food | ئاوم دەوێت ≈ 'water-my is wanted'; ناوێت; برسیمە، تینوومە | |
| | Unit 4 · 2. At the restaurant | yazde…bîst (-de ~ '-teen'); tikaye; be çende?; ḧîsab | |
| | Unit 5 · 1. Days of the week | week starts on şemme; dû-şemme = 'two after Saturday'; heynî; emřo / sbeynê / dwênê | |
| | Unit 5 · 2. What time is it? | katjimêr = 'time-counter'; katjimêr sê û nîwe = 'three and a half'; parts of the day | |
| | **A1** · Unit 1 · 1. My day | دە + stem + ending; one form for "I read / I am reading"; -ات after vowels (دەخوات); irregular دێم; negative نا; کار دەکەم | |
| | **A1** · Unit 2 · 1. Yesterday | intransitive چووم ↔ transitive **نانم خوارد** (marker on object); کارم کرد; negative نە (not نا) | |
| | A1 Grammar · Future, commands, questions | no future marker; b- imperative, wara irregular, -n plural, ma- negative; question words, âyâ | |
| | A1–B2 hikâyeler (`*.lida.s0001`–`s0030`) | LIDA Stories: 30 hikâye, sayfa sayfa metin + karşılığı + anadili konuşuru kaydı; dinleme, okuma, eşleştirme, cümle kurma | taslak (needs_native_review) |
| | A1–B1 resimli hikâyeler (`*.sbc.s<no>`) | Storybooks Canada (African Storybook): 40 hikâye, sayfa sayfa metin + karşılığı; Arapça hedefte gönüllü anadili kaydı, diğerlerinde yapay ses (Soranîde ses yok) | taslak (needs_native_review) |
| | A2 dilbilgisi (2 ders) | yapabilmek, gerekmek, karşılaştırma: دەتوانم / دەبێت; لە … -تر, -ترین (İngilizce açıklamalı) | taslak (needs_native_review) |
| | A2 dilbilgisi 2 · Geçmişte süren olaylar (2 ders) | دە + past stem: دەچووم، کتێبم دەخوێندەوە; کاتێک = when/while | taslak (needs_native_review) |
| | A0 · Latin harflerle Soranî (1 ders) | ř ł ḧ ẍ ʿ · ê î û · و = w/u, ی = y/î · yazılmayan kısa i (کردن = kirdin) | taslak (needs_native_review) |
| | A1 ünite 3 · Şehirde (2 ders) | yol sorma ve alışveriş — Türkçe kaynaklı kurstan İngilizce açıklamalı uyarlama | taslak (needs_native_review) |
| | A1 ünite 4 · Sağlık (2 ders) | سەرم دێشێت؛ نەخۆشم؛ دەبێت بچم بۆ لای دکتۆر؛ دەرمانخانە؛ خوا شیفات بدات | taslak (needs_native_review) |
| | A1 ünite 5 · Hava ve mevsimler (2 ders) | هەوا چۆنە؟، بەفر دەبارێت؛ بەهار، هاوین، پاییز، زستان؛ لە زستاندا | taslak (needs_native_review) |
| | A1 ünite 6 · Meslekler ve iş (2 ders) | کارت چییە؟، من مامۆستام; لە کوێ کار دەکەیت؟، لە قوتابخانە | taslak (needs_native_review) |
| | A1 ünite 7 · Ulaşım (2 ders) | بە چی دەچیت؟، بە پاس، بە پێ; وێستگەی پاس لە کوێیە؟، بلیتێک بۆ هەولێر | taslak (needs_native_review) |
| | A1 ünite 8 · Boş zaman (2 ders) | حەزت لە چییە؟، حەزم لە مۆسیقایە؛ کۆتایی هەفتە، هەمیشە / هەندێک جار / هەرگیز (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 9 · Evde (2 ders) | دایکت لە کوێیە؟ لە چێشتخانەیە؛ کێ قاپەکان دەشوات؟ (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 10 · Giysiler (2 ders) | چی لەبەر دەکەیت؟ کراسێکی سوور؛ پاڵتۆکەت لەبەر بکە! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 11 · Aylar ve kutlamalar (2 ders) | ڕۆژی لەدایکبوونت کەیە؟ ٥ی ئازار؛ پیرۆز بێت! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 12 · Tatil (2 ders) | چوویت بۆ کوێ؟ چووم؛ چۆن بوو؟ مەلەمان کرد (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 1 · Ev kiralamak (2 ders) | بەدوای خانوویەکدا دەگەڕێم؛ لەوی تر گەورەترە (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 2 · İş görüşmesi (2 ders) | سێ ساڵە چێشتلێنەرم، دەمەوێت لێرە کار بکەم؛ لە هەشتەوە تا پێنج، مووچە چەندە؟، دەست پێ کردن (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 3 · Kayıp eşya (2 ders) | جانتاکەم ون کرد، کاتێک دەچوومەوە؛ جانتاکە ڕەشە و بچووکە، تێیدا بوون، ئەگەر بیدۆزنەوە … (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 4 · Randevu almak (2 ders) | دەمەوێت مەوعیدێک وەربگرم، گونجاوە؟، با … بێت؛ ناتوانم بێم، بگوازینەوە بۆ …؟، دوا دەکەوم (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 5 · Bankada (2 ders) | دەمەوێت هەژمارێکی بانکی بکەمەوە، چ بەڵگەنامەیەکم پێویستە؟؛ پڕ بکەنەوە، بنووسن، واژۆ بکەن (ـن) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 6 · Doktorda (2 ders) | سێ ڕۆژە سەرم دێشێت، تام هەیە، لە کەیەوە؟؛ دەبێت پشوو بدەن، ڕۆژی دوو جار، ئاوی زۆر بخۆنەوە (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 7 · Postanede (2 ders) | دەمەوێت ئەم پاکێتە بنێرم، نرخەکەی چەندە؟، دەگات؛ پاکێتەکەم نەگەیشت، … لەمەوبەر ناردم (uyarlama) | taslak (needs_native_review) |
| | B1 dilbilgisi · b1.g1 koşul cümleleri (gerçek / gerçek dışı), b1.g2 ilgi cümleleri (özne / nesne-yer), b1.g3 dolaylı anlatım (bildirme / soru-rica) (6 ders) | yan oturumda yazıldı, A2 üretici + fdrv uyarlama | taslak (needs_native_review) |
| | B1 ünite 1 · İş yerinde (2 ders) | درەنگ گەیشتمە کۆبوونەوەکە، چونکە …، دەبێت … تا سبەینێ تەواو بکەم؛ نامەی فەرمی: بەڕێز …، بۆتان دەنووسم، لەگەڵ ڕێزدا (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 2 · Olaylar ve haberler (2 ders) | کاتێک دەگەڕامەوە …، ڕووداوێکم بینی، کەس بریندار نەبوو؛ لە هەواڵەکاندا گوتیان …، لەوانەیە … بن، بۆیە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 3 · Seyahat (2 ders) | بیر لەوە دەکەینەوە بچین …، لە شەمەندەفەر هەرزانترە، دەمێنینەوە؛ دەتوانن … بنێرن؟، ئەگەر نەبێت (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 4 · Fikirler (2 ders) | بە بڕوای من، من وا بیر ناکەمەوە، لەوانەیە ڕاست بکەیت؛ چی بکەین؟، بچین بۆ …، چی دەڵێیت؟، با سەرەتا … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 5 · Duygular (2 ders) | خەمبارم، چونکە …، بیری … دەکەم، قسە دەکەین؛ دەرچووم، چەند خۆشە، دڵخۆش بووم، پیرۆزە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 6 · Ev arama ve ev sahibi (2 ders) | بەدوای شوقەیەکدا دەگەڕێم، نابێت … بێت، ئەگەر … بێت باشترە؛ کەی دەتوانم … ببینم؟، بارمتەکە چەندە؟، ئایا … لەناو کرێکەدایە؟ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 7 · Resmî işler (2 ders) | دەمەوێت … بنێرم، چەند دەخایەنێت؟، نزیکەی …؛ …م ون کرد، دەبێت چی بکەم؟، سەرەتا دەبێت بچن … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 8 · Şikâyet ve iade (2 ders) | بۆم بچووکن، دەتوانم بیانگۆڕم؟، پسوولەکەتان پێیە؟؛ خواردنەکەم ساردە، دەتوانن یەکێکی تر بهێنن؟، ببورن (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 9 · Sağlıklı yaşam (2 ders) | ڕۆژی چەند جار بخۆم؟، دوای نان خواردن، خەوت بهێنێت؛ تەندروستتر بژیم، دەستم کرد بە …، کەم بکەمەوە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 10 · Teknoloji sorunları (2 ders) | شاشەی مۆبایلەکەم شکا، بە چەندە؟، تا سبەینێ ئامادە دەبێت؛ پەیوەندیی ئینتەرنێت هێواشە، کوژاندەوە و هەڵتان کردەوە؟، هیچ شتێک نەگۆڕا (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 11 · Çevre (2 ders) | فڕێ دەدەینە ناو سندوقێکی جیاواز، زبڵ کەمتر دەبێت، هەموو کەس ئاگادار بێت؛ گەرم و وشک بوو، ئاوی دەریاچەکە کەمی کرد، ئاوی کەمتر (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 12 · Gelecek ve hayaller (2 ders) | دوای پێنج ساڵ دەمەوێت کاری خۆم دابمەزرێنم، پارە کۆ دەکەمەوە، هیوادارم …؛ ئەگەر لۆتۆت ببردایەتەوە، خانوویەکم دەکڕی، بە جیهاندا دەگەڕام (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 13 · Deneyimler (2 ders) | هیچ کاتێک لە دەرەوەی وڵات ژیاویت، سێ ساڵ لە ئەڵمانیا ژیام، زۆر شت فێر بووم؛ خۆشترین ڕۆژی ژیانم، هەموو خزمەکانم، هەرگیز لە بیر ناکەم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 14 · Gelenekler ve anılar (2 ders) | لە جەژندا هەموو خێزان کۆ دەبێتەوە، سەردانی گەورەکان، جلی نوێ؛ کاتێک منداڵ بووم دەچووینە گوند، باپیرم چیرۆکی دەگێڕایەوە، بیری ئەو ڕۆژانە دەکەم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 15 · Eğitim (2 ders) | لە زانکۆ ئەندازیاری دەخوێنم، وانەکانم قورسن بەڵام سەرنجڕاکێشن، تاقیکردنەوەکانم؛ خولی زمان، هەفتەی دوو جار، مامۆستاکەمان پشوودرێژە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 16 · Spor ve boş zaman (2 ders) | لە کاتی بەتاڵیمدا تۆپی پێ دەکەم، ڕۆژانی یەکشەممە یاری، تیمەکەمان بردییەوە؛ دەستم بە وێنەکێشان کرد، ئەم خولیایە ئارامم دەکاتەوە، چی دەکەیت (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 17 · Medya ve internet (2 ders) | هەواڵەکان لە ئینتەرنێت دەخوێنمەوە، هەموو هەواڵێک ڕاست نییە، سەرچاوەکەی بپشکنیت؛ سێ کاتژمێر، کەمی بکەمەوە، مۆبایلەکە بکوژێنمەوە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 18 · Rica ve kibarlık (2 ders) | دەتوانیت یارمەتیم بدەیت، ئەم نامەیە وەربگێڕم، قەرزاری تۆم؛ ئەمشەو دێیتە ماڵمان، بەڵام بەداخەوە کارم هەیە، ڕۆژێکی تر دەبێت (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 19 · İş arama (2 ders) | ئەم ئاگادارییەی کارم بینی، ژمێریارێکی بە ئەزموون، ژیاننامەکەم نارد؛ حەزم لە کاری بە کۆمەڵە، ئارام دەمێنمەوە، خۆم پەرە پێ بدەم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 20 · Komşular (2 ders) | خێزانێکی نوێ گواستیانەوە، کێکێکم بۆ بردن، گەرم و گوڕن؛ دراوسێی نهۆمی سەرەوە، بە ڕێزەوە قسەم کرد، ئێستا بێدەنگترە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 21 · Yemek pişirmek (2 ders) | سەرەتا پیازەکان ورد ورد بکە، دە خولەک لێی بنێ، خوێ و بیبەر تێ بکە؛ نانەکەم سووتاند، بیرم چووبوو، خۆشبەختانە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 22 · Evcil hayvanlar (2 ders) | سەگێکمان لە پەناگە بەخێو کرد، دەیبەمە پارکەکە، یاری لەگەڵدا بکەن؛ دوو ڕۆژە پشیلەکەم ناخوات، دەرمانی پێدا، باشتر دیارە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 23 · Şehirde ulaşım (2 ders) | بە مێترۆ دەچمە سەر کار، مێترۆ قەرەباڵغ دەبێت، سواربوونی پاس خێراترە؛ لە ترافیکدا مامەوە، ڕووداوێک ڕوویدابوو، درەنگ گەیشتمە کۆبوونەوەکە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 24 · Arkadaşlık (2 ders) | تووشی هاوڕێیەکی کۆنم بووم، یەکترمان نەبینیبوو، ژمارەمان دا بە یەکتر؛ دەمەقاڵێمان کرد، قسەمان نەکرد، داوای لێبوردنم کرد و ئاشت بووینەوە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 25 · Kutlamalar (2 ders) | ئامۆزاکەم هاوسەرگیری دەکات، بانگهێشتی کردین، نازانم چ دیارییەک بکڕم؛ ئاهەنگێکی سوپرایز، هەموو خزمەکان، سەری سوڕما و گریا (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 26 · Doğada (2 ders) | لە کەناری دەریاچەکە لە چادردا ماینەوە، هەڵدانی چادرەکە، لە دەوری ئاگرەکە گۆرانیمان گوت؛ ڕێگاکەمان ون کرد، نەخشە، گوندنشینێک ڕێگاکەی پیشان داین (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 27 · Müzik ve hobiler (2 ders) | شەش مانگە فێری ژەنینی گیتار دەبم، ڕۆژانە ڕاهێنان دەکەم، پەنجەکانم دەیانئێشا؛ کۆنسێرتی گۆرانیبێژ، بلیتەکان تەواو ببوون، ئەوەندە قەرەباڵغ بوو کە … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 28 · Para ve tasarruf (2 ders) | بۆ پشووی هاوین پارە پاشەکەوت دەکەم، یەک لە دەی مووچەکەم لا دەنێم، کەمتر لە دەرەوە نان دەخۆم؛ قەرزم دا، بەڵێنی دابوو، هێشتا نەداوەتەوە (uyarlama) | taslak (needs_native_review) |
| İngilizce → Arapça | 1–4 | harekeler; ج ح خ / د ذ ر ز (ذ = 'this'); kalın sesler; hemze, ة, güneş/ay harfleri (algebra, as-salāmu ʿalaykum) | **33/33** |
| | Unit 2 · 1–2. Greetings; Numbers 1–10 | ḥāluka/ḥāluki; call-and-reply greetings; ٠–٩ and 'Arabic numerals'; plural after 3–10, dual -āni | |
| | Unit 2 · 3. Introductions | mā smuka/smuki? — ismī ...; no 'am/is' in the present (anā ṭālibun); m/f nouns | |
| | Unit 3 · 1. Family | abī, ummī; ة → ت (ʿāʾilatī); hādhā / hādhihi | |
| | Unit 3 · 2. Colours | aFʿaL / FaʿLāʾ; noun + colour with gender agreement | |
| | Unit 4 · 1. Food | urīdu khubzan (verb first like English, object -an); lā urīdu; jāʾiʿ / jāʾiʿa | |
| | Unit 4 · 2. At the restaurant | 11, 12, 15, 20; min faḍlika / faḍliki; bikam hādhā?; ʿishrūna riyālan (singular after 11–99) | |
| | Unit 5 · 1. Days of the week | al-aḥad 'the first' … al-khamīs (5); al-jumuʿa 'gathering'; as-sabt ~ Sabbath; al-yawm / ghadan / amsi | |
| | Unit 5 · 2. What time is it? | kami s-sāʿa?; ordinal hours (as-sāʿatu th-thālitha = 'the third hour'); wa-n-niṣf; ṣabāḥan / masāʾan | |
| | **A1** · Unit 1 · 1. My day | imperfect: person as prefix (أَ/تَ/يَ/نَ) vs English pronoun; triliteral roots; stem vowel; آكُلُ; negative لا | |
| | **A1** · Unit 2 · 1. Yesterday | perfect: person as **suffix** (katab-tu) vs imperfect prefix; English marks tense, not person; negative ما | |
| | A1 Grammar · Future, commands, questions | sa-/sawfa + present, lan; imperative m/f/pl, lā taf‘al; hal + question words first | |
| | A1–B2 hikâyeler (`*.lida.s0001`–`s0030`) | LIDA Stories: 30 hikâye, sayfa sayfa metin + karşılığı + anadili konuşuru kaydı; dinleme, okuma, eşleştirme, cümle kurma | taslak (needs_native_review) |
| | A1–B1 resimli hikâyeler (`*.sbc.s<no>`) | Storybooks Canada (African Storybook): 40 hikâye, sayfa sayfa metin + karşılığı; Arapça hedefte gönüllü anadili kaydı, diğerlerinde yapay ses (Soranîde ses yok) | taslak (needs_native_review) |
| | A2 dilbilgisi (2 ders) | yapabilmek, gerekmek, karşılaştırma: أَسْتَطِيعُ أَنْ / يَجِبُ أَنْ; أَفْعَلُ مِنْ, الْأَفْعَلُ (İngilizce açıklamalı) | taslak (needs_native_review) |
| | A2 dilbilgisi 2 · Geçmişte süren olaylar (2 ders) | كَانَ + present: كُنْتُ أَقْرَأُ; عِنْدَمَا = when, بَيْنَمَا = while | taslak (needs_native_review) |
| | A1 ünite 3 · Şehirde (2 ders) | yol sorma ve alışveriş — Türkçe kaynaklı kurstan İngilizce açıklamalı uyarlama | taslak (needs_native_review) |
| | A1 ünite 4 · Sağlık (2 ders) | رَأْسِي يُؤْلِمُنِي؛ أَنَا مَرِيضٌ؛ أَحْتَاجُ إِلَى طَبِيبٍ؛ صَيْدَلِيَّة؛ سَلَامَتُكَ | taslak (needs_native_review) |
| | A1 ünite 5 · Hava ve mevsimler (2 ders) | كَيْفَ الطَّقْسُ؟، تُثْلِجُ؛ الرَّبِيع، الصَّيْف، الْخَرِيف، الشِّتَاء؛ فِي الشِّتَاءِ | taslak (needs_native_review) |
| | A1 ünite 6 · Meslekler ve iş (2 ders) | مَا عَمَلُكَ؟، أَنَا مُعَلِّمٌ / مُعَلِّمَةٌ; أَيْنَ تَعْمَلُ؟، فِي مَدْرَسَةٍ | taslak (needs_native_review) |
| | A1 ünite 7 · Ulaşım (2 ders) | كَيْفَ تَذْهَبُ؟، بِالْحَافِلَةِ، مَشْيًا; أَيْنَ مَوْقِفُ الْحَافِلَاتِ؟، تَذْكِرَةٌ إِلَى بَغْدَادَ | taslak (needs_native_review) |
| | A1 ünite 8 · Boş zaman (2 ders) | مَاذَا تُحِبُّ؟، أُحِبُّ الْقِرَاءَةَ؛ نِهَايَةُ الْأُسْبُوعِ، دَائِمًا / أَحْيَانًا / لَا … أَبَدًا (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 9 · Evde (2 ders) | أَيْنَ أُمُّكَ؟ فِي الْمَطْبَخِ؛ مَنْ يَغْسِلُ الصُّحُونَ؟ (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 10 · Giysiler (2 ders) | مَاذَا تَلْبَسُ؟ قَمِيصًا أَحْمَرَ (حَمْرَاء)؛ اِلْبَسْ مِعْطَفَكَ! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 11 · Aylar ve kutlamalar (2 ders) | مَتَى عِيدُ مِيلَادِكَ؟ (آذَار / مَارِس)؛ عِيدُ مِيلَادٍ سَعِيدٌ! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 12 · Tatil (2 ders) | إِلَى أَيْنَ ذَهَبْتَ؟؛ كَيْفَ كَانَتْ؟ كَانَ الْجَوُّ حَارًّا (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 1 · Ev kiralamak (2 ders) | أَبْحَثُ عَنْ شَقَّةٍ؛ أَكْبَرُ مِنْ تِلْكَ (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 2 · İş görüşmesi (2 ders) | أَعْمَلُ طَبَّاخًا مُنْذُ ثَلَاثِ سَنَوَاتٍ، أُرِيدُ أَنْ أَعْمَلَ هُنَا؛ مِنَ الثَّامِنَةِ إِلَى الْخَامِسَةِ، كَمِ الرَّاتِبُ؟ (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 3 · Kayıp eşya (2 ders) | فَقَدْتُ حَقِيبَتِي، بَيْنَمَا كُنْتُ عَائِدًا؛ سَوْدَاءُ (أَفْعَل → فَعْلَاء)، كَانَتْ فِيهَا، إِذَا وَجَدْتُمُوهَا … (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 4 · Randevu almak (2 ders) | أُرِيدُ أَنْ آخُذَ مَوْعِدًا، مُنَاسِبٌ؟، يُمْكِنُ؛ لَا أَسْتَطِيعُ أَنْ آتِيَ، تَأْجِيلُ الْمَوْعِدِ، سَأَتَأَخَّرُ (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 5 · Bankada (2 ders) | أُرِيدُ أَنْ أَفْتَحَ حِسَابًا مَصْرِفِيًّا، تَحْتَاجُ إِلَى …؛ امْلَأْ، اُكْتُبْ، وَقِّعْ (emir) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 6 · Doktorda (2 ders) | عِنْدِي صُدَاعٌ مُنْذُ ثَلَاثَةِ أَيَّامٍ، مُنْذُ مَتَى؟؛ يَجِبُ أَنْ تَرْتَاحَ، مَرَّتَيْنِ (ikil)، اِشْرَبْ (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 7 · Postanede (2 ders) | أُرِيدُ أَنْ أُرْسِلَ هٰذَا الطَّرْدَ، كَمْ تَكْلِفَتُهُ؟، يَصِلُ؛ لَمْ يَصِلْ طَرْدِي، قَبْلَ أُسْبُوعَيْنِ (uyarlama) | taslak (needs_native_review) |
| | B1 dilbilgisi · b1.g1 koşul cümleleri (gerçek / gerçek dışı), b1.g2 ilgi cümleleri (özne / nesne-yer), b1.g3 dolaylı anlatım (bildirme / soru-rica) (6 ders) | yan oturumda yazıldı, A2 üretici + fdrv uyarlama | taslak (needs_native_review) |
| | B1 ünite 1 · İş yerinde (2 ders) | تَأَخَّرْتُ عَنِ الِاجْتِمَاعِ لِأَنَّ …، بِحُلُولِ الْغَدِ؛ رِسَالَة رَسْمِيَّة: السَّيِّدُ … الْمُحْتَرَمُ، بِخُصُوصِ، مُرْفَقَة، مَعَ فَائِقِ الِاحْتِرَامِ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 2 · Olaylar ve haberler (2 ders) | بَيْنَمَا كُنْتُ عَائِدًا …، رَأَيْتُ حَادِثًا، لَمْ يُصَبْ أَحَدٌ؛ قَالُوا فِي الْأَخْبَارِ إِنَّ …، قَدْ تَكُونُ …، لِذٰلِكَ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 3 · Seyahat (2 ders) | نُفَكِّرُ فِي الذَّهَابِ …، أَرْخَصُ مِنَ الْقِطَارِ، أَبْطَأُ، سَنَبْقَى؛ هَلْ يُمْكِنُكُمْ أَنْ …؟، وَإِلَّا (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 4 · Fikirler (2 ders) | فِي رَأْيِي، لَا أَظُنُّ ذٰلِكَ، رُبَّمَا أَنْتَ عَلَى حَقٍّ؛ مَاذَا نَفْعَلُ؟، مَا رَأْيُكَ أَنْ …؟، لِنَنْظُرْ أَوَّلًا (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 5 · Duygular (2 ders) | أَنَا حَزِينٌ لِأَنَّ …، سَأَشْتَاقُ إِلَى …، سَنَتَحَدَّثُ؛ نَجَحْتُ، مَا أَجْمَلَ هٰذَا!، فَرِحْتُ، مَبْرُوكٌ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 6 · Ev arama ve ev sahibi (2 ders) | أَبْحَثُ عَنْ شَقَّةٍ، يَجِبُ أَلَّا يَكُونَ …، سَيَكُونُ أَفْضَلَ إِذَا …؛ مَتَى يُمْكِنُنِي …؟، كَمِ التَّأْمِينُ؟، هَلْ … مَشْمُولَانِ؟ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 7 · Resmî işler (2 ders) | أُرِيدُ أَنْ أُرْسِلَ …، كَمْ يَسْتَغْرِقُ؟، حَوَالَيْ …؛ أَضَعْتُ …، مَاذَا يَجِبُ أَنْ أَفْعَلَ؟، أَوَّلًا يَجِبُ أَنْ … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 8 · Şikâyet ve iade (2 ders) | صَغِيرٌ عَلَيَّ، هَلْ يُمْكِنُنِي أَنْ أُبَدِّلَهُ؟، هَلْ مَعَكَ الْإِيصَالُ؟؛ طَعَامِي بَارِدٌ، تُحْضِرُوا وَاحِدًا آخَرَ، نَعْتَذِرُ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 9 · Sağlıklı yaşam (2 ders) | كَمْ مَرَّةً فِي الْيَوْمِ؟، بَعْدَ الْأَكْلِ، قَدْ يُسَبِّبُ النُّعَاسَ؛ بِشَكْلٍ صِحِّيٍّ أَكْثَرَ، بَدَأْتُ أَمْشِي، أُقَلِّلَ مِنْ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 10 · Teknoloji sorunları (2 ders) | انْكَسَرَتْ شَاشَةُ هَاتِفِي، كَمْ تُكَلِّفُ الصِّيَانَةُ؟، بِحُلُولِ الْغَدِ؛ الِاتِّصَالُ بَطِيءٌ، أَطْفَأْتُمْ … شَغَّلْتُمُوهُ؟، لَمْ يَتَغَيَّرْ شَيْءٌ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 11 · Çevre (2 ders) | سَلَّةٌ مُنْفَصِلَةٌ، تَقِلُّ النُّفَايَاتُ، يَنْتَبِهَ الْجَمِيعُ؛ حَارًّا وَجَافًّا، انْخَفَضَ مَاءُ الْبُحَيْرَةِ، مَاءً أَقَلَّ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 12 · Gelecek ve hayaller (2 ders) | بَعْدَ خَمْسِ سَنَوَاتٍ أُرِيدُ أَنْ …، أَدَّخِرُ الْمَالَ، أَتَمَنَّى أَنْ أَنْجَحَ؛ لَوْ رَبِحْتَ الْيَانَصِيبَ، كُنْتُ سَأَشْتَرِي، كُنْتُ سَأُسَافِرُ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 13 · Deneyimler (2 ders) | هَلْ عِشْتَ فِي الْخَارِجِ مِنْ قَبْلُ، ثَلَاثَ سَنَوَاتٍ، تَعَلَّمْتُ؛ أَجْمَلُ يَوْمٍ فِي حَيَاتِي، كُلُّ أَقَارِبِي، لَنْ أَنْسَى … أَبَدًا (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 14 · Gelenekler ve anılar (2 ders) | فِي الْعِيدِ تَجْتَمِعُ الْعَائِلَةُ، نَزُورُ الْكِبَارَ، مَلَابِسَ جَدِيدَةً؛ كُنَّا نَذْهَبُ إِلَى الْقَرْيَةِ، كَانَ جَدِّي يَحْكِي، أَشْتَاقُ إِلَى تِلْكَ الْأَيَّامِ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 15 · Eğitim (2 ders) | أَدْرُسُ الْهَنْدَسَةَ فِي الْجَامِعَةِ، صَعْبَةٌ لٰكِنَّهَا مُمْتِعَةٌ، امْتِحَانَاتِي؛ دَوْرَةُ لُغَةٍ، مَرَّتَيْنِ فِي الْأُسْبُوعِ، مُعَلِّمُنَا صَبُورٌ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 16 · Spor ve boş zaman (2 ders) | فِي وَقْتِ فَرَاغِي أَلْعَبُ كُرَةَ الْقَدَمِ، مُبَارَاة، فَازَ فَرِيقُنَا؛ بَدَأْتُ الرَّسْمَ، الْهِوَايَةُ تُرِيحُنِي، مَاذَا تَفْعَلُ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 17 · Medya ve internet (2 ders) | أَقْرَأُ الْأَخْبَارَ عَلَى الْإِنْتَرْنِتِ، لَيْسَ كُلُّ خَبَرٍ صَحِيحًا، التَّحَقُّقُ مِنَ الْمَصْدَرِ؛ ثَلَاثَ سَاعَاتٍ، أُقَلِّلَ، أُطْفِئَ الْهَاتِفَ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 18 · Rica ve kibarlık (2 ders) | هَلْ يُمْكِنُكَ أَنْ تُسَاعِدَنِي، تَرْجَمَةِ الرِّسَالَةِ، أَنَا مَدِينٌ لَكَ؛ هَلْ تَأْتِي إِلَيْنَا، لٰكِنْ لِلْأَسَفِ، فِي يَوْمٍ آخَرَ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 19 · İş arama (2 ders) | رَأَيْتُ هٰذَا الْإِعْلَانَ، مُحَاسِبٍ ذِي خِبْرَةٍ، سِيرَتِي الذَّاتِيَّةَ؛ الْعَمَلَ الْجَمَاعِيَّ، أَبْقَى هَادِئًا، أُطَوِّرَ نَفْسِي (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 20 · Komşular (2 ders) | اِنْتَقَلَتْ عَائِلَةٌ جَدِيدَةٌ، أَخَذْتُ لَهُمْ كَعْكَةً، وَدُودُونَ؛ جَارُ الطَّابِقِ الْعُلْوِيِّ، تَحَدَّثْتُ مَعَهُ بِلُطْفٍ، صَارَ أَهْدَأَ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 21 · Yemek pişirmek (2 ders) | قَطِّعِ الْبَصَلَ، اطْبُخْ عَشْرَ دَقَائِقَ، ضَعِ الْمِلْحَ؛ أَحْرَقْتُ الْعَشَاءَ، كُنْتُ قَدْ نَسِيتُ، لِحُسْنِ الْحَظِّ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 22 · Evcil hayvanlar (2 ders) | تَبَنَّيْنَا كَلْبًا مِنْ مَأْوًى، آخُذُهُ إِلَى الْحَدِيقَةِ، اللَّعِبَ مَعَهُ؛ مُنْذُ يَوْمَيْنِ، أَعْطَاهَا دَوَاءً، تَبْدُو أَفْضَلَ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 23 · Şehirde ulaşım (2 ders) | أَذْهَبُ إِلَى الْعَمَلِ بِالْمِتْرُو، مُزْدَحِمًا، رُكُوبُ الْحَافِلَةِ أَسْرَعَ؛ زَحْمَةِ السَّيْرِ، كَانَ قَدْ وَقَعَ حَادِثٌ، تَأَخَّرْتُ عَنِ الِاجْتِمَاعِ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 24 · Arkadaşlık (2 ders) | صَادَفْتُ صَدِيقًا قَدِيمًا، لَمْ نَرَ بَعْضَنَا، تَبَادَلْنَا أَرْقَامَ الْهَوَاتِفِ؛ تَشَاجَرْتُ مَعَ أَخِي، لَمْ نَتَكَلَّمْ، اعْتَذَرْتُ وَتَصَالَحْنَا (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 25 · Kutlamalar (2 ders) | سَتَتَزَوَّجُ ابْنَةُ عَمِّي، دَعَتْنَا إِلَى حَفْلِ زِفَافِهَا، أَيَّ هَدِيَّةٍ أَشْتَرِي؛ حَفْلَةً مُفَاجِئَةً، كُلَّ الْأَقَارِبِ، تَفَاجَأَتْ وَبَكَتْ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 26 · Doğada (2 ders) | خَيَّمْتُ قُرْبَ الْبُحَيْرَةِ، نَصْبُ الْخَيْمَةِ، غَنَّيْنَا حَوْلَ النَّارِ؛ ضَلَلْنَا الطَّرِيقَ، الْخَرِيطَة، دَلَّنَا قَرَوِيٌّ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 27 · Müzik ve hobiler (2 ders) | أَتَعَلَّمُ الْعَزْفَ عَلَى الْغِيتَارِ مُنْذُ سِتَّةِ أَشْهُرٍ، أَتَدَرَّبُ، أَصَابِعِي تُؤْلِمُنِي؛ حَفْلَةُ مُغَنِّيَّ الْمُفَضَّلِ، نَفِدَتِ التَّذَاكِرُ، لِدَرَجَةِ أَنَّنِي … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 28 · Para ve tasarruf (2 ders) | أَدَّخِرُ الْمَالَ لِعُطْلَةِ الصَّيْفِ، أَضَعُ عُشْرَ رَاتِبِي جَانِبًا، آكُلُ خَارِجَ الْبَيْتِ أَقَلَّ؛ أَقْرَضْتُ صَدِيقًا، كَانَ قَدْ وَعَدَ، لَمْ يُعِدْهُ حَتَّى الْآنَ (uyarlama) | taslak (needs_native_review) |
| İngilizce → Farsça | 1–3 | yazılmayan kısa ünlüler, pajamas; چ ژ گ, شاه/checkmate, bazaar; aynı sesi yazan harfler | **32/32** |
| | Unit 2 · 1–2. Greetings; Numbers 1–10 | خوب-م ↔ 'I am'; noun-first greetings; haft ~ hepta, dah ~ decem; ۱–۱۰ | |
| | Unit 2 · 3. Introductions | اسم شما چیست؟ — اسم من ... است; ezafe esm-e man; verb last; شما/تو | |
| | Unit 3 · 1. Family | pedar ~ father, mâdar ~ mother, barâdar ~ brother, doxtar ~ daughter; مادرم = مادرِ من; او = he/she | |
| | Unit 3 · 2. Colours | gol-e qermez; âbi ← âb (water); qermez ~ crimson | |
| | Unit 4 · 1. Food | می‌خواهم / نمی‌خواهم; naan, chai; شیر = milk / lion | |
| | Unit 4 · 2. At the restaurant | yâzdah…bist (-dah ~ '-teen'); Sizdah Bedar; lotfan; čeqadr ast?; tomans | |
| | Unit 5 · 1. Days of the week | week starts on šanbe; do-šanbe = 'two after Saturday'; jom'e; emruz čand-šanbe ast? | |
| | Unit 5 · 2. What time is it? | sâ'at čand ast?; se o nim = 'three and a half'; sobh, zohr, asr, šab | |
| | **A1** · Unit 1 · 1. My day | می‌ + stem + ending; ZWNJ; learn stems in pairs (رفتن / رو); negative نمی‌; colloquial miram | |
| | **A1** · Unit 2 · 1. Yesterday | past stem = infinitive − ن (no irregulars, unlike went/ate); رفتم; 3sg no ending; negative نـ | |
| | A1 Grammar · Future, commands, questions | khâham + past stem; be- imperative, -id polite, na- negative; intonation / âyâ | |
| | A1–B2 hikâyeler (`*.lida.s0001`–`s0030`) | LIDA Stories: 30 hikâye, sayfa sayfa metin + karşılığı + anadili konuşuru kaydı; dinleme, okuma, eşleştirme, cümle kurma | taslak (needs_native_review) |
| | A1–B1 resimli hikâyeler (`*.sbc.s<no>`) | Storybooks Canada (African Storybook): 40 hikâye, sayfa sayfa metin + karşılığı; Arapça hedefte gönüllü anadili kaydı, diğerlerinde yapay ses (Soranîde ses yok) | taslak (needs_native_review) |
| | A2 dilbilgisi (2 ders) | yapabilmek, gerekmek, karşılaştırma: می‌توانم / باید; -تر از, -ترین (İngilizce açıklamalı) | taslak (needs_native_review) |
| | A2 dilbilgisi 2 · Geçmişte süren olaylar (2 ders) | می + past stem: می‌رفتم، داشتم … می‌خواندم; وقتی (که) = when/while | taslak (needs_native_review) |
| | A1 ünite 3 · Şehirde (2 ders) | yol sorma ve alışveriş — Türkçe kaynaklı kurstan İngilizce açıklamalı uyarlama | taslak (needs_native_review) |
| | A1 ünite 4 · Sağlık (2 ders) | سرم درد می‌کند؛ مریضم؛ باید پیش دکتر بروم؛ داروخانه؛ خدا بد نده | taslak (needs_native_review) |
| | A1 ünite 5 · Hava ve mevsimler (2 ders) | هوا چطور است؟، برف می‌بارد؛ بهار، تابستان، پاییز، زمستان؛ در زمستان | taslak (needs_native_review) |
| | A1 ünite 6 · Meslekler ve iş (2 ders) | شغلت چیست؟، من معلم هستم; کجا کار می‌کنی؟، در مدرسه | taslak (needs_native_review) |
| | A1 ünite 7 · Ulaşım (2 ders) | با چی می‌روی؟، با اتوبوس، پیاده; ایستگاه اتوبوس کجاست؟، یک بلیت به تبریز | taslak (needs_native_review) |
| | A1 ünite 8 · Boş zaman (2 ders) | چه چیزی را دوست داری؟، موسیقی را دوست دارم؛ آخر هفته، همیشه / گاهی / هرگز (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 9 · Evde (2 ders) | مادرت کجاست؟ در آشپزخانه؛ چه کسی ظرف‌ها را می‌شوید؟ (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 10 · Giysiler (2 ders) | چه پوشیده‌ای؟ یک پیراهن قرمز؛ پالتویت را بپوش! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 11 · Aylar ve kutlamalar (2 ders) | تولدت کی است؟ پانزدهم فروردین؛ تولدت مبارک! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 12 · Tatil (2 ders) | کجا رفتی؟ رفتم کنار دریا؛ چطور بود؟ شنا کردیم (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 1 · Ev kiralamak (2 ders) | دنبال آپارتمان می‌گردم؛ از آن یکی بزرگ‌تر (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 2 · İş görüşmesi (2 ders) | سه سال است که آشپزم، می‌خواهم اینجا کار کنم؛ از ساعت هشت تا پنج، حقوق چقدر است؟ (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 3 · Kayıp eşya (2 ders) | کیفم را گم کردم / گم شد، وقتی داشتم می‌رفتم؛ مشکی و کوچک، تویش بود، اگر پیدایش کردید … (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 4 · Randevu almak (2 ders) | می‌خواهم وقت بگیرم، مناسب است؟، می‌شود؛ نمی‌توانم بیایم، می‌شود عوض کنید؟، دیر می‌رسم (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 5 · Bankada (2 ders) | می‌خواهم حساب باز کنم، چه مدارکی لازم است؟؛ پر کنید، بنویسید، امضا کنید (ـید) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 6 · Doktorda (2 ders) | سه روز است که سرم درد می‌کند، تب دارم، از کی؟؛ باید استراحت کنید، روزی دو بار، زیاد آب بنوشید (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 7 · Postanede (2 ders) | می‌خواهم این بسته را بفرستم، هزینه‌اش چقدر است؟، می‌رسد؛ بسته‌ام نرسید، دو هفته پیش فرستادمش (uyarlama) | taslak (needs_native_review) |
| | B1 dilbilgisi · b1.g1 koşul cümleleri (gerçek / gerçek dışı), b1.g2 ilgi cümleleri (özne / nesne-yer), b1.g3 dolaylı anlatım (bildirme / soru-rica) (6 ders) | yan oturumda yazıldı, A2 üretici + fdrv uyarlama | taslak (needs_native_review) |
| | B1 ünite 1 · İş yerinde (2 ders) | به جلسه دیر رسیدم، چون …، باید … تا فردا تمام کنم؛ نامهٔ رسمی: جناب آقای …، پیوست، منتظر پاسخ شما هستم، با احترام (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 2 · Olaylar ve haberler (2 ders) | وقتی داشتم برمی‌گشتم …، یک تصادف دیدم، کسی زخمی نشد؛ در اخبار گفتند …، ممکن است … باشند، برای همین (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 3 · Seyahat (2 ders) | به فکر رفتن به … هستیم، از قطار ارزان‌تر، کندتر، می‌مانیم؛ می‌توانید … بفرستید؟، اگر نشد (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 4 · Fikirler (2 ders) | به نظر من، این‌طور فکر نمی‌کنم، شاید حق با تو باشد؛ چه کار کنیم؟، به … برویم، نظرت چیست؟، اول … ببینیم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 5 · Duygular (2 ders) | ناراحتم، چون …، دلم برای … تنگ می‌شود، حرف می‌زنیم؛ قبول شدم، چه خوب، خوشحال شدم، تبریک می‌گویم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 6 · Ev arama ve ev sahibi (2 ders) | دنبال آپارتمان می‌گردم، نباید … باشد، اگر … باشد بهتر است؛ کی می‌توانم … ببینم؟، ودیعه چقدر است؟، آیا … حساب شده است؟ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 7 · Resmî işler (2 ders) | می‌خواهم … بفرستم، چقدر طول می‌کشد؟، حدود …؛ … را گم کردم، باید چه کار کنم؟، اول باید … بروید (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 8 · Şikâyet ve iade (2 ders) | برایم کوچک است، می‌توانم عوضشان کنم؟، رسیدش را دارید؟؛ غذایم سرد است، یکی دیگر بیاورید، عذر می‌خواهیم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 9 · Sağlıklı yaşam (2 ders) | روزی چند بار باید بخورم؟، بعد از غذا، خواب‌آلود؛ سالم‌تر زندگی کنم، شروع کرده‌ام …، کم کنم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 10 · Teknoloji sorunları (2 ders) | صفحه‌ی گوشی‌ام شکست، تعمیرش چقدر می‌شود؟، تا فردا آماده؛ اینترنتم کند است، خاموش و روشن کردید؟، هیچ چیز عوض نشد (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 11 · Çevre (2 ders) | سطل جداگانه، زباله کمتر می‌شود، همه باید دقت کنند؛ گرم و خشک بود، آب دریاچه کم شد، آب کمتری مصرف کنیم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 12 · Gelecek ve hayaller (2 ders) | پنج سال دیگر می‌خواهم … راه بیندازم، پول پس‌انداز می‌کنم، امیدوارم …؛ اگر برنده می‌شدی، می‌خریدم، دور دنیا را می‌گشتم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 13 · Deneyimler (2 ders) | تا حالا خارج از کشور زندگی کرده‌ای، سه سال در آلمان، یاد گرفتم؛ بهترین روز زندگی‌ام، همهٔ فامیلم، هیچ‌وقت فراموش نمی‌کنم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 14 · Gelenekler ve anılar (2 ders) | در عید دور هم جمع می‌شوند، به دیدن بزرگ‌ترها، لباس نو؛ هر تابستان به روستا می‌رفتیم، پدربزرگم قصه تعریف می‌کرد، دلم تنگ شده (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 15 · Eğitim (2 ders) | در دانشگاه مهندسی می‌خوانم، سخت ولی جالب، امتحان‌هایم؛ کلاس زبان، هفته‌ای دو بار، معلممان صبور است (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 16 · Spor ve boş zaman (2 ders) | در وقت آزادم فوتبال بازی می‌کنم، مسابقه، تیم ما برد؛ نقاشی را شروع کرده‌ام، سرگرمی آرامم می‌کند، چه کار می‌کنی (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 17 · Medya ve internet (2 ders) | اخبار را از اینترنت می‌خوانم، هر خبری درست نیست، باید منبعش را بررسی کرد؛ روزی سه ساعت، باید کمش کنم، گوشی را خاموش کنم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 18 · Rica ve kibarlık (2 ders) | می‌توانی کمکم کنی، این نامه را ترجمه کنم، به تو مدیونم؛ امشب می‌آیی، ولی متأسفانه کار دارم، روز دیگری می‌شود (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 19 · İş arama (2 ders) | این آگهی را دیدم، حسابدار باتجربه، رزومه‌ام را فرستادم؛ کار گروهی، آرام می‌مانم، خودم را رشد بدهم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 20 · Komşular (2 ders) | یک خانوادهٔ جدید اسباب‌کشی کرد، برایشان کیک بردم، خونگرم؛ همسایهٔ طبقهٔ بالا، مؤدبانه صحبت کردم، ساکت‌تر است (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 21 · Yemek pişirmek (2 ders) | پیازها را ریز خرد کن، ده دقیقه بپز، نمک و فلفل بریز؛ شام را سوزاندم، یادم رفته بود، خوشبختانه (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 22 · Evcil hayvanlar (2 ders) | یک سگ از پناهگاه به سرپرستی گرفتیم، به پارک می‌برم، با او بازی کنند؛ دو روز است نمی‌خورد، دارو داد، بهتر به نظر می‌رسد (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 23 · Şehirde ulaşım (2 ders) | با مترو سر کار می‌روم، مترو شلوغ می‌شود، سوار اتوبوس شدن سریع‌تر است؛ در ترافیک ماندم، تصادفی شده بود، به جلسه دیر رسیدم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 24 · Arkadaşlık (2 ders) | به یک دوست قدیمی برخوردم، همدیگر را ندیده بودیم، شماره‌هایمان را به هم دادیم؛ بحثمان شد، حرف نزدیم، عذرخواهی کردم و آشتی کردیم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 25 · Kutlamalar (2 ders) | دخترعمویم ازدواج می‌کند، ما را به عروسی‌اش دعوت کرده، چه هدیه‌ای بخرم؛ جشن غافلگیری، همهٔ فامیل، غافلگیر شد و گریه کرد (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 26 · Doğada (2 ders) | کنار دریاچه کمپ زدیم، برپا کردن چادر، دور آتش آواز خواندیم؛ راه را گم کردیم، نقشه، یک روستایی راه را نشان داد (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 27 · Müzik ve hobiler (2 ders) | شش ماه است که گیتار زدن یاد می‌گیرم، تمرین می‌کنم، انگشت‌هایم درد می‌گرفت؛ کنسرت خوانندهٔ محبوبم، بلیت‌ها تمام شده بود، آن‌قدر شلوغ بود که … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 28 · Para ve tasarruf (2 ders) | برای تعطیلات پول پس‌انداز می‌کنم، یک‌دهم حقوقم را کنار می‌گذارم، کمتر بیرون غذا می‌خورم؛ پول قرض دادم، قول داده بود، هنوز پس نداده است (uyarlama) | taslak (needs_native_review) |
| Arapça → Türkçe | Ünite 1 · 1. Sekiz ünlü ve özel harfler | ünlüler yazılır (Arapçada 3 kısa hareke yazılmaz); **p ≠ b, v ≠ f**; ç = تش, c = ج, ş = ش, g = Mısır cimi, ğ; çay = شاي | |
| | Ünite 1 · 2. Tanıdık harfler ve Arapça kökenli kelimeler | ح/خ → h, ق → k, ص → s, ط → t, ع düşer (حساب → hesap, ساعة → saat); -lar/-ler | **29/29** |
| | Ünite 2 · 1. Selamlaşma | Merhaba, Selamünaleyküm, teşekkür (تشكّر); **nasılsın cinsiyetsiz**; Hoş geldin — Hoş bulduk; Hoşça kal (giden) / Güle güle (kalan) | |
| | Ünite 2 · 2. Sayılar 1–10 | sayıdan sonra tekil (üç kitap ↔ ثلاثة كتب); ikil ve cinsiyet uyumu yok | |
| | Ünite 2 · 3. Tanışma | ad-ım = اسم-ي; öğrenci-yim (Arapçada fiilsiz); talebe/muallim; **memnun = sevinçli (Arapça ممنون'dan farklı)** | |
| | Ünite 3 · 1–2. Aile; Renkler | annem ↔ أمّي (-m ↔ ـي); kardeş = أخ/أخت; tek 'bu'; aile ← عائلة; renk isimden önce ve değişmez (kırmızı gül ↔ وردة حمراء); beyaz ← بياض | |
| | Ünite 4 · 1–2. Yiyecek; Lokanta | **fiil sonda** (Ekmek istiyorum ↔ أريد خبزًا), -an yok; olumsuzluk fiilin içinde (iste-me-yorum ↔ لا أريد); Acıktım; on bir…yirmi düzenli; lütfen ← لطفًا, hesap ← حساب; iki çay (tekil) | |
| | Ünite 5 · 1–2. Günler; Saat | cuma ← الجمعة, cumartesi = cuma-ertesi; çarşamba/perşembe 'dördüncü/beşinci' (الأربعاء/الخميس gibi); Bugün pazartesi (fiilsiz, Arapça isim cümlesi gibi); **Saat üç — sıra sayısı değil** (الثالثة'nın tersine); buçuk | |
| | **A1** · Ünite 1 · 1. يومي | -(i)yor: Arapçada kişi başta (أَقرأ) ↔ Türkçede sonda (okuyor-um); Türkçede cinsiyet yok (okuyor = يقرأ/تقرأ); ünlü uyumu; -m- olumsuz | |
| | **A1** · Ünite 2 · 1. أمس | -di/-ti; ذهبْ-تُ ↔ git-ti-m (iki dilde de kişi sonda); cinsiyet yok (gitti = ذهب/ذهبت); olumsuz -me- | |
| | A1 · المستقبل والأمر والسؤال | gideceğim (لاحقة بدل سـ/سوف); Gel! (لا تمييز بين المذكر والمؤنث); mi بعد الكلمة | |
| | A1–B2 hikâyeler (`*.lida.s0001`–`s0030`) | LIDA Stories: 30 hikâye, sayfa sayfa metin + karşılığı + anadili konuşuru kaydı; dinleme, okuma, eşleştirme, cümle kurma | taslak (needs_native_review) |
| | A1–B1 resimli hikâyeler (`*.sbc.s<no>`) | Storybooks Canada (African Storybook): 40 hikâye, sayfa sayfa metin + karşılığı; Arapça hedefte gönüllü anadili kaydı, diğerlerinde yapay ses (Soranîde ses yok) | taslak (needs_native_review) |
| | A2 dilbilgisi (2 ders) | yapabilmek, gerekmek, karşılaştırma (-ebil/-eme/-meli, daha/en); öğrencinin dilindeki karşılıklarla | taslak (needs_native_review) |
| | A2 dilbilgisi 2 · Geçmişte süren olaylar (2 ders) | -(I)yor + -du: okuyordum (= كُنْتُ أَقْرَأُ, tek kelime); geldiğimde, okurken | taslak (needs_native_review) |
| | A1 ünite 3 · Şehirde (2 ders) | yol sorma ve alışveriş — en-tr kursundan uyarlama | taslak (needs_native_review) |
| | A1 ünite 4 · Sağlık (2 ders) | Başım ağrıyor (-ım = ياء المتكلم); Hastayım; Doktora gitmem lazım (lazım ← لازم); eczane ← أجزاء; Geçmiş olsun! | taslak (needs_native_review) |
| | A1 ünite 5 · Hava ve mevsimler (2 ders) | Hava nasıl? (hava ← هَوَاء), Kar yağıyor; kışın (= فِي الشِّتَاءِ) | taslak (needs_native_review) |
| | A1 ünite 6 · Meslekler ve iş (2 ders) | Ne iş yapıyorsun?, Öğretmenim (öğretmen ↔ مُعَلِّم); okulda (-DA = فِي) | taslak (needs_native_review) |
| | A1 ünite 7 · Ulaşım (2 ders) | İşe neyle gidiyorsun?, otobüsle (-(y)lA = بِـ); Ankara'ya bir bilet (-(y)A = إِلَى) | taslak (needs_native_review) |
| | A1 ünite 8 · Boş zaman (2 ders) | Ne yapmayı seversin?, Müziği / okumayı severim (-(y)I); hafta sonu, her zaman / bazen / hiç + olumsuz fiil (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 9 · Evde (2 ders) | Annen nerede? Mutfakta (-DA); Bulaşıkları kim yıkar?, evi (-(y)I) (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 10 · Giysiler (2 ders) | Ne giyiyorsun? Kırmızı bir gömlek (renk + bir); Montunu giy!, çıkar! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 11 · Aylar ve kutlamalar (2 ders) | Doğum günün ne zaman? 5 Mart'ta, martta; Doğum günün kutlu olsun! / İyi ki doğdun!, Partime gelir misin? (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 12 · Tatil (2 ders) | Tatilde nereye gittin? gittim (-DI); Nasıldı? Çok güzeldi!, yüzdük (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 1 · Ev kiralamak (2 ders) | Kiralık ev arıyorum, iki yatak odası var; ötekinden daha büyük ama daha pahalı (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 2 · İş görüşmesi (2 ders) | Üç yıldır aşçıyım, Burada çalışmak istiyorum; sekizden beşe kadar, Maaş ne kadar? (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 3 · Kayıp eşya (2 ders) | Çantamı kaybettim, eve giderken; küçük, siyah bir çanta, içinde … vardı, Bulursanız lütfen beni arayın (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 4 · Randevu almak (2 ders) | Randevu almak istiyorum, uygun mu?, olur / olsun; gelemem, pazartesiye alabilir miyiz?, geç kalacağım (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 5 · Bankada (2 ders) | Banka hesabı açmak istiyorum, Hangi belgeler gerekiyor?; doldurun, yazın, imzalayın (-(y)In) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 6 · Doktorda (2 ders) | Üç gündür başım ağrıyor, -den beri; dinlenmelisiniz (-meli), günde iki kez, bol su için (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 7 · Postanede (2 ders) | Bu paketi Erbil'e göndermek istiyorum, Ne kadar tutar?, varır; Paketim gelmedi, iki hafta önce (uyarlama) | taslak (needs_native_review) |
| | B1 dilbilgisi · b1.g1 koşul cümleleri (gerçek / gerçek dışı), b1.g2 ilgi cümleleri (özne / nesne-yer), b1.g3 dolaylı anlatım (bildirme / soru-rica) (6 ders) | yan oturumda yazıldı, A2 üretici + fdrv uyarlama | taslak (needs_native_review) |
| | B1 ünite 1 · İş yerinde (2 ders) | Toplantıya geç kaldım çünkü …, bitirmem gerekiyor; resmî e-posta: Sayın … Bey, … hakkında yazıyorum, Ekte …, Saygılarımla (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 2 · Olaylar ve haberler (2 ders) | eve dönerken …, bir kaza gördüm, neyse ki kimse yaralanmadı; haberlerde … yağacağını söylediler, kapalı olabilir, bu yüzden (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 3 · Seyahat (2 ders) | … gitmeyi düşünüyoruz, trenden daha ucuz ama daha yavaş, kalacağız; gönderebilir misiniz?, olmazsa (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 4 · Fikirler (2 ders) | bence, öyle düşünmüyorum, belki haklısın ama …; ne yapalım?, … gitsek nasıl olur?, önce … bakalım (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 5 · Duygular (2 ders) | üzgünüm çünkü …, -I özleyeceğim, konuşacağız; sınavı geçtim, ne güzel, sevindim, tebrikler, hak ettin (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 6 · Ev arama ve ev sahibi (2 ders) | … arıyorum, olmamalı, -sa daha iyi olur; ne zaman görebilirim?, depozito ne kadar?, kiraya dahil mi? (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 7 · Resmî işler (2 ders) | … göndermek istiyorum, ne kadar sürer?, yaklaşık; … kaybettim, ne yapmam gerekiyor?, önce … gitmeniz gerekiyor (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 8 · Şikâyet ve iade (2 ders) | bana küçük geldi, değiştirebilir miyim?, fişiniz var mı?; yemeğim soğuk, getirebilir misiniz?, özür dileriz (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 9 · Sağlıklı yaşam (2 ders) | günde kaç kez almalıyım?, yemekten sonra, uyku yapabilir; daha sağlıklı yaşamak, yürümeye başladım, azaltmam gerekiyor (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 10 · Teknoloji sorunları (2 ders) | ekranı kırıldı, tamiri kaça olur?, yarına kadar hazır; bağlantım yavaş, kapatıp açtınız mı?, hiçbir şey değişmedi (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 11 · Çevre (2 ders) | ayrı bir kutuya, daha az çöp, herkes dikkat etmeli; sıcak ve kurak geçti, göldeki su azaldı, daha az su (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 12 · Gelecek ve hayaller (2 ders) | beş yıl sonra kendi işimi kurmak istiyorum, para biriktiriyorum, umarım başarırım; piyangoyu kazansaydın, alırdım, gezerdim (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 13 · Deneyimler (2 ders) | hiç yurt dışında yaşadın mı, üç yıl Almanya'da yaşadım, çok şey öğrendim; hayatımın en güzel günü, bütün akrabalarım, hiç unutmayacağım (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 14 · Gelenekler ve anılar (2 ders) | bayramda bütün aile bir araya gelir, büyükleri ziyaret ederiz, yeni kıyafetler; çocukken köye giderdik, dedem masallar anlatırdı, o günleri özlüyorum (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 15 · Eğitim (2 ders) | üniversitede mühendislik okuyorum, zor ama ilginç, sınavlarım başlıyor; dil kursu, haftada iki kez, öğretmenimiz sabırlı (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 16 · Spor ve boş zaman (2 ders) | boş zamanlarımda futbol oynarım, pazar günleri maç, takımımız kazandı; resim yapmaya başladım, bu hobi beni rahatlatıyor, ne yaparsın (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 17 · Medya ve internet (2 ders) | haberleri internetten okurum, her haber doğru değil, kaynağını kontrol etmek gerekir; günde üç saat, azaltmalıyım, telefonu kapatmayı deniyorum (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 18 · Rica ve kibarlık (2 ders) | yardım edebilir misin, mektubu çevirmem gerekiyor, sana borçluyum; bu akşam bize gelir misin, çok isterdim ama maalesef, başka bir gün (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 19 · İş arama (2 ders) | bu ilanı gördüm, deneyimli bir muhasebeci, özgeçmişimi gönderdim; takım çalışması, sakin kalırım, kendimi geliştirmek (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 20 · Komşular (2 ders) | yan daireye yeni bir aile taşındı, kek götürdüm, sıcakkanlı; üst kattaki komşu, kibarca konuştum, artık daha sessiz (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 21 · Yemek pişirmek (2 ders) | soğanları doğra, on dakika pişir, tuz ve biber koy; yemeği yaktım, unutmuşum, neyse ki (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 22 · Evcil hayvanlar (2 ders) | barınaktan köpek sahiplendik, parka götürüyorum, onunla oynamayı seviyor; iki gündür yemiyor, veteriner ilaç verdi, daha iyi görünüyor (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 23 · Şehirde ulaşım (2 ders) | işe metroyla gidiyorum, metro kalabalık oluyor, otobüse binmek daha hızlı; trafikte kaldım, kaza olmuş, toplantıya geç kaldım (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 24 · Arkadaşlık (2 ders) | eski bir arkadaşıma rastladım, birbirimizi görmemiştik, numaralarımızı paylaştık; tartıştık, hiç konuşmadık, özür diledim ve barıştık (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 25 · Kutlamalar (2 ders) | kuzenim evleniyor, düğününe davet etti, ne hediye alacağımı bilmiyorum; sürpriz parti, bütün akrabalar, şaşırdı ve ağladı (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 26 · Doğada (2 ders) | göl kenarında kamp, çadırı kurmak, ateşin başında şarkı; yürürken yolumuzu kaybettik, haritaya bakamadık, köylü yolu gösterdi (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 27 · Müzik ve hobiler (2 ders) | altı aydır gitar öğreniyorum, her gün pratik yapıyorum, parmaklarım acıyordu; sevdiğim şarkıcının konseri, biletler tükenmişti, o kadar kalabalıktı ki … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 28 · Para ve tasarruf (2 ders) | yaz tatili için para biriktiriyorum, maaşımın onda birini kenara koyuyorum, daha az dışarıda yiyorum; borç verdim, söz vermişti, hâlâ geri vermedi (uyarlama) | taslak (needs_native_review) |
| Farsça → Türkçe | Ünite 1 · 1. Sekiz ünlü ve tanıdık harfler | Farsçada kısa ünlüler yazılmaz, Türkçede hepsi yazılır; a kısa (â değil); **p ç j g Farsçada da var**; çay, pencere, peynir | |
| | Ünite 1 · 2. Diğer harfler ve ünlü uyumu | bir ses bir harf (s = س ث ص, z = ز ذ ض ظ, h = ه ح); oda ↔ اتاق (Türkçeden Farsçaya); -lar/-ler | **29/29** |
| | Ünite 2 · 1. Selamlaşma | iyi-yim ↔ خوب-م; hoş geldin ↔ خوش آمدی (hoş = خوش); Hoş bulduk; Hoşça kal / Güle güle | |
| | Ünite 2 · 2. Sayılar 1–10 | Farsçayla akraba değil; sayıdan sonra tekil (Farsçadaki gibi); düşeş, şeşbeş | |
| | Ünite 2 · 3. Tanışma | ad-ım ↔ اسم-م; öğrenci-yim ↔ دانشجو-ام; fiil sonda; **memnun ≠ ممنون** | |
| | Ünite 3 · 1–2. Aile; Renkler | annem ↔ مادرم (aynı -m); kardeş = برادر/خواهر; renk önce, izafe yok (kırmızı gül ↔ گلِ قرمز); siyah = سیاه | |
| | Ünite 4 · 1–2. Yiyecek; Lokanta | Ekmek istiyorum = نان می‌خواهم (aynı sıra); mi- önek ↔ -iyor- sonek; iste-me-yorum ↔ نمی‌خواهم; 11–19 iki kelime (یازده tek); lütfen = لطفاً, hesap = حساب | |
| | Ünite 5 · 1–2. Günler; Saat | çarşamba = چهارشنبه, perşembe = پنجشنبه, cuma = جمعه; Türk haftası pazartesi başlar (İran'da شنبه); Saat kaç? = ساعت چند است؟; Saat üç buçuk = ساعت سه و نیم (aynı sıra) | |
| | **A1** · Ünite 1 · 1. یک روز من | می-خوان-م ↔ oku-yor-um (می önde, -yor arkada; kişi ekleri ikisinde de sonda); olumsuz نـ önde ↔ -m- ortada | |
| | **A1** · Ünite 2 · 1. دیروز | -di/-ti; رفت-م ↔ git-ti-m, رفت ↔ gitti (3. tekil eksiz iki dilde de); olumsuz: Farsça önek نـ ↔ Türkçe ortada -me- | |
| | A1 · آینده، امر، پرسش | gideceğim (پسوند به جای خواهم)؛ Gel!/Gelin!؛ mi بعد از کلمه | |
| | A1–B2 hikâyeler (`*.lida.s0001`–`s0030`) | LIDA Stories: 30 hikâye, sayfa sayfa metin + karşılığı + anadili konuşuru kaydı; dinleme, okuma, eşleştirme, cümle kurma | taslak (needs_native_review) |
| | A1–B1 resimli hikâyeler (`*.sbc.s<no>`) | Storybooks Canada (African Storybook): 40 hikâye, sayfa sayfa metin + karşılığı; Arapça hedefte gönüllü anadili kaydı, diğerlerinde yapay ses (Soranîde ses yok) | taslak (needs_native_review) |
| | A2 dilbilgisi (2 ders) | yapabilmek, gerekmek, karşılaştırma (-ebil/-eme/-meli, daha/en); öğrencinin dilindeki karşılıklarla | taslak (needs_native_review) |
| | A2 dilbilgisi 2 · Geçmişte süren olaylar (2 ders) | -(I)yor + -du: okuyordum (= می‌خواندم); geldiğimde, okurken | taslak (needs_native_review) |
| | A1 ünite 3 · Şehirde (2 ders) | yol sorma ve alışveriş — en-tr kursundan uyarlama | taslak (needs_native_review) |
| | A1 ünite 4 · Sağlık (2 ders) | Başım ağrıyor (-ım = ـَم); Hastayım (hasta ← خسته); ateş ← آتش; Doktora gitmem lazım; eczane; Geçmiş olsun! | taslak (needs_native_review) |
| | A1 ünite 5 · Hava ve mevsimler (2 ders) | Hava nasıl? (hava = هوا), Kar yağıyor; bahar = بهار; kışın (= در زمستان) | taslak (needs_native_review) |
| | A1 ünite 6 · Meslekler ve iş (2 ders) | Ne iş yapıyorsun?, Öğretmenim (-im = ـم); işçi = کارگر; okulda (-DA = در) | taslak (needs_native_review) |
| | A1 ünite 7 · Ulaşım (2 ders) | İşe neyle gidiyorsun?, otobüsle (-(y)lA = با); Ankara'ya bir bilet (-(y)A = به) | taslak (needs_native_review) |
| | A1 ünite 8 · Boş zaman (2 ders) | Ne yapmayı seversin?, Müziği / okumayı severim (-(y)I); hafta sonu, her zaman / bazen / hiç + olumsuz fiil (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 9 · Evde (2 ders) | Annen nerede? Mutfakta (-DA); Bulaşıkları kim yıkar?, evi (-(y)I) (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 10 · Giysiler (2 ders) | Ne giyiyorsun? Kırmızı bir gömlek (renk + bir); Montunu giy!, çıkar! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 11 · Aylar ve kutlamalar (2 ders) | Doğum günün ne zaman? 5 Mart'ta, martta; Doğum günün kutlu olsun! / İyi ki doğdun!, Partime gelir misin? (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 12 · Tatil (2 ders) | Tatilde nereye gittin? gittim (-DI); Nasıldı? Çok güzeldi!, yüzdük (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 1 · Ev kiralamak (2 ders) | Kiralık ev arıyorum, iki yatak odası var; ötekinden daha büyük ama daha pahalı (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 2 · İş görüşmesi (2 ders) | Üç yıldır aşçıyım, Burada çalışmak istiyorum; sekizden beşe kadar, Maaş ne kadar? (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 3 · Kayıp eşya (2 ders) | Çantamı kaybettim, eve giderken; küçük, siyah bir çanta, içinde … vardı, Bulursanız lütfen beni arayın (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 4 · Randevu almak (2 ders) | Randevu almak istiyorum, uygun mu?, olur / olsun; gelemem, pazartesiye alabilir miyiz?, geç kalacağım (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 5 · Bankada (2 ders) | Banka hesabı açmak istiyorum, Hangi belgeler gerekiyor?; doldurun, yazın, imzalayın (-(y)In) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 6 · Doktorda (2 ders) | Üç gündür başım ağrıyor, -den beri; dinlenmelisiniz (-meli), günde iki kez, bol su için (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 7 · Postanede (2 ders) | Bu paketi Erbil'e göndermek istiyorum, Ne kadar tutar?, varır; Paketim gelmedi, iki hafta önce (uyarlama) | taslak (needs_native_review) |
| | B1 dilbilgisi · b1.g1 koşul cümleleri (gerçek / gerçek dışı), b1.g2 ilgi cümleleri (özne / nesne-yer), b1.g3 dolaylı anlatım (bildirme / soru-rica) (6 ders) | yan oturumda yazıldı, A2 üretici + fdrv uyarlama | taslak (needs_native_review) |
| | B1 ünite 1 · İş yerinde (2 ders) | Toplantıya geç kaldım çünkü …, bitirmem gerekiyor; resmî e-posta: Sayın … Bey, … hakkında yazıyorum, Ekte …, Saygılarımla (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 2 · Olaylar ve haberler (2 ders) | eve dönerken …, bir kaza gördüm, neyse ki kimse yaralanmadı; haberlerde … yağacağını söylediler, kapalı olabilir, bu yüzden (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 3 · Seyahat (2 ders) | … gitmeyi düşünüyoruz, trenden daha ucuz ama daha yavaş, kalacağız; gönderebilir misiniz?, olmazsa (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 4 · Fikirler (2 ders) | bence, öyle düşünmüyorum, belki haklısın ama …; ne yapalım?, … gitsek nasıl olur?, önce … bakalım (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 5 · Duygular (2 ders) | üzgünüm çünkü …, -I özleyeceğim, konuşacağız; sınavı geçtim, ne güzel, sevindim, tebrikler, hak ettin (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 6 · Ev arama ve ev sahibi (2 ders) | … arıyorum, olmamalı, -sa daha iyi olur; ne zaman görebilirim?, depozito ne kadar?, kiraya dahil mi? (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 7 · Resmî işler (2 ders) | … göndermek istiyorum, ne kadar sürer?, yaklaşık; … kaybettim, ne yapmam gerekiyor?, önce … gitmeniz gerekiyor (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 8 · Şikâyet ve iade (2 ders) | bana küçük geldi, değiştirebilir miyim?, fişiniz var mı?; yemeğim soğuk, getirebilir misiniz?, özür dileriz (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 9 · Sağlıklı yaşam (2 ders) | günde kaç kez almalıyım?, yemekten sonra, uyku yapabilir; daha sağlıklı yaşamak, yürümeye başladım, azaltmam gerekiyor (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 10 · Teknoloji sorunları (2 ders) | ekranı kırıldı, tamiri kaça olur?, yarına kadar hazır; bağlantım yavaş, kapatıp açtınız mı?, hiçbir şey değişmedi (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 11 · Çevre (2 ders) | ayrı bir kutuya, daha az çöp, herkes dikkat etmeli; sıcak ve kurak geçti, göldeki su azaldı, daha az su (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 12 · Gelecek ve hayaller (2 ders) | beş yıl sonra kendi işimi kurmak istiyorum, para biriktiriyorum, umarım başarırım; piyangoyu kazansaydın, alırdım, gezerdim (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 13 · Deneyimler (2 ders) | hiç yurt dışında yaşadın mı, üç yıl Almanya'da yaşadım, çok şey öğrendim; hayatımın en güzel günü, bütün akrabalarım, hiç unutmayacağım (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 14 · Gelenekler ve anılar (2 ders) | bayramda bütün aile bir araya gelir, büyükleri ziyaret ederiz, yeni kıyafetler; çocukken köye giderdik, dedem masallar anlatırdı, o günleri özlüyorum (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 15 · Eğitim (2 ders) | üniversitede mühendislik okuyorum, zor ama ilginç, sınavlarım başlıyor; dil kursu, haftada iki kez, öğretmenimiz sabırlı (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 16 · Spor ve boş zaman (2 ders) | boş zamanlarımda futbol oynarım, pazar günleri maç, takımımız kazandı; resim yapmaya başladım, bu hobi beni rahatlatıyor, ne yaparsın (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 17 · Medya ve internet (2 ders) | haberleri internetten okurum, her haber doğru değil, kaynağını kontrol etmek gerekir; günde üç saat, azaltmalıyım, telefonu kapatmayı deniyorum (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 18 · Rica ve kibarlık (2 ders) | yardım edebilir misin, mektubu çevirmem gerekiyor, sana borçluyum; bu akşam bize gelir misin, çok isterdim ama maalesef, başka bir gün (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 19 · İş arama (2 ders) | bu ilanı gördüm, deneyimli bir muhasebeci, özgeçmişimi gönderdim; takım çalışması, sakin kalırım, kendimi geliştirmek (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 20 · Komşular (2 ders) | yan daireye yeni bir aile taşındı, kek götürdüm, sıcakkanlı; üst kattaki komşu, kibarca konuştum, artık daha sessiz (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 21 · Yemek pişirmek (2 ders) | soğanları doğra, on dakika pişir, tuz ve biber koy; yemeği yaktım, unutmuşum, neyse ki (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 22 · Evcil hayvanlar (2 ders) | barınaktan köpek sahiplendik, parka götürüyorum, onunla oynamayı seviyor; iki gündür yemiyor, veteriner ilaç verdi, daha iyi görünüyor (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 23 · Şehirde ulaşım (2 ders) | işe metroyla gidiyorum, metro kalabalık oluyor, otobüse binmek daha hızlı; trafikte kaldım, kaza olmuş, toplantıya geç kaldım (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 24 · Arkadaşlık (2 ders) | eski bir arkadaşıma rastladım, birbirimizi görmemiştik, numaralarımızı paylaştık; tartıştık, hiç konuşmadık, özür diledim ve barıştık (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 25 · Kutlamalar (2 ders) | kuzenim evleniyor, düğününe davet etti, ne hediye alacağımı bilmiyorum; sürpriz parti, bütün akrabalar, şaşırdı ve ağladı (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 26 · Doğada (2 ders) | göl kenarında kamp, çadırı kurmak, ateşin başında şarkı; yürürken yolumuzu kaybettik, haritaya bakamadık, köylü yolu gösterdi (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 27 · Müzik ve hobiler (2 ders) | altı aydır gitar öğreniyorum, her gün pratik yapıyorum, parmaklarım acıyordu; sevdiğim şarkıcının konseri, biletler tükenmişti, o kadar kalabalıktı ki … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 28 · Para ve tasarruf (2 ders) | yaz tatili için para biriktiriyorum, maaşımın onda birini kenara koyuyorum, daha az dışarıda yiyorum; borç verdim, söz vermişti, hâlâ geri vermedi (uyarlama) | taslak (needs_native_review) |
| Kurmancî → Soranî | Ünite 1 · 1. Yekem tîp | sağdan sola, bitişmeyen harfler; tüm ünlüler yazılır (kısa i hariç); **Kurmancî v ↔ Soranî w** (şev ↔ شەو, av ↔ ئاو); ڕ | |
| | Ünite 1 · 2. Tîpên mayî | **l ↔ ڵ** (mal ↔ ماڵ, gul ↔ گوڵ, qelem ↔ قەڵەم); ح ع غ خ ق; sahte eş زۆر (pir) | **33/33** |
| | Ünite 2 · 1–2. Silav; Hejmar | سڵاو ↔ silav (l → ڵ); باشم = ez baş im (zamir ek olur); بەخێربێیت, خوات لەگەڵ; 1–10 neredeyse aynı (heft ↔ حەوت, neh ↔ نۆ, deh ↔ دە); سێ ≠ سێو | |
| | Ünite 2 · 3 / 3 · 1. Nasîn; Malbat | navê min ↔ ناوم (izafe + zamir ↔ ek); من خوێندکارم; **Soranîde cinsiyet yok** (bavê/diya ↔ باوکم/دایکم); ئەمە دایکمە | |
| | Ünite 3 · 2 / 4 · 1. Reng; Xwarin | kesk ↔ سەوز; Soranî izafe hep ـی (sêva sor / xaniyê spî ↔ سێوی سوور / خانووی سپی); **Ez nan dixwazim ↔ نانم دەوێت** (ek nesneye gelir) | |
| | Ünite 4 · 2 / 5 · 1. Lokanta; Roj | yazdeh ↔ یازدە (-deh/-de); ji kerema xwe ↔ تکایە; Bi çiqasî ye? ↔ بە چەندە؟; günler aynı kalıp (duşem ↔ دووشەممە), în ↔ هەینی | |
| | Ünite 5 · 2. کاتژمێر چەندە؟ | Saet çend e? ↔ کاتژمێر چەندە؟ (aynı sıra); û nîv ↔ و نیو; sibeh/nîvro/êvar ↔ بەیانی/نیوەڕۆ/ئێوارە | |
| | **A1** · Ünite 1 · 1. Rojeke min | di- ↔ دە, na- ↔ نا (aynı yapı); ew -e ↔ -ێت/-ات; têm ↔ دێم, dixwim ↔ دەخۆم, dixebitim ↔ کار دەکەم | |
| | **A1** · Ünite 2 · 1. Duh | Ez çûm ↔ چووم (neredeyse aynı); **Min nan xwar ↔ نانم خوارد** (ayrı zamir ↔ nesnede ek); ne- ↔ نە- | |
| | A1 Rêziman · Dema bê, ferman, pirs | soranî nîşana dema bê tune (vs Ez ê biçim); بـ + kok, مە- (vs ne-); کێ، کەی… | |
| | A1–B2 hikâyeler (`*.lida.s0001`–`s0030`) | LIDA Stories: 30 hikâye, sayfa sayfa metin + karşılığı + anadili konuşuru kaydı; dinleme, okuma, eşleştirme, cümle kurma | taslak (needs_native_review) |
| | A2 dilbilgisi (2 ders) | yapabilmek, gerekmek, karşılaştırma — Kurmancî açıklamalı uyarlama | taslak (needs_native_review) |
| | A2 dilbilgisi 2 · Geçmişte süren olaylar (2 ders) | دە + geçmiş kök: دەچووم، کتێبم دەخوێندەوە; کاتێک (uyarlama) | taslak (needs_native_review) |
| | A0 · Latin harflerle Soranî (1 ders) | ř ł ḧ ẍ ʿ · ê î û · و = w/u, ی = y/î · yazılmayan kısa i (کردن = kirdin) | taslak (needs_native_review) |
| | A1 ünite 3 · Şehirde (2 ders) | yol sorma ve alışveriş — tr-ckb kursundan uyarlama | taslak (needs_native_review) |
| | A1 ünite 4 · Sağlık (2 ders) | سەرم دێشێت؛ نەخۆشم؛ دەبێت بچم بۆ لای دکتۆر؛ دەرمانخانە؛ خوا شیفات بدات | taslak (needs_native_review) |
| | A1 ünite 5 · Hava ve mevsimler (2 ders) | هەوا چۆنە؟، بەفر دەبارێت؛ بەهار، هاوین، پاییز، زستان؛ لە زستاندا (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 6 · Meslekler ve iş (2 ders) | کارت چییە؟، من مامۆستام; لە کوێ کار دەکەیت؟، لە قوتابخانە (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 7 · Ulaşım (2 ders) | بە چی دەچیت؟، بە پاس، بە پێ; وێستگەی پاس لە کوێیە؟، بلیتێک بۆ هەولێر (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 8 · Boş zaman (2 ders) | حەزت لە چییە؟، حەزم لە مۆسیقایە؛ کۆتایی هەفتە، هەمیشە / هەندێک جار / هەرگیز (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 9 · Evde (2 ders) | دایکت لە کوێیە؟ لە چێشتخانەیە؛ کێ قاپەکان دەشوات؟ (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 10 · Giysiler (2 ders) | چی لەبەر دەکەیت؟ کراسێکی سوور؛ پاڵتۆکەت لەبەر بکە! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 11 · Aylar ve kutlamalar (2 ders) | ڕۆژی لەدایکبوونت کەیە؟ ٥ی ئازار؛ پیرۆز بێت! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 12 · Tatil (2 ders) | چوویت بۆ کوێ؟ چووم؛ چۆن بوو؟ مەلەمان کرد (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 1 · Ev kiralamak (2 ders) | بەدوای خانوویەکدا دەگەڕێم؛ لەوی تر گەورەترە، بەڵام گرانترە (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 2 · İş görüşmesi (2 ders) | سێ ساڵە چێشتلێنەرم، دەمەوێت لێرە کار بکەم؛ لە هەشتەوە تا پێنج، مووچە چەندە؟، دەست پێ کردن (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 3 · Kayıp eşya (2 ders) | جانتاکەم ون کرد، کاتێک دەچوومەوە؛ جانتاکە ڕەشە و بچووکە، تێیدا بوون، ئەگەر بیدۆزنەوە … (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 4 · Randevu almak (2 ders) | دەمەوێت مەوعیدێک وەربگرم، گونجاوە؟، با … بێت؛ ناتوانم بێم، بگوازینەوە بۆ …؟، دوا دەکەوم (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 5 · Bankada (2 ders) | دەمەوێت هەژمارێکی بانکی بکەمەوە، چ بەڵگەنامەیەکم پێویستە؟؛ پڕ بکەنەوە، بنووسن، واژۆ بکەن (ـن) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 6 · Doktorda (2 ders) | سێ ڕۆژە سەرم دێشێت، تام هەیە، لە کەیەوە؟؛ دەبێت پشوو بدەن، ڕۆژی دوو جار، ئاوی زۆر بخۆنەوە (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 7 · Postanede (2 ders) | دەمەوێت ئەم پاکێتە بنێرم، نرخەکەی چەندە؟، دەگات؛ پاکێتەکەم نەگەیشت، … لەمەوبەر ناردم (uyarlama) | taslak (needs_native_review) |
| | B1 dilbilgisi · b1.g1 koşul cümleleri (gerçek / gerçek dışı), b1.g2 ilgi cümleleri (özne / nesne-yer), b1.g3 dolaylı anlatım (bildirme / soru-rica) (6 ders) | yan oturumda yazıldı, A2 üretici + fdrv uyarlama | taslak (needs_native_review) |
| | B1 ünite 1 · İş yerinde (2 ders) | درەنگ گەیشتمە کۆبوونەوەکە، چونکە …، دەبێت … تا سبەینێ تەواو بکەم؛ نامەی فەرمی: بەڕێز …، بۆتان دەنووسم، لەگەڵ ڕێزدا (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 2 · Olaylar ve haberler (2 ders) | کاتێک دەگەڕامەوە …، ڕووداوێکم بینی، کەس بریندار نەبوو؛ لە هەواڵەکاندا گوتیان …، لەوانەیە … بن، بۆیە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 3 · Seyahat (2 ders) | بیر لەوە دەکەینەوە بچین …، لە شەمەندەفەر هەرزانترە، دەمێنینەوە؛ دەتوانن … بنێرن؟، ئەگەر نەبێت (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 4 · Fikirler (2 ders) | بە بڕوای من، من وا بیر ناکەمەوە، لەوانەیە ڕاست بکەیت؛ چی بکەین؟، بچین بۆ …، چی دەڵێیت؟، با سەرەتا … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 5 · Duygular (2 ders) | خەمبارم، چونکە …، بیری … دەکەم، قسە دەکەین؛ دەرچووم، چەند خۆشە، دڵخۆش بووم، پیرۆزە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 6 · Ev arama ve ev sahibi (2 ders) | بەدوای شوقەیەکدا دەگەڕێم، نابێت … بێت، ئەگەر … بێت باشترە؛ کەی دەتوانم … ببینم؟، بارمتەکە چەندە؟، ئایا … لەناو کرێکەدایە؟ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 7 · Resmî işler (2 ders) | دەمەوێت … بنێرم، چەند دەخایەنێت؟، نزیکەی …؛ …م ون کرد، دەبێت چی بکەم؟، سەرەتا دەبێت بچن … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 8 · Şikâyet ve iade (2 ders) | بۆم بچووکن، دەتوانم بیانگۆڕم؟، پسوولەکەتان پێیە؟؛ خواردنەکەم ساردە، دەتوانن یەکێکی تر بهێنن؟، ببورن (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 9 · Sağlıklı yaşam (2 ders) | ڕۆژی چەند جار بخۆم؟، دوای نان خواردن، خەوت بهێنێت؛ تەندروستتر بژیم، دەستم کرد بە …، کەم بکەمەوە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 10 · Teknoloji sorunları (2 ders) | شاشەی مۆبایلەکەم شکا، بە چەندە؟، تا سبەینێ ئامادە دەبێت؛ پەیوەندیی ئینتەرنێت هێواشە، کوژاندەوە و هەڵتان کردەوە؟، هیچ شتێک نەگۆڕا (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 11 · Çevre (2 ders) | فڕێ دەدەینە ناو سندوقێکی جیاواز، زبڵ کەمتر دەبێت، هەموو کەس ئاگادار بێت؛ گەرم و وشک بوو، ئاوی دەریاچەکە کەمی کرد، ئاوی کەمتر (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 12 · Gelecek ve hayaller (2 ders) | دوای پێنج ساڵ دەمەوێت کاری خۆم دابمەزرێنم، پارە کۆ دەکەمەوە، هیوادارم …؛ ئەگەر لۆتۆت ببردایەتەوە، خانوویەکم دەکڕی، بە جیهاندا دەگەڕام (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 13 · Deneyimler (2 ders) | هیچ کاتێک لە دەرەوەی وڵات ژیاویت، سێ ساڵ لە ئەڵمانیا ژیام، زۆر شت فێر بووم؛ خۆشترین ڕۆژی ژیانم، هەموو خزمەکانم، هەرگیز لە بیر ناکەم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 14 · Gelenekler ve anılar (2 ders) | لە جەژندا هەموو خێزان کۆ دەبێتەوە، سەردانی گەورەکان، جلی نوێ؛ کاتێک منداڵ بووم دەچووینە گوند، باپیرم چیرۆکی دەگێڕایەوە، بیری ئەو ڕۆژانە دەکەم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 15 · Eğitim (2 ders) | لە زانکۆ ئەندازیاری دەخوێنم، وانەکانم قورسن بەڵام سەرنجڕاکێشن، تاقیکردنەوەکانم؛ خولی زمان، هەفتەی دوو جار، مامۆستاکەمان پشوودرێژە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 16 · Spor ve boş zaman (2 ders) | لە کاتی بەتاڵیمدا تۆپی پێ دەکەم، ڕۆژانی یەکشەممە یاری، تیمەکەمان بردییەوە؛ دەستم بە وێنەکێشان کرد، ئەم خولیایە ئارامم دەکاتەوە، چی دەکەیت (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 17 · Medya ve internet (2 ders) | هەواڵەکان لە ئینتەرنێت دەخوێنمەوە، هەموو هەواڵێک ڕاست نییە، سەرچاوەکەی بپشکنیت؛ سێ کاتژمێر، کەمی بکەمەوە، مۆبایلەکە بکوژێنمەوە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 18 · Rica ve kibarlık (2 ders) | دەتوانیت یارمەتیم بدەیت، ئەم نامەیە وەربگێڕم، قەرزاری تۆم؛ ئەمشەو دێیتە ماڵمان، بەڵام بەداخەوە کارم هەیە، ڕۆژێکی تر دەبێت (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 19 · İş arama (2 ders) | ئەم ئاگادارییەی کارم بینی، ژمێریارێکی بە ئەزموون، ژیاننامەکەم نارد؛ حەزم لە کاری بە کۆمەڵە، ئارام دەمێنمەوە، خۆم پەرە پێ بدەم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 20 · Komşular (2 ders) | خێزانێکی نوێ گواستیانەوە، کێکێکم بۆ بردن، گەرم و گوڕن؛ دراوسێی نهۆمی سەرەوە، بە ڕێزەوە قسەم کرد، ئێستا بێدەنگترە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 21 · Yemek pişirmek (2 ders) | سەرەتا پیازەکان ورد ورد بکە، دە خولەک لێی بنێ، خوێ و بیبەر تێ بکە؛ نانەکەم سووتاند، بیرم چووبوو، خۆشبەختانە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 22 · Evcil hayvanlar (2 ders) | سەگێکمان لە پەناگە بەخێو کرد، دەیبەمە پارکەکە، یاری لەگەڵدا بکەن؛ دوو ڕۆژە پشیلەکەم ناخوات، دەرمانی پێدا، باشتر دیارە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 23 · Şehirde ulaşım (2 ders) | بە مێترۆ دەچمە سەر کار، مێترۆ قەرەباڵغ دەبێت، سواربوونی پاس خێراترە؛ لە ترافیکدا مامەوە، ڕووداوێک ڕوویدابوو، درەنگ گەیشتمە کۆبوونەوەکە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 24 · Arkadaşlık (2 ders) | تووشی هاوڕێیەکی کۆنم بووم، یەکترمان نەبینیبوو، ژمارەمان دا بە یەکتر؛ دەمەقاڵێمان کرد، قسەمان نەکرد، داوای لێبوردنم کرد و ئاشت بووینەوە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 25 · Kutlamalar (2 ders) | ئامۆزاکەم هاوسەرگیری دەکات، بانگهێشتی کردین، نازانم چ دیارییەک بکڕم؛ ئاهەنگێکی سوپرایز، هەموو خزمەکان، سەری سوڕما و گریا (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 26 · Doğada (2 ders) | لە کەناری دەریاچەکە لە چادردا ماینەوە، هەڵدانی چادرەکە، لە دەوری ئاگرەکە گۆرانیمان گوت؛ ڕێگاکەمان ون کرد، نەخشە، گوندنشینێک ڕێگاکەی پیشان داین (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 27 · Müzik ve hobiler (2 ders) | شەش مانگە فێری ژەنینی گیتار دەبم، ڕۆژانە ڕاهێنان دەکەم، پەنجەکانم دەیانئێشا؛ کۆنسێرتی گۆرانیبێژ، بلیتەکان تەواو ببوون، ئەوەندە قەرەباڵغ بوو کە … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 28 · Para ve tasarruf (2 ders) | بۆ پشووی هاوین پارە پاشەکەوت دەکەم، یەک لە دەی مووچەکەم لا دەنێم، کەمتر لە دەرەوە نان دەخۆم؛ قەرزم دا، بەڵێنی دابوو، هێشتا نەداوەتەوە (uyarlama) | taslak (needs_native_review) |
| Soranî → Kurmancî | Ünite 1 · 1. Ünlüler ve farklı harfler | soldan sağa; kısa i dahil bütün ünlüler yazılır; ê = ێ, î = ی, û = وو; c ç ş j x q; **Soranî w ↔ Kurmancî v** (شەو ↔ şev) | |
| | Ünite 1 · 2. Kalan harfler | **Hawar'da ڵ ve ڕ ayrı yazılmaz** (mal ↔ ماڵ, roj ↔ ڕۆژ); ح/ع → h, غ → x; zarok ↔ منداڵ, pirtûk ↔ کتێب | **31/31** |
| | Ünite 2 · 1–2. Silav; Hejmar | Tu çawa yî? ↔ چۆنی؟; **Ez baş im ↔ باشم (Kurmancîde zamir ayrı kelime)**; Bi xêr hatî, Oxir be; çar ↔ چوار, neh ↔ نۆ, deh ↔ دە | |
| | Ünite 2 · 3 / 3 · 1. Tanışma; Aile | ناوم ↔ navê min (iki kelime); Ez xwendekar im; **izafe cinsiyete göre: bavê min (-ê) / xwişka min (-a)**, diya min düzensiz | |
| | Ünite 3 · 2 / 4 · 1. Reng; Xwarin | سەوز ↔ kesk; **gula sor (-a) / xaniyê spî (-ê)**; نانم دەوێت ↔ Ez nan dixwazim (zamir ayrı, fiil çekimli) | |
| | Ünite 4 · 2 / 5 · 1. Lokanta; ڕۆژ | یازدە ↔ yazdeh; تکایە ↔ ji kerema xwe; بە چەندە؟ ↔ Bi çiqasî ye?; هەینی ↔ în; ئەمڕۆ/سبەینێ/دوێنێ ↔ îro/sibê/duh | |
| | Ünite 5 · 2. Saet çend e? | کاتژمێر سێیە ↔ Saet sê ye; ünsüzden sonra e (Saet deh e), ünlüden sonra ye; و نیو ↔ û nîv | |
| | **A1** · Ünite 1 · 1. ڕۆژێکی من | دە ↔ di-, نا ↔ na-; -ێت ↔ -e (dixwîne), -ات ↔ -e (dixwe); دێم ↔ têm/têyî/tê; هەڵدەستم ↔ radibim | |
| | **A1** · Ünite 2 · 1. دوێنێ | چووم ↔ Ez çûm; نانم خوارد ↔ **Min nan xwar** (ek → ayrı zamir); **wî (eril) / wê (dişil)** ayrımı; نە ↔ ne- | |
| | A1 · داهاتوو، فەرمان، پرسیار | Ez ê biçim (سۆرانی: داهاتووی جیا نییە); Biçe!/Here!, Meke!/Neke!; kî, çi, kengî… | |
| | A1–B2 hikâyeler (`*.lida.s0001`–`s0030`) | LIDA Stories: 30 hikâye, sayfa sayfa metin + karşılığı + anadili konuşuru kaydı; dinleme, okuma, eşleştirme, cümle kurma | taslak (needs_native_review) |
| | A2 dilbilgisi (2 ders) | yapabilmek, gerekmek, karşılaştırma (karîn/divê, -tir/herî); öğrencinin dilindeki karşılıklarla | taslak (needs_native_review) |
| | A2 dilbilgisi 2 · Geçmişte süren olaylar (2 ders) | di- + koka borî: ez diçûm, Min pirtûk dixwend (ergatif); dema (ku) (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 3 · Şehirde (2 ders) | yol sorma ve alışveriş — tr-kmr kursundan uyarlama | taslak (needs_native_review) |
| | A1 ünite 4 · Sağlık (2 ders) | Serê min diêşe (ezafe); Ez nexweş im; Divê ez herim cem bijîşk; dermanxane; Derbas be! | taslak (needs_native_review) |
| | A1 ünite 5 · Hava ve mevsimler (2 ders) | Hewa çawa ye?, Berf dibare; bihar, havîn, payîz, zivistan; di zivistanê de (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 6 · Meslekler ve iş (2 ders) | Karê te çi ye?, Ez mamoste me / xwendekar im; Tu li ku dixebitî?, li dibistanê (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 7 · Ulaşım (2 ders) | Tu bi çi diçî?, bi otobûsê, bi peyatî; Rawestgeha otobûsê li ku ye?, Biletek bo Amedê (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 8 · Boş zaman (2 ders) | Tu ji çi hez dikî?, Ez ji muzîkê hez dikim; dawiya hefteyê, hergav / carinan / qet + olumsuz fiil (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 9 · Evde (2 ders) | Diya te li ku ye? li mitbaxê; Kî firaxan dişo? (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 10 · Giysiler (2 ders) | Tu çi li xwe dikî? kirasekî sor; Qapûtê xwe li xwe bike! (xwe) (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 11 · Aylar ve kutlamalar (2 ders) | Rojbûna te kengî ye? 5ê Adarê; Rojbûna te pîroz be! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 12 · Tatil (2 ders) | Tu çûyî ku derê? ez çûm; Çawa bû? me avjenî kir (ergatif) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 1 · Ev kiralamak (2 ders) | Ez li xaniyekî digerim; ji yê din mezintir, lê bihatir (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 2 · İş görüşmesi (2 ders) | Sê sal in ku ez aşpêj im, Ez dixwazim li vir bixebitim; ji saet heştan heta pêncan, Meaş çiqas e?, dest pê kirin (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 3 · Kayıp eşya (2 ders) | Min çenteyê xwe winda kir (ergatif), Dema ku ez diçûm malê; Çente reş û biçûk e, tê de bûn, Heke hûn bibînin … (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 4 · Randevu almak (2 ders) | Ez dixwazim randevûyekê bigirim, Sibê saet deh guncav e?, bila … be; Ez nikarim bêm, em dikarin bibin duşemê?, ez ê dereng bimînim (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 5 · Bankada (2 ders) | Ez dixwazim hesabekî bankê vekim, Çi belge pêwîst in?; vê formê tije bikin, binivîsin, îmze bikin (kibar emir -in) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 6 · Doktorda (2 ders) | Sê roj in ku serê min diêşe, ta min heye, ji kengê ve?; divê hûn bêhna xwe vedin, rojê du caran, gelek av vexwin (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 7 · Postanede (2 ders) | Ez dixwazim vê pakêtê bişînim, Bihayê wê çiqas e?, digihîje; Pakêta min nehat, Min … berê şand (ergatif) (uyarlama) | taslak (needs_native_review) |
| | B1 dilbilgisi · b1.g1 koşul cümleleri (gerçek / gerçek dışı), b1.g2 ilgi cümleleri (özne / nesne-yer), b1.g3 dolaylı anlatım (bildirme / soru-rica) (6 ders) | yan oturumda yazıldı, A2 üretici + fdrv uyarlama | taslak (needs_native_review) |
| | B1 ünite 1 · İş yerinde (2 ders) | Ez dereng mam civînê, ji ber ku …, Divê ez … heta sibê biqedînim; resmî e-name: Rêzdar birêz …, ji we re dinivîsim, di pêvekê de, bi rêz û silav (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 2 · Olaylar ve haberler (2 ders) | dema ku ez vedigeriyam …, min qezayek dît, bi kêfxweşî kes birîndar nebû; di nûçeyan de gotin ku …, dibe ku … bin, ji ber vê yekê (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 3 · Seyahat (2 ders) | em difikirin ku biçin …, ji trênê erzantir e, lê hêdîtir e, em ê … bimînin; Hûn dikarin … bişînin?, heke nebe (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 4 · Fikirler (2 ders) | bi ya min, ez wisa nafikirim, dibe ku tu rast bibêjî, lê …; em çi bikin?, em biçin …, tu çi dibêjî?, pêşî em … binêrin (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 5 · Duygular (2 ders) | ez xemgîn im, ji ber ku …, ez ê bêriya … bikim, em ê … biaxivin; min ezmûn derbas kir, çi xweş e, pîroz be, tu heqdar î (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 6 · Ev arama ve ev sahibi (2 ders) | ez li xaniyekî … digerim, divê … ne … be, heke … be, dê çêtir be; kengî dikarim … bibînim?, depozîto çiqas e?, ma … di nav kirêyê de ne? (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 7 · Resmî işler (2 ders) | ez dixwazim … bişînim, çiqas dem digire?, nêzîkî …; min … winda kir, divê ez çi bikim?, pêşî divê hûn biçin … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 8 · Şikâyet ve iade (2 ders) | ji min re biçûk in, ez dikarim … biguherînim?, fîşa we heye?; xwarina min sar e, hûn dikarin yeke din bînin?, em lêborînê dixwazin (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 9 · Sağlıklı yaşam (2 ders) | rojê çend caran bixwim?, piştî xwarinê, dibe ku xewê bîne; tenduristtir bijîm, min dest pê kir ku …, divê ez … kêm bikim (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 10 · Teknoloji sorunları (2 ders) | ekrana telefona min şikest, tamîr bi çiqasî ye?, heta sibê dê amade be; girêdana min a înternetê hêdî ye, vemirand û dîsa vêxist?, tiştek neguherî (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 11 · Çevre (2 ders) | em … diavêjin qutiyeke cuda, bi vî awayî zibil kêmtir dibe, divê her kes baldar be; germ û hişk derbas bû, ava golê kêm bû, kêmtir av (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 12 · Gelecek ve hayaller (2 ders) | piştî pênc salan ez dixwazim karê xwe vekim, pere berhev dikim, hêvîdar im ku …; heke te piyango qezenc bikira, min ê xaniyek bikiriya, ez ê li dinyayê bigeriyama (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 13 · Deneyimler (2 ders) | qet tu li derveyî welat jiyayî, sê salan li Almanyayê jiyam, gelek tiştan fêr bûm; roja herî xweş a jiyana min, hemû xizmên min, qet ji bîr nekim (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 14 · Gelenekler ve anılar (2 ders) | di cejnê de hemû malbat li hev dicive, serdana mezinan dikin, cilên nû li xwe dike; dema ez zarok bûm em diçûn gund, bapîrê min çîrok digotin, bêriya wan rojan dikim (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 15 · Eğitim (2 ders) | li zanîngehê endezyariyê dixwînim, dersên min zor in lê balkêş in, îmtîhan dest pê dikin; qursa zimên, hefteyê du caran, mamosteyê me bêhnfireh e (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 16 · Spor ve boş zaman (2 ders) | di dema xwe ya vala de futbolê dilîzim, rojên yekşemê maç, tîma me bi ser ket; min dest bi nîgarkêşiyê kir, ev hobî min rehet dike, tu çi dikî (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 17 · Medya ve internet (2 ders) | nûçeyan ji înternetê dixwînim, her nûçe ne rast e, divê mirov çavkaniyê kontrol bike; rojê sê saetan, divê ez kêm bikim, hewl didim telefonê vemirînim (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 18 · Rica ve kibarlık (2 ders) | tu dikarî alîkariya min bikî, divê ez vê nameyê wergerînim, ez deyndarê te me; tu dê îşev werî, min gelek dixwest lê mixabin, rojeke din dibe (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 19 · İş arama (2 ders) | min ev agahiya kar dît, li hesabdarekî bi tecrûbe digerin, min jînenîgariya xwe şand; ji xebata bi tîmê hez dikim, aram dimînim, xwe pêş bixim (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 20 · Komşular (2 ders) | malbateke nû bar kir mala kêleka me, min kekek ji wan re bir, mirovên pir dilgerm; cîranê qata jorîn şevê dereng muzîk, bi nezaket axivîm, niha bêdengtir e (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 21 · Yemek pişirmek (2 ders) | pêşî pîvazan hûr hûr bibire, deh deqeyan bipêje, xwê û bîber lê bike; min xwarin şewitand, min ji bîr kiribû, bextê me hebû (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 22 · Evcil hayvanlar (2 ders) | par me ji stargehekê kûçikek xwedî kir, ez wî dibim parkê, zarok hez dikin ku pê re bilîzin; du roj in pisîka min naxwe, derman da wê, baştir xuya dike (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 23 · Şehirde ulaşım (2 ders) | ez bi metroyê diçim kar, metro qelebalix dibe, siwarbûna otobusê zûtir e; saetekê di trafîkê de mam, qezayek çêbûbû, ji civînê dereng mam (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 24 · Arkadaşlık (2 ders) | rastî hevalekî xwe yê kevn hatim, ji dibistanê ve me hev nedîtibû, hejmarên xwe dan hev; li hev ketin, em qet neaxivîn, min lêborîn xwest û em li hev hatin (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 25 · Kutlamalar (2 ders) | dotmama min meha bê dizewice, wê em vexwendin dawetê, nizanim çi diyariyê bikirim; partiyeke surprîz amade kir, hemû xizm vexwendin, ecêbmayî ma û giriya (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 26 · Doğada (2 ders) | li ber golê kamp kir, vegirtina konê saetekê dom kir, li dora agir stran gotin; me rêya xwe winda kir, me nikaribû li nexşeyê binêrin, gundiyekî rê nîşanî me da (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 27 · Müzik ve hobiler (2 ders) | şeş meh in ez fêrî lêdana gîtarê dibim, her roj pratîk dikim, tiliyên min diêşiyan; konsera stranbêjê, bilêt qediyabûn, ewqas qelebalix bû ku … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 28 · Para ve tasarruf (2 ders) | ji bo betlaneyê pere berhev dikim, dehyeka meaşê datînim aliyekî, êdî kêmtir li derve dixwim; min deyn da hevalekî, wî soz dabû, hê jî venegerandiye (uyarlama) | taslak (needs_native_review) |

| Türkçe → İngilizce | Unit 1 · 1. Tanıdık harfler, farklı adlar | harf adı ≠ ses (A "ey", E "i"); b d f k l m n p s t z; a /æ/; sondaki d sertleşmez (bed ≠ bet) | a b d e f k l m n p s t z |
| | Unit 1 · 2. Q, W, X ve tuzaklı J, C, Y | q, w, x Türkçede yok; j = Türkçe c, c = k/s; w ≠ v | c g h j q w x y |
| | Unit 1 · 3. th, sh, ch | sh = ş, ch = ç; th /θ/ /ð/ (three ≠ tree, this ≠ dis) | v (+ h, s, c, t) |
| | Unit 1 · 4. Kısa ünlüler ve r | pan/pen/pin/dog/sun; u = kısa "a" (bus); r titremez | i o u r — **26/26** |
| | Unit 2 · Selamlaşma, tanışma, sayılar | Good morning/evening ≠ Good night; My name IS …; -teen/-ty vurgusu; sayıdan sonra çoğul | |
| | Unit 3 · Aile, renkler | brother = abi/kardeş; my + isim; sıfat önde ve çoğulsuz | |
| | Unit 4 · Yiyecek, kafe | a/an; sayılamayan isimler; I'm hungry (sıfat + am); Can I have …, please? | |
| | Unit 5 · Günler, saat | büyük harfli gün adları, on Monday; half past; at night | |
| | A1 · geniş zaman, geçmiş zaman | he works (-s), don't/doesn't; worked / went, didn't + yalın fiil | |
| | A1 · gelecek, emir, sorular | will / going to, won't; Sit down! Don't …! Let's …; Do/Does/Did …?, Where do you …? | |
| | A1–B1 cümle pratiği, A1–B2 hikâyeler | Tatoeba (60 ders), LIDA Stories (30), Storybooks Canada (40) | taslak (needs_native_review) |
| | A2 dilbilgisi (2 ders) | yapabilmek, gerekmek, karşılaştırma: can / must + yalın fiil; -er / more … than, the -est; good → better → best | taslak (needs_native_review) |
| | A2 dilbilgisi 2 · Geçmişte süren olaylar (2 ders) | was/were + -ing; when + basit geçmiş, while + past continuous | taslak (needs_native_review) |
| | A1 ünite 3 · Şehirde (2 ders) | yol sorma ve alışveriş: Where is …?, on the left/right; How much is this?, expensive/cheap | taslak (needs_native_review) |
| | A1 ünite 4 · Sağlık (2 ders) | My head hurts / I have a headache; I'm ill; I need a doctor; pharmacy; Get well soon! | taslak (needs_native_review) |
| | A1 ünite 5 · Hava ve mevsimler (2 ders) | What's the weather like?, It's hot/cold, It's snowing (boş it); spring, summer, autumn/fall, winter; in winter it snows | taslak (needs_native_review) |
| | A1 ünite 6 · Meslekler ve iş (2 ders) | What do you do?, I'm a teacher (a/an şart); Where do you work?, at a school, My mother works … | taslak (needs_native_review) |
| | A1 ünite 7 · Ulaşım (2 ders) | How do you get to work?, by bus (the yok), on foot; Where is the bus stop?, A ticket to London, please | taslak (needs_native_review) |
| | A1 ünite 8 · Boş zaman (2 ders) | What do you like doing?, I like reading (-ing); at the weekend, always / sometimes / never (+ olumlu fiil) | taslak (needs_native_review) |
| | A1 ünite 9 · Evde (2 ders) | Where's your mum? In the kitchen (is gerekli); Who washes the dishes? — My dad does | taslak (needs_native_review) |
| | A1 ünite 10 · Giysiler (2 ders) | What are you wearing? I'm wearing a red shirt (trousers çoğul); Put on / Take off your coat! | taslak (needs_native_review) |
| | A1 ünite 11 · Aylar ve kutlamalar (2 ders) | When's your birthday? on the 5th of March / in March; Happy birthday!, Can you come to my party? | taslak (needs_native_review) |
| | A1 ünite 12 · Tatil (2 ders) | Where did you go? I went to the seaside; How was it? It was great! swam / ate / saw | taslak (needs_native_review) |
| | A2 ünite 1 · Ev kiralamak (2 ders) | I'm looking for a flat, It has two bedrooms; bigger than, more expensive (look for ≠ look at) | taslak (needs_native_review) |
| | A2 ünite 2 · İş görüşmesi (2 ders) | I'm a cook, I've been a cook for three years, I'd like to work here; from eight to five, What's the salary?, I can start on Monday | taslak (needs_native_review) |
| | A2 ünite 3 · Kayıp eşya (2 ders) | I lost my bag (lose → lost), while I was going home; a small black bag (sıfat sırası), If you find it, please call me (sıfırdan) | taslak (needs_native_review) |
| | A2 ünite 4 · Randevu almak (2 ders) | I'd like to make an appointment, Is tomorrow at ten OK?; I can't come, Can we move it to Monday?, I'll be ten minutes late (sıfırdan) | taslak (needs_native_review) |
| | A2 ünite 5 · Bankada (2 ders) | I'd like to open a bank account, What documents do I need?; fill in, write, sign (imperative + please) (sıfırdan) | taslak (needs_native_review) |
| | A2 ünite 6 · Doktorda (2 ders) | I've had a headache for three days, for / since; You should rest, twice a day, plenty of water (sıfırdan) | taslak (needs_native_review) |
| | A2 ünite 7 · Postanede (2 ders) | I'd like to send this package, How much does it cost?, When will it arrive?; didn't arrive, two weeks ago (sıfırdan) | taslak (needs_native_review) |
| | B1 dilbilgisi · b1.g1 koşul cümleleri (gerçek / gerçek dışı), b1.g2 ilgi cümleleri (özne / nesne-yer), b1.g3 dolaylı anlatım (bildirme / soru-rica) (6 ders) | yan oturumda yazıldı, A2 üretici + fdrv uyarlama | taslak (needs_native_review) |
| | B1 ünite 1 · İş yerinde (2 ders) | I was late for the meeting because …, need to … by tomorrow; formal email: Dear Mr …, I am writing to you about, attached, Kind regards (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 2 · Olaylar ve haberler (2 ders) | while I was going home …, I saw an accident, nobody was hurt; they said on the news that …, may be closed, so (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 3 · Seyahat (2 ders) | we are thinking of going …, cheaper than the train, but slower, we will stay; Could you send someone?, If not, I would like … (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 4 · Fikirler (2 ders) | I think …, I don't think so, maybe you're right, but …; What shall we do?, How about going …?, let's … first (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 5 · Duygular (2 ders) | I'm a bit sad, because …, I'll miss …, we will talk; I passed the exam, How wonderful!, Congratulations, you deserved it (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 6 · Ev arama ve ev sahibi (2 ders) | I'm looking for a flat, shouldn't be too high, it would be better if …; When can I see …?, How much is the deposit?, Are … included? (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 7 · Resmî işler (2 ders) | I'd like to send …, How long does it take?, about …; I've lost my …, What do I need to do?, First you need to … (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 8 · Şikâyet ve iade (2 ders) | they're too small for me, Can I exchange them?, Do you have the receipt?; My food is cold, Could you bring another one?, We're sorry (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 9 · Sağlıklı yaşam (2 ders) | How many times a day should I take …?, after meals, may make you sleepy; live more healthily, I've started walking, cut down on sugar (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 10 · Teknoloji sorunları (2 ders) | My phone's screen is broken, How much does the repair cost?, by tomorrow; connection is slow, turned it off and on again?, nothing has changed (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 11 · Çevre (2 ders) | a separate bin, less rubbish, everyone should pay attention; hot and dry, the lake has dropped, use less water (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 12 · Gelecek ve hayaller (2 ders) | in five years I want to start my own business, saving money, I hope I'll succeed; what would you do if you won the lottery, I would buy, I would travel (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 13 · Deneyimler (2 ders) | have you ever lived abroad, for three years, I learned a lot; the best day of my life, all my relatives, I will never forget (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 14 · Gelenekler ve anılar (2 ders) | during the festival the family gets together, we visit the elders, new clothes; we used to go to the village, my grandfather used to tell stories, I miss those days (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 15 · Eğitim (2 ders) | I study engineering at university, hard but interesting, my exams start next month; a language course, twice a week, our teacher is patient (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 16 · Spor ve boş zaman (2 ders) | in my free time I play football, a match on Sundays, our team won; I started painting, this hobby relaxes me, what do you do (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 17 · Medya ve internet (2 ders) | I usually read the news on the internet, not every piece of news is true, check the source; three hours a day, cut down, turn off my phone (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 18 · Rica ve kibarlık (2 ders) | could you help me, I need to translate this letter, I owe you one; will you come this evening, I'd love to but unfortunately, another day (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 19 · İş arama (2 ders) | I saw this job ad, an experienced accountant, I sent my CV; I like teamwork, I stay calm, develop myself (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 20 · Komşular (2 ders) | a new family moved in next door, I took them a cake, warm people; the upstairs neighbour, I talked politely, now it's quieter (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 21 · Yemek pişirmek (2 ders) | chop the onions, cook for ten minutes, add salt and pepper; I burned the dinner, I'd forgotten, luckily (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 22 · Evcil hayvanlar (2 ders) | we adopted a dog from a shelter, I take him to the park, love playing with him; hasn't eaten for two days, the vet gave her medicine, she looks better (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 23 · Şehirde ulaşım (2 ders) | I go to work by metro, the metro gets crowded, taking the bus is faster; stuck in traffic, there had been an accident, late for the meeting (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 24 · Arkadaşlık (2 ders) | I ran into an old friend, we hadn't seen each other since school, we exchanged numbers; we argued, didn't speak, I apologised and we made up (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 25 · Kutlamalar (2 ders) | my cousin is getting married, she has invited us, what gift to buy; a surprise party, all the relatives, surprised and cried (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 26 · Doğada (2 ders) | went camping by the lake, putting up the tent, sang around the fire; we lost our way, couldn't look at the map, a villager showed us the way (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 27 · Müzik ve hobiler (2 ders) | I've been learning the guitar for six months, I practise every day, my fingers hurt; my favourite singer's concert, tickets had sold out, so crowded that … (sıfırdan) | taslak (needs_native_review) |
| | B1 ünite 28 · Para ve tasarruf (2 ders) | I'm saving for the summer holiday, I put a tenth of my salary aside, I eat out less; I lent money to a friend, he had promised, he still hasn't paid it back (sıfırdan) | taslak (needs_native_review) |
| | A1 dilbilgisi 2 · there is/are, a/an/the ve çoğul, in/on/at (3 ders, 2026-12-03) | There is a cat / There are three books, Is there…?, There is no…; an apple, an hour, the; men, women, children; in/on/at yer ve zaman (at 7, on Monday, in June, at night) — beş İngilizce kursa aynı tanımdan (`scripts/generate_english_grammar.py`) | taslak (needs_native_review) |
| | A2 dilbilgisi 3 · Present Perfect, some/any, phrasal verbs (3 ders, 2026-12-03) | Have you ever…?, never, for/since, belli zamanda Past Simple; some/any, much/many, a lot of; get up, turn on/off, look for, put on, Turn it off | taslak (needs_native_review) |
| | A1 dilbilgisi 3 · me/my/his/her, Present Continuous, this/that (3 ders, 2026-12-03) | me, him, them; my, his, her, their, Ali's; I'm working (şu an) ↔ I work (her gün); this/these, that/those | taslak (needs_native_review) |
| | B1 dilbilgisi 4 · edilgen, used to, -ing / to (3 ders, 2026-12-03) | is made, was built, will be sent, by; I used to…, didn't use to, be used to + -ing; enjoy/finish + -ing, want/decide + to, edattan sonra -ing | taslak (needs_native_review) |
| | A2 dilbilgisi 4 · should/have to, -ly zarflar, too/enough (3 ders, 2026-12-03) | should, have to, had to, don't have to ≠ mustn't; slowly, carefully, good → well, hard; too hot ≠ very hot, old enough, enough money, too many | taslak (needs_native_review) |
| | B1 dilbilgisi 5 · might/may, Present Perfect Continuous, onay soruları (3 ders, 2026-12-03) | It might rain, may not, can't be, Maybe; I've been waiting for an hour, How long have you been…?, I've known (know -ing almaz); isn't it?, don't you?, doesn't she?, aren't I? | taslak (needs_native_review) |
| | A1 dilbilgisi 4 · was/were, sıklık zarfları, like / would like (3 ders, 2026-12-03) | I was, they were, wasn't, Was…?, there was/were; always > usually > often > sometimes > never (fiilden önce, be'den sonra), How often…?; I like tea ≠ I'd like a tea, Would you like…? | taslak (needs_native_review) |
| | B1 dilbilgisi 6 · although/however/despite, So do I / Neither do I, I wish (3 ders, 2026-12-03) | Although + cümle, However, …, Despite + isim/-ing; So do I, So am I, Neither can I, Me too / Me neither; I wish I had / were / could, I wish I had done | taslak (needs_native_review) |
| | A2 dilbilgisi 5 · already/yet/just, mine/yours/whose, into/across/through (3 ders, 2026-12-03) | I've already…, I haven't … yet, has just left; mine, yours, hers, Whose…? (whose ≠ who's); into ↔ out of, across, through, up/down, along | taslak (needs_native_review) |
| | B1 dilbilgisi 7 · If I had known, make/do, so/such … that (3 ders, 2026-12-03) | If + had + V3, would have + V3 (üç koşul karşılaştırması); make a mistake/decision/money ↔ do homework/the dishes/the shopping; so tired that…, such a nice day that…, so ≠ too | taslak (needs_native_review) |
| | A2 dilbilgisi 6 · gelecek planları, myself/each other, one/ones (3 ders, 2026-12-03) | I'm meeting Ali tomorrow (am/is/are + -ing + zaman sözcüğü) ↔ will (tahmin, anlık karar); myself…themselves, by myself, I did it myself, each other ≠ themselves; the red one, bigger ones, Which one? | taslak (needs_native_review) |
| | B1 dilbilgisi 8 · must be/can't be, have something done, had better/would rather (3 ders, 2026-12-03) | must be (≈kesin) > might/may/could be > can't be (mustn't değil); have/get + nesne + V3 (I had my hair cut ≠ I cut my hair); You'd better (not) + yalın fiil, I'd rather + fiil (than + fiil) | taslak (needs_native_review) |
| | A2 dilbilgisi 7 · bored/boring, edat + -ing, both/either/neither (3 ders, 2026-12-03) | -ed (hissettiğim) ↔ -ing (hissettiren), I'm boring tuzağı; good at / afraid of / thanks for / instead of / before + -ing; both + çoğul, neither (+ olumlu fiil), either, either … or, neither … nor | taslak (needs_native_review) |
| | B1 dilbilgisi 9 · should have/could have, will be -ing / will have done, be/get used to (3 ders, 2026-12-03) | should(n't) have + V3 (pişmanlık), could have + V3, 'should of' hatası; This time tomorrow I'll be -ing, By six I'll have + V3, Will you be using…?; be used to + -ing ↔ get used to ↔ used to + fiil | taslak (needs_native_review) |
| | A1 dilbilgisi 5 · 's, have got, Let's (3 ders, 2026-12-04) | Ali's bag, my parents' house, the children's toys, Ali's = Ali is; I've got / She's got, Have you got…? — Yes, I have; Let's (not) + fiil, Shall we…?, Why don't we…?, Good idea! | taslak (needs_native_review) |
| | B1 dilbilgisi 10 · , who …, / unless, in case, as long as / to, in order to, so that (3 ders, 2026-12-04) | virgüllü ilgi cümlesi (that yok; which = bütün cümle); unless = if … not, in case (önlem) ≠ if, as long as / provided that + şimdiki zaman; to / in order to + fiil ('for buy' yok), so that + can/could, so as not to | taslak (needs_native_review) |
| | A2 dilbilgisi 8 · want you to, the best … ever, a few/a little (3 ders, 2026-12-04) | want/ask/tell + kişi + (not) to + fiil ('want that you' yok); the best/worst … I've ever + V3, It's the first time I've + V3; a few/a little (olumlu) ↔ few/little (yetersiz) | taslak (needs_native_review) |
| | B1 dilbilgisi 11 · edilgen zamanlar, be supposed to, dolaylı sorular (3 ders, 2026-12-04) | is being / has been / will be / must be + V3, by …; be supposed to (kural/plan), was supposed to (olmadı), not supposed to; Can you tell me where the station is?, do/does düşer, if/whether, I wonder… | taslak (needs_native_review) |
| | A1 dilbilgisi 6 · Did you…?, there was/were, ago/last (3 ders, 2026-12-04) | Did + yalın fiil, Yes, I did; Where/What/When did…?, was/were ile did yok; There was/were, wasn't/weren't, Was there…?; two days ago, last night/week (the/on yok), yesterday morning | taslak (needs_native_review) |
| | B1 dilbilgisi 12 · Past Perfect, phrasal verbs 2, as … as / the more … (3 ders, 2026-12-04) | had + V3 (önceki geçmiş), When I arrived she left ≠ had left; give up, look after, find out, put off, turn down (turn it down; look after her); as … as, not as … as, the same as, the more …, the better … | taslak (needs_native_review) |
| | A2 dilbilgisi 9 · özne/nesne soruları, will (teklif/söz), go + -ing (3 ders, 2026-12-04) | Who called you? (did yok) ↔ Who did you call?, What happened?; I'll carry it, Shall I…?, I promise I won't…, anlık karar ↔ going to; go swimming/shopping/fishing (to yok), play football, do yoga | taslak (needs_native_review) |
| | B1 dilbilgisi 13 · mustn't / don't have to, make/let, wish + would (3 ders, 2026-12-04) | mustn't (yasak) ≠ don't have to / needn't (gerek yok), didn't have to, wasn't allowed to; make/let + kişi + yalın fiil, allow + to, be allowed to; I wish you would(n't)…, I wish I could, If only…! | taslak (needs_native_review) |
| | A2 dilbilgisi 10 · Present Perfect / Past Simple, much bigger, for/during/while/until (3 ders, 2026-12-04) | I've been (deneyim) ↔ I went in 2020 (belli zaman), yesterday/ago ile Present Perfect yok; much / a lot / a bit + -er ('very bigger' yok), quite/really; for + süre, during + isim, while + cümle, until | taslak (needs_native_review) |
| | B1 dilbilgisi 14 · was going to, fiil + edat, Would you mind -ing? (3 ders, 2026-12-04) | was/were going to … but (gerçekleşmeyen plan); depend on, apologise for, complain about, belong to, soruda edat sonda; Would you mind + -ing? — No, not at all; suggest/avoid/finish/keep + -ing ↔ decide/want + to | taslak (needs_native_review) |
| | A1 dilbilgisi 7 · and/but/because/so, next to/between/behind, How long/often/far (3 ders, 2026-12-04) | because (neden) ↔ so (sonuç), but (zıtlık); next to, between … and …, behind, in front of, opposite (of yok); How long (süre), How often (twice a week), How far (20 km) | taslak (needs_native_review) |
| | B1 dilbilgisi 15 · must have / can't have, stop doing / stop to do, because of / as a result (3 ders, 2026-12-04) | must / might / can't have + V3 (geçmişe tahmin), must have been; stop doing ≠ stop to do, remember to do ≠ remember doing, try to / try -ing; because + cümle, because of / due to + isim, so, As a result, | taslak (needs_native_review) |
| | A2 dilbilgisi 11 · faster / more carefully, Could you / May I, first/then/finally (3 ders, 2026-12-04) | fast → faster, carefully → more carefully, well → better, badly → worse; Can/Could you…? (rica), Can/Could/May I…? (izin), 'May you' yok; First, Then, After that, Finally (then ≠ than) | taslak (needs_native_review) |
| | B1 dilbilgisi 16 · when I arrive, all/most/none of, could / managed to (3 ders, 2026-12-04) | when / as soon as / before / until + şimdiki zaman (gelecek anlamı); all/most/some/none/each of + the/my/us, Most people (of yok), none of + olumlu fiil; could (genel yetenek) ↔ was able to / managed to (tek başarı), will be able to | taslak (needs_native_review) |
| | A1 dilbilgisi 8 · düzensiz çoğullar, tarihler, like -ing / want to (3 ders, 2026-12-04) | men, women, children, people, teeth, feet, mice, sheep; first/second/third … twenty-first, on the 5th of May, in May; like/love/hate + -ing, want + to | taslak (needs_native_review) |
| | B1 dilbilgisi 17 · the man I spoke to, even though / even if, get (3 ders, 2026-12-04) | edatla biten ilgi cümlesi (the house I grew up in; resmî: in which / to whom); even though (gerçek) ↔ even if (olası); get + isim (almak), + sıfat (olmak), + yer (varmak: get home) | taslak (needs_native_review) |
| | A2 dilbilgisi 12 · decide to, a friend of mine, too many / not enough (3 ders, 2026-12-04) | decide/hope/plan/learn/agree/refuse + to, decide not to; a friend of mine ('a my friend' yok), a cousin of Ali's; too many + çoğul, too much + sayılamayan, enough + isim, a lot of | taslak (needs_native_review) |
| | B1 dilbilgisi 18 · It's easy to…, özne olarak -ing, whatever/wherever (3 ders, 2026-12-04) | It's easy/hard/important to…, It's kind of you to…, I'm happy to…; Swimming is good for you (tekil fiil), No smoking; whatever/wherever/whenever/whoever + şimdiki zaman | taslak (needs_native_review) |
| | A1 dilbilgisi 9 · can/can't, -s/-es yazımı, sıfat sırası (3 ders, 2026-12-04) | can + yalın fiil (-s/to yok), can't, Can you…? — Yes, I can; works, watches, goes, studies, plays, has; a big red car, two blue shirts (sıfat çoğul olmaz), very + sıfat | taslak (needs_native_review) |
| | B1 dilbilgisi 19 · prefer … to, birleşik sıfatlar, bağlayıcılar (3 ders, 2026-12-04) | prefer X to Y, prefer -ing to -ing, I'd prefer to … rather than; a ten-minute walk, a five-year-old boy (tekil + tire); In addition, Also, What's more, On the other hand, However, | taslak (needs_native_review) |
| | A2 dilbilgisi 13 · I think it'll…, something/anything/nothing, somebody/everywhere (3 ders, 2026-12-04) | I think + will, I don't think + will, will probably / probably won't; something (+), anything (?/not), nothing (not yok), something nice; somebody/anybody/nobody/everybody, somewhere/anywhere/nowhere/everywhere + tekil fiil | taslak (needs_native_review) |
| | B1 dilbilgisi 20 · phrasal verbs 3, It is said that…, would (geçmiş alışkanlık) (3 ders, 2026-12-04) | run out of, come up with, get on with, look forward to + -ing; It is said / believed / thought that…, He is said to be…; would + eylem (anı), used to (eylem ve durum), durum fiilleriyle would yok | taslak (needs_native_review) |
| | A1 dilbilgisi 10 · by bus / on foot, kısa cevaplar, sınıf dili (3 ders, 2026-12-04) | by bus/car/train/plane (the yok), on foot ('by foot' yok), How do you get to…?; Yes, I do / No, he isn't / Yes, I can ('Yes, I'm' yok); How do you spell…?, What does … mean?, How do you say … in English?, Can you repeat that? | taslak (needs_native_review) |
| | B1 dilbilgisi 21 · algı fiilleri, sonekler, önekler (3 ders, 2026-12-04) | see/hear/watch + kişi + yalın fiil (tamamı) / -ing (süren), to yok; -tion/-sion/-ment (fiilden isim), -ness/-ity (sıfattan isim); un-/im-/in-/dis- (değil), re- (yeniden) | taslak (needs_native_review) |
| Kurmancî → İngilizce | Unit 1 · Tîp û deng (4 ders) | navê tîpê ≠ deng; j = c ya kurmancî, c = k/s, x = "ks", qu = "kw"; w/y wek kurmancî; sh = ş, ch = ç, th nû; i ≈ i ya kurmancî, ee ≈ î, oo ≈ û | **26/26** |
| | Unit 2–5 · Silav, nasîn, hejmar, malbat, reng, xwarin, kafe, roj, saet | navê min → my name (îzafe berevajî); kumê sor → a red hat; -ek → a/an (berî navdêrê); Ez birçî me = I'm hungry; sê û nîv → half past three | |
| | A1 · dema niha, borî, bê, fermanî, pirs | di- → -s/don't; ergatîv tune (Min nan xwar → I ate bread); Ez ê biçim ≈ I will go; Rûne!/Rûnin! → Sit down!; do-support | |
| | A1–B1 cümle pratiği, hikâyeler, C1 sağlık | Tatoeba (52), LIDA Stories (30), TICO-19 (15) | taslak (needs_native_review) |
| | A2 dilbilgisi (2 ders) | yapabilmek, gerekmek, karşılaştırma — Kurmancî açıklamalı uyarlama | taslak (needs_native_review) |
| | A2 dilbilgisi 2 · Geçmişte süren olaylar (2 ders) | was/were + -ing; when + simple past, while + past continuous (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 3 · Şehirde (2 ders) | yol sorma ve alışveriş — tr-en kursundan uyarlama | taslak (needs_native_review) |
| | A1 ünite 4 · Sağlık (2 ders) | My head hurts / I have a headache; I'm ill; I need a doctor; pharmacy; Get well soon! | taslak (needs_native_review) |
| | A1 ünite 5 · Hava ve mevsimler (2 ders) | What's the weather like?, It's snowing (boş it); spring, summer, autumn, winter; in winter (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 6 · Meslekler ve iş (2 ders) | What do you do?, I'm a teacher (a/an); Where do you work?, at a school, she works (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 7 · Ulaşım (2 ders) | How do you get to work?, by bus (the yok), on foot; Where is the bus stop?, A ticket to London (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 8 · Boş zaman (2 ders) | What do you like doing?, I like reading (-ing); at the weekend, always / sometimes / never (+ olumlu fiil) (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 9 · Evde (2 ders) | Where's your mum? In the kitchen (is gerekli); Who washes the dishes? — My dad does (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 10 · Giysiler (2 ders) | What are you wearing? I'm wearing a red shirt (renk önde, trousers çoğul); Put on / Take off your coat! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 11 · Aylar ve kutlamalar (2 ders) | When's your birthday? on the 5th of March / in March; Happy birthday!, Can you come to my party? (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 12 · Tatil (2 ders) | Where did you go? I went to the seaside; How was it? It was great! (went/swam/ate) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 1 · Ev kiralamak (2 ders) | I'm looking for a flat, It has two bedrooms; bigger than / more expensive (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 2 · İş görüşmesi (2 ders) | I've been a cook for three years, I'd like to work here; from eight to five, When can you start? (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 3 · Kayıp eşya (2 ders) | I lost my bag (lose → lost), while I was going home; a small black bag (sıfat sırası), If you find it, please call me (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 4 · Randevu almak (2 ders) | I'd like to make an appointment, Is tomorrow at ten OK?; I can't come, Can we move it to Monday?, I'll be ten minutes late (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 5 · Bankada (2 ders) | I'd like to open a bank account, What documents do I need?; fill in, write, sign (imperative + please) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 6 · Doktorda (2 ders) | I've had a headache for three days, for / since; You should rest, twice a day, plenty of water (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 7 · Postanede (2 ders) | I'd like to send this package, How much does it cost?, When will it arrive?; didn't arrive, two weeks ago (uyarlama) | taslak (needs_native_review) |
| | B1 dilbilgisi · b1.g1 koşul cümleleri (gerçek / gerçek dışı), b1.g2 ilgi cümleleri (özne / nesne-yer), b1.g3 dolaylı anlatım (bildirme / soru-rica) (6 ders) | yan oturumda yazıldı, A2 üretici + fdrv uyarlama | taslak (needs_native_review) |
| | B1 ünite 1 · İş yerinde (2 ders) | I was late for the meeting because …, need to … by tomorrow; formal email: Dear Mr …, I am writing to you about, attached, Kind regards (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 2 · Olaylar ve haberler (2 ders) | while I was going home …, I saw an accident, nobody was hurt; they said on the news that …, may be closed, so (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 3 · Seyahat (2 ders) | we are thinking of going …, cheaper than the train, but slower, we will stay; Could you send someone?, If not, I would like … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 4 · Fikirler (2 ders) | I think …, I don't think so, maybe you're right, but …; What shall we do?, How about going …?, let's … first (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 5 · Duygular (2 ders) | I'm a bit sad, because …, I'll miss …, we will talk; I passed the exam, How wonderful!, Congratulations, you deserved it (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 6 · Ev arama ve ev sahibi (2 ders) | I'm looking for a flat, shouldn't be too high, it would be better if …; When can I see …?, How much is the deposit?, Are … included? (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 7 · Resmî işler (2 ders) | I'd like to send …, How long does it take?, about …; I've lost my …, What do I need to do?, First you need to … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 8 · Şikâyet ve iade (2 ders) | they're too small for me, Can I exchange them?, Do you have the receipt?; My food is cold, Could you bring another one?, We're sorry (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 9 · Sağlıklı yaşam (2 ders) | How many times a day should I take …?, after meals, may make you sleepy; live more healthily, I've started walking, cut down on sugar (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 10 · Teknoloji sorunları (2 ders) | My phone's screen is broken, How much does the repair cost?, by tomorrow; connection is slow, turned it off and on again?, nothing has changed (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 11 · Çevre (2 ders) | a separate bin, less rubbish, everyone should pay attention; hot and dry, the lake has dropped, use less water (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 12 · Gelecek ve hayaller (2 ders) | in five years I want to start my own business, saving money, I hope I'll succeed; what would you do if you won the lottery, I would buy, I would travel (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 13 · Deneyimler (2 ders) | have you ever lived abroad, for three years, I learned a lot; the best day of my life, all my relatives, I will never forget (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 14 · Gelenekler ve anılar (2 ders) | during the festival the family gets together, we visit the elders, new clothes; we used to go to the village, my grandfather used to tell stories, I miss those days (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 15 · Eğitim (2 ders) | I study engineering at university, hard but interesting, my exams start next month; a language course, twice a week, our teacher is patient (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 16 · Spor ve boş zaman (2 ders) | in my free time I play football, a match on Sundays, our team won; I started painting, this hobby relaxes me, what do you do (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 17 · Medya ve internet (2 ders) | I usually read the news on the internet, not every piece of news is true, check the source; three hours a day, cut down, turn off my phone (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 18 · Rica ve kibarlık (2 ders) | could you help me, I need to translate this letter, I owe you one; will you come this evening, I'd love to but unfortunately, another day (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 19 · İş arama (2 ders) | I saw this job ad, an experienced accountant, I sent my CV; I like teamwork, I stay calm, develop myself (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 20 · Komşular (2 ders) | a new family moved in next door, I took them a cake, warm people; the upstairs neighbour, I talked politely, now it's quieter (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 21 · Yemek pişirmek (2 ders) | chop the onions, cook for ten minutes, add salt and pepper; I burned the dinner, I'd forgotten, luckily (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 22 · Evcil hayvanlar (2 ders) | we adopted a dog from a shelter, I take him to the park, love playing with him; hasn't eaten for two days, the vet gave her medicine, she looks better (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 23 · Şehirde ulaşım (2 ders) | I go to work by metro, the metro gets crowded, taking the bus is faster; stuck in traffic, there had been an accident, late for the meeting (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 24 · Arkadaşlık (2 ders) | I ran into an old friend, we hadn't seen each other since school, we exchanged numbers; we argued, didn't speak, I apologised and we made up (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 25 · Kutlamalar (2 ders) | my cousin is getting married, she has invited us, what gift to buy; a surprise party, all the relatives, surprised and cried (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 26 · Doğada (2 ders) | went camping by the lake, putting up the tent, sang around the fire; we lost our way, couldn't look at the map, a villager showed us the way (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 27 · Müzik ve hobiler (2 ders) | I've been learning the guitar for six months, I practise every day, my fingers hurt; my favourite singer's concert, tickets had sold out, so crowded that … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 28 · Para ve tasarruf (2 ders) | I'm saving for the summer holiday, I put a tenth of my salary aside, I eat out less; I lent money to a friend, he had promised, he still hasn't paid it back (uyarlama) | taslak (needs_native_review) |
| | A1 dilbilgisi 2 · there is/are, a/an/the ve çoğul, in/on/at (3 ders, 2026-12-03) | There is a cat / There are three books, Is there…?, There is no…; an apple, an hour, the; men, women, children; in/on/at yer ve zaman (at 7, on Monday, in June, at night) — beş İngilizce kursa aynı tanımdan (`scripts/generate_english_grammar.py`) | taslak (needs_native_review) |
| | A2 dilbilgisi 3 · Present Perfect, some/any, phrasal verbs (3 ders, 2026-12-03) | Have you ever…?, never, for/since, belli zamanda Past Simple; some/any, much/many, a lot of; get up, turn on/off, look for, put on, Turn it off | taslak (needs_native_review) |
| | A1 dilbilgisi 3 · me/my/his/her, Present Continuous, this/that (3 ders, 2026-12-03) | me, him, them; my, his, her, their, Ali's; I'm working (şu an) ↔ I work (her gün); this/these, that/those | taslak (needs_native_review) |
| | B1 dilbilgisi 4 · edilgen, used to, -ing / to (3 ders, 2026-12-03) | is made, was built, will be sent, by; I used to…, didn't use to, be used to + -ing; enjoy/finish + -ing, want/decide + to, edattan sonra -ing | taslak (needs_native_review) |
| | A2 dilbilgisi 4 · should/have to, -ly zarflar, too/enough (3 ders, 2026-12-03) | should, have to, had to, don't have to ≠ mustn't; slowly, carefully, good → well, hard; too hot ≠ very hot, old enough, enough money, too many | taslak (needs_native_review) |
| | B1 dilbilgisi 5 · might/may, Present Perfect Continuous, onay soruları (3 ders, 2026-12-03) | It might rain, may not, can't be, Maybe; I've been waiting for an hour, How long have you been…?, I've known (know -ing almaz); isn't it?, don't you?, doesn't she?, aren't I? | taslak (needs_native_review) |
| | A1 dilbilgisi 4 · was/were, sıklık zarfları, like / would like (3 ders, 2026-12-03) | I was, they were, wasn't, Was…?, there was/were; always > usually > often > sometimes > never (fiilden önce, be'den sonra), How often…?; I like tea ≠ I'd like a tea, Would you like…? | taslak (needs_native_review) |
| | B1 dilbilgisi 6 · although/however/despite, So do I / Neither do I, I wish (3 ders, 2026-12-03) | Although + cümle, However, …, Despite + isim/-ing; So do I, So am I, Neither can I, Me too / Me neither; I wish I had / were / could, I wish I had done | taslak (needs_native_review) |
| | A2 dilbilgisi 5 · already/yet/just, mine/yours/whose, into/across/through (3 ders, 2026-12-03) | I've already…, I haven't … yet, has just left; mine, yours, hers, Whose…? (whose ≠ who's); into ↔ out of, across, through, up/down, along | taslak (needs_native_review) |
| | B1 dilbilgisi 7 · If I had known, make/do, so/such … that (3 ders, 2026-12-03) | If + had + V3, would have + V3 (üç koşul karşılaştırması); make a mistake/decision/money ↔ do homework/the dishes/the shopping; so tired that…, such a nice day that…, so ≠ too | taslak (needs_native_review) |
| | A2 dilbilgisi 6 · gelecek planları, myself/each other, one/ones (3 ders, 2026-12-03) | I'm meeting Ali tomorrow (am/is/are + -ing + zaman sözcüğü) ↔ will (tahmin, anlık karar); myself…themselves, by myself, I did it myself, each other ≠ themselves; the red one, bigger ones, Which one? | taslak (needs_native_review) |
| | B1 dilbilgisi 8 · must be/can't be, have something done, had better/would rather (3 ders, 2026-12-03) | must be (≈kesin) > might/may/could be > can't be (mustn't değil); have/get + nesne + V3 (I had my hair cut ≠ I cut my hair); You'd better (not) + yalın fiil, I'd rather + fiil (than + fiil) | taslak (needs_native_review) |
| | A2 dilbilgisi 7 · bored/boring, edat + -ing, both/either/neither (3 ders, 2026-12-03) | -ed (hissettiğim) ↔ -ing (hissettiren), I'm boring tuzağı; good at / afraid of / thanks for / instead of / before + -ing; both + çoğul, neither (+ olumlu fiil), either, either … or, neither … nor | taslak (needs_native_review) |
| | B1 dilbilgisi 9 · should have/could have, will be -ing / will have done, be/get used to (3 ders, 2026-12-03) | should(n't) have + V3 (pişmanlık), could have + V3, 'should of' hatası; This time tomorrow I'll be -ing, By six I'll have + V3, Will you be using…?; be used to + -ing ↔ get used to ↔ used to + fiil | taslak (needs_native_review) |
| | A1 dilbilgisi 5 · 's, have got, Let's (3 ders, 2026-12-04) | Ali's bag, my parents' house, the children's toys, Ali's = Ali is; I've got / She's got, Have you got…? — Yes, I have; Let's (not) + fiil, Shall we…?, Why don't we…?, Good idea! | taslak (needs_native_review) |
| | B1 dilbilgisi 10 · , who …, / unless, in case, as long as / to, in order to, so that (3 ders, 2026-12-04) | virgüllü ilgi cümlesi (that yok; which = bütün cümle); unless = if … not, in case (önlem) ≠ if, as long as / provided that + şimdiki zaman; to / in order to + fiil ('for buy' yok), so that + can/could, so as not to | taslak (needs_native_review) |
| | A2 dilbilgisi 8 · want you to, the best … ever, a few/a little (3 ders, 2026-12-04) | want/ask/tell + kişi + (not) to + fiil ('want that you' yok); the best/worst … I've ever + V3, It's the first time I've + V3; a few/a little (olumlu) ↔ few/little (yetersiz) | taslak (needs_native_review) |
| | B1 dilbilgisi 11 · edilgen zamanlar, be supposed to, dolaylı sorular (3 ders, 2026-12-04) | is being / has been / will be / must be + V3, by …; be supposed to (kural/plan), was supposed to (olmadı), not supposed to; Can you tell me where the station is?, do/does düşer, if/whether, I wonder… | taslak (needs_native_review) |
| | A1 dilbilgisi 6 · Did you…?, there was/were, ago/last (3 ders, 2026-12-04) | Did + yalın fiil, Yes, I did; Where/What/When did…?, was/were ile did yok; There was/were, wasn't/weren't, Was there…?; two days ago, last night/week (the/on yok), yesterday morning | taslak (needs_native_review) |
| | B1 dilbilgisi 12 · Past Perfect, phrasal verbs 2, as … as / the more … (3 ders, 2026-12-04) | had + V3 (önceki geçmiş), When I arrived she left ≠ had left; give up, look after, find out, put off, turn down (turn it down; look after her); as … as, not as … as, the same as, the more …, the better … | taslak (needs_native_review) |
| | A2 dilbilgisi 9 · özne/nesne soruları, will (teklif/söz), go + -ing (3 ders, 2026-12-04) | Who called you? (did yok) ↔ Who did you call?, What happened?; I'll carry it, Shall I…?, I promise I won't…, anlık karar ↔ going to; go swimming/shopping/fishing (to yok), play football, do yoga | taslak (needs_native_review) |
| | B1 dilbilgisi 13 · mustn't / don't have to, make/let, wish + would (3 ders, 2026-12-04) | mustn't (yasak) ≠ don't have to / needn't (gerek yok), didn't have to, wasn't allowed to; make/let + kişi + yalın fiil, allow + to, be allowed to; I wish you would(n't)…, I wish I could, If only…! | taslak (needs_native_review) |
| | A2 dilbilgisi 10 · Present Perfect / Past Simple, much bigger, for/during/while/until (3 ders, 2026-12-04) | I've been (deneyim) ↔ I went in 2020 (belli zaman), yesterday/ago ile Present Perfect yok; much / a lot / a bit + -er ('very bigger' yok), quite/really; for + süre, during + isim, while + cümle, until | taslak (needs_native_review) |
| | B1 dilbilgisi 14 · was going to, fiil + edat, Would you mind -ing? (3 ders, 2026-12-04) | was/were going to … but (gerçekleşmeyen plan); depend on, apologise for, complain about, belong to, soruda edat sonda; Would you mind + -ing? — No, not at all; suggest/avoid/finish/keep + -ing ↔ decide/want + to | taslak (needs_native_review) |
| | A1 dilbilgisi 7 · and/but/because/so, next to/between/behind, How long/often/far (3 ders, 2026-12-04) | because (neden) ↔ so (sonuç), but (zıtlık); next to, between … and …, behind, in front of, opposite (of yok); How long (süre), How often (twice a week), How far (20 km) | taslak (needs_native_review) |
| | B1 dilbilgisi 15 · must have / can't have, stop doing / stop to do, because of / as a result (3 ders, 2026-12-04) | must / might / can't have + V3 (geçmişe tahmin), must have been; stop doing ≠ stop to do, remember to do ≠ remember doing, try to / try -ing; because + cümle, because of / due to + isim, so, As a result, | taslak (needs_native_review) |
| | A2 dilbilgisi 11 · faster / more carefully, Could you / May I, first/then/finally (3 ders, 2026-12-04) | fast → faster, carefully → more carefully, well → better, badly → worse; Can/Could you…? (rica), Can/Could/May I…? (izin), 'May you' yok; First, Then, After that, Finally (then ≠ than) | taslak (needs_native_review) |
| | B1 dilbilgisi 16 · when I arrive, all/most/none of, could / managed to (3 ders, 2026-12-04) | when / as soon as / before / until + şimdiki zaman (gelecek anlamı); all/most/some/none/each of + the/my/us, Most people (of yok), none of + olumlu fiil; could (genel yetenek) ↔ was able to / managed to (tek başarı), will be able to | taslak (needs_native_review) |
| | A1 dilbilgisi 8 · düzensiz çoğullar, tarihler, like -ing / want to (3 ders, 2026-12-04) | men, women, children, people, teeth, feet, mice, sheep; first/second/third … twenty-first, on the 5th of May, in May; like/love/hate + -ing, want + to | taslak (needs_native_review) |
| | B1 dilbilgisi 17 · the man I spoke to, even though / even if, get (3 ders, 2026-12-04) | edatla biten ilgi cümlesi (the house I grew up in; resmî: in which / to whom); even though (gerçek) ↔ even if (olası); get + isim (almak), + sıfat (olmak), + yer (varmak: get home) | taslak (needs_native_review) |
| | A2 dilbilgisi 12 · decide to, a friend of mine, too many / not enough (3 ders, 2026-12-04) | decide/hope/plan/learn/agree/refuse + to, decide not to; a friend of mine ('a my friend' yok), a cousin of Ali's; too many + çoğul, too much + sayılamayan, enough + isim, a lot of | taslak (needs_native_review) |
| | B1 dilbilgisi 18 · It's easy to…, özne olarak -ing, whatever/wherever (3 ders, 2026-12-04) | It's easy/hard/important to…, It's kind of you to…, I'm happy to…; Swimming is good for you (tekil fiil), No smoking; whatever/wherever/whenever/whoever + şimdiki zaman | taslak (needs_native_review) |
| | A1 dilbilgisi 9 · can/can't, -s/-es yazımı, sıfat sırası (3 ders, 2026-12-04) | can + yalın fiil (-s/to yok), can't, Can you…? — Yes, I can; works, watches, goes, studies, plays, has; a big red car, two blue shirts (sıfat çoğul olmaz), very + sıfat | taslak (needs_native_review) |
| | B1 dilbilgisi 19 · prefer … to, birleşik sıfatlar, bağlayıcılar (3 ders, 2026-12-04) | prefer X to Y, prefer -ing to -ing, I'd prefer to … rather than; a ten-minute walk, a five-year-old boy (tekil + tire); In addition, Also, What's more, On the other hand, However, | taslak (needs_native_review) |
| | A2 dilbilgisi 13 · I think it'll…, something/anything/nothing, somebody/everywhere (3 ders, 2026-12-04) | I think + will, I don't think + will, will probably / probably won't; something (+), anything (?/not), nothing (not yok), something nice; somebody/anybody/nobody/everybody, somewhere/anywhere/nowhere/everywhere + tekil fiil | taslak (needs_native_review) |
| | B1 dilbilgisi 20 · phrasal verbs 3, It is said that…, would (geçmiş alışkanlık) (3 ders, 2026-12-04) | run out of, come up with, get on with, look forward to + -ing; It is said / believed / thought that…, He is said to be…; would + eylem (anı), used to (eylem ve durum), durum fiilleriyle would yok | taslak (needs_native_review) |
| | A1 dilbilgisi 10 · by bus / on foot, kısa cevaplar, sınıf dili (3 ders, 2026-12-04) | by bus/car/train/plane (the yok), on foot ('by foot' yok), How do you get to…?; Yes, I do / No, he isn't / Yes, I can ('Yes, I'm' yok); How do you spell…?, What does … mean?, How do you say … in English?, Can you repeat that? | taslak (needs_native_review) |
| | B1 dilbilgisi 21 · algı fiilleri, sonekler, önekler (3 ders, 2026-12-04) | see/hear/watch + kişi + yalın fiil (tamamı) / -ing (süren), to yok; -tion/-sion/-ment (fiilden isim), -ness/-ity (sıfattan isim); un-/im-/in-/dis- (değil), re- (yeniden) | taslak (needs_native_review) |
| Farsça → İngilizce | Unit 1 · حروف و صداها (4 ders) | soldan sağa yazı, büyük/küçük harf; a = fetha /æ/; w ≠ v (water «vâter» hatası); th = Arapça ث/ذ; st-/sk- başında «e» eklememe (student); ship ≠ sheep | **26/26** |
| | Unit 2–5 · selam, tanışma, sayılar, aile, renkler, yiyecek, kafe, günler, saat | ezafe tersine (esm-e man → my name, kolâh-e qermez → a red hat); **he/she ayrımı** (Farsçada tek «u»); sayıdan sonra çoğul; hafta Farsçada cumartesi başlar | |
| | A1 · geniş zaman, geçmiş, gelecek, emir, sorular | mi- + şahıs eki → -s/don't; «fardâ miram» → will; boro/beravid → tek emir biçimi; âyâ/tonlama → do-support | |
| | A1–B1 cümle, hikâyeler, B2–C1 okuma | Tatoeba (60), LIDA (30), Storybooks Canada (40), Infopankki + TICO-19 (30) | taslak (needs_native_review) |
| | A2 dilbilgisi (2 ders) | yapabilmek, gerekmek, karşılaştırma — Farsça açıklamalı uyarlama | taslak (needs_native_review) |
| | A2 dilbilgisi 2 · Geçmişte süren olaylar (2 ders) | was/were + -ing; when + simple past, while + past continuous (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 3 · Şehirde (2 ders) | yol sorma ve alışveriş — tr-en kursundan uyarlama | taslak (needs_native_review) |
| | A1 ünite 4 · Sağlık (2 ders) | My head hurts / I have a headache; I'm ill; I need a doctor; pharmacy; Get well soon! | taslak (needs_native_review) |
| | A1 ünite 5 · Hava ve mevsimler (2 ders) | What's the weather like?, It's snowing (boş it); spring, summer, autumn, winter; in winter (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 6 · Meslekler ve iş (2 ders) | What do you do?, I'm a teacher (a/an); Where do you work?, at a school, she works (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 7 · Ulaşım (2 ders) | How do you get to work?, by bus (the yok), on foot; Where is the bus stop?, A ticket to London (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 8 · Boş zaman (2 ders) | What do you like doing?, I like reading (-ing); at the weekend, always / sometimes / never (+ olumlu fiil) (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 9 · Evde (2 ders) | Where's your mum? In the kitchen (is gerekli); Who washes the dishes? — My dad does (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 10 · Giysiler (2 ders) | What are you wearing? I'm wearing a red shirt (renk önde, trousers çoğul); Put on / Take off your coat! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 11 · Aylar ve kutlamalar (2 ders) | When's your birthday? on the 5th of March / in March; Happy birthday!, Can you come to my party? (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 12 · Tatil (2 ders) | Where did you go? I went to the seaside; How was it? It was great! (went/swam/ate) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 1 · Ev kiralamak (2 ders) | I'm looking for a flat, It has two bedrooms; bigger than / more expensive (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 2 · İş görüşmesi (2 ders) | I've been a cook for three years, I'd like to work here; from eight to five, When can you start? (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 3 · Kayıp eşya (2 ders) | I lost my bag (lose → lost), while I was going home; a small black bag (sıfat sırası), If you find it, please call me (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 4 · Randevu almak (2 ders) | I'd like to make an appointment, Is tomorrow at ten OK?; I can't come, Can we move it to Monday?, I'll be ten minutes late (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 5 · Bankada (2 ders) | I'd like to open a bank account, What documents do I need?; fill in, write, sign (imperative + please) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 6 · Doktorda (2 ders) | I've had a headache for three days, for / since; You should rest, twice a day, plenty of water (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 7 · Postanede (2 ders) | I'd like to send this package, How much does it cost?, When will it arrive?; didn't arrive, two weeks ago (uyarlama) | taslak (needs_native_review) |
| | B1 dilbilgisi · b1.g1 koşul cümleleri (gerçek / gerçek dışı), b1.g2 ilgi cümleleri (özne / nesne-yer), b1.g3 dolaylı anlatım (bildirme / soru-rica) (6 ders) | yan oturumda yazıldı, A2 üretici + fdrv uyarlama | taslak (needs_native_review) |
| | B1 ünite 1 · İş yerinde (2 ders) | I was late for the meeting because …, need to … by tomorrow; formal email: Dear Mr …, I am writing to you about, attached, Kind regards (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 2 · Olaylar ve haberler (2 ders) | while I was going home …, I saw an accident, nobody was hurt; they said on the news that …, may be closed, so (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 3 · Seyahat (2 ders) | we are thinking of going …, cheaper than the train, but slower, we will stay; Could you send someone?, If not, I would like … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 4 · Fikirler (2 ders) | I think …, I don't think so, maybe you're right, but …; What shall we do?, How about going …?, let's … first (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 5 · Duygular (2 ders) | I'm a bit sad, because …, I'll miss …, we will talk; I passed the exam, How wonderful!, Congratulations, you deserved it (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 6 · Ev arama ve ev sahibi (2 ders) | I'm looking for a flat, shouldn't be too high, it would be better if …; When can I see …?, How much is the deposit?, Are … included? (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 7 · Resmî işler (2 ders) | I'd like to send …, How long does it take?, about …; I've lost my …, What do I need to do?, First you need to … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 8 · Şikâyet ve iade (2 ders) | they're too small for me, Can I exchange them?, Do you have the receipt?; My food is cold, Could you bring another one?, We're sorry (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 9 · Sağlıklı yaşam (2 ders) | How many times a day should I take …?, after meals, may make you sleepy; live more healthily, I've started walking, cut down on sugar (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 10 · Teknoloji sorunları (2 ders) | My phone's screen is broken, How much does the repair cost?, by tomorrow; connection is slow, turned it off and on again?, nothing has changed (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 11 · Çevre (2 ders) | a separate bin, less rubbish, everyone should pay attention; hot and dry, the lake has dropped, use less water (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 12 · Gelecek ve hayaller (2 ders) | in five years I want to start my own business, saving money, I hope I'll succeed; what would you do if you won the lottery, I would buy, I would travel (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 13 · Deneyimler (2 ders) | have you ever lived abroad, for three years, I learned a lot; the best day of my life, all my relatives, I will never forget (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 14 · Gelenekler ve anılar (2 ders) | during the festival the family gets together, we visit the elders, new clothes; we used to go to the village, my grandfather used to tell stories, I miss those days (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 15 · Eğitim (2 ders) | I study engineering at university, hard but interesting, my exams start next month; a language course, twice a week, our teacher is patient (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 16 · Spor ve boş zaman (2 ders) | in my free time I play football, a match on Sundays, our team won; I started painting, this hobby relaxes me, what do you do (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 17 · Medya ve internet (2 ders) | I usually read the news on the internet, not every piece of news is true, check the source; three hours a day, cut down, turn off my phone (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 18 · Rica ve kibarlık (2 ders) | could you help me, I need to translate this letter, I owe you one; will you come this evening, I'd love to but unfortunately, another day (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 19 · İş arama (2 ders) | I saw this job ad, an experienced accountant, I sent my CV; I like teamwork, I stay calm, develop myself (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 20 · Komşular (2 ders) | a new family moved in next door, I took them a cake, warm people; the upstairs neighbour, I talked politely, now it's quieter (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 21 · Yemek pişirmek (2 ders) | chop the onions, cook for ten minutes, add salt and pepper; I burned the dinner, I'd forgotten, luckily (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 22 · Evcil hayvanlar (2 ders) | we adopted a dog from a shelter, I take him to the park, love playing with him; hasn't eaten for two days, the vet gave her medicine, she looks better (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 23 · Şehirde ulaşım (2 ders) | I go to work by metro, the metro gets crowded, taking the bus is faster; stuck in traffic, there had been an accident, late for the meeting (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 24 · Arkadaşlık (2 ders) | I ran into an old friend, we hadn't seen each other since school, we exchanged numbers; we argued, didn't speak, I apologised and we made up (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 25 · Kutlamalar (2 ders) | my cousin is getting married, she has invited us, what gift to buy; a surprise party, all the relatives, surprised and cried (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 26 · Doğada (2 ders) | went camping by the lake, putting up the tent, sang around the fire; we lost our way, couldn't look at the map, a villager showed us the way (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 27 · Müzik ve hobiler (2 ders) | I've been learning the guitar for six months, I practise every day, my fingers hurt; my favourite singer's concert, tickets had sold out, so crowded that … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 28 · Para ve tasarruf (2 ders) | I'm saving for the summer holiday, I put a tenth of my salary aside, I eat out less; I lent money to a friend, he had promised, he still hasn't paid it back (uyarlama) | taslak (needs_native_review) |
| | A1 dilbilgisi 2 · there is/are, a/an/the ve çoğul, in/on/at (3 ders, 2026-12-03) | There is a cat / There are three books, Is there…?, There is no…; an apple, an hour, the; men, women, children; in/on/at yer ve zaman (at 7, on Monday, in June, at night) — beş İngilizce kursa aynı tanımdan (`scripts/generate_english_grammar.py`) | taslak (needs_native_review) |
| | A2 dilbilgisi 3 · Present Perfect, some/any, phrasal verbs (3 ders, 2026-12-03) | Have you ever…?, never, for/since, belli zamanda Past Simple; some/any, much/many, a lot of; get up, turn on/off, look for, put on, Turn it off | taslak (needs_native_review) |
| | A1 dilbilgisi 3 · me/my/his/her, Present Continuous, this/that (3 ders, 2026-12-03) | me, him, them; my, his, her, their, Ali's; I'm working (şu an) ↔ I work (her gün); this/these, that/those | taslak (needs_native_review) |
| | B1 dilbilgisi 4 · edilgen, used to, -ing / to (3 ders, 2026-12-03) | is made, was built, will be sent, by; I used to…, didn't use to, be used to + -ing; enjoy/finish + -ing, want/decide + to, edattan sonra -ing | taslak (needs_native_review) |
| | A2 dilbilgisi 4 · should/have to, -ly zarflar, too/enough (3 ders, 2026-12-03) | should, have to, had to, don't have to ≠ mustn't; slowly, carefully, good → well, hard; too hot ≠ very hot, old enough, enough money, too many | taslak (needs_native_review) |
| | B1 dilbilgisi 5 · might/may, Present Perfect Continuous, onay soruları (3 ders, 2026-12-03) | It might rain, may not, can't be, Maybe; I've been waiting for an hour, How long have you been…?, I've known (know -ing almaz); isn't it?, don't you?, doesn't she?, aren't I? | taslak (needs_native_review) |
| | A1 dilbilgisi 4 · was/were, sıklık zarfları, like / would like (3 ders, 2026-12-03) | I was, they were, wasn't, Was…?, there was/were; always > usually > often > sometimes > never (fiilden önce, be'den sonra), How often…?; I like tea ≠ I'd like a tea, Would you like…? | taslak (needs_native_review) |
| | B1 dilbilgisi 6 · although/however/despite, So do I / Neither do I, I wish (3 ders, 2026-12-03) | Although + cümle, However, …, Despite + isim/-ing; So do I, So am I, Neither can I, Me too / Me neither; I wish I had / were / could, I wish I had done | taslak (needs_native_review) |
| | A2 dilbilgisi 5 · already/yet/just, mine/yours/whose, into/across/through (3 ders, 2026-12-03) | I've already…, I haven't … yet, has just left; mine, yours, hers, Whose…? (whose ≠ who's); into ↔ out of, across, through, up/down, along | taslak (needs_native_review) |
| | B1 dilbilgisi 7 · If I had known, make/do, so/such … that (3 ders, 2026-12-03) | If + had + V3, would have + V3 (üç koşul karşılaştırması); make a mistake/decision/money ↔ do homework/the dishes/the shopping; so tired that…, such a nice day that…, so ≠ too | taslak (needs_native_review) |
| | A2 dilbilgisi 6 · gelecek planları, myself/each other, one/ones (3 ders, 2026-12-03) | I'm meeting Ali tomorrow (am/is/are + -ing + zaman sözcüğü) ↔ will (tahmin, anlık karar); myself…themselves, by myself, I did it myself, each other ≠ themselves; the red one, bigger ones, Which one? | taslak (needs_native_review) |
| | B1 dilbilgisi 8 · must be/can't be, have something done, had better/would rather (3 ders, 2026-12-03) | must be (≈kesin) > might/may/could be > can't be (mustn't değil); have/get + nesne + V3 (I had my hair cut ≠ I cut my hair); You'd better (not) + yalın fiil, I'd rather + fiil (than + fiil) | taslak (needs_native_review) |
| | A2 dilbilgisi 7 · bored/boring, edat + -ing, both/either/neither (3 ders, 2026-12-03) | -ed (hissettiğim) ↔ -ing (hissettiren), I'm boring tuzağı; good at / afraid of / thanks for / instead of / before + -ing; both + çoğul, neither (+ olumlu fiil), either, either … or, neither … nor | taslak (needs_native_review) |
| | B1 dilbilgisi 9 · should have/could have, will be -ing / will have done, be/get used to (3 ders, 2026-12-03) | should(n't) have + V3 (pişmanlık), could have + V3, 'should of' hatası; This time tomorrow I'll be -ing, By six I'll have + V3, Will you be using…?; be used to + -ing ↔ get used to ↔ used to + fiil | taslak (needs_native_review) |
| | A1 dilbilgisi 5 · 's, have got, Let's (3 ders, 2026-12-04) | Ali's bag, my parents' house, the children's toys, Ali's = Ali is; I've got / She's got, Have you got…? — Yes, I have; Let's (not) + fiil, Shall we…?, Why don't we…?, Good idea! | taslak (needs_native_review) |
| | B1 dilbilgisi 10 · , who …, / unless, in case, as long as / to, in order to, so that (3 ders, 2026-12-04) | virgüllü ilgi cümlesi (that yok; which = bütün cümle); unless = if … not, in case (önlem) ≠ if, as long as / provided that + şimdiki zaman; to / in order to + fiil ('for buy' yok), so that + can/could, so as not to | taslak (needs_native_review) |
| | A2 dilbilgisi 8 · want you to, the best … ever, a few/a little (3 ders, 2026-12-04) | want/ask/tell + kişi + (not) to + fiil ('want that you' yok); the best/worst … I've ever + V3, It's the first time I've + V3; a few/a little (olumlu) ↔ few/little (yetersiz) | taslak (needs_native_review) |
| | B1 dilbilgisi 11 · edilgen zamanlar, be supposed to, dolaylı sorular (3 ders, 2026-12-04) | is being / has been / will be / must be + V3, by …; be supposed to (kural/plan), was supposed to (olmadı), not supposed to; Can you tell me where the station is?, do/does düşer, if/whether, I wonder… | taslak (needs_native_review) |
| | A1 dilbilgisi 6 · Did you…?, there was/were, ago/last (3 ders, 2026-12-04) | Did + yalın fiil, Yes, I did; Where/What/When did…?, was/were ile did yok; There was/were, wasn't/weren't, Was there…?; two days ago, last night/week (the/on yok), yesterday morning | taslak (needs_native_review) |
| | B1 dilbilgisi 12 · Past Perfect, phrasal verbs 2, as … as / the more … (3 ders, 2026-12-04) | had + V3 (önceki geçmiş), When I arrived she left ≠ had left; give up, look after, find out, put off, turn down (turn it down; look after her); as … as, not as … as, the same as, the more …, the better … | taslak (needs_native_review) |
| | A2 dilbilgisi 9 · özne/nesne soruları, will (teklif/söz), go + -ing (3 ders, 2026-12-04) | Who called you? (did yok) ↔ Who did you call?, What happened?; I'll carry it, Shall I…?, I promise I won't…, anlık karar ↔ going to; go swimming/shopping/fishing (to yok), play football, do yoga | taslak (needs_native_review) |
| | B1 dilbilgisi 13 · mustn't / don't have to, make/let, wish + would (3 ders, 2026-12-04) | mustn't (yasak) ≠ don't have to / needn't (gerek yok), didn't have to, wasn't allowed to; make/let + kişi + yalın fiil, allow + to, be allowed to; I wish you would(n't)…, I wish I could, If only…! | taslak (needs_native_review) |
| | A2 dilbilgisi 10 · Present Perfect / Past Simple, much bigger, for/during/while/until (3 ders, 2026-12-04) | I've been (deneyim) ↔ I went in 2020 (belli zaman), yesterday/ago ile Present Perfect yok; much / a lot / a bit + -er ('very bigger' yok), quite/really; for + süre, during + isim, while + cümle, until | taslak (needs_native_review) |
| | B1 dilbilgisi 14 · was going to, fiil + edat, Would you mind -ing? (3 ders, 2026-12-04) | was/were going to … but (gerçekleşmeyen plan); depend on, apologise for, complain about, belong to, soruda edat sonda; Would you mind + -ing? — No, not at all; suggest/avoid/finish/keep + -ing ↔ decide/want + to | taslak (needs_native_review) |
| | A1 dilbilgisi 7 · and/but/because/so, next to/between/behind, How long/often/far (3 ders, 2026-12-04) | because (neden) ↔ so (sonuç), but (zıtlık); next to, between … and …, behind, in front of, opposite (of yok); How long (süre), How often (twice a week), How far (20 km) | taslak (needs_native_review) |
| | B1 dilbilgisi 15 · must have / can't have, stop doing / stop to do, because of / as a result (3 ders, 2026-12-04) | must / might / can't have + V3 (geçmişe tahmin), must have been; stop doing ≠ stop to do, remember to do ≠ remember doing, try to / try -ing; because + cümle, because of / due to + isim, so, As a result, | taslak (needs_native_review) |
| | A2 dilbilgisi 11 · faster / more carefully, Could you / May I, first/then/finally (3 ders, 2026-12-04) | fast → faster, carefully → more carefully, well → better, badly → worse; Can/Could you…? (rica), Can/Could/May I…? (izin), 'May you' yok; First, Then, After that, Finally (then ≠ than) | taslak (needs_native_review) |
| | B1 dilbilgisi 16 · when I arrive, all/most/none of, could / managed to (3 ders, 2026-12-04) | when / as soon as / before / until + şimdiki zaman (gelecek anlamı); all/most/some/none/each of + the/my/us, Most people (of yok), none of + olumlu fiil; could (genel yetenek) ↔ was able to / managed to (tek başarı), will be able to | taslak (needs_native_review) |
| | A1 dilbilgisi 8 · düzensiz çoğullar, tarihler, like -ing / want to (3 ders, 2026-12-04) | men, women, children, people, teeth, feet, mice, sheep; first/second/third … twenty-first, on the 5th of May, in May; like/love/hate + -ing, want + to | taslak (needs_native_review) |
| | B1 dilbilgisi 17 · the man I spoke to, even though / even if, get (3 ders, 2026-12-04) | edatla biten ilgi cümlesi (the house I grew up in; resmî: in which / to whom); even though (gerçek) ↔ even if (olası); get + isim (almak), + sıfat (olmak), + yer (varmak: get home) | taslak (needs_native_review) |
| | A2 dilbilgisi 12 · decide to, a friend of mine, too many / not enough (3 ders, 2026-12-04) | decide/hope/plan/learn/agree/refuse + to, decide not to; a friend of mine ('a my friend' yok), a cousin of Ali's; too many + çoğul, too much + sayılamayan, enough + isim, a lot of | taslak (needs_native_review) |
| | B1 dilbilgisi 18 · It's easy to…, özne olarak -ing, whatever/wherever (3 ders, 2026-12-04) | It's easy/hard/important to…, It's kind of you to…, I'm happy to…; Swimming is good for you (tekil fiil), No smoking; whatever/wherever/whenever/whoever + şimdiki zaman | taslak (needs_native_review) |
| | A1 dilbilgisi 9 · can/can't, -s/-es yazımı, sıfat sırası (3 ders, 2026-12-04) | can + yalın fiil (-s/to yok), can't, Can you…? — Yes, I can; works, watches, goes, studies, plays, has; a big red car, two blue shirts (sıfat çoğul olmaz), very + sıfat | taslak (needs_native_review) |
| | B1 dilbilgisi 19 · prefer … to, birleşik sıfatlar, bağlayıcılar (3 ders, 2026-12-04) | prefer X to Y, prefer -ing to -ing, I'd prefer to … rather than; a ten-minute walk, a five-year-old boy (tekil + tire); In addition, Also, What's more, On the other hand, However, | taslak (needs_native_review) |
| | A2 dilbilgisi 13 · I think it'll…, something/anything/nothing, somebody/everywhere (3 ders, 2026-12-04) | I think + will, I don't think + will, will probably / probably won't; something (+), anything (?/not), nothing (not yok), something nice; somebody/anybody/nobody/everybody, somewhere/anywhere/nowhere/everywhere + tekil fiil | taslak (needs_native_review) |
| | B1 dilbilgisi 20 · phrasal verbs 3, It is said that…, would (geçmiş alışkanlık) (3 ders, 2026-12-04) | run out of, come up with, get on with, look forward to + -ing; It is said / believed / thought that…, He is said to be…; would + eylem (anı), used to (eylem ve durum), durum fiilleriyle would yok | taslak (needs_native_review) |
| | A1 dilbilgisi 10 · by bus / on foot, kısa cevaplar, sınıf dili (3 ders, 2026-12-04) | by bus/car/train/plane (the yok), on foot ('by foot' yok), How do you get to…?; Yes, I do / No, he isn't / Yes, I can ('Yes, I'm' yok); How do you spell…?, What does … mean?, How do you say … in English?, Can you repeat that? | taslak (needs_native_review) |
| | B1 dilbilgisi 21 · algı fiilleri, sonekler, önekler (3 ders, 2026-12-04) | see/hear/watch + kişi + yalın fiil (tamamı) / -ing (süren), to yok; -tion/-sion/-ment (fiilden isim), -ness/-ity (sıfattan isim); un-/im-/in-/dis- (değil), re- (yeniden) | taslak (needs_native_review) |
| Soranî → İngilizce | Unit 1 · پیت و دەنگەکان (4 ders) | soldan sağa; w = و (kolay), v = ڤ; q/x/c yeni; th = ث/ذ; i ≈ bizroke, ee ≈ ی, oo ≈ وو | **26/26** |
| | Unit 2–5 · selam, tanışma, sayılar, aile, renkler, yiyecek, kafe, günler, saat | **ـێک → a/an, ـەکە → the** (ikisi de isimden önce); ezafe tersine (ناوم → my name, کڵاوی سوور → a red hat); he/she ayrımı | |
| | A1 · geniş zaman, geçmiş, gelecek, emir, sorular | دە- → -s/don't; geçmişte iyelik ekli özne yok (نانم خوارد → I ate bread); «سبەینێ دەچم» → will; tek emir biçimi; do-support | |
| | A1–B1 cümle, hikâyeler, C1 sağlık | Tatoeba (60), LIDA (30), Storybooks Canada (40), TICO-19 (15) | taslak (needs_native_review) |
| | A2 dilbilgisi (2 ders) | yapabilmek, gerekmek, karşılaştırma — Soranî açıklamalı uyarlama | taslak (needs_native_review) |
| | A2 dilbilgisi 2 · Geçmişte süren olaylar (2 ders) | was/were + -ing; when + simple past, while + past continuous (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 3 · Şehirde (2 ders) | yol sorma ve alışveriş — tr-en kursundan uyarlama | taslak (needs_native_review) |
| | A1 ünite 4 · Sağlık (2 ders) | My head hurts / I have a headache; I'm ill; I need a doctor; pharmacy; Get well soon! | taslak (needs_native_review) |
| | A1 ünite 5 · Hava ve mevsimler (2 ders) | What's the weather like?, It's snowing (boş it); spring, summer, autumn, winter; in winter (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 6 · Meslekler ve iş (2 ders) | What do you do?, I'm a teacher (a/an); Where do you work?, at a school, she works (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 7 · Ulaşım (2 ders) | How do you get to work?, by bus (the yok), on foot; Where is the bus stop?, A ticket to London (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 8 · Boş zaman (2 ders) | What do you like doing?, I like reading (-ing); at the weekend, always / sometimes / never (+ olumlu fiil) (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 9 · Evde (2 ders) | Where's your mum? In the kitchen (is gerekli); Who washes the dishes? — My dad does (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 10 · Giysiler (2 ders) | What are you wearing? I'm wearing a red shirt (renk önde, trousers çoğul); Put on / Take off your coat! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 11 · Aylar ve kutlamalar (2 ders) | When's your birthday? on the 5th of March / in March; Happy birthday!, Can you come to my party? (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 12 · Tatil (2 ders) | Where did you go? I went to the seaside; How was it? It was great! (went/swam/ate) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 1 · Ev kiralamak (2 ders) | I'm looking for a flat, It has two bedrooms; bigger than / more expensive (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 2 · İş görüşmesi (2 ders) | I've been a cook for three years, I'd like to work here; from eight to five, When can you start? (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 3 · Kayıp eşya (2 ders) | I lost my bag (lose → lost), while I was going home; a small black bag (sıfat sırası), If you find it, please call me (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 4 · Randevu almak (2 ders) | I'd like to make an appointment, Is tomorrow at ten OK?; I can't come, Can we move it to Monday?, I'll be ten minutes late (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 5 · Bankada (2 ders) | I'd like to open a bank account, What documents do I need?; fill in, write, sign (imperative + please) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 6 · Doktorda (2 ders) | I've had a headache for three days, for / since; You should rest, twice a day, plenty of water (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 7 · Postanede (2 ders) | I'd like to send this package, How much does it cost?, When will it arrive?; didn't arrive, two weeks ago (uyarlama) | taslak (needs_native_review) |
| | B1 dilbilgisi · b1.g1 koşul cümleleri (gerçek / gerçek dışı), b1.g2 ilgi cümleleri (özne / nesne-yer), b1.g3 dolaylı anlatım (bildirme / soru-rica) (6 ders) | yan oturumda yazıldı, A2 üretici + fdrv uyarlama | taslak (needs_native_review) |
| | B1 ünite 1 · İş yerinde (2 ders) | I was late for the meeting because …, need to … by tomorrow; formal email: Dear Mr …, I am writing to you about, attached, Kind regards (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 2 · Olaylar ve haberler (2 ders) | while I was going home …, I saw an accident, nobody was hurt; they said on the news that …, may be closed, so (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 3 · Seyahat (2 ders) | we are thinking of going …, cheaper than the train, but slower, we will stay; Could you send someone?, If not, I would like … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 4 · Fikirler (2 ders) | I think …, I don't think so, maybe you're right, but …; What shall we do?, How about going …?, let's … first (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 5 · Duygular (2 ders) | I'm a bit sad, because …, I'll miss …, we will talk; I passed the exam, How wonderful!, Congratulations, you deserved it (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 6 · Ev arama ve ev sahibi (2 ders) | I'm looking for a flat, shouldn't be too high, it would be better if …; When can I see …?, How much is the deposit?, Are … included? (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 7 · Resmî işler (2 ders) | I'd like to send …, How long does it take?, about …; I've lost my …, What do I need to do?, First you need to … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 8 · Şikâyet ve iade (2 ders) | they're too small for me, Can I exchange them?, Do you have the receipt?; My food is cold, Could you bring another one?, We're sorry (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 9 · Sağlıklı yaşam (2 ders) | How many times a day should I take …?, after meals, may make you sleepy; live more healthily, I've started walking, cut down on sugar (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 10 · Teknoloji sorunları (2 ders) | My phone's screen is broken, How much does the repair cost?, by tomorrow; connection is slow, turned it off and on again?, nothing has changed (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 11 · Çevre (2 ders) | a separate bin, less rubbish, everyone should pay attention; hot and dry, the lake has dropped, use less water (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 12 · Gelecek ve hayaller (2 ders) | in five years I want to start my own business, saving money, I hope I'll succeed; what would you do if you won the lottery, I would buy, I would travel (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 13 · Deneyimler (2 ders) | have you ever lived abroad, for three years, I learned a lot; the best day of my life, all my relatives, I will never forget (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 14 · Gelenekler ve anılar (2 ders) | during the festival the family gets together, we visit the elders, new clothes; we used to go to the village, my grandfather used to tell stories, I miss those days (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 15 · Eğitim (2 ders) | I study engineering at university, hard but interesting, my exams start next month; a language course, twice a week, our teacher is patient (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 16 · Spor ve boş zaman (2 ders) | in my free time I play football, a match on Sundays, our team won; I started painting, this hobby relaxes me, what do you do (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 17 · Medya ve internet (2 ders) | I usually read the news on the internet, not every piece of news is true, check the source; three hours a day, cut down, turn off my phone (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 18 · Rica ve kibarlık (2 ders) | could you help me, I need to translate this letter, I owe you one; will you come this evening, I'd love to but unfortunately, another day (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 19 · İş arama (2 ders) | I saw this job ad, an experienced accountant, I sent my CV; I like teamwork, I stay calm, develop myself (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 20 · Komşular (2 ders) | a new family moved in next door, I took them a cake, warm people; the upstairs neighbour, I talked politely, now it's quieter (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 21 · Yemek pişirmek (2 ders) | chop the onions, cook for ten minutes, add salt and pepper; I burned the dinner, I'd forgotten, luckily (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 22 · Evcil hayvanlar (2 ders) | we adopted a dog from a shelter, I take him to the park, love playing with him; hasn't eaten for two days, the vet gave her medicine, she looks better (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 23 · Şehirde ulaşım (2 ders) | I go to work by metro, the metro gets crowded, taking the bus is faster; stuck in traffic, there had been an accident, late for the meeting (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 24 · Arkadaşlık (2 ders) | I ran into an old friend, we hadn't seen each other since school, we exchanged numbers; we argued, didn't speak, I apologised and we made up (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 25 · Kutlamalar (2 ders) | my cousin is getting married, she has invited us, what gift to buy; a surprise party, all the relatives, surprised and cried (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 26 · Doğada (2 ders) | went camping by the lake, putting up the tent, sang around the fire; we lost our way, couldn't look at the map, a villager showed us the way (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 27 · Müzik ve hobiler (2 ders) | I've been learning the guitar for six months, I practise every day, my fingers hurt; my favourite singer's concert, tickets had sold out, so crowded that … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 28 · Para ve tasarruf (2 ders) | I'm saving for the summer holiday, I put a tenth of my salary aside, I eat out less; I lent money to a friend, he had promised, he still hasn't paid it back (uyarlama) | taslak (needs_native_review) |
| | A1 dilbilgisi 2 · there is/are, a/an/the ve çoğul, in/on/at (3 ders, 2026-12-03) | There is a cat / There are three books, Is there…?, There is no…; an apple, an hour, the; men, women, children; in/on/at yer ve zaman (at 7, on Monday, in June, at night) — beş İngilizce kursa aynı tanımdan (`scripts/generate_english_grammar.py`) | taslak (needs_native_review) |
| | A2 dilbilgisi 3 · Present Perfect, some/any, phrasal verbs (3 ders, 2026-12-03) | Have you ever…?, never, for/since, belli zamanda Past Simple; some/any, much/many, a lot of; get up, turn on/off, look for, put on, Turn it off | taslak (needs_native_review) |
| | A1 dilbilgisi 3 · me/my/his/her, Present Continuous, this/that (3 ders, 2026-12-03) | me, him, them; my, his, her, their, Ali's; I'm working (şu an) ↔ I work (her gün); this/these, that/those | taslak (needs_native_review) |
| | B1 dilbilgisi 4 · edilgen, used to, -ing / to (3 ders, 2026-12-03) | is made, was built, will be sent, by; I used to…, didn't use to, be used to + -ing; enjoy/finish + -ing, want/decide + to, edattan sonra -ing | taslak (needs_native_review) |
| | A2 dilbilgisi 4 · should/have to, -ly zarflar, too/enough (3 ders, 2026-12-03) | should, have to, had to, don't have to ≠ mustn't; slowly, carefully, good → well, hard; too hot ≠ very hot, old enough, enough money, too many | taslak (needs_native_review) |
| | B1 dilbilgisi 5 · might/may, Present Perfect Continuous, onay soruları (3 ders, 2026-12-03) | It might rain, may not, can't be, Maybe; I've been waiting for an hour, How long have you been…?, I've known (know -ing almaz); isn't it?, don't you?, doesn't she?, aren't I? | taslak (needs_native_review) |
| | A1 dilbilgisi 4 · was/were, sıklık zarfları, like / would like (3 ders, 2026-12-03) | I was, they were, wasn't, Was…?, there was/were; always > usually > often > sometimes > never (fiilden önce, be'den sonra), How often…?; I like tea ≠ I'd like a tea, Would you like…? | taslak (needs_native_review) |
| | B1 dilbilgisi 6 · although/however/despite, So do I / Neither do I, I wish (3 ders, 2026-12-03) | Although + cümle, However, …, Despite + isim/-ing; So do I, So am I, Neither can I, Me too / Me neither; I wish I had / were / could, I wish I had done | taslak (needs_native_review) |
| | A2 dilbilgisi 5 · already/yet/just, mine/yours/whose, into/across/through (3 ders, 2026-12-03) | I've already…, I haven't … yet, has just left; mine, yours, hers, Whose…? (whose ≠ who's); into ↔ out of, across, through, up/down, along | taslak (needs_native_review) |
| | B1 dilbilgisi 7 · If I had known, make/do, so/such … that (3 ders, 2026-12-03) | If + had + V3, would have + V3 (üç koşul karşılaştırması); make a mistake/decision/money ↔ do homework/the dishes/the shopping; so tired that…, such a nice day that…, so ≠ too | taslak (needs_native_review) |
| | A2 dilbilgisi 6 · gelecek planları, myself/each other, one/ones (3 ders, 2026-12-03) | I'm meeting Ali tomorrow (am/is/are + -ing + zaman sözcüğü) ↔ will (tahmin, anlık karar); myself…themselves, by myself, I did it myself, each other ≠ themselves; the red one, bigger ones, Which one? | taslak (needs_native_review) |
| | B1 dilbilgisi 8 · must be/can't be, have something done, had better/would rather (3 ders, 2026-12-03) | must be (≈kesin) > might/may/could be > can't be (mustn't değil); have/get + nesne + V3 (I had my hair cut ≠ I cut my hair); You'd better (not) + yalın fiil, I'd rather + fiil (than + fiil) | taslak (needs_native_review) |
| | A2 dilbilgisi 7 · bored/boring, edat + -ing, both/either/neither (3 ders, 2026-12-03) | -ed (hissettiğim) ↔ -ing (hissettiren), I'm boring tuzağı; good at / afraid of / thanks for / instead of / before + -ing; both + çoğul, neither (+ olumlu fiil), either, either … or, neither … nor | taslak (needs_native_review) |
| | B1 dilbilgisi 9 · should have/could have, will be -ing / will have done, be/get used to (3 ders, 2026-12-03) | should(n't) have + V3 (pişmanlık), could have + V3, 'should of' hatası; This time tomorrow I'll be -ing, By six I'll have + V3, Will you be using…?; be used to + -ing ↔ get used to ↔ used to + fiil | taslak (needs_native_review) |
| | A1 dilbilgisi 5 · 's, have got, Let's (3 ders, 2026-12-04) | Ali's bag, my parents' house, the children's toys, Ali's = Ali is; I've got / She's got, Have you got…? — Yes, I have; Let's (not) + fiil, Shall we…?, Why don't we…?, Good idea! | taslak (needs_native_review) |
| | B1 dilbilgisi 10 · , who …, / unless, in case, as long as / to, in order to, so that (3 ders, 2026-12-04) | virgüllü ilgi cümlesi (that yok; which = bütün cümle); unless = if … not, in case (önlem) ≠ if, as long as / provided that + şimdiki zaman; to / in order to + fiil ('for buy' yok), so that + can/could, so as not to | taslak (needs_native_review) |
| | A2 dilbilgisi 8 · want you to, the best … ever, a few/a little (3 ders, 2026-12-04) | want/ask/tell + kişi + (not) to + fiil ('want that you' yok); the best/worst … I've ever + V3, It's the first time I've + V3; a few/a little (olumlu) ↔ few/little (yetersiz) | taslak (needs_native_review) |
| | B1 dilbilgisi 11 · edilgen zamanlar, be supposed to, dolaylı sorular (3 ders, 2026-12-04) | is being / has been / will be / must be + V3, by …; be supposed to (kural/plan), was supposed to (olmadı), not supposed to; Can you tell me where the station is?, do/does düşer, if/whether, I wonder… | taslak (needs_native_review) |
| | A1 dilbilgisi 6 · Did you…?, there was/were, ago/last (3 ders, 2026-12-04) | Did + yalın fiil, Yes, I did; Where/What/When did…?, was/were ile did yok; There was/were, wasn't/weren't, Was there…?; two days ago, last night/week (the/on yok), yesterday morning | taslak (needs_native_review) |
| | B1 dilbilgisi 12 · Past Perfect, phrasal verbs 2, as … as / the more … (3 ders, 2026-12-04) | had + V3 (önceki geçmiş), When I arrived she left ≠ had left; give up, look after, find out, put off, turn down (turn it down; look after her); as … as, not as … as, the same as, the more …, the better … | taslak (needs_native_review) |
| | A2 dilbilgisi 9 · özne/nesne soruları, will (teklif/söz), go + -ing (3 ders, 2026-12-04) | Who called you? (did yok) ↔ Who did you call?, What happened?; I'll carry it, Shall I…?, I promise I won't…, anlık karar ↔ going to; go swimming/shopping/fishing (to yok), play football, do yoga | taslak (needs_native_review) |
| | B1 dilbilgisi 13 · mustn't / don't have to, make/let, wish + would (3 ders, 2026-12-04) | mustn't (yasak) ≠ don't have to / needn't (gerek yok), didn't have to, wasn't allowed to; make/let + kişi + yalın fiil, allow + to, be allowed to; I wish you would(n't)…, I wish I could, If only…! | taslak (needs_native_review) |
| | A2 dilbilgisi 10 · Present Perfect / Past Simple, much bigger, for/during/while/until (3 ders, 2026-12-04) | I've been (deneyim) ↔ I went in 2020 (belli zaman), yesterday/ago ile Present Perfect yok; much / a lot / a bit + -er ('very bigger' yok), quite/really; for + süre, during + isim, while + cümle, until | taslak (needs_native_review) |
| | B1 dilbilgisi 14 · was going to, fiil + edat, Would you mind -ing? (3 ders, 2026-12-04) | was/were going to … but (gerçekleşmeyen plan); depend on, apologise for, complain about, belong to, soruda edat sonda; Would you mind + -ing? — No, not at all; suggest/avoid/finish/keep + -ing ↔ decide/want + to | taslak (needs_native_review) |
| | A1 dilbilgisi 7 · and/but/because/so, next to/between/behind, How long/often/far (3 ders, 2026-12-04) | because (neden) ↔ so (sonuç), but (zıtlık); next to, between … and …, behind, in front of, opposite (of yok); How long (süre), How often (twice a week), How far (20 km) | taslak (needs_native_review) |
| | B1 dilbilgisi 15 · must have / can't have, stop doing / stop to do, because of / as a result (3 ders, 2026-12-04) | must / might / can't have + V3 (geçmişe tahmin), must have been; stop doing ≠ stop to do, remember to do ≠ remember doing, try to / try -ing; because + cümle, because of / due to + isim, so, As a result, | taslak (needs_native_review) |
| | A2 dilbilgisi 11 · faster / more carefully, Could you / May I, first/then/finally (3 ders, 2026-12-04) | fast → faster, carefully → more carefully, well → better, badly → worse; Can/Could you…? (rica), Can/Could/May I…? (izin), 'May you' yok; First, Then, After that, Finally (then ≠ than) | taslak (needs_native_review) |
| | B1 dilbilgisi 16 · when I arrive, all/most/none of, could / managed to (3 ders, 2026-12-04) | when / as soon as / before / until + şimdiki zaman (gelecek anlamı); all/most/some/none/each of + the/my/us, Most people (of yok), none of + olumlu fiil; could (genel yetenek) ↔ was able to / managed to (tek başarı), will be able to | taslak (needs_native_review) |
| | A1 dilbilgisi 8 · düzensiz çoğullar, tarihler, like -ing / want to (3 ders, 2026-12-04) | men, women, children, people, teeth, feet, mice, sheep; first/second/third … twenty-first, on the 5th of May, in May; like/love/hate + -ing, want + to | taslak (needs_native_review) |
| | B1 dilbilgisi 17 · the man I spoke to, even though / even if, get (3 ders, 2026-12-04) | edatla biten ilgi cümlesi (the house I grew up in; resmî: in which / to whom); even though (gerçek) ↔ even if (olası); get + isim (almak), + sıfat (olmak), + yer (varmak: get home) | taslak (needs_native_review) |
| | A2 dilbilgisi 12 · decide to, a friend of mine, too many / not enough (3 ders, 2026-12-04) | decide/hope/plan/learn/agree/refuse + to, decide not to; a friend of mine ('a my friend' yok), a cousin of Ali's; too many + çoğul, too much + sayılamayan, enough + isim, a lot of | taslak (needs_native_review) |
| | B1 dilbilgisi 18 · It's easy to…, özne olarak -ing, whatever/wherever (3 ders, 2026-12-04) | It's easy/hard/important to…, It's kind of you to…, I'm happy to…; Swimming is good for you (tekil fiil), No smoking; whatever/wherever/whenever/whoever + şimdiki zaman | taslak (needs_native_review) |
| | A1 dilbilgisi 9 · can/can't, -s/-es yazımı, sıfat sırası (3 ders, 2026-12-04) | can + yalın fiil (-s/to yok), can't, Can you…? — Yes, I can; works, watches, goes, studies, plays, has; a big red car, two blue shirts (sıfat çoğul olmaz), very + sıfat | taslak (needs_native_review) |
| | B1 dilbilgisi 19 · prefer … to, birleşik sıfatlar, bağlayıcılar (3 ders, 2026-12-04) | prefer X to Y, prefer -ing to -ing, I'd prefer to … rather than; a ten-minute walk, a five-year-old boy (tekil + tire); In addition, Also, What's more, On the other hand, However, | taslak (needs_native_review) |
| | A2 dilbilgisi 13 · I think it'll…, something/anything/nothing, somebody/everywhere (3 ders, 2026-12-04) | I think + will, I don't think + will, will probably / probably won't; something (+), anything (?/not), nothing (not yok), something nice; somebody/anybody/nobody/everybody, somewhere/anywhere/nowhere/everywhere + tekil fiil | taslak (needs_native_review) |
| | B1 dilbilgisi 20 · phrasal verbs 3, It is said that…, would (geçmiş alışkanlık) (3 ders, 2026-12-04) | run out of, come up with, get on with, look forward to + -ing; It is said / believed / thought that…, He is said to be…; would + eylem (anı), used to (eylem ve durum), durum fiilleriyle would yok | taslak (needs_native_review) |
| | A1 dilbilgisi 10 · by bus / on foot, kısa cevaplar, sınıf dili (3 ders, 2026-12-04) | by bus/car/train/plane (the yok), on foot ('by foot' yok), How do you get to…?; Yes, I do / No, he isn't / Yes, I can ('Yes, I'm' yok); How do you spell…?, What does … mean?, How do you say … in English?, Can you repeat that? | taslak (needs_native_review) |
| | B1 dilbilgisi 21 · algı fiilleri, sonekler, önekler (3 ders, 2026-12-04) | see/hear/watch + kişi + yalın fiil (tamamı) / -ing (süren), to yok; -tion/-sion/-ment (fiilden isim), -ness/-ity (sıfattan isim); un-/im-/in-/dis- (değil), re- (yeniden) | taslak (needs_native_review) |
| Soranî → Türkçe | A0–A1 (16 ders; Türkçe→Farsça kursunun yapısından Soranî öğrenciye uyarlandı) | ح/ع/ق/غ Türkçede yok (hesap, saat, kitap); bizroke ≈ ı; -m iyelik ve şahıs ekleri Soranîyle aynı mantık (annem = دایکم, iyiyim = باشم); renk/sıfat önde (گوڵی سوور → kırmızı gül); çarşamba/perşembe ≈ چوارشەممە/پێنجشەممە; olumsuzluk fiilin içinde (-me-) | **29/29** |
| | A1–B1 hikâyeler | LIDA Stories (30), Storybooks Canada (40) — Tatoeba'da Soranî–Türkçe çift yok | taslak (needs_native_review) |
| | A2 dilbilgisi (2 ders) | yapabilmek, gerekmek, karşılaştırma (-ebil/-eme/-meli, daha/en); öğrencinin dilindeki karşılıklarla | taslak (needs_native_review) |
| | A2 dilbilgisi 2 · Geçmişte süren olaylar (2 ders) | -(I)yor + -du: okuyordum (= دەمخوێندەوە); geldiğimde, okurken | taslak (needs_native_review) |
| | A1 ünite 3 · Şehirde (2 ders) | yol sorma ve alışveriş — en-tr kursundan uyarlama | taslak (needs_native_review) |
| | A1 ünite 4 · Sağlık (2 ders) | Başım ağrıyor (-ım = ـم); Hastayım; Doktora gitmem lazım; eczane; Geçmiş olsun! | taslak (needs_native_review) |
| | A1 ünite 5 · Hava ve mevsimler (2 ders) | Hava nasıl?, Kar yağıyor; ilkbahar, yaz, sonbahar, kış; kışın (= لە زستاندا) | taslak (needs_native_review) |
| | A1 ünite 6 · Meslekler ve iş (2 ders) | Ne iş yapıyorsun?, Öğretmenim (-im = ـم); Nerede çalışıyorsun?, okulda (= لە قوتابخانە) | taslak (needs_native_review) |
| | A1 ünite 7 · Ulaşım (2 ders) | İşe neyle gidiyorsun?, otobüsle (-(y)lA = بە); Ankara'ya bir bilet (-(y)A = بۆ) | taslak (needs_native_review) |
| | A1 ünite 8 · Boş zaman (2 ders) | Ne yapmayı seversin?, Müziği / okumayı severim (-(y)I); hafta sonu, her zaman / bazen / hiç + olumsuz fiil (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 9 · Evde (2 ders) | Annen nerede? Mutfakta (-DA); Bulaşıkları kim yıkar?, evi (-(y)I) (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 10 · Giysiler (2 ders) | Ne giyiyorsun? Kırmızı bir gömlek (renk + bir); Montunu giy!, çıkar! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 11 · Aylar ve kutlamalar (2 ders) | Doğum günün ne zaman? 5 Mart'ta, martta; Doğum günün kutlu olsun! / İyi ki doğdun!, Partime gelir misin? (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 12 · Tatil (2 ders) | Tatilde nereye gittin? gittim (-DI); Nasıldı? Çok güzeldi!, yüzdük (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 1 · Ev kiralamak (2 ders) | Kiralık ev arıyorum, iki yatak odası var; ötekinden daha büyük ama daha pahalı (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 2 · İş görüşmesi (2 ders) | Üç yıldır aşçıyım, Burada çalışmak istiyorum; sekizden beşe kadar, Maaş ne kadar? (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 3 · Kayıp eşya (2 ders) | Çantamı kaybettim, eve giderken; küçük, siyah bir çanta, içinde … vardı, Bulursanız lütfen beni arayın (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 4 · Randevu almak (2 ders) | Randevu almak istiyorum, uygun mu?, olur / olsun; gelemem, pazartesiye alabilir miyiz?, geç kalacağım (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 5 · Bankada (2 ders) | Banka hesabı açmak istiyorum, Hangi belgeler gerekiyor?; doldurun, yazın, imzalayın (-(y)In) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 6 · Doktorda (2 ders) | Üç gündür başım ağrıyor, -den beri; dinlenmelisiniz (-meli), günde iki kez, bol su için (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 7 · Postanede (2 ders) | Bu paketi Erbil'e göndermek istiyorum, Ne kadar tutar?, varır; Paketim gelmedi, iki hafta önce (uyarlama) | taslak (needs_native_review) |
| | B1 dilbilgisi · b1.g1 koşul cümleleri (gerçek / gerçek dışı), b1.g2 ilgi cümleleri (özne / nesne-yer), b1.g3 dolaylı anlatım (bildirme / soru-rica) (6 ders) | yan oturumda yazıldı, A2 üretici + fdrv uyarlama | taslak (needs_native_review) |
| | B1 ünite 1 · İş yerinde (2 ders) | Toplantıya geç kaldım çünkü …, bitirmem gerekiyor; resmî e-posta: Sayın … Bey, … hakkında yazıyorum, Ekte …, Saygılarımla (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 2 · Olaylar ve haberler (2 ders) | eve dönerken …, bir kaza gördüm, neyse ki kimse yaralanmadı; haberlerde … yağacağını söylediler, kapalı olabilir, bu yüzden (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 3 · Seyahat (2 ders) | … gitmeyi düşünüyoruz, trenden daha ucuz ama daha yavaş, kalacağız; gönderebilir misiniz?, olmazsa (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 4 · Fikirler (2 ders) | bence, öyle düşünmüyorum, belki haklısın ama …; ne yapalım?, … gitsek nasıl olur?, önce … bakalım (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 5 · Duygular (2 ders) | üzgünüm çünkü …, -I özleyeceğim, konuşacağız; sınavı geçtim, ne güzel, sevindim, tebrikler, hak ettin (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 6 · Ev arama ve ev sahibi (2 ders) | … arıyorum, olmamalı, -sa daha iyi olur; ne zaman görebilirim?, depozito ne kadar?, kiraya dahil mi? (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 7 · Resmî işler (2 ders) | … göndermek istiyorum, ne kadar sürer?, yaklaşık; … kaybettim, ne yapmam gerekiyor?, önce … gitmeniz gerekiyor (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 8 · Şikâyet ve iade (2 ders) | bana küçük geldi, değiştirebilir miyim?, fişiniz var mı?; yemeğim soğuk, getirebilir misiniz?, özür dileriz (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 9 · Sağlıklı yaşam (2 ders) | günde kaç kez almalıyım?, yemekten sonra, uyku yapabilir; daha sağlıklı yaşamak, yürümeye başladım, azaltmam gerekiyor (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 10 · Teknoloji sorunları (2 ders) | ekranı kırıldı, tamiri kaça olur?, yarına kadar hazır; bağlantım yavaş, kapatıp açtınız mı?, hiçbir şey değişmedi (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 11 · Çevre (2 ders) | ayrı bir kutuya, daha az çöp, herkes dikkat etmeli; sıcak ve kurak geçti, göldeki su azaldı, daha az su (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 12 · Gelecek ve hayaller (2 ders) | beş yıl sonra kendi işimi kurmak istiyorum, para biriktiriyorum, umarım başarırım; piyangoyu kazansaydın, alırdım, gezerdim (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 13 · Deneyimler (2 ders) | hiç yurt dışında yaşadın mı, üç yıl Almanya'da yaşadım, çok şey öğrendim; hayatımın en güzel günü, bütün akrabalarım, hiç unutmayacağım (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 14 · Gelenekler ve anılar (2 ders) | bayramda bütün aile bir araya gelir, büyükleri ziyaret ederiz, yeni kıyafetler; çocukken köye giderdik, dedem masallar anlatırdı, o günleri özlüyorum (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 15 · Eğitim (2 ders) | üniversitede mühendislik okuyorum, zor ama ilginç, sınavlarım başlıyor; dil kursu, haftada iki kez, öğretmenimiz sabırlı (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 16 · Spor ve boş zaman (2 ders) | boş zamanlarımda futbol oynarım, pazar günleri maç, takımımız kazandı; resim yapmaya başladım, bu hobi beni rahatlatıyor, ne yaparsın (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 17 · Medya ve internet (2 ders) | haberleri internetten okurum, her haber doğru değil, kaynağını kontrol etmek gerekir; günde üç saat, azaltmalıyım, telefonu kapatmayı deniyorum (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 18 · Rica ve kibarlık (2 ders) | yardım edebilir misin, mektubu çevirmem gerekiyor, sana borçluyum; bu akşam bize gelir misin, çok isterdim ama maalesef, başka bir gün (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 19 · İş arama (2 ders) | bu ilanı gördüm, deneyimli bir muhasebeci, özgeçmişimi gönderdim; takım çalışması, sakin kalırım, kendimi geliştirmek (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 20 · Komşular (2 ders) | yan daireye yeni bir aile taşındı, kek götürdüm, sıcakkanlı; üst kattaki komşu, kibarca konuştum, artık daha sessiz (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 21 · Yemek pişirmek (2 ders) | soğanları doğra, on dakika pişir, tuz ve biber koy; yemeği yaktım, unutmuşum, neyse ki (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 22 · Evcil hayvanlar (2 ders) | barınaktan köpek sahiplendik, parka götürüyorum, onunla oynamayı seviyor; iki gündür yemiyor, veteriner ilaç verdi, daha iyi görünüyor (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 23 · Şehirde ulaşım (2 ders) | işe metroyla gidiyorum, metro kalabalık oluyor, otobüse binmek daha hızlı; trafikte kaldım, kaza olmuş, toplantıya geç kaldım (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 24 · Arkadaşlık (2 ders) | eski bir arkadaşıma rastladım, birbirimizi görmemiştik, numaralarımızı paylaştık; tartıştık, hiç konuşmadık, özür diledim ve barıştık (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 25 · Kutlamalar (2 ders) | kuzenim evleniyor, düğününe davet etti, ne hediye alacağımı bilmiyorum; sürpriz parti, bütün akrabalar, şaşırdı ve ağladı (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 26 · Doğada (2 ders) | göl kenarında kamp, çadırı kurmak, ateşin başında şarkı; yürürken yolumuzu kaybettik, haritaya bakamadık, köylü yolu gösterdi (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 27 · Müzik ve hobiler (2 ders) | altı aydır gitar öğreniyorum, her gün pratik yapıyorum, parmaklarım acıyordu; sevdiğim şarkıcının konseri, biletler tükenmişti, o kadar kalabalıktı ki … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 28 · Para ve tasarruf (2 ders) | yaz tatili için para biriktiriyorum, maaşımın onda birini kenara koyuyorum, daha az dışarıda yiyorum; borç verdim, söz vermişti, hâlâ geri vermedi (uyarlama) | taslak (needs_native_review) |
| Kurmancî → Arapça | A0–A1 (18 ders; Türkçe→Arapça kursunun yapısından Kurmancî öğrenciye uyarlandı) | q/x/ẍ Kurmancîde zaten var (ق خ غ kolay); w = و; ث/ذ Kurmancî alıntılarda s/z; zayend Kurmancîde izafede, Arapçada sıfat ve «bu»da; gelo ↔ هَلْ; Kurmancî gün adları da sayılardan (yek-şem ↔ الْأَحَد); ergatif geçmiş ↔ Arapça mazi | **33/33** |
| | A1–B2 hikâyeler | LIDA Stories (30) | taslak (needs_native_review) |
| | A2 dilbilgisi (2 ders) | yapabilmek, gerekmek, karşılaştırma — Kurmancî açıklamalı uyarlama (karîn/divê, دەتوانم/دەبێت, می‌توانم/باید, أستطيع/يجب karşılıklarıyla) | taslak (needs_native_review) |
| | A2 dilbilgisi 2 · Geçmişte süren olaylar (2 ders) | كَانَ + muzari: كُنْتُ أَقْرَأُ; عِنْدَمَا / بَيْنَمَا (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 3 · Şehirde (2 ders) | yol sorma ve alışveriş — tr-ar kursundan uyarlama | taslak (needs_native_review) |
| | A1 ünite 4 · Sağlık (2 ders) | رَأْسِي يُؤْلِمُنِي؛ أَنَا مَرِيضٌ/مَرِيضَةٌ؛ أَحْتَاجُ إِلَى طَبِيبٍ؛ صَيْدَلِيَّة؛ سَلَامَتُكَ | taslak (needs_native_review) |
| | A1 ünite 5 · Hava ve mevsimler (2 ders) | كَيْفَ الطَّقْسُ؟، تُثْلِجُ؛ الرَّبِيع، الصَّيْف، الْخَرِيف، الشِّتَاء؛ فِي الشِّتَاءِ (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 6 · Meslekler ve iş (2 ders) | مَا عَمَلُكَ؟، أَنَا مُعَلِّمٌ / مُعَلِّمَةٌ; أَيْنَ تَعْمَلُ؟، فِي مَدْرَسَةٍ (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 7 · Ulaşım (2 ders) | كَيْفَ تَذْهَبُ؟، بِالْحَافِلَةِ، مَشْيًا; أَيْنَ مَوْقِفُ الْحَافِلَاتِ؟، تَذْكِرَةٌ إِلَى بَغْدَادَ (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 8 · Boş zaman (2 ders) | مَاذَا تُحِبُّ؟، أُحِبُّ الْقِرَاءَةَ؛ نِهَايَةُ الْأُسْبُوعِ، دَائِمًا / أَحْيَانًا / لَا … أَبَدًا (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 9 · Evde (2 ders) | أَيْنَ أُمُّكَ؟ فِي الْمَطْبَخِ؛ مَنْ يَغْسِلُ الصُّحُونَ؟ (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 10 · Giysiler (2 ders) | مَاذَا تَلْبَسُ؟ قَمِيصًا أَحْمَرَ (حَمْرَاء)؛ اِلْبَسْ مِعْطَفَكَ! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 11 · Aylar ve kutlamalar (2 ders) | مَتَى عِيدُ مِيلَادِكَ؟ (آذَار / مَارِس)؛ عِيدُ مِيلَادٍ سَعِيدٌ! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 12 · Tatil (2 ders) | إِلَى أَيْنَ ذَهَبْتَ؟؛ كَيْفَ كَانَتْ؟ كَانَ الْجَوُّ حَارًّا (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 1 · Ev kiralamak (2 ders) | أَبْحَثُ عَنْ شَقَّةٍ؛ أَكْبَرُ مِنْ تِلْكَ، لٰكِنَّهَا أَغْلَى (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 2 · İş görüşmesi (2 ders) | أَعْمَلُ طَبَّاخًا مُنْذُ ثَلَاثِ سَنَوَاتٍ، أُرِيدُ أَنْ أَعْمَلَ هُنَا؛ مِنَ الثَّامِنَةِ إِلَى الْخَامِسَةِ، كَمِ الرَّاتِبُ؟ (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 3 · Kayıp eşya (2 ders) | فَقَدْتُ حَقِيبَتِي، بَيْنَمَا كُنْتُ عَائِدًا؛ سَوْدَاءُ (أَفْعَل → فَعْلَاء)، كَانَتْ فِيهَا، إِذَا وَجَدْتُمُوهَا … (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 4 · Randevu almak (2 ders) | أُرِيدُ أَنْ آخُذَ مَوْعِدًا، مُنَاسِبٌ؟، يُمْكِنُ؛ لَا أَسْتَطِيعُ أَنْ آتِيَ، تَأْجِيلُ الْمَوْعِدِ، سَأَتَأَخَّرُ (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 5 · Bankada (2 ders) | أُرِيدُ أَنْ أَفْتَحَ حِسَابًا مَصْرِفِيًّا، تَحْتَاجُ إِلَى …؛ امْلَأْ، اُكْتُبْ، وَقِّعْ (emir) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 6 · Doktorda (2 ders) | عِنْدِي صُدَاعٌ مُنْذُ ثَلَاثَةِ أَيَّامٍ، مُنْذُ مَتَى؟؛ يَجِبُ أَنْ تَرْتَاحَ، مَرَّتَيْنِ (ikil)، اِشْرَبْ (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 7 · Postanede (2 ders) | أُرِيدُ أَنْ أُرْسِلَ هٰذَا الطَّرْدَ، كَمْ تَكْلِفَتُهُ؟، يَصِلُ؛ لَمْ يَصِلْ طَرْدِي، قَبْلَ أُسْبُوعَيْنِ (uyarlama) | taslak (needs_native_review) |
| | B1 dilbilgisi · b1.g1 koşul cümleleri (gerçek / gerçek dışı), b1.g2 ilgi cümleleri (özne / nesne-yer), b1.g3 dolaylı anlatım (bildirme / soru-rica) (6 ders) | yan oturumda yazıldı, A2 üretici + fdrv uyarlama | taslak (needs_native_review) |
| | B1 ünite 1 · İş yerinde (2 ders) | تَأَخَّرْتُ عَنِ الِاجْتِمَاعِ لِأَنَّ …، بِحُلُولِ الْغَدِ؛ رِسَالَة رَسْمِيَّة: السَّيِّدُ … الْمُحْتَرَمُ، بِخُصُوصِ، مُرْفَقَة، مَعَ فَائِقِ الِاحْتِرَامِ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 2 · Olaylar ve haberler (2 ders) | بَيْنَمَا كُنْتُ عَائِدًا …، رَأَيْتُ حَادِثًا، لَمْ يُصَبْ أَحَدٌ؛ قَالُوا فِي الْأَخْبَارِ إِنَّ …، قَدْ تَكُونُ …، لِذٰلِكَ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 3 · Seyahat (2 ders) | نُفَكِّرُ فِي الذَّهَابِ …، أَرْخَصُ مِنَ الْقِطَارِ، أَبْطَأُ، سَنَبْقَى؛ هَلْ يُمْكِنُكُمْ أَنْ …؟، وَإِلَّا (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 4 · Fikirler (2 ders) | فِي رَأْيِي، لَا أَظُنُّ ذٰلِكَ، رُبَّمَا أَنْتَ عَلَى حَقٍّ؛ مَاذَا نَفْعَلُ؟، مَا رَأْيُكَ أَنْ …؟، لِنَنْظُرْ أَوَّلًا (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 5 · Duygular (2 ders) | أَنَا حَزِينٌ لِأَنَّ …، سَأَشْتَاقُ إِلَى …، سَنَتَحَدَّثُ؛ نَجَحْتُ، مَا أَجْمَلَ هٰذَا!، فَرِحْتُ، مَبْرُوكٌ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 6 · Ev arama ve ev sahibi (2 ders) | أَبْحَثُ عَنْ شَقَّةٍ، يَجِبُ أَلَّا يَكُونَ …، سَيَكُونُ أَفْضَلَ إِذَا …؛ مَتَى يُمْكِنُنِي …؟، كَمِ التَّأْمِينُ؟، هَلْ … مَشْمُولَانِ؟ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 7 · Resmî işler (2 ders) | أُرِيدُ أَنْ أُرْسِلَ …، كَمْ يَسْتَغْرِقُ؟، حَوَالَيْ …؛ أَضَعْتُ …، مَاذَا يَجِبُ أَنْ أَفْعَلَ؟، أَوَّلًا يَجِبُ أَنْ … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 8 · Şikâyet ve iade (2 ders) | صَغِيرٌ عَلَيَّ، هَلْ يُمْكِنُنِي أَنْ أُبَدِّلَهُ؟، هَلْ مَعَكَ الْإِيصَالُ؟؛ طَعَامِي بَارِدٌ، تُحْضِرُوا وَاحِدًا آخَرَ، نَعْتَذِرُ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 9 · Sağlıklı yaşam (2 ders) | كَمْ مَرَّةً فِي الْيَوْمِ؟، بَعْدَ الْأَكْلِ، قَدْ يُسَبِّبُ النُّعَاسَ؛ بِشَكْلٍ صِحِّيٍّ أَكْثَرَ، بَدَأْتُ أَمْشِي، أُقَلِّلَ مِنْ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 10 · Teknoloji sorunları (2 ders) | انْكَسَرَتْ شَاشَةُ هَاتِفِي، كَمْ تُكَلِّفُ الصِّيَانَةُ؟، بِحُلُولِ الْغَدِ؛ الِاتِّصَالُ بَطِيءٌ، أَطْفَأْتُمْ … شَغَّلْتُمُوهُ؟، لَمْ يَتَغَيَّرْ شَيْءٌ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 11 · Çevre (2 ders) | سَلَّةٌ مُنْفَصِلَةٌ، تَقِلُّ النُّفَايَاتُ، يَنْتَبِهَ الْجَمِيعُ؛ حَارًّا وَجَافًّا، انْخَفَضَ مَاءُ الْبُحَيْرَةِ، مَاءً أَقَلَّ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 12 · Gelecek ve hayaller (2 ders) | بَعْدَ خَمْسِ سَنَوَاتٍ أُرِيدُ أَنْ …، أَدَّخِرُ الْمَالَ، أَتَمَنَّى أَنْ أَنْجَحَ؛ لَوْ رَبِحْتَ الْيَانَصِيبَ، كُنْتُ سَأَشْتَرِي، كُنْتُ سَأُسَافِرُ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 13 · Deneyimler (2 ders) | هَلْ عِشْتَ فِي الْخَارِجِ مِنْ قَبْلُ، ثَلَاثَ سَنَوَاتٍ، تَعَلَّمْتُ؛ أَجْمَلُ يَوْمٍ فِي حَيَاتِي، كُلُّ أَقَارِبِي، لَنْ أَنْسَى … أَبَدًا (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 14 · Gelenekler ve anılar (2 ders) | فِي الْعِيدِ تَجْتَمِعُ الْعَائِلَةُ، نَزُورُ الْكِبَارَ، مَلَابِسَ جَدِيدَةً؛ كُنَّا نَذْهَبُ إِلَى الْقَرْيَةِ، كَانَ جَدِّي يَحْكِي، أَشْتَاقُ إِلَى تِلْكَ الْأَيَّامِ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 15 · Eğitim (2 ders) | أَدْرُسُ الْهَنْدَسَةَ فِي الْجَامِعَةِ، صَعْبَةٌ لٰكِنَّهَا مُمْتِعَةٌ، امْتِحَانَاتِي؛ دَوْرَةُ لُغَةٍ، مَرَّتَيْنِ فِي الْأُسْبُوعِ، مُعَلِّمُنَا صَبُورٌ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 16 · Spor ve boş zaman (2 ders) | فِي وَقْتِ فَرَاغِي أَلْعَبُ كُرَةَ الْقَدَمِ، مُبَارَاة، فَازَ فَرِيقُنَا؛ بَدَأْتُ الرَّسْمَ، الْهِوَايَةُ تُرِيحُنِي، مَاذَا تَفْعَلُ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 17 · Medya ve internet (2 ders) | أَقْرَأُ الْأَخْبَارَ عَلَى الْإِنْتَرْنِتِ، لَيْسَ كُلُّ خَبَرٍ صَحِيحًا، التَّحَقُّقُ مِنَ الْمَصْدَرِ؛ ثَلَاثَ سَاعَاتٍ، أُقَلِّلَ، أُطْفِئَ الْهَاتِفَ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 18 · Rica ve kibarlık (2 ders) | هَلْ يُمْكِنُكَ أَنْ تُسَاعِدَنِي، تَرْجَمَةِ الرِّسَالَةِ، أَنَا مَدِينٌ لَكَ؛ هَلْ تَأْتِي إِلَيْنَا، لٰكِنْ لِلْأَسَفِ، فِي يَوْمٍ آخَرَ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 19 · İş arama (2 ders) | رَأَيْتُ هٰذَا الْإِعْلَانَ، مُحَاسِبٍ ذِي خِبْرَةٍ، سِيرَتِي الذَّاتِيَّةَ؛ الْعَمَلَ الْجَمَاعِيَّ، أَبْقَى هَادِئًا، أُطَوِّرَ نَفْسِي (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 20 · Komşular (2 ders) | اِنْتَقَلَتْ عَائِلَةٌ جَدِيدَةٌ، أَخَذْتُ لَهُمْ كَعْكَةً، وَدُودُونَ؛ جَارُ الطَّابِقِ الْعُلْوِيِّ، تَحَدَّثْتُ مَعَهُ بِلُطْفٍ، صَارَ أَهْدَأَ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 21 · Yemek pişirmek (2 ders) | قَطِّعِ الْبَصَلَ، اطْبُخْ عَشْرَ دَقَائِقَ، ضَعِ الْمِلْحَ؛ أَحْرَقْتُ الْعَشَاءَ، كُنْتُ قَدْ نَسِيتُ، لِحُسْنِ الْحَظِّ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 22 · Evcil hayvanlar (2 ders) | تَبَنَّيْنَا كَلْبًا مِنْ مَأْوًى، آخُذُهُ إِلَى الْحَدِيقَةِ، اللَّعِبَ مَعَهُ؛ مُنْذُ يَوْمَيْنِ، أَعْطَاهَا دَوَاءً، تَبْدُو أَفْضَلَ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 23 · Şehirde ulaşım (2 ders) | أَذْهَبُ إِلَى الْعَمَلِ بِالْمِتْرُو، مُزْدَحِمًا، رُكُوبُ الْحَافِلَةِ أَسْرَعَ؛ زَحْمَةِ السَّيْرِ، كَانَ قَدْ وَقَعَ حَادِثٌ، تَأَخَّرْتُ عَنِ الِاجْتِمَاعِ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 24 · Arkadaşlık (2 ders) | صَادَفْتُ صَدِيقًا قَدِيمًا، لَمْ نَرَ بَعْضَنَا، تَبَادَلْنَا أَرْقَامَ الْهَوَاتِفِ؛ تَشَاجَرْتُ مَعَ أَخِي، لَمْ نَتَكَلَّمْ، اعْتَذَرْتُ وَتَصَالَحْنَا (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 25 · Kutlamalar (2 ders) | سَتَتَزَوَّجُ ابْنَةُ عَمِّي، دَعَتْنَا إِلَى حَفْلِ زِفَافِهَا، أَيَّ هَدِيَّةٍ أَشْتَرِي؛ حَفْلَةً مُفَاجِئَةً، كُلَّ الْأَقَارِبِ، تَفَاجَأَتْ وَبَكَتْ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 26 · Doğada (2 ders) | خَيَّمْتُ قُرْبَ الْبُحَيْرَةِ، نَصْبُ الْخَيْمَةِ، غَنَّيْنَا حَوْلَ النَّارِ؛ ضَلَلْنَا الطَّرِيقَ، الْخَرِيطَة، دَلَّنَا قَرَوِيٌّ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 27 · Müzik ve hobiler (2 ders) | أَتَعَلَّمُ الْعَزْفَ عَلَى الْغِيتَارِ مُنْذُ سِتَّةِ أَشْهُرٍ، أَتَدَرَّبُ، أَصَابِعِي تُؤْلِمُنِي؛ حَفْلَةُ مُغَنِّيَّ الْمُفَضَّلِ، نَفِدَتِ التَّذَاكِرُ، لِدَرَجَةِ أَنَّنِي … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 28 · Para ve tasarruf (2 ders) | أَدَّخِرُ الْمَالَ لِعُطْلَةِ الصَّيْفِ، أَضَعُ عُشْرَ رَاتِبِي جَانِبًا، آكُلُ خَارِجَ الْبَيْتِ أَقَلَّ؛ أَقْرَضْتُ صَدِيقًا، كَانَ قَدْ وَعَدَ، لَمْ يُعِدْهُ حَتَّى الْآنَ (uyarlama) | taslak (needs_native_review) |
| Arapça → Kurmancî | A0–A1 (16 ders; Soranî→Kurmancî kursunun yapısından Arapça konuşan öğrenciye uyarlandı) | Arapçada olmayan p/g/v/ç/ê; Hawar'da ح → h, ع yazılmaz; navê min ↔ Arapça izafe; cinsiyet izafede (bavê / xwişka) — sıfat ve «ev» değişmez; fiil sonda (Ez nan dixwazim ↔ أريد خبزًا); ma ≈ هل; ergatif geçmiş (Min nan xwar) | **31/31** |
| | A1–B2 hikâyeler | LIDA Stories (30) | taslak (needs_native_review) |
| | A2 dilbilgisi (2 ders) | yapabilmek, gerekmek, karşılaştırma (karîn/divê, -tir/herî); öğrencinin dilindeki karşılıklarla | taslak (needs_native_review) |
| | A2 dilbilgisi 2 · Geçmişte süren olaylar (2 ders) | di- + koka borî: ez diçûm, Min pirtûk dixwend (ergatif); dema (ku) (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 3 · Şehirde (2 ders) | yol sorma ve alışveriş — tr-kmr kursundan uyarlama | taslak (needs_native_review) |
| | A1 ünite 4 · Sağlık (2 ders) | Serê min diêşe (ezafe); Ez nexweş im; Divê ez herim cem bijîşk; dermanxane; Derbas be! | taslak (needs_native_review) |
| | A1 ünite 5 · Hava ve mevsimler (2 ders) | Hewa çawa ye?, Berf dibare; bihar, havîn, payîz, zivistan; di zivistanê de (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 6 · Meslekler ve iş (2 ders) | Karê te çi ye?, Ez mamoste me / xwendekar im; Tu li ku dixebitî?, li dibistanê (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 7 · Ulaşım (2 ders) | Tu bi çi diçî?, bi otobûsê, bi peyatî; Rawestgeha otobûsê li ku ye?, Biletek bo Amedê (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 8 · Boş zaman (2 ders) | Tu ji çi hez dikî?, Ez ji muzîkê hez dikim; dawiya hefteyê, hergav / carinan / qet + olumsuz fiil (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 9 · Evde (2 ders) | Diya te li ku ye? li mitbaxê; Kî firaxan dişo? (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 10 · Giysiler (2 ders) | Tu çi li xwe dikî? kirasekî sor; Qapûtê xwe li xwe bike! (xwe) (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 11 · Aylar ve kutlamalar (2 ders) | Rojbûna te kengî ye? 5ê Adarê; Rojbûna te pîroz be! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 12 · Tatil (2 ders) | Tu çûyî ku derê? ez çûm; Çawa bû? me avjenî kir (ergatif) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 1 · Ev kiralamak (2 ders) | Ez li xaniyekî digerim; ji yê din mezintir, lê bihatir (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 2 · İş görüşmesi (2 ders) | Sê sal in ku ez aşpêj im, Ez dixwazim li vir bixebitim; ji saet heştan heta pêncan, Meaş çiqas e?, dest pê kirin (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 3 · Kayıp eşya (2 ders) | Min çenteyê xwe winda kir (ergatif), Dema ku ez diçûm malê; Çente reş û biçûk e, tê de bûn, Heke hûn bibînin … (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 4 · Randevu almak (2 ders) | Ez dixwazim randevûyekê bigirim, Sibê saet deh guncav e?, bila … be; Ez nikarim bêm, em dikarin bibin duşemê?, ez ê dereng bimînim (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 5 · Bankada (2 ders) | Ez dixwazim hesabekî bankê vekim, Çi belge pêwîst in?; vê formê tije bikin, binivîsin, îmze bikin (kibar emir -in) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 6 · Doktorda (2 ders) | Sê roj in ku serê min diêşe, ta min heye, ji kengê ve?; divê hûn bêhna xwe vedin, rojê du caran, gelek av vexwin (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 7 · Postanede (2 ders) | Ez dixwazim vê pakêtê bişînim, Bihayê wê çiqas e?, digihîje; Pakêta min nehat, Min … berê şand (ergatif) (uyarlama) | taslak (needs_native_review) |
| | B1 dilbilgisi · b1.g1 koşul cümleleri (gerçek / gerçek dışı), b1.g2 ilgi cümleleri (özne / nesne-yer), b1.g3 dolaylı anlatım (bildirme / soru-rica) (6 ders) | yan oturumda yazıldı, A2 üretici + fdrv uyarlama | taslak (needs_native_review) |
| | B1 ünite 1 · İş yerinde (2 ders) | Ez dereng mam civînê, ji ber ku …, Divê ez … heta sibê biqedînim; resmî e-name: Rêzdar birêz …, ji we re dinivîsim, di pêvekê de, bi rêz û silav (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 2 · Olaylar ve haberler (2 ders) | dema ku ez vedigeriyam …, min qezayek dît, bi kêfxweşî kes birîndar nebû; di nûçeyan de gotin ku …, dibe ku … bin, ji ber vê yekê (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 3 · Seyahat (2 ders) | em difikirin ku biçin …, ji trênê erzantir e, lê hêdîtir e, em ê … bimînin; Hûn dikarin … bişînin?, heke nebe (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 4 · Fikirler (2 ders) | bi ya min, ez wisa nafikirim, dibe ku tu rast bibêjî, lê …; em çi bikin?, em biçin …, tu çi dibêjî?, pêşî em … binêrin (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 5 · Duygular (2 ders) | ez xemgîn im, ji ber ku …, ez ê bêriya … bikim, em ê … biaxivin; min ezmûn derbas kir, çi xweş e, pîroz be, tu heqdar î (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 6 · Ev arama ve ev sahibi (2 ders) | ez li xaniyekî … digerim, divê … ne … be, heke … be, dê çêtir be; kengî dikarim … bibînim?, depozîto çiqas e?, ma … di nav kirêyê de ne? (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 7 · Resmî işler (2 ders) | ez dixwazim … bişînim, çiqas dem digire?, nêzîkî …; min … winda kir, divê ez çi bikim?, pêşî divê hûn biçin … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 8 · Şikâyet ve iade (2 ders) | ji min re biçûk in, ez dikarim … biguherînim?, fîşa we heye?; xwarina min sar e, hûn dikarin yeke din bînin?, em lêborînê dixwazin (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 9 · Sağlıklı yaşam (2 ders) | rojê çend caran bixwim?, piştî xwarinê, dibe ku xewê bîne; tenduristtir bijîm, min dest pê kir ku …, divê ez … kêm bikim (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 10 · Teknoloji sorunları (2 ders) | ekrana telefona min şikest, tamîr bi çiqasî ye?, heta sibê dê amade be; girêdana min a înternetê hêdî ye, vemirand û dîsa vêxist?, tiştek neguherî (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 11 · Çevre (2 ders) | em … diavêjin qutiyeke cuda, bi vî awayî zibil kêmtir dibe, divê her kes baldar be; germ û hişk derbas bû, ava golê kêm bû, kêmtir av (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 12 · Gelecek ve hayaller (2 ders) | piştî pênc salan ez dixwazim karê xwe vekim, pere berhev dikim, hêvîdar im ku …; heke te piyango qezenc bikira, min ê xaniyek bikiriya, ez ê li dinyayê bigeriyama (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 13 · Deneyimler (2 ders) | qet tu li derveyî welat jiyayî, sê salan li Almanyayê jiyam, gelek tiştan fêr bûm; roja herî xweş a jiyana min, hemû xizmên min, qet ji bîr nekim (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 14 · Gelenekler ve anılar (2 ders) | di cejnê de hemû malbat li hev dicive, serdana mezinan dikin, cilên nû li xwe dike; dema ez zarok bûm em diçûn gund, bapîrê min çîrok digotin, bêriya wan rojan dikim (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 15 · Eğitim (2 ders) | li zanîngehê endezyariyê dixwînim, dersên min zor in lê balkêş in, îmtîhan dest pê dikin; qursa zimên, hefteyê du caran, mamosteyê me bêhnfireh e (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 16 · Spor ve boş zaman (2 ders) | di dema xwe ya vala de futbolê dilîzim, rojên yekşemê maç, tîma me bi ser ket; min dest bi nîgarkêşiyê kir, ev hobî min rehet dike, tu çi dikî (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 17 · Medya ve internet (2 ders) | nûçeyan ji înternetê dixwînim, her nûçe ne rast e, divê mirov çavkaniyê kontrol bike; rojê sê saetan, divê ez kêm bikim, hewl didim telefonê vemirînim (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 18 · Rica ve kibarlık (2 ders) | tu dikarî alîkariya min bikî, divê ez vê nameyê wergerînim, ez deyndarê te me; tu dê îşev werî, min gelek dixwest lê mixabin, rojeke din dibe (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 19 · İş arama (2 ders) | min ev agahiya kar dît, li hesabdarekî bi tecrûbe digerin, min jînenîgariya xwe şand; ji xebata bi tîmê hez dikim, aram dimînim, xwe pêş bixim (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 20 · Komşular (2 ders) | malbateke nû bar kir mala kêleka me, min kekek ji wan re bir, mirovên pir dilgerm; cîranê qata jorîn şevê dereng muzîk, bi nezaket axivîm, niha bêdengtir e (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 21 · Yemek pişirmek (2 ders) | pêşî pîvazan hûr hûr bibire, deh deqeyan bipêje, xwê û bîber lê bike; min xwarin şewitand, min ji bîr kiribû, bextê me hebû (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 22 · Evcil hayvanlar (2 ders) | par me ji stargehekê kûçikek xwedî kir, ez wî dibim parkê, zarok hez dikin ku pê re bilîzin; du roj in pisîka min naxwe, derman da wê, baştir xuya dike (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 23 · Şehirde ulaşım (2 ders) | ez bi metroyê diçim kar, metro qelebalix dibe, siwarbûna otobusê zûtir e; saetekê di trafîkê de mam, qezayek çêbûbû, ji civînê dereng mam (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 24 · Arkadaşlık (2 ders) | rastî hevalekî xwe yê kevn hatim, ji dibistanê ve me hev nedîtibû, hejmarên xwe dan hev; li hev ketin, em qet neaxivîn, min lêborîn xwest û em li hev hatin (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 25 · Kutlamalar (2 ders) | dotmama min meha bê dizewice, wê em vexwendin dawetê, nizanim çi diyariyê bikirim; partiyeke surprîz amade kir, hemû xizm vexwendin, ecêbmayî ma û giriya (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 26 · Doğada (2 ders) | li ber golê kamp kir, vegirtina konê saetekê dom kir, li dora agir stran gotin; me rêya xwe winda kir, me nikaribû li nexşeyê binêrin, gundiyekî rê nîşanî me da (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 27 · Müzik ve hobiler (2 ders) | şeş meh in ez fêrî lêdana gîtarê dibim, her roj pratîk dikim, tiliyên min diêşiyan; konsera stranbêjê, bilêt qediyabûn, ewqas qelebalix bû ku … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 28 · Para ve tasarruf (2 ders) | ji bo betlaneyê pere berhev dikim, dehyeka meaşê datînim aliyekî, êdî kêmtir li derve dixwim; min deyn da hevalekî, wî soz dabû, hê jî venegerandiye (uyarlama) | taslak (needs_native_review) |
| Soranî → Arapça | A0–A1 (18 ders; Türkçe→Arapça kursunun yapısından Soranî öğrenciye uyarlandı) | aynı yazı yönü ve bağlanma kuralları; ح/ع/ق/غ Soranîde zaten var; ي/ك biçimleri; ـِي ↔ ـم (اِسْمِي = ناوم); ئایا ↔ هَلْ; Soranî gün adları da sayılardan (یەکشەممە ↔ الْأَحَد) | **33/33** |
| | A1–B2 hikâyeler | LIDA Stories (30), Storybooks Canada (40) | taslak (needs_native_review) |
| | A2 dilbilgisi (2 ders) | yapabilmek, gerekmek, karşılaştırma — Soranî açıklamalı uyarlama (karîn/divê, دەتوانم/دەبێت, می‌توانم/باید, أستطيع/يجب karşılıklarıyla) | taslak (needs_native_review) |
| | A2 dilbilgisi 2 · Geçmişte süren olaylar (2 ders) | كَانَ + muzari: كُنْتُ أَقْرَأُ; عِنْدَمَا / بَيْنَمَا (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 3 · Şehirde (2 ders) | yol sorma ve alışveriş — tr-ar kursundan uyarlama | taslak (needs_native_review) |
| | A1 ünite 4 · Sağlık (2 ders) | رَأْسِي يُؤْلِمُنِي؛ أَنَا مَرِيضٌ/مَرِيضَةٌ؛ أَحْتَاجُ إِلَى طَبِيبٍ؛ صَيْدَلِيَّة؛ سَلَامَتُكَ | taslak (needs_native_review) |
| | A1 ünite 5 · Hava ve mevsimler (2 ders) | كَيْفَ الطَّقْسُ؟، تُثْلِجُ؛ الرَّبِيع، الصَّيْف، الْخَرِيف، الشِّتَاء؛ فِي الشِّتَاءِ (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 6 · Meslekler ve iş (2 ders) | مَا عَمَلُكَ؟، أَنَا مُعَلِّمٌ / مُعَلِّمَةٌ; أَيْنَ تَعْمَلُ؟، فِي مَدْرَسَةٍ (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 7 · Ulaşım (2 ders) | كَيْفَ تَذْهَبُ؟، بِالْحَافِلَةِ، مَشْيًا; أَيْنَ مَوْقِفُ الْحَافِلَاتِ؟، تَذْكِرَةٌ إِلَى بَغْدَادَ (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 8 · Boş zaman (2 ders) | مَاذَا تُحِبُّ؟، أُحِبُّ الْقِرَاءَةَ؛ نِهَايَةُ الْأُسْبُوعِ، دَائِمًا / أَحْيَانًا / لَا … أَبَدًا (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 9 · Evde (2 ders) | أَيْنَ أُمُّكَ؟ فِي الْمَطْبَخِ؛ مَنْ يَغْسِلُ الصُّحُونَ؟ (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 10 · Giysiler (2 ders) | مَاذَا تَلْبَسُ؟ قَمِيصًا أَحْمَرَ (حَمْرَاء)؛ اِلْبَسْ مِعْطَفَكَ! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 11 · Aylar ve kutlamalar (2 ders) | مَتَى عِيدُ مِيلَادِكَ؟ (آذَار / مَارِس)؛ عِيدُ مِيلَادٍ سَعِيدٌ! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 12 · Tatil (2 ders) | إِلَى أَيْنَ ذَهَبْتَ؟؛ كَيْفَ كَانَتْ؟ كَانَ الْجَوُّ حَارًّا (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 1 · Ev kiralamak (2 ders) | أَبْحَثُ عَنْ شَقَّةٍ؛ أَكْبَرُ مِنْ تِلْكَ، لٰكِنَّهَا أَغْلَى (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 2 · İş görüşmesi (2 ders) | أَعْمَلُ طَبَّاخًا مُنْذُ ثَلَاثِ سَنَوَاتٍ، أُرِيدُ أَنْ أَعْمَلَ هُنَا؛ مِنَ الثَّامِنَةِ إِلَى الْخَامِسَةِ، كَمِ الرَّاتِبُ؟ (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 3 · Kayıp eşya (2 ders) | فَقَدْتُ حَقِيبَتِي، بَيْنَمَا كُنْتُ عَائِدًا؛ سَوْدَاءُ (أَفْعَل → فَعْلَاء)، كَانَتْ فِيهَا، إِذَا وَجَدْتُمُوهَا … (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 4 · Randevu almak (2 ders) | أُرِيدُ أَنْ آخُذَ مَوْعِدًا، مُنَاسِبٌ؟، يُمْكِنُ؛ لَا أَسْتَطِيعُ أَنْ آتِيَ، تَأْجِيلُ الْمَوْعِدِ، سَأَتَأَخَّرُ (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 5 · Bankada (2 ders) | أُرِيدُ أَنْ أَفْتَحَ حِسَابًا مَصْرِفِيًّا، تَحْتَاجُ إِلَى …؛ امْلَأْ، اُكْتُبْ، وَقِّعْ (emir) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 6 · Doktorda (2 ders) | عِنْدِي صُدَاعٌ مُنْذُ ثَلَاثَةِ أَيَّامٍ، مُنْذُ مَتَى؟؛ يَجِبُ أَنْ تَرْتَاحَ، مَرَّتَيْنِ (ikil)، اِشْرَبْ (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 7 · Postanede (2 ders) | أُرِيدُ أَنْ أُرْسِلَ هٰذَا الطَّرْدَ، كَمْ تَكْلِفَتُهُ؟، يَصِلُ؛ لَمْ يَصِلْ طَرْدِي، قَبْلَ أُسْبُوعَيْنِ (uyarlama) | taslak (needs_native_review) |
| | B1 dilbilgisi · b1.g1 koşul cümleleri (gerçek / gerçek dışı), b1.g2 ilgi cümleleri (özne / nesne-yer), b1.g3 dolaylı anlatım (bildirme / soru-rica) (6 ders) | yan oturumda yazıldı, A2 üretici + fdrv uyarlama | taslak (needs_native_review) |
| | B1 ünite 1 · İş yerinde (2 ders) | تَأَخَّرْتُ عَنِ الِاجْتِمَاعِ لِأَنَّ …، بِحُلُولِ الْغَدِ؛ رِسَالَة رَسْمِيَّة: السَّيِّدُ … الْمُحْتَرَمُ، بِخُصُوصِ، مُرْفَقَة، مَعَ فَائِقِ الِاحْتِرَامِ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 2 · Olaylar ve haberler (2 ders) | بَيْنَمَا كُنْتُ عَائِدًا …، رَأَيْتُ حَادِثًا، لَمْ يُصَبْ أَحَدٌ؛ قَالُوا فِي الْأَخْبَارِ إِنَّ …، قَدْ تَكُونُ …، لِذٰلِكَ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 3 · Seyahat (2 ders) | نُفَكِّرُ فِي الذَّهَابِ …، أَرْخَصُ مِنَ الْقِطَارِ، أَبْطَأُ، سَنَبْقَى؛ هَلْ يُمْكِنُكُمْ أَنْ …؟، وَإِلَّا (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 4 · Fikirler (2 ders) | فِي رَأْيِي، لَا أَظُنُّ ذٰلِكَ، رُبَّمَا أَنْتَ عَلَى حَقٍّ؛ مَاذَا نَفْعَلُ؟، مَا رَأْيُكَ أَنْ …؟، لِنَنْظُرْ أَوَّلًا (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 5 · Duygular (2 ders) | أَنَا حَزِينٌ لِأَنَّ …، سَأَشْتَاقُ إِلَى …، سَنَتَحَدَّثُ؛ نَجَحْتُ، مَا أَجْمَلَ هٰذَا!، فَرِحْتُ، مَبْرُوكٌ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 6 · Ev arama ve ev sahibi (2 ders) | أَبْحَثُ عَنْ شَقَّةٍ، يَجِبُ أَلَّا يَكُونَ …، سَيَكُونُ أَفْضَلَ إِذَا …؛ مَتَى يُمْكِنُنِي …؟، كَمِ التَّأْمِينُ؟، هَلْ … مَشْمُولَانِ؟ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 7 · Resmî işler (2 ders) | أُرِيدُ أَنْ أُرْسِلَ …، كَمْ يَسْتَغْرِقُ؟، حَوَالَيْ …؛ أَضَعْتُ …، مَاذَا يَجِبُ أَنْ أَفْعَلَ؟، أَوَّلًا يَجِبُ أَنْ … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 8 · Şikâyet ve iade (2 ders) | صَغِيرٌ عَلَيَّ، هَلْ يُمْكِنُنِي أَنْ أُبَدِّلَهُ؟، هَلْ مَعَكَ الْإِيصَالُ؟؛ طَعَامِي بَارِدٌ، تُحْضِرُوا وَاحِدًا آخَرَ، نَعْتَذِرُ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 9 · Sağlıklı yaşam (2 ders) | كَمْ مَرَّةً فِي الْيَوْمِ؟، بَعْدَ الْأَكْلِ، قَدْ يُسَبِّبُ النُّعَاسَ؛ بِشَكْلٍ صِحِّيٍّ أَكْثَرَ، بَدَأْتُ أَمْشِي، أُقَلِّلَ مِنْ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 10 · Teknoloji sorunları (2 ders) | انْكَسَرَتْ شَاشَةُ هَاتِفِي، كَمْ تُكَلِّفُ الصِّيَانَةُ؟، بِحُلُولِ الْغَدِ؛ الِاتِّصَالُ بَطِيءٌ، أَطْفَأْتُمْ … شَغَّلْتُمُوهُ؟، لَمْ يَتَغَيَّرْ شَيْءٌ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 11 · Çevre (2 ders) | سَلَّةٌ مُنْفَصِلَةٌ، تَقِلُّ النُّفَايَاتُ، يَنْتَبِهَ الْجَمِيعُ؛ حَارًّا وَجَافًّا، انْخَفَضَ مَاءُ الْبُحَيْرَةِ، مَاءً أَقَلَّ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 12 · Gelecek ve hayaller (2 ders) | بَعْدَ خَمْسِ سَنَوَاتٍ أُرِيدُ أَنْ …، أَدَّخِرُ الْمَالَ، أَتَمَنَّى أَنْ أَنْجَحَ؛ لَوْ رَبِحْتَ الْيَانَصِيبَ، كُنْتُ سَأَشْتَرِي، كُنْتُ سَأُسَافِرُ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 13 · Deneyimler (2 ders) | هَلْ عِشْتَ فِي الْخَارِجِ مِنْ قَبْلُ، ثَلَاثَ سَنَوَاتٍ، تَعَلَّمْتُ؛ أَجْمَلُ يَوْمٍ فِي حَيَاتِي، كُلُّ أَقَارِبِي، لَنْ أَنْسَى … أَبَدًا (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 14 · Gelenekler ve anılar (2 ders) | فِي الْعِيدِ تَجْتَمِعُ الْعَائِلَةُ، نَزُورُ الْكِبَارَ، مَلَابِسَ جَدِيدَةً؛ كُنَّا نَذْهَبُ إِلَى الْقَرْيَةِ، كَانَ جَدِّي يَحْكِي، أَشْتَاقُ إِلَى تِلْكَ الْأَيَّامِ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 15 · Eğitim (2 ders) | أَدْرُسُ الْهَنْدَسَةَ فِي الْجَامِعَةِ، صَعْبَةٌ لٰكِنَّهَا مُمْتِعَةٌ، امْتِحَانَاتِي؛ دَوْرَةُ لُغَةٍ، مَرَّتَيْنِ فِي الْأُسْبُوعِ، مُعَلِّمُنَا صَبُورٌ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 16 · Spor ve boş zaman (2 ders) | فِي وَقْتِ فَرَاغِي أَلْعَبُ كُرَةَ الْقَدَمِ، مُبَارَاة، فَازَ فَرِيقُنَا؛ بَدَأْتُ الرَّسْمَ، الْهِوَايَةُ تُرِيحُنِي، مَاذَا تَفْعَلُ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 17 · Medya ve internet (2 ders) | أَقْرَأُ الْأَخْبَارَ عَلَى الْإِنْتَرْنِتِ، لَيْسَ كُلُّ خَبَرٍ صَحِيحًا، التَّحَقُّقُ مِنَ الْمَصْدَرِ؛ ثَلَاثَ سَاعَاتٍ، أُقَلِّلَ، أُطْفِئَ الْهَاتِفَ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 18 · Rica ve kibarlık (2 ders) | هَلْ يُمْكِنُكَ أَنْ تُسَاعِدَنِي، تَرْجَمَةِ الرِّسَالَةِ، أَنَا مَدِينٌ لَكَ؛ هَلْ تَأْتِي إِلَيْنَا، لٰكِنْ لِلْأَسَفِ، فِي يَوْمٍ آخَرَ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 19 · İş arama (2 ders) | رَأَيْتُ هٰذَا الْإِعْلَانَ، مُحَاسِبٍ ذِي خِبْرَةٍ، سِيرَتِي الذَّاتِيَّةَ؛ الْعَمَلَ الْجَمَاعِيَّ، أَبْقَى هَادِئًا، أُطَوِّرَ نَفْسِي (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 20 · Komşular (2 ders) | اِنْتَقَلَتْ عَائِلَةٌ جَدِيدَةٌ، أَخَذْتُ لَهُمْ كَعْكَةً، وَدُودُونَ؛ جَارُ الطَّابِقِ الْعُلْوِيِّ، تَحَدَّثْتُ مَعَهُ بِلُطْفٍ، صَارَ أَهْدَأَ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 21 · Yemek pişirmek (2 ders) | قَطِّعِ الْبَصَلَ، اطْبُخْ عَشْرَ دَقَائِقَ، ضَعِ الْمِلْحَ؛ أَحْرَقْتُ الْعَشَاءَ، كُنْتُ قَدْ نَسِيتُ، لِحُسْنِ الْحَظِّ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 22 · Evcil hayvanlar (2 ders) | تَبَنَّيْنَا كَلْبًا مِنْ مَأْوًى، آخُذُهُ إِلَى الْحَدِيقَةِ، اللَّعِبَ مَعَهُ؛ مُنْذُ يَوْمَيْنِ، أَعْطَاهَا دَوَاءً، تَبْدُو أَفْضَلَ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 23 · Şehirde ulaşım (2 ders) | أَذْهَبُ إِلَى الْعَمَلِ بِالْمِتْرُو، مُزْدَحِمًا، رُكُوبُ الْحَافِلَةِ أَسْرَعَ؛ زَحْمَةِ السَّيْرِ، كَانَ قَدْ وَقَعَ حَادِثٌ، تَأَخَّرْتُ عَنِ الِاجْتِمَاعِ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 24 · Arkadaşlık (2 ders) | صَادَفْتُ صَدِيقًا قَدِيمًا، لَمْ نَرَ بَعْضَنَا، تَبَادَلْنَا أَرْقَامَ الْهَوَاتِفِ؛ تَشَاجَرْتُ مَعَ أَخِي، لَمْ نَتَكَلَّمْ، اعْتَذَرْتُ وَتَصَالَحْنَا (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 25 · Kutlamalar (2 ders) | سَتَتَزَوَّجُ ابْنَةُ عَمِّي، دَعَتْنَا إِلَى حَفْلِ زِفَافِهَا، أَيَّ هَدِيَّةٍ أَشْتَرِي؛ حَفْلَةً مُفَاجِئَةً، كُلَّ الْأَقَارِبِ، تَفَاجَأَتْ وَبَكَتْ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 26 · Doğada (2 ders) | خَيَّمْتُ قُرْبَ الْبُحَيْرَةِ، نَصْبُ الْخَيْمَةِ، غَنَّيْنَا حَوْلَ النَّارِ؛ ضَلَلْنَا الطَّرِيقَ، الْخَرِيطَة، دَلَّنَا قَرَوِيٌّ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 27 · Müzik ve hobiler (2 ders) | أَتَعَلَّمُ الْعَزْفَ عَلَى الْغِيتَارِ مُنْذُ سِتَّةِ أَشْهُرٍ، أَتَدَرَّبُ، أَصَابِعِي تُؤْلِمُنِي؛ حَفْلَةُ مُغَنِّيَّ الْمُفَضَّلِ، نَفِدَتِ التَّذَاكِرُ، لِدَرَجَةِ أَنَّنِي … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 28 · Para ve tasarruf (2 ders) | أَدَّخِرُ الْمَالَ لِعُطْلَةِ الصَّيْفِ، أَضَعُ عُشْرَ رَاتِبِي جَانِبًا، آكُلُ خَارِجَ الْبَيْتِ أَقَلَّ؛ أَقْرَضْتُ صَدِيقًا، كَانَ قَدْ وَعَدَ، لَمْ يُعِدْهُ حَتَّى الْآنَ (uyarlama) | taslak (needs_native_review) |
| Farsça → Kurmancî | A0–A1 (16 ders; Soranî→Kurmancî kursunun yapısından Farsça konuşan öğrenciye uyarlandı) | iki İran dili: ortak kelimeler (nan, şev, roj, av); izafe ↔ kesre-i izafe ama cinsiyetli (-ê/-a); di- ≈ mî-, bi- ≈ be-, me- ≈ eski Farsça ma-; w ≠ v; ergatif geçmiş (Min nan xwar) | **31/31** |
| | A1–B2 hikâyeler | LIDA Stories (30) | taslak (needs_native_review) |
| | A2 dilbilgisi (2 ders) | yapabilmek, gerekmek, karşılaştırma (karîn/divê, -tir/herî); öğrencinin dilindeki karşılıklarla | taslak (needs_native_review) |
| | A2 dilbilgisi 2 · Geçmişte süren olaylar (2 ders) | di- + koka borî: ez diçûm, Min pirtûk dixwend (ergatif); dema (ku) (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 3 · Şehirde (2 ders) | yol sorma ve alışveriş — tr-kmr kursundan uyarlama | taslak (needs_native_review) |
| | A1 ünite 4 · Sağlık (2 ders) | Serê min diêşe (ezafe); Ez nexweş im; Divê ez herim cem bijîşk; dermanxane; Derbas be! | taslak (needs_native_review) |
| | A1 ünite 5 · Hava ve mevsimler (2 ders) | Hewa çawa ye?, Berf dibare; bihar, havîn, payîz, zivistan; di zivistanê de (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 6 · Meslekler ve iş (2 ders) | Karê te çi ye?, Ez mamoste me / xwendekar im; Tu li ku dixebitî?, li dibistanê (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 7 · Ulaşım (2 ders) | Tu bi çi diçî?, bi otobûsê, bi peyatî; Rawestgeha otobûsê li ku ye?, Biletek bo Amedê (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 8 · Boş zaman (2 ders) | Tu ji çi hez dikî?, Ez ji muzîkê hez dikim; dawiya hefteyê, hergav / carinan / qet + olumsuz fiil (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 9 · Evde (2 ders) | Diya te li ku ye? li mitbaxê; Kî firaxan dişo? (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 10 · Giysiler (2 ders) | Tu çi li xwe dikî? kirasekî sor; Qapûtê xwe li xwe bike! (xwe) (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 11 · Aylar ve kutlamalar (2 ders) | Rojbûna te kengî ye? 5ê Adarê; Rojbûna te pîroz be! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 12 · Tatil (2 ders) | Tu çûyî ku derê? ez çûm; Çawa bû? me avjenî kir (ergatif) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 1 · Ev kiralamak (2 ders) | Ez li xaniyekî digerim; ji yê din mezintir, lê bihatir (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 2 · İş görüşmesi (2 ders) | Sê sal in ku ez aşpêj im, Ez dixwazim li vir bixebitim; ji saet heştan heta pêncan, Meaş çiqas e?, dest pê kirin (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 3 · Kayıp eşya (2 ders) | Min çenteyê xwe winda kir (ergatif), Dema ku ez diçûm malê; Çente reş û biçûk e, tê de bûn, Heke hûn bibînin … (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 4 · Randevu almak (2 ders) | Ez dixwazim randevûyekê bigirim, Sibê saet deh guncav e?, bila … be; Ez nikarim bêm, em dikarin bibin duşemê?, ez ê dereng bimînim (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 5 · Bankada (2 ders) | Ez dixwazim hesabekî bankê vekim, Çi belge pêwîst in?; vê formê tije bikin, binivîsin, îmze bikin (kibar emir -in) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 6 · Doktorda (2 ders) | Sê roj in ku serê min diêşe, ta min heye, ji kengê ve?; divê hûn bêhna xwe vedin, rojê du caran, gelek av vexwin (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 7 · Postanede (2 ders) | Ez dixwazim vê pakêtê bişînim, Bihayê wê çiqas e?, digihîje; Pakêta min nehat, Min … berê şand (ergatif) (uyarlama) | taslak (needs_native_review) |
| | B1 dilbilgisi · b1.g1 koşul cümleleri (gerçek / gerçek dışı), b1.g2 ilgi cümleleri (özne / nesne-yer), b1.g3 dolaylı anlatım (bildirme / soru-rica) (6 ders) | yan oturumda yazıldı, A2 üretici + fdrv uyarlama | taslak (needs_native_review) |
| | B1 ünite 1 · İş yerinde (2 ders) | Ez dereng mam civînê, ji ber ku …, Divê ez … heta sibê biqedînim; resmî e-name: Rêzdar birêz …, ji we re dinivîsim, di pêvekê de, bi rêz û silav (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 2 · Olaylar ve haberler (2 ders) | dema ku ez vedigeriyam …, min qezayek dît, bi kêfxweşî kes birîndar nebû; di nûçeyan de gotin ku …, dibe ku … bin, ji ber vê yekê (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 3 · Seyahat (2 ders) | em difikirin ku biçin …, ji trênê erzantir e, lê hêdîtir e, em ê … bimînin; Hûn dikarin … bişînin?, heke nebe (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 4 · Fikirler (2 ders) | bi ya min, ez wisa nafikirim, dibe ku tu rast bibêjî, lê …; em çi bikin?, em biçin …, tu çi dibêjî?, pêşî em … binêrin (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 5 · Duygular (2 ders) | ez xemgîn im, ji ber ku …, ez ê bêriya … bikim, em ê … biaxivin; min ezmûn derbas kir, çi xweş e, pîroz be, tu heqdar î (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 6 · Ev arama ve ev sahibi (2 ders) | ez li xaniyekî … digerim, divê … ne … be, heke … be, dê çêtir be; kengî dikarim … bibînim?, depozîto çiqas e?, ma … di nav kirêyê de ne? (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 7 · Resmî işler (2 ders) | ez dixwazim … bişînim, çiqas dem digire?, nêzîkî …; min … winda kir, divê ez çi bikim?, pêşî divê hûn biçin … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 8 · Şikâyet ve iade (2 ders) | ji min re biçûk in, ez dikarim … biguherînim?, fîşa we heye?; xwarina min sar e, hûn dikarin yeke din bînin?, em lêborînê dixwazin (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 9 · Sağlıklı yaşam (2 ders) | rojê çend caran bixwim?, piştî xwarinê, dibe ku xewê bîne; tenduristtir bijîm, min dest pê kir ku …, divê ez … kêm bikim (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 10 · Teknoloji sorunları (2 ders) | ekrana telefona min şikest, tamîr bi çiqasî ye?, heta sibê dê amade be; girêdana min a înternetê hêdî ye, vemirand û dîsa vêxist?, tiştek neguherî (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 11 · Çevre (2 ders) | em … diavêjin qutiyeke cuda, bi vî awayî zibil kêmtir dibe, divê her kes baldar be; germ û hişk derbas bû, ava golê kêm bû, kêmtir av (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 12 · Gelecek ve hayaller (2 ders) | piştî pênc salan ez dixwazim karê xwe vekim, pere berhev dikim, hêvîdar im ku …; heke te piyango qezenc bikira, min ê xaniyek bikiriya, ez ê li dinyayê bigeriyama (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 13 · Deneyimler (2 ders) | qet tu li derveyî welat jiyayî, sê salan li Almanyayê jiyam, gelek tiştan fêr bûm; roja herî xweş a jiyana min, hemû xizmên min, qet ji bîr nekim (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 14 · Gelenekler ve anılar (2 ders) | di cejnê de hemû malbat li hev dicive, serdana mezinan dikin, cilên nû li xwe dike; dema ez zarok bûm em diçûn gund, bapîrê min çîrok digotin, bêriya wan rojan dikim (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 15 · Eğitim (2 ders) | li zanîngehê endezyariyê dixwînim, dersên min zor in lê balkêş in, îmtîhan dest pê dikin; qursa zimên, hefteyê du caran, mamosteyê me bêhnfireh e (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 16 · Spor ve boş zaman (2 ders) | di dema xwe ya vala de futbolê dilîzim, rojên yekşemê maç, tîma me bi ser ket; min dest bi nîgarkêşiyê kir, ev hobî min rehet dike, tu çi dikî (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 17 · Medya ve internet (2 ders) | nûçeyan ji înternetê dixwînim, her nûçe ne rast e, divê mirov çavkaniyê kontrol bike; rojê sê saetan, divê ez kêm bikim, hewl didim telefonê vemirînim (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 18 · Rica ve kibarlık (2 ders) | tu dikarî alîkariya min bikî, divê ez vê nameyê wergerînim, ez deyndarê te me; tu dê îşev werî, min gelek dixwest lê mixabin, rojeke din dibe (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 19 · İş arama (2 ders) | min ev agahiya kar dît, li hesabdarekî bi tecrûbe digerin, min jînenîgariya xwe şand; ji xebata bi tîmê hez dikim, aram dimînim, xwe pêş bixim (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 20 · Komşular (2 ders) | malbateke nû bar kir mala kêleka me, min kekek ji wan re bir, mirovên pir dilgerm; cîranê qata jorîn şevê dereng muzîk, bi nezaket axivîm, niha bêdengtir e (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 21 · Yemek pişirmek (2 ders) | pêşî pîvazan hûr hûr bibire, deh deqeyan bipêje, xwê û bîber lê bike; min xwarin şewitand, min ji bîr kiribû, bextê me hebû (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 22 · Evcil hayvanlar (2 ders) | par me ji stargehekê kûçikek xwedî kir, ez wî dibim parkê, zarok hez dikin ku pê re bilîzin; du roj in pisîka min naxwe, derman da wê, baştir xuya dike (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 23 · Şehirde ulaşım (2 ders) | ez bi metroyê diçim kar, metro qelebalix dibe, siwarbûna otobusê zûtir e; saetekê di trafîkê de mam, qezayek çêbûbû, ji civînê dereng mam (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 24 · Arkadaşlık (2 ders) | rastî hevalekî xwe yê kevn hatim, ji dibistanê ve me hev nedîtibû, hejmarên xwe dan hev; li hev ketin, em qet neaxivîn, min lêborîn xwest û em li hev hatin (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 25 · Kutlamalar (2 ders) | dotmama min meha bê dizewice, wê em vexwendin dawetê, nizanim çi diyariyê bikirim; partiyeke surprîz amade kir, hemû xizm vexwendin, ecêbmayî ma û giriya (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 26 · Doğada (2 ders) | li ber golê kamp kir, vegirtina konê saetekê dom kir, li dora agir stran gotin; me rêya xwe winda kir, me nikaribû li nexşeyê binêrin, gundiyekî rê nîşanî me da (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 27 · Müzik ve hobiler (2 ders) | şeş meh in ez fêrî lêdana gîtarê dibim, her roj pratîk dikim, tiliyên min diêşiyan; konsera stranbêjê, bilêt qediyabûn, ewqas qelebalix bû ku … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 28 · Para ve tasarruf (2 ders) | ji bo betlaneyê pere berhev dikim, dehyeka meaşê datînim aliyekî, êdî kêmtir li derve dixwim; min deyn da hevalekî, wî soz dabû, hê jî venegerandiye (uyarlama) | taslak (needs_native_review) |
| Kurmancî → Farsça | A0–A1 (17 ders; Türkçe→Farsça kursunun yapısından Kurmancî öğrenciye uyarlandı) | iki İran dili: ortak kelimeler (nan, av, dest, roj); di-xwîn-im ↔ می‌خوانم, bi- ↔ بـ; izafe Farsçada cinsiyetsiz; Farsça geçmiş ergatif değil (Min nan xwar ↔ نان خوردم); Latin → Arap-Fars yazısı, yazılmayan kısa ünlüler | **32/32** |
| | A1–B2 hikâyeler | LIDA Stories (30) | taslak (needs_native_review) |
| | A2 dilbilgisi (2 ders) | yapabilmek, gerekmek, karşılaştırma — Kurmancî açıklamalı uyarlama (karîn/divê, دەتوانم/دەبێت, می‌توانم/باید, أستطيع/يجب karşılıklarıyla) | taslak (needs_native_review) |
| | A2 dilbilgisi 2 · Geçmişte süren olaylar (2 ders) | می + geçmiş kök: می‌رفتم، داشتم … می‌خواندم; وقتی (که) (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 3 · Şehirde (2 ders) | yol sorma ve alışveriş — tr-fa kursundan uyarlama | taslak (needs_native_review) |
| | A1 ünite 4 · Sağlık (2 ders) | سرم درد می‌کند؛ مریضم؛ باید پیش دکتر بروم؛ داروخانه؛ خدا بد نده | taslak (needs_native_review) |
| | A1 ünite 5 · Hava ve mevsimler (2 ders) | هوا چطور است؟، برف می‌بارد؛ بهار، تابستان، پاییز، زمستان؛ در زمستان (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 6 · Meslekler ve iş (2 ders) | شغلت چیست؟، من معلم هستم; کجا کار می‌کنی؟، در مدرسه (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 7 · Ulaşım (2 ders) | با چی می‌روی؟، با اتوبوس، پیاده; ایستگاه اتوبوس کجاست؟، یک بلیت به تبریز (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 8 · Boş zaman (2 ders) | چه چیزی را دوست داری؟، موسیقی را دوست دارم؛ آخر هفته، همیشه / گاهی / هرگز (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 9 · Evde (2 ders) | مادرت کجاست؟ در آشپزخانه؛ چه کسی ظرف‌ها را می‌شوید؟ (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 10 · Giysiler (2 ders) | چه پوشیده‌ای؟ یک پیراهن قرمز؛ پالتویت را بپوش! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 11 · Aylar ve kutlamalar (2 ders) | تولدت کی است؟ پانزدهم فروردین؛ تولدت مبارک! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 12 · Tatil (2 ders) | کجا رفتی؟ رفتم کنار دریا؛ چطور بود؟ شنا کردیم (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 1 · Ev kiralamak (2 ders) | دنبال آپارتمان می‌گردم؛ از آن یکی بزرگ‌تر، ولی گران‌تر (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 2 · İş görüşmesi (2 ders) | سه سال است که آشپزم، می‌خواهم اینجا کار کنم؛ از ساعت هشت تا پنج، حقوق چقدر است؟ (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 3 · Kayıp eşya (2 ders) | کیفم را گم کردم / گم شد، وقتی داشتم می‌رفتم؛ مشکی و کوچک، تویش بود، اگر پیدایش کردید … (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 4 · Randevu almak (2 ders) | می‌خواهم وقت بگیرم، مناسب است؟، می‌شود؛ نمی‌توانم بیایم، می‌شود عوض کنید؟، دیر می‌رسم (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 5 · Bankada (2 ders) | می‌خواهم حساب باز کنم، چه مدارکی لازم است؟؛ پر کنید، بنویسید، امضا کنید (ـید) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 6 · Doktorda (2 ders) | سه روز است که سرم درد می‌کند، تب دارم، از کی؟؛ باید استراحت کنید، روزی دو بار، زیاد آب بنوشید (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 7 · Postanede (2 ders) | می‌خواهم این بسته را بفرستم، هزینه‌اش چقدر است؟، می‌رسد؛ بسته‌ام نرسید، دو هفته پیش فرستادمش (uyarlama) | taslak (needs_native_review) |
| | B1 dilbilgisi · b1.g1 koşul cümleleri (gerçek / gerçek dışı), b1.g2 ilgi cümleleri (özne / nesne-yer), b1.g3 dolaylı anlatım (bildirme / soru-rica) (6 ders) | yan oturumda yazıldı, A2 üretici + fdrv uyarlama | taslak (needs_native_review) |
| | B1 ünite 1 · İş yerinde (2 ders) | به جلسه دیر رسیدم، چون …، باید … تا فردا تمام کنم؛ نامهٔ رسمی: جناب آقای …، پیوست، منتظر پاسخ شما هستم، با احترام (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 2 · Olaylar ve haberler (2 ders) | وقتی داشتم برمی‌گشتم …، یک تصادف دیدم، کسی زخمی نشد؛ در اخبار گفتند …، ممکن است … باشند، برای همین (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 3 · Seyahat (2 ders) | به فکر رفتن به … هستیم، از قطار ارزان‌تر، کندتر، می‌مانیم؛ می‌توانید … بفرستید؟، اگر نشد (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 4 · Fikirler (2 ders) | به نظر من، این‌طور فکر نمی‌کنم، شاید حق با تو باشد؛ چه کار کنیم؟، به … برویم، نظرت چیست؟، اول … ببینیم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 5 · Duygular (2 ders) | ناراحتم، چون …، دلم برای … تنگ می‌شود، حرف می‌زنیم؛ قبول شدم، چه خوب، خوشحال شدم، تبریک می‌گویم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 6 · Ev arama ve ev sahibi (2 ders) | دنبال آپارتمان می‌گردم، نباید … باشد، اگر … باشد بهتر است؛ کی می‌توانم … ببینم؟، ودیعه چقدر است؟، آیا … حساب شده است؟ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 7 · Resmî işler (2 ders) | می‌خواهم … بفرستم، چقدر طول می‌کشد؟، حدود …؛ … را گم کردم، باید چه کار کنم؟، اول باید … بروید (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 8 · Şikâyet ve iade (2 ders) | برایم کوچک است، می‌توانم عوضشان کنم؟، رسیدش را دارید؟؛ غذایم سرد است، یکی دیگر بیاورید، عذر می‌خواهیم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 9 · Sağlıklı yaşam (2 ders) | روزی چند بار باید بخورم؟، بعد از غذا، خواب‌آلود؛ سالم‌تر زندگی کنم، شروع کرده‌ام …، کم کنم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 10 · Teknoloji sorunları (2 ders) | صفحه‌ی گوشی‌ام شکست، تعمیرش چقدر می‌شود؟، تا فردا آماده؛ اینترنتم کند است، خاموش و روشن کردید؟، هیچ چیز عوض نشد (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 11 · Çevre (2 ders) | سطل جداگانه، زباله کمتر می‌شود، همه باید دقت کنند؛ گرم و خشک بود، آب دریاچه کم شد، آب کمتری مصرف کنیم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 12 · Gelecek ve hayaller (2 ders) | پنج سال دیگر می‌خواهم … راه بیندازم، پول پس‌انداز می‌کنم، امیدوارم …؛ اگر برنده می‌شدی، می‌خریدم، دور دنیا را می‌گشتم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 13 · Deneyimler (2 ders) | تا حالا خارج از کشور زندگی کرده‌ای، سه سال در آلمان، یاد گرفتم؛ بهترین روز زندگی‌ام، همهٔ فامیلم، هیچ‌وقت فراموش نمی‌کنم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 14 · Gelenekler ve anılar (2 ders) | در عید دور هم جمع می‌شوند، به دیدن بزرگ‌ترها، لباس نو؛ هر تابستان به روستا می‌رفتیم، پدربزرگم قصه تعریف می‌کرد، دلم تنگ شده (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 15 · Eğitim (2 ders) | در دانشگاه مهندسی می‌خوانم، سخت ولی جالب، امتحان‌هایم؛ کلاس زبان، هفته‌ای دو بار، معلممان صبور است (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 16 · Spor ve boş zaman (2 ders) | در وقت آزادم فوتبال بازی می‌کنم، مسابقه، تیم ما برد؛ نقاشی را شروع کرده‌ام، سرگرمی آرامم می‌کند، چه کار می‌کنی (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 17 · Medya ve internet (2 ders) | اخبار را از اینترنت می‌خوانم، هر خبری درست نیست، باید منبعش را بررسی کرد؛ روزی سه ساعت، باید کمش کنم، گوشی را خاموش کنم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 18 · Rica ve kibarlık (2 ders) | می‌توانی کمکم کنی، این نامه را ترجمه کنم، به تو مدیونم؛ امشب می‌آیی، ولی متأسفانه کار دارم، روز دیگری می‌شود (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 19 · İş arama (2 ders) | این آگهی را دیدم، حسابدار باتجربه، رزومه‌ام را فرستادم؛ کار گروهی، آرام می‌مانم، خودم را رشد بدهم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 20 · Komşular (2 ders) | یک خانوادهٔ جدید اسباب‌کشی کرد، برایشان کیک بردم، خونگرم؛ همسایهٔ طبقهٔ بالا، مؤدبانه صحبت کردم، ساکت‌تر است (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 21 · Yemek pişirmek (2 ders) | پیازها را ریز خرد کن، ده دقیقه بپز، نمک و فلفل بریز؛ شام را سوزاندم، یادم رفته بود، خوشبختانه (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 22 · Evcil hayvanlar (2 ders) | یک سگ از پناهگاه به سرپرستی گرفتیم، به پارک می‌برم، با او بازی کنند؛ دو روز است نمی‌خورد، دارو داد، بهتر به نظر می‌رسد (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 23 · Şehirde ulaşım (2 ders) | با مترو سر کار می‌روم، مترو شلوغ می‌شود، سوار اتوبوس شدن سریع‌تر است؛ در ترافیک ماندم، تصادفی شده بود، به جلسه دیر رسیدم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 24 · Arkadaşlık (2 ders) | به یک دوست قدیمی برخوردم، همدیگر را ندیده بودیم، شماره‌هایمان را به هم دادیم؛ بحثمان شد، حرف نزدیم، عذرخواهی کردم و آشتی کردیم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 25 · Kutlamalar (2 ders) | دخترعمویم ازدواج می‌کند، ما را به عروسی‌اش دعوت کرده، چه هدیه‌ای بخرم؛ جشن غافلگیری، همهٔ فامیل، غافلگیر شد و گریه کرد (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 26 · Doğada (2 ders) | کنار دریاچه کمپ زدیم، برپا کردن چادر، دور آتش آواز خواندیم؛ راه را گم کردیم، نقشه، یک روستایی راه را نشان داد (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 27 · Müzik ve hobiler (2 ders) | شش ماه است که گیتار زدن یاد می‌گیرم، تمرین می‌کنم، انگشت‌هایم درد می‌گرفت؛ کنسرت خوانندهٔ محبوبم، بلیت‌ها تمام شده بود، آن‌قدر شلوغ بود که … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 28 · Para ve tasarruf (2 ders) | برای تعطیلات پول پس‌انداز می‌کنم، یک‌دهم حقوقم را کنار می‌گذارم، کمتر بیرون غذا می‌خورم؛ پول قرض دادم، قول داده بود، هنوز پس نداده است (uyarlama) | taslak (needs_native_review) |
| Arapça → Soranî | A0–A1 (18 ders; Türkçe→Soranî kursunun yapısından Arapça konuşan öğrenciye uyarlandı) | aynı yazı ve bağlanma kuralları; ح/ع/غ/خ/ق zaten tanıdık; yeni harfler پ چ ژ گ ڤ ڕ ڵ ێ ۆ ە; ünlüler yazılır; sayıdan sonra tekil isim (سێ کچ ↔ ثلاث بنات); haftanın günleri sayıyla (یەکشەممە ↔ الأحد); gelecek eki yok (سـ/سوف yok); ergatif geçmiş (نانم خوارد) | **33/33** |
| | A1–B2 hikâyeler | LIDA Stories (30), Storybooks Canada (40) | taslak (needs_native_review) |
| | A2 dilbilgisi (2 ders) | yapabilmek, gerekmek, karşılaştırma — Arapça açıklamalı uyarlama | taslak (needs_native_review) |
| | A2 dilbilgisi 2 · Geçmişte süren olaylar (2 ders) | دە + geçmiş kök: دەچووم، کتێبم دەخوێندەوە; کاتێک (uyarlama) | taslak (needs_native_review) |
| | A0 · Latin harflerle Soranî (1 ders) | ř ł ḧ ẍ ʿ · ê î û · و = w/u, ی = y/î · yazılmayan kısa i (کردن = kirdin) | taslak (needs_native_review) |
| | A1 ünite 3 · Şehirde (2 ders) | yol sorma ve alışveriş — tr-ckb kursundan uyarlama | taslak (needs_native_review) |
| | A1 ünite 4 · Sağlık (2 ders) | سەرم دێشێت؛ نەخۆشم؛ دەبێت بچم بۆ لای دکتۆر؛ دەرمانخانە؛ خوا شیفات بدات | taslak (needs_native_review) |
| | A1 ünite 5 · Hava ve mevsimler (2 ders) | هەوا چۆنە؟، بەفر دەبارێت؛ بەهار، هاوین، پاییز، زستان؛ لە زستاندا (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 6 · Meslekler ve iş (2 ders) | کارت چییە؟، من مامۆستام; لە کوێ کار دەکەیت؟، لە قوتابخانە (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 7 · Ulaşım (2 ders) | بە چی دەچیت؟، بە پاس، بە پێ; وێستگەی پاس لە کوێیە؟، بلیتێک بۆ هەولێر (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 8 · Boş zaman (2 ders) | حەزت لە چییە؟، حەزم لە مۆسیقایە؛ کۆتایی هەفتە، هەمیشە / هەندێک جار / هەرگیز (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 9 · Evde (2 ders) | دایکت لە کوێیە؟ لە چێشتخانەیە؛ کێ قاپەکان دەشوات؟ (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 10 · Giysiler (2 ders) | چی لەبەر دەکەیت؟ کراسێکی سوور؛ پاڵتۆکەت لەبەر بکە! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 11 · Aylar ve kutlamalar (2 ders) | ڕۆژی لەدایکبوونت کەیە؟ ٥ی ئازار؛ پیرۆز بێت! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 12 · Tatil (2 ders) | چوویت بۆ کوێ؟ چووم؛ چۆن بوو؟ مەلەمان کرد (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 1 · Ev kiralamak (2 ders) | بەدوای خانوویەکدا دەگەڕێم؛ لەوی تر گەورەترە، بەڵام گرانترە (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 2 · İş görüşmesi (2 ders) | سێ ساڵە چێشتلێنەرم، دەمەوێت لێرە کار بکەم؛ لە هەشتەوە تا پێنج، مووچە چەندە؟، دەست پێ کردن (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 3 · Kayıp eşya (2 ders) | جانتاکەم ون کرد، کاتێک دەچوومەوە؛ جانتاکە ڕەشە و بچووکە، تێیدا بوون، ئەگەر بیدۆزنەوە … (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 4 · Randevu almak (2 ders) | دەمەوێت مەوعیدێک وەربگرم، گونجاوە؟، با … بێت؛ ناتوانم بێم، بگوازینەوە بۆ …؟، دوا دەکەوم (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 5 · Bankada (2 ders) | دەمەوێت هەژمارێکی بانکی بکەمەوە، چ بەڵگەنامەیەکم پێویستە؟؛ پڕ بکەنەوە، بنووسن، واژۆ بکەن (ـن) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 6 · Doktorda (2 ders) | سێ ڕۆژە سەرم دێشێت، تام هەیە، لە کەیەوە؟؛ دەبێت پشوو بدەن، ڕۆژی دوو جار، ئاوی زۆر بخۆنەوە (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 7 · Postanede (2 ders) | دەمەوێت ئەم پاکێتە بنێرم، نرخەکەی چەندە؟، دەگات؛ پاکێتەکەم نەگەیشت، … لەمەوبەر ناردم (uyarlama) | taslak (needs_native_review) |
| | B1 dilbilgisi · b1.g1 koşul cümleleri (gerçek / gerçek dışı), b1.g2 ilgi cümleleri (özne / nesne-yer), b1.g3 dolaylı anlatım (bildirme / soru-rica) (6 ders) | yan oturumda yazıldı, A2 üretici + fdrv uyarlama | taslak (needs_native_review) |
| | B1 ünite 1 · İş yerinde (2 ders) | درەنگ گەیشتمە کۆبوونەوەکە، چونکە …، دەبێت … تا سبەینێ تەواو بکەم؛ نامەی فەرمی: بەڕێز …، بۆتان دەنووسم، لەگەڵ ڕێزدا (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 2 · Olaylar ve haberler (2 ders) | کاتێک دەگەڕامەوە …، ڕووداوێکم بینی، کەس بریندار نەبوو؛ لە هەواڵەکاندا گوتیان …، لەوانەیە … بن، بۆیە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 3 · Seyahat (2 ders) | بیر لەوە دەکەینەوە بچین …، لە شەمەندەفەر هەرزانترە، دەمێنینەوە؛ دەتوانن … بنێرن؟، ئەگەر نەبێت (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 4 · Fikirler (2 ders) | بە بڕوای من، من وا بیر ناکەمەوە، لەوانەیە ڕاست بکەیت؛ چی بکەین؟، بچین بۆ …، چی دەڵێیت؟، با سەرەتا … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 5 · Duygular (2 ders) | خەمبارم، چونکە …، بیری … دەکەم، قسە دەکەین؛ دەرچووم، چەند خۆشە، دڵخۆش بووم، پیرۆزە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 6 · Ev arama ve ev sahibi (2 ders) | بەدوای شوقەیەکدا دەگەڕێم، نابێت … بێت، ئەگەر … بێت باشترە؛ کەی دەتوانم … ببینم؟، بارمتەکە چەندە؟، ئایا … لەناو کرێکەدایە؟ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 7 · Resmî işler (2 ders) | دەمەوێت … بنێرم، چەند دەخایەنێت؟، نزیکەی …؛ …م ون کرد، دەبێت چی بکەم؟، سەرەتا دەبێت بچن … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 8 · Şikâyet ve iade (2 ders) | بۆم بچووکن، دەتوانم بیانگۆڕم؟، پسوولەکەتان پێیە؟؛ خواردنەکەم ساردە، دەتوانن یەکێکی تر بهێنن؟، ببورن (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 9 · Sağlıklı yaşam (2 ders) | ڕۆژی چەند جار بخۆم؟، دوای نان خواردن، خەوت بهێنێت؛ تەندروستتر بژیم، دەستم کرد بە …، کەم بکەمەوە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 10 · Teknoloji sorunları (2 ders) | شاشەی مۆبایلەکەم شکا، بە چەندە؟، تا سبەینێ ئامادە دەبێت؛ پەیوەندیی ئینتەرنێت هێواشە، کوژاندەوە و هەڵتان کردەوە؟، هیچ شتێک نەگۆڕا (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 11 · Çevre (2 ders) | فڕێ دەدەینە ناو سندوقێکی جیاواز، زبڵ کەمتر دەبێت، هەموو کەس ئاگادار بێت؛ گەرم و وشک بوو، ئاوی دەریاچەکە کەمی کرد، ئاوی کەمتر (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 12 · Gelecek ve hayaller (2 ders) | دوای پێنج ساڵ دەمەوێت کاری خۆم دابمەزرێنم، پارە کۆ دەکەمەوە، هیوادارم …؛ ئەگەر لۆتۆت ببردایەتەوە، خانوویەکم دەکڕی، بە جیهاندا دەگەڕام (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 13 · Deneyimler (2 ders) | هیچ کاتێک لە دەرەوەی وڵات ژیاویت، سێ ساڵ لە ئەڵمانیا ژیام، زۆر شت فێر بووم؛ خۆشترین ڕۆژی ژیانم، هەموو خزمەکانم، هەرگیز لە بیر ناکەم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 14 · Gelenekler ve anılar (2 ders) | لە جەژندا هەموو خێزان کۆ دەبێتەوە، سەردانی گەورەکان، جلی نوێ؛ کاتێک منداڵ بووم دەچووینە گوند، باپیرم چیرۆکی دەگێڕایەوە، بیری ئەو ڕۆژانە دەکەم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 15 · Eğitim (2 ders) | لە زانکۆ ئەندازیاری دەخوێنم، وانەکانم قورسن بەڵام سەرنجڕاکێشن، تاقیکردنەوەکانم؛ خولی زمان، هەفتەی دوو جار، مامۆستاکەمان پشوودرێژە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 16 · Spor ve boş zaman (2 ders) | لە کاتی بەتاڵیمدا تۆپی پێ دەکەم، ڕۆژانی یەکشەممە یاری، تیمەکەمان بردییەوە؛ دەستم بە وێنەکێشان کرد، ئەم خولیایە ئارامم دەکاتەوە، چی دەکەیت (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 17 · Medya ve internet (2 ders) | هەواڵەکان لە ئینتەرنێت دەخوێنمەوە، هەموو هەواڵێک ڕاست نییە، سەرچاوەکەی بپشکنیت؛ سێ کاتژمێر، کەمی بکەمەوە، مۆبایلەکە بکوژێنمەوە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 18 · Rica ve kibarlık (2 ders) | دەتوانیت یارمەتیم بدەیت، ئەم نامەیە وەربگێڕم، قەرزاری تۆم؛ ئەمشەو دێیتە ماڵمان، بەڵام بەداخەوە کارم هەیە، ڕۆژێکی تر دەبێت (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 19 · İş arama (2 ders) | ئەم ئاگادارییەی کارم بینی، ژمێریارێکی بە ئەزموون، ژیاننامەکەم نارد؛ حەزم لە کاری بە کۆمەڵە، ئارام دەمێنمەوە، خۆم پەرە پێ بدەم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 20 · Komşular (2 ders) | خێزانێکی نوێ گواستیانەوە، کێکێکم بۆ بردن، گەرم و گوڕن؛ دراوسێی نهۆمی سەرەوە، بە ڕێزەوە قسەم کرد، ئێستا بێدەنگترە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 21 · Yemek pişirmek (2 ders) | سەرەتا پیازەکان ورد ورد بکە، دە خولەک لێی بنێ، خوێ و بیبەر تێ بکە؛ نانەکەم سووتاند، بیرم چووبوو، خۆشبەختانە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 22 · Evcil hayvanlar (2 ders) | سەگێکمان لە پەناگە بەخێو کرد، دەیبەمە پارکەکە، یاری لەگەڵدا بکەن؛ دوو ڕۆژە پشیلەکەم ناخوات، دەرمانی پێدا، باشتر دیارە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 23 · Şehirde ulaşım (2 ders) | بە مێترۆ دەچمە سەر کار، مێترۆ قەرەباڵغ دەبێت، سواربوونی پاس خێراترە؛ لە ترافیکدا مامەوە، ڕووداوێک ڕوویدابوو، درەنگ گەیشتمە کۆبوونەوەکە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 24 · Arkadaşlık (2 ders) | تووشی هاوڕێیەکی کۆنم بووم، یەکترمان نەبینیبوو، ژمارەمان دا بە یەکتر؛ دەمەقاڵێمان کرد، قسەمان نەکرد، داوای لێبوردنم کرد و ئاشت بووینەوە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 25 · Kutlamalar (2 ders) | ئامۆزاکەم هاوسەرگیری دەکات، بانگهێشتی کردین، نازانم چ دیارییەک بکڕم؛ ئاهەنگێکی سوپرایز، هەموو خزمەکان، سەری سوڕما و گریا (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 26 · Doğada (2 ders) | لە کەناری دەریاچەکە لە چادردا ماینەوە، هەڵدانی چادرەکە، لە دەوری ئاگرەکە گۆرانیمان گوت؛ ڕێگاکەمان ون کرد، نەخشە، گوندنشینێک ڕێگاکەی پیشان داین (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 27 · Müzik ve hobiler (2 ders) | شەش مانگە فێری ژەنینی گیتار دەبم، ڕۆژانە ڕاهێنان دەکەم، پەنجەکانم دەیانئێشا؛ کۆنسێرتی گۆرانیبێژ، بلیتەکان تەواو ببوون، ئەوەندە قەرەباڵغ بوو کە … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 28 · Para ve tasarruf (2 ders) | بۆ پشووی هاوین پارە پاشەکەوت دەکەم، یەک لە دەی مووچەکەم لا دەنێم، کەمتر لە دەرەوە نان دەخۆم؛ قەرزم دا، بەڵێنی دابوو، هێشتا نەداوەتەوە (uyarlama) | taslak (needs_native_review) |
| Farsça → Arapça | A0–A1 (18 ders; Türkçe→Arapça kursunun yapısından Farsça konuşan öğrenciye uyarlandı) | aynı yazı, ama Farsçada birleşen sesler ayrılır (ث/س/ص, ذ/ز/ض/ظ, ت/ط, ح/ه, غ/ق); ي/ك ↔ ی/ک, ٤٥٦ ↔ ۴۵۶; binlerce ortak kelime (کتاب، قلم، صبر، طبیب); fiil başta (أُرِيدُ خُبْزًا ↔ نان می‌خواهم); cinsiyet; sayıdan sonra çoğul; saat sıra sayısıyla; هَلْ ↔ آیا | **33/33** |
| | A1–B2 hikâyeler | LIDA Stories (30), Storybooks Canada (40) | taslak (needs_native_review) |
| | A2 dilbilgisi (2 ders) | yapabilmek, gerekmek, karşılaştırma — Farsça açıklamalı uyarlama (karîn/divê, دەتوانم/دەبێت, می‌توانم/باید, أستطيع/يجب karşılıklarıyla) | taslak (needs_native_review) |
| | A2 dilbilgisi 2 · Geçmişte süren olaylar (2 ders) | كَانَ + muzari: كُنْتُ أَقْرَأُ; عِنْدَمَا / بَيْنَمَا (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 3 · Şehirde (2 ders) | yol sorma ve alışveriş — tr-ar kursundan uyarlama | taslak (needs_native_review) |
| | A1 ünite 4 · Sağlık (2 ders) | رَأْسِي يُؤْلِمُنِي؛ أَنَا مَرِيضٌ/مَرِيضَةٌ؛ أَحْتَاجُ إِلَى طَبِيبٍ؛ صَيْدَلِيَّة؛ سَلَامَتُكَ | taslak (needs_native_review) |
| | A1 ünite 5 · Hava ve mevsimler (2 ders) | كَيْفَ الطَّقْسُ؟، تُثْلِجُ؛ الرَّبِيع، الصَّيْف، الْخَرِيف، الشِّتَاء؛ فِي الشِّتَاءِ (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 6 · Meslekler ve iş (2 ders) | مَا عَمَلُكَ؟، أَنَا مُعَلِّمٌ / مُعَلِّمَةٌ; أَيْنَ تَعْمَلُ؟، فِي مَدْرَسَةٍ (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 7 · Ulaşım (2 ders) | كَيْفَ تَذْهَبُ؟، بِالْحَافِلَةِ، مَشْيًا; أَيْنَ مَوْقِفُ الْحَافِلَاتِ؟، تَذْكِرَةٌ إِلَى بَغْدَادَ (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 8 · Boş zaman (2 ders) | مَاذَا تُحِبُّ؟، أُحِبُّ الْقِرَاءَةَ؛ نِهَايَةُ الْأُسْبُوعِ، دَائِمًا / أَحْيَانًا / لَا … أَبَدًا (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 9 · Evde (2 ders) | أَيْنَ أُمُّكَ؟ فِي الْمَطْبَخِ؛ مَنْ يَغْسِلُ الصُّحُونَ؟ (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 10 · Giysiler (2 ders) | مَاذَا تَلْبَسُ؟ قَمِيصًا أَحْمَرَ (حَمْرَاء)؛ اِلْبَسْ مِعْطَفَكَ! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 11 · Aylar ve kutlamalar (2 ders) | مَتَى عِيدُ مِيلَادِكَ؟ (آذَار / مَارِس)؛ عِيدُ مِيلَادٍ سَعِيدٌ! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 12 · Tatil (2 ders) | إِلَى أَيْنَ ذَهَبْتَ؟؛ كَيْفَ كَانَتْ؟ كَانَ الْجَوُّ حَارًّا (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 1 · Ev kiralamak (2 ders) | أَبْحَثُ عَنْ شَقَّةٍ؛ أَكْبَرُ مِنْ تِلْكَ، لٰكِنَّهَا أَغْلَى (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 2 · İş görüşmesi (2 ders) | أَعْمَلُ طَبَّاخًا مُنْذُ ثَلَاثِ سَنَوَاتٍ، أُرِيدُ أَنْ أَعْمَلَ هُنَا؛ مِنَ الثَّامِنَةِ إِلَى الْخَامِسَةِ، كَمِ الرَّاتِبُ؟ (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 3 · Kayıp eşya (2 ders) | فَقَدْتُ حَقِيبَتِي، بَيْنَمَا كُنْتُ عَائِدًا؛ سَوْدَاءُ (أَفْعَل → فَعْلَاء)، كَانَتْ فِيهَا، إِذَا وَجَدْتُمُوهَا … (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 4 · Randevu almak (2 ders) | أُرِيدُ أَنْ آخُذَ مَوْعِدًا، مُنَاسِبٌ؟، يُمْكِنُ؛ لَا أَسْتَطِيعُ أَنْ آتِيَ، تَأْجِيلُ الْمَوْعِدِ، سَأَتَأَخَّرُ (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 5 · Bankada (2 ders) | أُرِيدُ أَنْ أَفْتَحَ حِسَابًا مَصْرِفِيًّا، تَحْتَاجُ إِلَى …؛ امْلَأْ، اُكْتُبْ، وَقِّعْ (emir) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 6 · Doktorda (2 ders) | عِنْدِي صُدَاعٌ مُنْذُ ثَلَاثَةِ أَيَّامٍ، مُنْذُ مَتَى؟؛ يَجِبُ أَنْ تَرْتَاحَ، مَرَّتَيْنِ (ikil)، اِشْرَبْ (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 7 · Postanede (2 ders) | أُرِيدُ أَنْ أُرْسِلَ هٰذَا الطَّرْدَ، كَمْ تَكْلِفَتُهُ؟، يَصِلُ؛ لَمْ يَصِلْ طَرْدِي، قَبْلَ أُسْبُوعَيْنِ (uyarlama) | taslak (needs_native_review) |
| | B1 dilbilgisi · b1.g1 koşul cümleleri (gerçek / gerçek dışı), b1.g2 ilgi cümleleri (özne / nesne-yer), b1.g3 dolaylı anlatım (bildirme / soru-rica) (6 ders) | yan oturumda yazıldı, A2 üretici + fdrv uyarlama | taslak (needs_native_review) |
| | B1 ünite 1 · İş yerinde (2 ders) | تَأَخَّرْتُ عَنِ الِاجْتِمَاعِ لِأَنَّ …، بِحُلُولِ الْغَدِ؛ رِسَالَة رَسْمِيَّة: السَّيِّدُ … الْمُحْتَرَمُ، بِخُصُوصِ، مُرْفَقَة، مَعَ فَائِقِ الِاحْتِرَامِ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 2 · Olaylar ve haberler (2 ders) | بَيْنَمَا كُنْتُ عَائِدًا …، رَأَيْتُ حَادِثًا، لَمْ يُصَبْ أَحَدٌ؛ قَالُوا فِي الْأَخْبَارِ إِنَّ …، قَدْ تَكُونُ …، لِذٰلِكَ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 3 · Seyahat (2 ders) | نُفَكِّرُ فِي الذَّهَابِ …، أَرْخَصُ مِنَ الْقِطَارِ، أَبْطَأُ، سَنَبْقَى؛ هَلْ يُمْكِنُكُمْ أَنْ …؟، وَإِلَّا (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 4 · Fikirler (2 ders) | فِي رَأْيِي، لَا أَظُنُّ ذٰلِكَ، رُبَّمَا أَنْتَ عَلَى حَقٍّ؛ مَاذَا نَفْعَلُ؟، مَا رَأْيُكَ أَنْ …؟، لِنَنْظُرْ أَوَّلًا (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 5 · Duygular (2 ders) | أَنَا حَزِينٌ لِأَنَّ …، سَأَشْتَاقُ إِلَى …، سَنَتَحَدَّثُ؛ نَجَحْتُ، مَا أَجْمَلَ هٰذَا!، فَرِحْتُ، مَبْرُوكٌ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 6 · Ev arama ve ev sahibi (2 ders) | أَبْحَثُ عَنْ شَقَّةٍ، يَجِبُ أَلَّا يَكُونَ …، سَيَكُونُ أَفْضَلَ إِذَا …؛ مَتَى يُمْكِنُنِي …؟، كَمِ التَّأْمِينُ؟، هَلْ … مَشْمُولَانِ؟ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 7 · Resmî işler (2 ders) | أُرِيدُ أَنْ أُرْسِلَ …، كَمْ يَسْتَغْرِقُ؟، حَوَالَيْ …؛ أَضَعْتُ …، مَاذَا يَجِبُ أَنْ أَفْعَلَ؟، أَوَّلًا يَجِبُ أَنْ … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 8 · Şikâyet ve iade (2 ders) | صَغِيرٌ عَلَيَّ، هَلْ يُمْكِنُنِي أَنْ أُبَدِّلَهُ؟، هَلْ مَعَكَ الْإِيصَالُ؟؛ طَعَامِي بَارِدٌ، تُحْضِرُوا وَاحِدًا آخَرَ، نَعْتَذِرُ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 9 · Sağlıklı yaşam (2 ders) | كَمْ مَرَّةً فِي الْيَوْمِ؟، بَعْدَ الْأَكْلِ، قَدْ يُسَبِّبُ النُّعَاسَ؛ بِشَكْلٍ صِحِّيٍّ أَكْثَرَ، بَدَأْتُ أَمْشِي، أُقَلِّلَ مِنْ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 10 · Teknoloji sorunları (2 ders) | انْكَسَرَتْ شَاشَةُ هَاتِفِي، كَمْ تُكَلِّفُ الصِّيَانَةُ؟، بِحُلُولِ الْغَدِ؛ الِاتِّصَالُ بَطِيءٌ، أَطْفَأْتُمْ … شَغَّلْتُمُوهُ؟، لَمْ يَتَغَيَّرْ شَيْءٌ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 11 · Çevre (2 ders) | سَلَّةٌ مُنْفَصِلَةٌ، تَقِلُّ النُّفَايَاتُ، يَنْتَبِهَ الْجَمِيعُ؛ حَارًّا وَجَافًّا، انْخَفَضَ مَاءُ الْبُحَيْرَةِ، مَاءً أَقَلَّ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 12 · Gelecek ve hayaller (2 ders) | بَعْدَ خَمْسِ سَنَوَاتٍ أُرِيدُ أَنْ …، أَدَّخِرُ الْمَالَ، أَتَمَنَّى أَنْ أَنْجَحَ؛ لَوْ رَبِحْتَ الْيَانَصِيبَ، كُنْتُ سَأَشْتَرِي، كُنْتُ سَأُسَافِرُ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 13 · Deneyimler (2 ders) | هَلْ عِشْتَ فِي الْخَارِجِ مِنْ قَبْلُ، ثَلَاثَ سَنَوَاتٍ، تَعَلَّمْتُ؛ أَجْمَلُ يَوْمٍ فِي حَيَاتِي، كُلُّ أَقَارِبِي، لَنْ أَنْسَى … أَبَدًا (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 14 · Gelenekler ve anılar (2 ders) | فِي الْعِيدِ تَجْتَمِعُ الْعَائِلَةُ، نَزُورُ الْكِبَارَ، مَلَابِسَ جَدِيدَةً؛ كُنَّا نَذْهَبُ إِلَى الْقَرْيَةِ، كَانَ جَدِّي يَحْكِي، أَشْتَاقُ إِلَى تِلْكَ الْأَيَّامِ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 15 · Eğitim (2 ders) | أَدْرُسُ الْهَنْدَسَةَ فِي الْجَامِعَةِ، صَعْبَةٌ لٰكِنَّهَا مُمْتِعَةٌ، امْتِحَانَاتِي؛ دَوْرَةُ لُغَةٍ، مَرَّتَيْنِ فِي الْأُسْبُوعِ، مُعَلِّمُنَا صَبُورٌ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 16 · Spor ve boş zaman (2 ders) | فِي وَقْتِ فَرَاغِي أَلْعَبُ كُرَةَ الْقَدَمِ، مُبَارَاة، فَازَ فَرِيقُنَا؛ بَدَأْتُ الرَّسْمَ، الْهِوَايَةُ تُرِيحُنِي، مَاذَا تَفْعَلُ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 17 · Medya ve internet (2 ders) | أَقْرَأُ الْأَخْبَارَ عَلَى الْإِنْتَرْنِتِ، لَيْسَ كُلُّ خَبَرٍ صَحِيحًا، التَّحَقُّقُ مِنَ الْمَصْدَرِ؛ ثَلَاثَ سَاعَاتٍ، أُقَلِّلَ، أُطْفِئَ الْهَاتِفَ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 18 · Rica ve kibarlık (2 ders) | هَلْ يُمْكِنُكَ أَنْ تُسَاعِدَنِي، تَرْجَمَةِ الرِّسَالَةِ، أَنَا مَدِينٌ لَكَ؛ هَلْ تَأْتِي إِلَيْنَا، لٰكِنْ لِلْأَسَفِ، فِي يَوْمٍ آخَرَ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 19 · İş arama (2 ders) | رَأَيْتُ هٰذَا الْإِعْلَانَ، مُحَاسِبٍ ذِي خِبْرَةٍ، سِيرَتِي الذَّاتِيَّةَ؛ الْعَمَلَ الْجَمَاعِيَّ، أَبْقَى هَادِئًا، أُطَوِّرَ نَفْسِي (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 20 · Komşular (2 ders) | اِنْتَقَلَتْ عَائِلَةٌ جَدِيدَةٌ، أَخَذْتُ لَهُمْ كَعْكَةً، وَدُودُونَ؛ جَارُ الطَّابِقِ الْعُلْوِيِّ، تَحَدَّثْتُ مَعَهُ بِلُطْفٍ، صَارَ أَهْدَأَ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 21 · Yemek pişirmek (2 ders) | قَطِّعِ الْبَصَلَ، اطْبُخْ عَشْرَ دَقَائِقَ، ضَعِ الْمِلْحَ؛ أَحْرَقْتُ الْعَشَاءَ، كُنْتُ قَدْ نَسِيتُ، لِحُسْنِ الْحَظِّ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 22 · Evcil hayvanlar (2 ders) | تَبَنَّيْنَا كَلْبًا مِنْ مَأْوًى، آخُذُهُ إِلَى الْحَدِيقَةِ، اللَّعِبَ مَعَهُ؛ مُنْذُ يَوْمَيْنِ، أَعْطَاهَا دَوَاءً، تَبْدُو أَفْضَلَ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 23 · Şehirde ulaşım (2 ders) | أَذْهَبُ إِلَى الْعَمَلِ بِالْمِتْرُو، مُزْدَحِمًا، رُكُوبُ الْحَافِلَةِ أَسْرَعَ؛ زَحْمَةِ السَّيْرِ، كَانَ قَدْ وَقَعَ حَادِثٌ، تَأَخَّرْتُ عَنِ الِاجْتِمَاعِ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 24 · Arkadaşlık (2 ders) | صَادَفْتُ صَدِيقًا قَدِيمًا، لَمْ نَرَ بَعْضَنَا، تَبَادَلْنَا أَرْقَامَ الْهَوَاتِفِ؛ تَشَاجَرْتُ مَعَ أَخِي، لَمْ نَتَكَلَّمْ، اعْتَذَرْتُ وَتَصَالَحْنَا (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 25 · Kutlamalar (2 ders) | سَتَتَزَوَّجُ ابْنَةُ عَمِّي، دَعَتْنَا إِلَى حَفْلِ زِفَافِهَا، أَيَّ هَدِيَّةٍ أَشْتَرِي؛ حَفْلَةً مُفَاجِئَةً، كُلَّ الْأَقَارِبِ، تَفَاجَأَتْ وَبَكَتْ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 26 · Doğada (2 ders) | خَيَّمْتُ قُرْبَ الْبُحَيْرَةِ، نَصْبُ الْخَيْمَةِ، غَنَّيْنَا حَوْلَ النَّارِ؛ ضَلَلْنَا الطَّرِيقَ، الْخَرِيطَة، دَلَّنَا قَرَوِيٌّ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 27 · Müzik ve hobiler (2 ders) | أَتَعَلَّمُ الْعَزْفَ عَلَى الْغِيتَارِ مُنْذُ سِتَّةِ أَشْهُرٍ، أَتَدَرَّبُ، أَصَابِعِي تُؤْلِمُنِي؛ حَفْلَةُ مُغَنِّيَّ الْمُفَضَّلِ، نَفِدَتِ التَّذَاكِرُ، لِدَرَجَةِ أَنَّنِي … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 28 · Para ve tasarruf (2 ders) | أَدَّخِرُ الْمَالَ لِعُطْلَةِ الصَّيْفِ، أَضَعُ عُشْرَ رَاتِبِي جَانِبًا، آكُلُ خَارِجَ الْبَيْتِ أَقَلَّ؛ أَقْرَضْتُ صَدِيقًا، كَانَ قَدْ وَعَدَ، لَمْ يُعِدْهُ حَتَّى الْآنَ (uyarlama) | taslak (needs_native_review) |
| Arapça → Farsça | A0–A1 (17 ders; Türkçe→Farsça kursunun yapısından Arapça konuşan öğrenciye uyarlandı) | aynı yazı + پ چ ژ گ; ک/ی ↔ ك/ي; Arapça alıntılar Farsçada gırtlak sesi ve kalınlık olmadan (ث/س/ص = s, ض = z, ح = h, ع ≈ duraklama); Arapçadaki Farsça alıntılar (دستور، شيش بيش، خوش، سبزي، قرمزي); fiil sonda; cinsiyet yok; sayıdan sonra tekil; gün adları Arapçadaki gibi sayıyla (یکشنبه ↔ الأحد) | **32/32** |
| | A1–B2 hikâyeler | LIDA Stories (30), Storybooks Canada (40) | taslak (needs_native_review) |
| | A2 dilbilgisi (2 ders) | yapabilmek, gerekmek, karşılaştırma — Arapça açıklamalı uyarlama (karîn/divê, دەتوانم/دەبێت, می‌توانم/باید, أستطيع/يجب karşılıklarıyla) | taslak (needs_native_review) |
| | A2 dilbilgisi 2 · Geçmişte süren olaylar (2 ders) | می + geçmiş kök: می‌رفتم، داشتم … می‌خواندم; وقتی (که) (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 3 · Şehirde (2 ders) | yol sorma ve alışveriş — tr-fa kursundan uyarlama | taslak (needs_native_review) |
| | A1 ünite 4 · Sağlık (2 ders) | سرم درد می‌کند؛ مریضم؛ باید پیش دکتر بروم؛ داروخانه؛ خدا بد نده | taslak (needs_native_review) |
| | A1 ünite 5 · Hava ve mevsimler (2 ders) | هوا چطور است؟، برف می‌بارد؛ بهار، تابستان، پاییز، زمستان؛ در زمستان (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 6 · Meslekler ve iş (2 ders) | شغلت چیست؟، من معلم هستم; کجا کار می‌کنی؟، در مدرسه (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 7 · Ulaşım (2 ders) | با چی می‌روی؟، با اتوبوس، پیاده; ایستگاه اتوبوس کجاست؟، یک بلیت به تبریز (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 8 · Boş zaman (2 ders) | چه چیزی را دوست داری؟، موسیقی را دوست دارم؛ آخر هفته، همیشه / گاهی / هرگز (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 9 · Evde (2 ders) | مادرت کجاست؟ در آشپزخانه؛ چه کسی ظرف‌ها را می‌شوید؟ (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 10 · Giysiler (2 ders) | چه پوشیده‌ای؟ یک پیراهن قرمز؛ پالتویت را بپوش! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 11 · Aylar ve kutlamalar (2 ders) | تولدت کی است؟ پانزدهم فروردین؛ تولدت مبارک! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 12 · Tatil (2 ders) | کجا رفتی؟ رفتم کنار دریا؛ چطور بود؟ شنا کردیم (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 1 · Ev kiralamak (2 ders) | دنبال آپارتمان می‌گردم؛ از آن یکی بزرگ‌تر، ولی گران‌تر (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 2 · İş görüşmesi (2 ders) | سه سال است که آشپزم، می‌خواهم اینجا کار کنم؛ از ساعت هشت تا پنج، حقوق چقدر است؟ (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 3 · Kayıp eşya (2 ders) | کیفم را گم کردم / گم شد، وقتی داشتم می‌رفتم؛ مشکی و کوچک، تویش بود، اگر پیدایش کردید … (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 4 · Randevu almak (2 ders) | می‌خواهم وقت بگیرم، مناسب است؟، می‌شود؛ نمی‌توانم بیایم، می‌شود عوض کنید؟، دیر می‌رسم (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 5 · Bankada (2 ders) | می‌خواهم حساب باز کنم، چه مدارکی لازم است؟؛ پر کنید، بنویسید، امضا کنید (ـید) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 6 · Doktorda (2 ders) | سه روز است که سرم درد می‌کند، تب دارم، از کی؟؛ باید استراحت کنید، روزی دو بار، زیاد آب بنوشید (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 7 · Postanede (2 ders) | می‌خواهم این بسته را بفرستم، هزینه‌اش چقدر است؟، می‌رسد؛ بسته‌ام نرسید، دو هفته پیش فرستادمش (uyarlama) | taslak (needs_native_review) |
| | B1 dilbilgisi · b1.g1 koşul cümleleri (gerçek / gerçek dışı), b1.g2 ilgi cümleleri (özne / nesne-yer), b1.g3 dolaylı anlatım (bildirme / soru-rica) (6 ders) | yan oturumda yazıldı, A2 üretici + fdrv uyarlama | taslak (needs_native_review) |
| | B1 ünite 1 · İş yerinde (2 ders) | به جلسه دیر رسیدم، چون …، باید … تا فردا تمام کنم؛ نامهٔ رسمی: جناب آقای …، پیوست، منتظر پاسخ شما هستم، با احترام (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 2 · Olaylar ve haberler (2 ders) | وقتی داشتم برمی‌گشتم …، یک تصادف دیدم، کسی زخمی نشد؛ در اخبار گفتند …، ممکن است … باشند، برای همین (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 3 · Seyahat (2 ders) | به فکر رفتن به … هستیم، از قطار ارزان‌تر، کندتر، می‌مانیم؛ می‌توانید … بفرستید؟، اگر نشد (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 4 · Fikirler (2 ders) | به نظر من، این‌طور فکر نمی‌کنم، شاید حق با تو باشد؛ چه کار کنیم؟، به … برویم، نظرت چیست؟، اول … ببینیم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 5 · Duygular (2 ders) | ناراحتم، چون …، دلم برای … تنگ می‌شود، حرف می‌زنیم؛ قبول شدم، چه خوب، خوشحال شدم، تبریک می‌گویم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 6 · Ev arama ve ev sahibi (2 ders) | دنبال آپارتمان می‌گردم، نباید … باشد، اگر … باشد بهتر است؛ کی می‌توانم … ببینم؟، ودیعه چقدر است؟، آیا … حساب شده است؟ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 7 · Resmî işler (2 ders) | می‌خواهم … بفرستم، چقدر طول می‌کشد؟، حدود …؛ … را گم کردم، باید چه کار کنم؟، اول باید … بروید (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 8 · Şikâyet ve iade (2 ders) | برایم کوچک است، می‌توانم عوضشان کنم؟، رسیدش را دارید؟؛ غذایم سرد است، یکی دیگر بیاورید، عذر می‌خواهیم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 9 · Sağlıklı yaşam (2 ders) | روزی چند بار باید بخورم؟، بعد از غذا، خواب‌آلود؛ سالم‌تر زندگی کنم، شروع کرده‌ام …، کم کنم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 10 · Teknoloji sorunları (2 ders) | صفحه‌ی گوشی‌ام شکست، تعمیرش چقدر می‌شود؟، تا فردا آماده؛ اینترنتم کند است، خاموش و روشن کردید؟، هیچ چیز عوض نشد (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 11 · Çevre (2 ders) | سطل جداگانه، زباله کمتر می‌شود، همه باید دقت کنند؛ گرم و خشک بود، آب دریاچه کم شد، آب کمتری مصرف کنیم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 12 · Gelecek ve hayaller (2 ders) | پنج سال دیگر می‌خواهم … راه بیندازم، پول پس‌انداز می‌کنم، امیدوارم …؛ اگر برنده می‌شدی، می‌خریدم، دور دنیا را می‌گشتم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 13 · Deneyimler (2 ders) | تا حالا خارج از کشور زندگی کرده‌ای، سه سال در آلمان، یاد گرفتم؛ بهترین روز زندگی‌ام، همهٔ فامیلم، هیچ‌وقت فراموش نمی‌کنم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 14 · Gelenekler ve anılar (2 ders) | در عید دور هم جمع می‌شوند، به دیدن بزرگ‌ترها، لباس نو؛ هر تابستان به روستا می‌رفتیم، پدربزرگم قصه تعریف می‌کرد، دلم تنگ شده (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 15 · Eğitim (2 ders) | در دانشگاه مهندسی می‌خوانم، سخت ولی جالب، امتحان‌هایم؛ کلاس زبان، هفته‌ای دو بار، معلممان صبور است (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 16 · Spor ve boş zaman (2 ders) | در وقت آزادم فوتبال بازی می‌کنم، مسابقه، تیم ما برد؛ نقاشی را شروع کرده‌ام، سرگرمی آرامم می‌کند، چه کار می‌کنی (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 17 · Medya ve internet (2 ders) | اخبار را از اینترنت می‌خوانم، هر خبری درست نیست، باید منبعش را بررسی کرد؛ روزی سه ساعت، باید کمش کنم، گوشی را خاموش کنم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 18 · Rica ve kibarlık (2 ders) | می‌توانی کمکم کنی، این نامه را ترجمه کنم، به تو مدیونم؛ امشب می‌آیی، ولی متأسفانه کار دارم، روز دیگری می‌شود (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 19 · İş arama (2 ders) | این آگهی را دیدم، حسابدار باتجربه، رزومه‌ام را فرستادم؛ کار گروهی، آرام می‌مانم، خودم را رشد بدهم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 20 · Komşular (2 ders) | یک خانوادهٔ جدید اسباب‌کشی کرد، برایشان کیک بردم، خونگرم؛ همسایهٔ طبقهٔ بالا، مؤدبانه صحبت کردم، ساکت‌تر است (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 21 · Yemek pişirmek (2 ders) | پیازها را ریز خرد کن، ده دقیقه بپز، نمک و فلفل بریز؛ شام را سوزاندم، یادم رفته بود، خوشبختانه (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 22 · Evcil hayvanlar (2 ders) | یک سگ از پناهگاه به سرپرستی گرفتیم، به پارک می‌برم، با او بازی کنند؛ دو روز است نمی‌خورد، دارو داد، بهتر به نظر می‌رسد (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 23 · Şehirde ulaşım (2 ders) | با مترو سر کار می‌روم، مترو شلوغ می‌شود، سوار اتوبوس شدن سریع‌تر است؛ در ترافیک ماندم، تصادفی شده بود، به جلسه دیر رسیدم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 24 · Arkadaşlık (2 ders) | به یک دوست قدیمی برخوردم، همدیگر را ندیده بودیم، شماره‌هایمان را به هم دادیم؛ بحثمان شد، حرف نزدیم، عذرخواهی کردم و آشتی کردیم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 25 · Kutlamalar (2 ders) | دخترعمویم ازدواج می‌کند، ما را به عروسی‌اش دعوت کرده، چه هدیه‌ای بخرم؛ جشن غافلگیری، همهٔ فامیل، غافلگیر شد و گریه کرد (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 26 · Doğada (2 ders) | کنار دریاچه کمپ زدیم، برپا کردن چادر، دور آتش آواز خواندیم؛ راه را گم کردیم، نقشه، یک روستایی راه را نشان داد (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 27 · Müzik ve hobiler (2 ders) | شش ماه است که گیتار زدن یاد می‌گیرم، تمرین می‌کنم، انگشت‌هایم درد می‌گرفت؛ کنسرت خوانندهٔ محبوبم، بلیت‌ها تمام شده بود، آن‌قدر شلوغ بود که … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 28 · Para ve tasarruf (2 ders) | برای تعطیلات پول پس‌انداز می‌کنم، یک‌دهم حقوقم را کنار می‌گذارم، کمتر بیرون غذا می‌خورم؛ پول قرض دادم، قول داده بود، هنوز پس نداده است (uyarlama) | taslak (needs_native_review) |
| Soranî → Farsça | A0–A1 (17 ders; Türkçe→Farsça kursunun yapısından Soranî konuşan öğrenciye uyarlandı) | iki İran dili: ortak kelimeler (nan, dest/dast, dost/dust, roj/ruz) ve aynı پ چ ژ گ; Farsçada kısa ünlüler yazılmaz, ڵ ڕ ێ ۆ ە yok, و = v; izafe -e ↔ Soranî -î; دە- ↔ می‌; gün adları ikisinde de sayıyla; Farsça geçmiş ergatif değil (نانم خوارد ↔ نان خوردم) | **32/32** |
| | A1–B2 hikâyeler | LIDA Stories (30), Storybooks Canada (40) | taslak (needs_native_review) |
| | A2 dilbilgisi (2 ders) | yapabilmek, gerekmek, karşılaştırma — Soranî açıklamalı uyarlama (karîn/divê, دەتوانم/دەبێت, می‌توانم/باید, أستطيع/يجب karşılıklarıyla) | taslak (needs_native_review) |
| | A2 dilbilgisi 2 · Geçmişte süren olaylar (2 ders) | می + geçmiş kök: می‌رفتم، داشتم … می‌خواندم; وقتی (که) (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 3 · Şehirde (2 ders) | yol sorma ve alışveriş — tr-fa kursundan uyarlama | taslak (needs_native_review) |
| | A1 ünite 4 · Sağlık (2 ders) | سرم درد می‌کند؛ مریضم؛ باید پیش دکتر بروم؛ داروخانه؛ خدا بد نده | taslak (needs_native_review) |
| | A1 ünite 5 · Hava ve mevsimler (2 ders) | هوا چطور است؟، برف می‌بارد؛ بهار، تابستان، پاییز، زمستان؛ در زمستان (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 6 · Meslekler ve iş (2 ders) | شغلت چیست؟، من معلم هستم; کجا کار می‌کنی؟، در مدرسه (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 7 · Ulaşım (2 ders) | با چی می‌روی؟، با اتوبوس، پیاده; ایستگاه اتوبوس کجاست؟، یک بلیت به تبریز (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 8 · Boş zaman (2 ders) | چه چیزی را دوست داری؟، موسیقی را دوست دارم؛ آخر هفته، همیشه / گاهی / هرگز (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 9 · Evde (2 ders) | مادرت کجاست؟ در آشپزخانه؛ چه کسی ظرف‌ها را می‌شوید؟ (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 10 · Giysiler (2 ders) | چه پوشیده‌ای؟ یک پیراهن قرمز؛ پالتویت را بپوش! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 11 · Aylar ve kutlamalar (2 ders) | تولدت کی است؟ پانزدهم فروردین؛ تولدت مبارک! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 12 · Tatil (2 ders) | کجا رفتی؟ رفتم کنار دریا؛ چطور بود؟ شنا کردیم (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 1 · Ev kiralamak (2 ders) | دنبال آپارتمان می‌گردم؛ از آن یکی بزرگ‌تر، ولی گران‌تر (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 2 · İş görüşmesi (2 ders) | سه سال است که آشپزم، می‌خواهم اینجا کار کنم؛ از ساعت هشت تا پنج، حقوق چقدر است؟ (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 3 · Kayıp eşya (2 ders) | کیفم را گم کردم / گم شد، وقتی داشتم می‌رفتم؛ مشکی و کوچک، تویش بود، اگر پیدایش کردید … (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 4 · Randevu almak (2 ders) | می‌خواهم وقت بگیرم، مناسب است؟، می‌شود؛ نمی‌توانم بیایم، می‌شود عوض کنید؟، دیر می‌رسم (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 5 · Bankada (2 ders) | می‌خواهم حساب باز کنم، چه مدارکی لازم است؟؛ پر کنید، بنویسید، امضا کنید (ـید) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 6 · Doktorda (2 ders) | سه روز است که سرم درد می‌کند، تب دارم، از کی؟؛ باید استراحت کنید، روزی دو بار، زیاد آب بنوشید (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 7 · Postanede (2 ders) | می‌خواهم این بسته را بفرستم، هزینه‌اش چقدر است؟، می‌رسد؛ بسته‌ام نرسید، دو هفته پیش فرستادمش (uyarlama) | taslak (needs_native_review) |
| | B1 dilbilgisi · b1.g1 koşul cümleleri (gerçek / gerçek dışı), b1.g2 ilgi cümleleri (özne / nesne-yer), b1.g3 dolaylı anlatım (bildirme / soru-rica) (6 ders) | yan oturumda yazıldı, A2 üretici + fdrv uyarlama | taslak (needs_native_review) |
| | B1 ünite 1 · İş yerinde (2 ders) | به جلسه دیر رسیدم، چون …، باید … تا فردا تمام کنم؛ نامهٔ رسمی: جناب آقای …، پیوست، منتظر پاسخ شما هستم، با احترام (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 2 · Olaylar ve haberler (2 ders) | وقتی داشتم برمی‌گشتم …، یک تصادف دیدم، کسی زخمی نشد؛ در اخبار گفتند …، ممکن است … باشند، برای همین (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 3 · Seyahat (2 ders) | به فکر رفتن به … هستیم، از قطار ارزان‌تر، کندتر، می‌مانیم؛ می‌توانید … بفرستید؟، اگر نشد (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 4 · Fikirler (2 ders) | به نظر من، این‌طور فکر نمی‌کنم، شاید حق با تو باشد؛ چه کار کنیم؟، به … برویم، نظرت چیست؟، اول … ببینیم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 5 · Duygular (2 ders) | ناراحتم، چون …، دلم برای … تنگ می‌شود، حرف می‌زنیم؛ قبول شدم، چه خوب، خوشحال شدم، تبریک می‌گویم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 6 · Ev arama ve ev sahibi (2 ders) | دنبال آپارتمان می‌گردم، نباید … باشد، اگر … باشد بهتر است؛ کی می‌توانم … ببینم؟، ودیعه چقدر است؟، آیا … حساب شده است؟ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 7 · Resmî işler (2 ders) | می‌خواهم … بفرستم، چقدر طول می‌کشد؟، حدود …؛ … را گم کردم، باید چه کار کنم؟، اول باید … بروید (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 8 · Şikâyet ve iade (2 ders) | برایم کوچک است، می‌توانم عوضشان کنم؟، رسیدش را دارید؟؛ غذایم سرد است، یکی دیگر بیاورید، عذر می‌خواهیم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 9 · Sağlıklı yaşam (2 ders) | روزی چند بار باید بخورم؟، بعد از غذا، خواب‌آلود؛ سالم‌تر زندگی کنم، شروع کرده‌ام …، کم کنم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 10 · Teknoloji sorunları (2 ders) | صفحه‌ی گوشی‌ام شکست، تعمیرش چقدر می‌شود؟، تا فردا آماده؛ اینترنتم کند است، خاموش و روشن کردید؟، هیچ چیز عوض نشد (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 11 · Çevre (2 ders) | سطل جداگانه، زباله کمتر می‌شود، همه باید دقت کنند؛ گرم و خشک بود، آب دریاچه کم شد، آب کمتری مصرف کنیم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 12 · Gelecek ve hayaller (2 ders) | پنج سال دیگر می‌خواهم … راه بیندازم، پول پس‌انداز می‌کنم، امیدوارم …؛ اگر برنده می‌شدی، می‌خریدم، دور دنیا را می‌گشتم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 13 · Deneyimler (2 ders) | تا حالا خارج از کشور زندگی کرده‌ای، سه سال در آلمان، یاد گرفتم؛ بهترین روز زندگی‌ام، همهٔ فامیلم، هیچ‌وقت فراموش نمی‌کنم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 14 · Gelenekler ve anılar (2 ders) | در عید دور هم جمع می‌شوند، به دیدن بزرگ‌ترها، لباس نو؛ هر تابستان به روستا می‌رفتیم، پدربزرگم قصه تعریف می‌کرد، دلم تنگ شده (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 15 · Eğitim (2 ders) | در دانشگاه مهندسی می‌خوانم، سخت ولی جالب، امتحان‌هایم؛ کلاس زبان، هفته‌ای دو بار، معلممان صبور است (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 16 · Spor ve boş zaman (2 ders) | در وقت آزادم فوتبال بازی می‌کنم، مسابقه، تیم ما برد؛ نقاشی را شروع کرده‌ام، سرگرمی آرامم می‌کند، چه کار می‌کنی (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 17 · Medya ve internet (2 ders) | اخبار را از اینترنت می‌خوانم، هر خبری درست نیست، باید منبعش را بررسی کرد؛ روزی سه ساعت، باید کمش کنم، گوشی را خاموش کنم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 18 · Rica ve kibarlık (2 ders) | می‌توانی کمکم کنی، این نامه را ترجمه کنم، به تو مدیونم؛ امشب می‌آیی، ولی متأسفانه کار دارم، روز دیگری می‌شود (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 19 · İş arama (2 ders) | این آگهی را دیدم، حسابدار باتجربه، رزومه‌ام را فرستادم؛ کار گروهی، آرام می‌مانم، خودم را رشد بدهم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 20 · Komşular (2 ders) | یک خانوادهٔ جدید اسباب‌کشی کرد، برایشان کیک بردم، خونگرم؛ همسایهٔ طبقهٔ بالا، مؤدبانه صحبت کردم، ساکت‌تر است (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 21 · Yemek pişirmek (2 ders) | پیازها را ریز خرد کن، ده دقیقه بپز، نمک و فلفل بریز؛ شام را سوزاندم، یادم رفته بود، خوشبختانه (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 22 · Evcil hayvanlar (2 ders) | یک سگ از پناهگاه به سرپرستی گرفتیم، به پارک می‌برم، با او بازی کنند؛ دو روز است نمی‌خورد، دارو داد، بهتر به نظر می‌رسد (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 23 · Şehirde ulaşım (2 ders) | با مترو سر کار می‌روم، مترو شلوغ می‌شود، سوار اتوبوس شدن سریع‌تر است؛ در ترافیک ماندم، تصادفی شده بود، به جلسه دیر رسیدم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 24 · Arkadaşlık (2 ders) | به یک دوست قدیمی برخوردم، همدیگر را ندیده بودیم، شماره‌هایمان را به هم دادیم؛ بحثمان شد، حرف نزدیم، عذرخواهی کردم و آشتی کردیم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 25 · Kutlamalar (2 ders) | دخترعمویم ازدواج می‌کند، ما را به عروسی‌اش دعوت کرده، چه هدیه‌ای بخرم؛ جشن غافلگیری، همهٔ فامیل، غافلگیر شد و گریه کرد (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 26 · Doğada (2 ders) | کنار دریاچه کمپ زدیم، برپا کردن چادر، دور آتش آواز خواندیم؛ راه را گم کردیم، نقشه، یک روستایی راه را نشان داد (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 27 · Müzik ve hobiler (2 ders) | شش ماه است که گیتار زدن یاد می‌گیرم، تمرین می‌کنم، انگشت‌هایم درد می‌گرفت؛ کنسرت خوانندهٔ محبوبم، بلیت‌ها تمام شده بود، آن‌قدر شلوغ بود که … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 28 · Para ve tasarruf (2 ders) | برای تعطیلات پول پس‌انداز می‌کنم، یک‌دهم حقوقم را کنار می‌گذارم، کمتر بیرون غذا می‌خورم؛ پول قرض دادم، قول داده بود، هنوز پس نداده است (uyarlama) | taslak (needs_native_review) |
| Farsça → Soranî | A0–A1 (18 ders; Türkçe→Soranî kursunun yapısından Farsça konuşan öğrenciye uyarlandı) | aynı yazı ama Soranîde ünlüler yazılır; yeni harfler ڕ ڵ ێ ۆ ە ڤ, و = w; Farsçada birleşen ح/ه, ع, غ/ق Soranîde ayrı; ortak kelimeler ve aynı gün adları; izafe -î ↔ -e; دە- ↔ می‌; gelecek eki yok (سبەینێ دەچم ↔ فردا خواهم رفت); ergatif geçmiş (نانم خوارد ↔ نان خوردم) | **33/33** |
| | A1–B2 hikâyeler | LIDA Stories (30), Storybooks Canada (40) | taslak (needs_native_review) |
| | A2 dilbilgisi (2 ders) | yapabilmek, gerekmek, karşılaştırma — Farsça açıklamalı uyarlama | taslak (needs_native_review) |
| | A2 dilbilgisi 2 · Geçmişte süren olaylar (2 ders) | دە + geçmiş kök: دەچووم، کتێبم دەخوێندەوە; کاتێک (uyarlama) | taslak (needs_native_review) |
| | A0 · Latin harflerle Soranî (1 ders) | ř ł ḧ ẍ ʿ · ê î û · و = w/u, ی = y/î · yazılmayan kısa i (کردن = kirdin) | taslak (needs_native_review) |
| | A1 ünite 3 · Şehirde (2 ders) | yol sorma ve alışveriş — tr-ckb kursundan uyarlama | taslak (needs_native_review) |
| | A1 ünite 4 · Sağlık (2 ders) | سەرم دێشێت؛ نەخۆشم؛ دەبێت بچم بۆ لای دکتۆر؛ دەرمانخانە؛ خوا شیفات بدات | taslak (needs_native_review) |
| | A1 ünite 5 · Hava ve mevsimler (2 ders) | هەوا چۆنە؟، بەفر دەبارێت؛ بەهار، هاوین، پاییز، زستان؛ لە زستاندا (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 6 · Meslekler ve iş (2 ders) | کارت چییە؟، من مامۆستام; لە کوێ کار دەکەیت؟، لە قوتابخانە (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 7 · Ulaşım (2 ders) | بە چی دەچیت؟، بە پاس، بە پێ; وێستگەی پاس لە کوێیە؟، بلیتێک بۆ هەولێر (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 8 · Boş zaman (2 ders) | حەزت لە چییە؟، حەزم لە مۆسیقایە؛ کۆتایی هەفتە، هەمیشە / هەندێک جار / هەرگیز (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 9 · Evde (2 ders) | دایکت لە کوێیە؟ لە چێشتخانەیە؛ کێ قاپەکان دەشوات؟ (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 10 · Giysiler (2 ders) | چی لەبەر دەکەیت؟ کراسێکی سوور؛ پاڵتۆکەت لەبەر بکە! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 11 · Aylar ve kutlamalar (2 ders) | ڕۆژی لەدایکبوونت کەیە؟ ٥ی ئازار؛ پیرۆز بێت! (uyarlama) | taslak (needs_native_review) |
| | A1 ünite 12 · Tatil (2 ders) | چوویت بۆ کوێ؟ چووم؛ چۆن بوو؟ مەلەمان کرد (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 1 · Ev kiralamak (2 ders) | بەدوای خانوویەکدا دەگەڕێم؛ لەوی تر گەورەترە، بەڵام گرانترە (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 2 · İş görüşmesi (2 ders) | سێ ساڵە چێشتلێنەرم، دەمەوێت لێرە کار بکەم؛ لە هەشتەوە تا پێنج، مووچە چەندە؟، دەست پێ کردن (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 3 · Kayıp eşya (2 ders) | جانتاکەم ون کرد، کاتێک دەچوومەوە؛ جانتاکە ڕەشە و بچووکە، تێیدا بوون، ئەگەر بیدۆزنەوە … (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 4 · Randevu almak (2 ders) | دەمەوێت مەوعیدێک وەربگرم، گونجاوە؟، با … بێت؛ ناتوانم بێم، بگوازینەوە بۆ …؟، دوا دەکەوم (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 5 · Bankada (2 ders) | دەمەوێت هەژمارێکی بانکی بکەمەوە، چ بەڵگەنامەیەکم پێویستە؟؛ پڕ بکەنەوە، بنووسن، واژۆ بکەن (ـن) (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 6 · Doktorda (2 ders) | سێ ڕۆژە سەرم دێشێت، تام هەیە، لە کەیەوە؟؛ دەبێت پشوو بدەن، ڕۆژی دوو جار، ئاوی زۆر بخۆنەوە (uyarlama) | taslak (needs_native_review) |
| | A2 ünite 7 · Postanede (2 ders) | دەمەوێت ئەم پاکێتە بنێرم، نرخەکەی چەندە؟، دەگات؛ پاکێتەکەم نەگەیشت، … لەمەوبەر ناردم (uyarlama) | taslak (needs_native_review) |
| | B1 dilbilgisi · b1.g1 koşul cümleleri (gerçek / gerçek dışı), b1.g2 ilgi cümleleri (özne / nesne-yer), b1.g3 dolaylı anlatım (bildirme / soru-rica) (6 ders) | yan oturumda yazıldı, A2 üretici + fdrv uyarlama | taslak (needs_native_review) |
| | B1 ünite 1 · İş yerinde (2 ders) | درەنگ گەیشتمە کۆبوونەوەکە، چونکە …، دەبێت … تا سبەینێ تەواو بکەم؛ نامەی فەرمی: بەڕێز …، بۆتان دەنووسم، لەگەڵ ڕێزدا (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 2 · Olaylar ve haberler (2 ders) | کاتێک دەگەڕامەوە …، ڕووداوێکم بینی، کەس بریندار نەبوو؛ لە هەواڵەکاندا گوتیان …، لەوانەیە … بن، بۆیە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 3 · Seyahat (2 ders) | بیر لەوە دەکەینەوە بچین …، لە شەمەندەفەر هەرزانترە، دەمێنینەوە؛ دەتوانن … بنێرن؟، ئەگەر نەبێت (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 4 · Fikirler (2 ders) | بە بڕوای من، من وا بیر ناکەمەوە، لەوانەیە ڕاست بکەیت؛ چی بکەین؟، بچین بۆ …، چی دەڵێیت؟، با سەرەتا … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 5 · Duygular (2 ders) | خەمبارم، چونکە …، بیری … دەکەم، قسە دەکەین؛ دەرچووم، چەند خۆشە، دڵخۆش بووم، پیرۆزە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 6 · Ev arama ve ev sahibi (2 ders) | بەدوای شوقەیەکدا دەگەڕێم، نابێت … بێت، ئەگەر … بێت باشترە؛ کەی دەتوانم … ببینم؟، بارمتەکە چەندە؟، ئایا … لەناو کرێکەدایە؟ (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 7 · Resmî işler (2 ders) | دەمەوێت … بنێرم، چەند دەخایەنێت؟، نزیکەی …؛ …م ون کرد، دەبێت چی بکەم؟، سەرەتا دەبێت بچن … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 8 · Şikâyet ve iade (2 ders) | بۆم بچووکن، دەتوانم بیانگۆڕم؟، پسوولەکەتان پێیە؟؛ خواردنەکەم ساردە، دەتوانن یەکێکی تر بهێنن؟، ببورن (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 9 · Sağlıklı yaşam (2 ders) | ڕۆژی چەند جار بخۆم؟، دوای نان خواردن، خەوت بهێنێت؛ تەندروستتر بژیم، دەستم کرد بە …، کەم بکەمەوە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 10 · Teknoloji sorunları (2 ders) | شاشەی مۆبایلەکەم شکا، بە چەندە؟، تا سبەینێ ئامادە دەبێت؛ پەیوەندیی ئینتەرنێت هێواشە، کوژاندەوە و هەڵتان کردەوە؟، هیچ شتێک نەگۆڕا (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 11 · Çevre (2 ders) | فڕێ دەدەینە ناو سندوقێکی جیاواز، زبڵ کەمتر دەبێت، هەموو کەس ئاگادار بێت؛ گەرم و وشک بوو، ئاوی دەریاچەکە کەمی کرد، ئاوی کەمتر (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 12 · Gelecek ve hayaller (2 ders) | دوای پێنج ساڵ دەمەوێت کاری خۆم دابمەزرێنم، پارە کۆ دەکەمەوە، هیوادارم …؛ ئەگەر لۆتۆت ببردایەتەوە، خانوویەکم دەکڕی، بە جیهاندا دەگەڕام (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 13 · Deneyimler (2 ders) | هیچ کاتێک لە دەرەوەی وڵات ژیاویت، سێ ساڵ لە ئەڵمانیا ژیام، زۆر شت فێر بووم؛ خۆشترین ڕۆژی ژیانم، هەموو خزمەکانم، هەرگیز لە بیر ناکەم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 14 · Gelenekler ve anılar (2 ders) | لە جەژندا هەموو خێزان کۆ دەبێتەوە، سەردانی گەورەکان، جلی نوێ؛ کاتێک منداڵ بووم دەچووینە گوند، باپیرم چیرۆکی دەگێڕایەوە، بیری ئەو ڕۆژانە دەکەم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 15 · Eğitim (2 ders) | لە زانکۆ ئەندازیاری دەخوێنم، وانەکانم قورسن بەڵام سەرنجڕاکێشن، تاقیکردنەوەکانم؛ خولی زمان، هەفتەی دوو جار، مامۆستاکەمان پشوودرێژە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 16 · Spor ve boş zaman (2 ders) | لە کاتی بەتاڵیمدا تۆپی پێ دەکەم، ڕۆژانی یەکشەممە یاری، تیمەکەمان بردییەوە؛ دەستم بە وێنەکێشان کرد، ئەم خولیایە ئارامم دەکاتەوە، چی دەکەیت (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 17 · Medya ve internet (2 ders) | هەواڵەکان لە ئینتەرنێت دەخوێنمەوە، هەموو هەواڵێک ڕاست نییە، سەرچاوەکەی بپشکنیت؛ سێ کاتژمێر، کەمی بکەمەوە، مۆبایلەکە بکوژێنمەوە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 18 · Rica ve kibarlık (2 ders) | دەتوانیت یارمەتیم بدەیت، ئەم نامەیە وەربگێڕم، قەرزاری تۆم؛ ئەمشەو دێیتە ماڵمان، بەڵام بەداخەوە کارم هەیە، ڕۆژێکی تر دەبێت (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 19 · İş arama (2 ders) | ئەم ئاگادارییەی کارم بینی، ژمێریارێکی بە ئەزموون، ژیاننامەکەم نارد؛ حەزم لە کاری بە کۆمەڵە، ئارام دەمێنمەوە، خۆم پەرە پێ بدەم (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 20 · Komşular (2 ders) | خێزانێکی نوێ گواستیانەوە، کێکێکم بۆ بردن، گەرم و گوڕن؛ دراوسێی نهۆمی سەرەوە، بە ڕێزەوە قسەم کرد، ئێستا بێدەنگترە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 21 · Yemek pişirmek (2 ders) | سەرەتا پیازەکان ورد ورد بکە، دە خولەک لێی بنێ، خوێ و بیبەر تێ بکە؛ نانەکەم سووتاند، بیرم چووبوو، خۆشبەختانە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 22 · Evcil hayvanlar (2 ders) | سەگێکمان لە پەناگە بەخێو کرد، دەیبەمە پارکەکە، یاری لەگەڵدا بکەن؛ دوو ڕۆژە پشیلەکەم ناخوات، دەرمانی پێدا، باشتر دیارە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 23 · Şehirde ulaşım (2 ders) | بە مێترۆ دەچمە سەر کار، مێترۆ قەرەباڵغ دەبێت، سواربوونی پاس خێراترە؛ لە ترافیکدا مامەوە، ڕووداوێک ڕوویدابوو، درەنگ گەیشتمە کۆبوونەوەکە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 24 · Arkadaşlık (2 ders) | تووشی هاوڕێیەکی کۆنم بووم، یەکترمان نەبینیبوو، ژمارەمان دا بە یەکتر؛ دەمەقاڵێمان کرد، قسەمان نەکرد، داوای لێبوردنم کرد و ئاشت بووینەوە (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 25 · Kutlamalar (2 ders) | ئامۆزاکەم هاوسەرگیری دەکات، بانگهێشتی کردین، نازانم چ دیارییەک بکڕم؛ ئاهەنگێکی سوپرایز، هەموو خزمەکان، سەری سوڕما و گریا (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 26 · Doğada (2 ders) | لە کەناری دەریاچەکە لە چادردا ماینەوە، هەڵدانی چادرەکە، لە دەوری ئاگرەکە گۆرانیمان گوت؛ ڕێگاکەمان ون کرد، نەخشە، گوندنشینێک ڕێگاکەی پیشان داین (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 27 · Müzik ve hobiler (2 ders) | شەش مانگە فێری ژەنینی گیتار دەبم، ڕۆژانە ڕاهێنان دەکەم، پەنجەکانم دەیانئێشا؛ کۆنسێرتی گۆرانیبێژ، بلیتەکان تەواو ببوون، ئەوەندە قەرەباڵغ بوو کە … (uyarlama) | taslak (needs_native_review) |
| | B1 ünite 28 · Para ve tasarruf (2 ders) | بۆ پشووی هاوین پارە پاشەکەوت دەکەم، یەک لە دەی مووچەکەم لا دەنێم، کەمتر لە دەرەوە نان دەخۆم؛ قەرزم دا، بەڵێنی دابوو، هێشتا نەداوەتەوە (uyarlama) | taslak (needs_native_review) |
İngilizce kaynaklı kurslar İngilizce konuşan öğrencinin bakış açısıyla yazıldı (İngilizce yazım alışkanlıklarının yarattığı tuzaklar, İngilizcedeki Farsça/Arapça alıntılar); Türkçe kaynaklı kursların çevirisi değildir.

Arapça alfabe verisine ة (tâ merbûta) ve آ / أ / إ eklendi; Türkçe→Arapça 4. derste öğretiliyor.

Bütün dersler "İnceleme bekliyor" durumundadır.

30 yönün hepsinde içerik var; kursların sonraki dersleri (C1–C2 ve bazı B2 birimleri) "planlanıyor" olarak listelenir.

**İki yönün farkı:** Türkçe→Kurmancî, Türkçede olmayan harflere (ê, î, û, x, q, w) ve izafeye odaklanır; Kurmancî→Türkçe ise Kurmancîde olmayan harflerle (ı, ö, ü, ğ) ve ünlü uyumuyla başlar. Açıklamalar her kursta öğrencinin kendi dilinde, kendi bakış açısından yazılmıştır.

## Dil uzmanı incelemesi gereken noktalar

Bütün içerik `needs_native_review` durumundadır. Özellikle:

- Kurmancî ünlülerin Türkçe karşılaştırmaları (i ≈ ı, u'nun niteliği, a/o uzunluğu) ve cinsiyet atamaları (roj, dar, sêv, pirtûk: dişil; nan, kur, bira, şîr: eril).
- "Rojbaş"ın kullanım alanı (yalnız sabah mı, gün boyu mu) ve bitişik/ayrı yazımı.
- Kurmancî→Türkçe dersindeki Kurmancî açıklama dili ve terimler (dengdêr, ahenga dengdêran, paşgir).
- Soranî harf adlarının Soranî yazımla verilmesi; çeldiricilerdeki بان (çatı), ڕێ (yol), شەو (gece); izafe örneği نانی باش.
- Arapça açıklama metninin dili ve üslubu; Türkçe→Arapça dersindeki harekeli yazımlar.
- Türkçe→Farsça: â ve kısa a nitelikleri, dost/dust ve paça etimolojileri.
- Arapça: tâ merbûta (ة) alfabe verisine ayrı işaret olarak eklenmeli; güneş harfleri listesi ve Darülaceze/Darüşşafaka etimolojileri.
- Soranî 3. ders: ع için Türkçe 'saat' benzetmesi, ڵ'nin kelime başında olmaması kuralı.
- Kurmancî, Soranî, Arapça ve Farsça arayüz çevirileri.

İnceleyen kişiler, ilgili dosyanın `provenance.reviewers` alanına eklenir ve durum `native_reviewed` ya da `expert_verified` olarak güncellenir.
