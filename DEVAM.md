# Çalışma durumu (2026-10-27)

## 1. aşama — tamamlandı
- Uygulama, içerik şeması, doğrulayıcı, 5 örnek ders, 6 dil / 30 yön, çevrimdışı PWA.
- Testler: `npm test` 75/75, `npm run test:e2e` 9/9 (çevrimdışı, dış istek yok, yedekleme, mobil görünüm dahil).
- Belgeler: README, ARCHITECTURE, CURRICULUM, CONTENT_FORMAT, LICENSES, TESTING, LICENSE (GPL-3.0).
- Android: debug APK derlendi (JDK 21 ile), cihazda denenmedi. Masaüstü (Tauri): yapılandırıldı, derlenmedi (webkit2gtk geliştirme paketleri yok).
- CI: `.github/workflows/ci.yml` (henüz GitHub'da çalıştırılmadı).

## 2. aşama — ilerleme (2026-10-27)
- 13 ders / 6 kurs. Türkçe→Kurmancî ve Kurmancî→Türkçe alfabeleri tam (31/31, 29/29). Soranî 26/33, Arapça→İngilizce 16/26, Türkçe→Arapça 7/29, Türkçe→Farsça 8/32.
- Alfabe kapsamı göstergesi; her dersi çözen içerik regresyon testi; PWA güncelleme hatası (bekleyen SW) ve Arapça çoğul biçimleri düzeltildi.
- Testler: 91/91 birim+bileşen, 9/9 e2e.

## 2. aşama — devam (2026-10-27, akşam)
- 17 ders. Soranî alfabesi tam (33/33). ar-en 22/26, tr-ar 14/29, tr-fa 19/32.
- Testler: 95/95 birim+bileşen, 9/9 e2e. Hâlâ commit yok.

## 2. aşama — alfabe hedefi tamam (2026-10-27)
- 21 ders. Altı kursun altısında hedef alfabe tam (31, 29, 33, 26, 29, 32).
- Testler: 99/99 birim+bileşen, 9/9 e2e. Hâlâ commit yok.

## İngilizce kaynaklı kurslar (2026-10-27)
- 5 yeni kurs (en-kmr, en-tr, en-ckb, en-ar, en-fa); en-kmr ve en-tr alfabeleri tam. Toplam 28 ders / 11 kurs.
- Arapça alfabe: ة, آ, أ, إ eklendi.
- Testler: 107/107 birim+bileşen, 9/9 e2e. Hâlâ commit yok.

## A0 alfabe üniteleri tamam (2026-10-27)
- 36 ders / 11 kurs; 11 kursun hepsinde hedef alfabe tam. Testler 115/115 + 9/9 e2e.
- Git: ilk commit 1c9f706; bu tur ikinci commit.

## Döngü turu 1 (2026-10-27)
- tr-kmr ünite 2 (selamlaşma, tanışma + ek-fiil dilbilgisi), en-kmr 3 (izafe). 39 ders. Testler 118/118 + 9/9.

## Döngü turu 2 (2026-10-27)
- kmr-tr selamlaşma (Kurmancî açıklamalı), en-tr selamlaşma, tr-kmr sayılar 1–10. Sesler artık Piper (kmr Berfin/Renas, tr dfki, en ljspeech, fa amir). 42 ders. Testler 124/124 + 9/9.

## Döngü turu 3 (2026-10-27)
- en-kmr ünite 2 (selamlaşma, sayılar), en-tr ünite 2 (sayılar). Kararsız e2e testi (harita yüklenmeden sayım) düzeltildi. 45 ders. Testler 127/127 + 9/9.

## Döngü turu 4 (2026-10-27)
- kmr-tr sayılar ve tanışma (Türkçe ek-fiil), en-kmr tanışma (ek-fiil). 48 ders. Testler 130/130 + 9/9.

## Döngü turu 5 (2026-10-27)
- en-tr aile ve ev (iyelik -(ı)m), tr-kmr ünite 3: aile ve renkler. 51 ders. Testler 133/133 + 9/9.

## Döngü turu 6 (2026-10-27)
- tr-kmr ev ve eşyalar (heye/hene/tune), en-kmr aile ve renkler, kmr-tr aile (Türkçe iyelik). 54 ders. Testler 136/136 + 9/9.

## Döngü turu 7 (2026-10-27)
- en-kmr ev (heye/hene/tune), kmr-tr var/yok + bulunma eki, tr-ckb ünite 2 (selamlaşma, sayılar 1–10). 58 ders. Testler 140/140 + 9/9.

## Döngü turu 8 (2026-10-27)
- tr-ckb tanışma (ünite 2 tamam), en-ckb ünite 2 (selamlaşma, sayılar + ١–١٠ rakamları). 61 ders. Testler 143/143 + 9/9.

## Döngü turu 9 (2026-10-27)
- en-ckb tanışma (ünite 2 tamam), tr-fa ünite 2 (selamlaşma, sayılar + Farsça rakamlar). 64 ders. Testler 146/146 + 9/9.

## Döngü turu 10 (2026-10-27)
- tr-fa tanışma (izafe esm-e man, ünite 2 tamam), en-fa ünite 2 (selamlaşma, sayılar). 67 ders. Testler 149/149 + 9/9.

## Döngü turu 11 (2026-10-27)
- en-fa tanışma (ünite 2 tamam), tr-ar ünite 2 (selamlaşma: erkeğe/kadına 'sen'; sayılar: 3–10 + çoğul). 70 ders. Testler 152/152 + 9/9.

## Döngü turu 12 (2026-10-27)
- tr-ar tanışma (fiilsiz isim cümlesi, ünite 2 tamam), en-ar ünite 2 (selamlaşma, sayılar). 73 ders. Testler 155/155 + 9/9.

## Döngü turu 13 (2026-10-27)
- en-ar tanışma (ünite 2 tamam), ar-en ünite 2 (Arapça açıklamalı selamlaşma: 'I am fine' — am atlanmaz; sayılar: ikil yok). Ara sıra zaman aşımına düşen bileşen testlerinin süreleri artırıldı. 76 ders. Testler 158/158 + 9/9.

## Döngü turu 14 (2026-10-27)
- ar-en tanışma (a/an, ünite 2 tamam), tr-ckb ve tr-fa ünite 3 · 1 (aile). 79 ders. Testler 161/161 + 9/9.

## Döngü turu 15 (2026-10-27)
- tr-ckb ve tr-fa renkler (ünite 3 tamam), tr-ar aile (هَذَا/هَذِهِ). 82 ders. Testler 164/164 + 9/9.

## Döngü turu 16 (2026-10-27)
- tr-ar renkler (eril/dişil; ünite 3 tamam), en-ckb ve en-fa ünite 3 · 1 (aile). 85 ders. Testler 167/167 + 9/9.

## Döngü turu 17 (2026-10-27)
- en-ckb ve en-fa renkler (ünite 3 tamam), en-ar aile. 88 ders. Testler 170/170 + 9/9.

## Döngü turu 18 (2026-10-27)
- en-ar renkler (ünite 3 tamam), ar-en ünite 3 (aile, renkler). Böylece 11 kursun hepsinde A0 ünite 1–3 (alfabe, selamlaşma/sayılar/tanışma, aile/renkler) var; yalnız tr-kmr/en-kmr/kmr-tr/en-tr'de ev dersleri ek. 91 ders. Testler 173/173 + 9/9.

## Döngü turu 19 (2026-10-27)
- en-tr ve kmr-tr renkler, tr-kmr ünite 4 · 1 (yiyecek, dixwazim/naxwazim). 94 ders. Testler 176/176 + 9/9.

## Döngü turu 20 (2026-10-27)
- Yiyecek dersleri: kmr-tr ünite 4, en-tr ünite 3, en-kmr ünite 4. 97 ders. Testler 179/179 + 9/9.

## Döngü turu 21 (2026-10-27)
- Yiyecek dersleri: tr-ckb (دەوێت), tr-fa (می‌خواهم; شیر = süt/aslan için ayrı sözlük kaydı), tr-ar (أُرِيدُ). **100 ders.** Testler 182/182 + 9/9.

## Döngü turu 22 (2026-10-27)
- Yiyecek dersleri: en-ckb, en-fa, en-ar (ünite 4 · 1). 103 ders. Testler 185/185 + 9/9.

## Döngü turu 23 (2026-10-27)
- tr-kmr ve kmr-tr lokanta (11–20, lütfen, fiyat, hesap), ar-en yiyecek. 106 ders. Testler 188/188 + 9/9.

## Döngü turu 24 (2026-10-27)
- Lokanta dersleri: en-kmr, en-tr, tr-fa. 109 ders. Testler 191/191 + 9/9.

## Döngü turu 25 (2026-10-27)
- Lokanta dersleri: tr-ar, en-ar, en-fa. 112 ders. Testler 194/194 + 9/9.

## Döngü turu 26 (2026-10-27)
- Lokanta dersleri: tr-ckb, en-ckb, ar-en. Böylece 11 kursun hepsinde ünite 4 (yiyecek + lokanta) tamam. 115 ders. Testler 197/197 + 9/9.

## Döngü turu 27 (2026-10-27)
- Ünite 5 (zaman) başladı: tr-kmr, kmr-tr, en-tr haftanın günleri. 118 ders. **Testler 200/200** + 9/9.

## Döngü turu 28 (2026-10-27)
- Günler: en-kmr, tr-fa, tr-ar. 121 ders. Testler 203/203 + 9/9.

## Esnek sayfa gezinmesi (2026-10-27, kullanıcı isteği)
- Ders oynatıcısında üstte 'Sayfaya git' listesi: istenen sayfaya (10 ileri, en sona, geri) doğrudan atlanır.
- Alıştırma sayfalarında 'Atla' ve 'Geri' düğmeleri; cevap vermeden geçilebilir.
- Dürüst puan: cevapsız geçilen değerlendirme soruları yanlış sayılır, sonuç ekranında ayrıca belirtilir; beceri istatistiklerine katılmaz.
- Test: 'sayfalar arasında serbestçe atlanır' bileşen testi.

## Döngü turu 29 (2026-10-27)
- Günler: en-fa, en-ar, ar-en. 124 ders. Testler 207/207 + 9/9 (ilk e2e çalıştırmasının özeti eksik çıktı, tekrarında 9/9).

## Döngü turu 30 (2026-10-27)
- Günler: tr-ckb, en-ckb (artık 11 kursun hepsinde günler var); saat: tr-kmr. 127 ders. Testler 210/210 + 9/9.

## Döngü turu 31 (2026-10-27)
- Saat: kmr-tr, en-kmr, en-tr. 130 ders. Testler 213/213 + 9/9.

## Döngü turu 32 (2026-10-27)
- Saat: tr-fa, en-fa, tr-ar (Arapça: sıra sayılı saat). 133 ders. Testler 216/216 + 9/9. Belge güncellemeleri artık /tmp/zb/docs_lib.py ile (README sayıları ders klasörlerinden, müfredat satırı doğru kurs bölümüne).

## Döngü turu 33 (2026-10-27)
- Saat: en-ar, ar-en, tr-ckb, en-ckb — artık 11 kursun hepsinde ünite 5 (günler + saat) tamam. 137 ders. Testler 220/220 + 9/9.

## Döngü turu 34 (2026-10-27)
- **Yeni kurs: Arapça → Türkçe (ar-tr)**, ünite 1: sekiz ünlü ve özel harfler; tanıdık harfler ve Arapça kökenli kelimeler (Türkçe alfabe 29/29). Kurs kataloğu testleri 12 hazır / 18 planlı olarak güncellendi. 139 ders, 12 kurs. Testler 222/222 + 9/9.

## Döngü turu 35 (2026-10-27)
- ar-tr ünite 2: selamlaşma, sayılar, tanışma. 142 ders. Testler 225/225 + 9/9.

## Döngü turu 36 (2026-10-27)
- **Yeni kurs: Farsça → Türkçe (fa-tr)**, ünite 1 (alfabe 29/29; ortak kelimeler çay/چای, pencere/پنجره, oda/اتاق). Katalog testleri 13 hazır / 17 planlı. 144 ders, 13 kurs. Testler 227/227 + 9/9.

## Döngü turu 37 (2026-10-27)
- fa-tr ünite 2: selamlaşma, sayılar, tanışma. 147 ders. Testler 230/230 + 9/9.

## Döngü turu 38 (2026-10-27)
- ar-tr ve fa-tr ünite 3 (aile, renkler). 151 ders. Testler 234/234 + 9/9.

## Döngü turu 39 (2026-10-27)
- ar-tr ve fa-tr ünite 4 (yiyecek, lokanta). 155 ders. Testler 238/238 + 9/9.

## Döngü turu 40 (2026-10-27)
- ar-tr ve fa-tr ünite 5 (günler, saat): bu iki yeni kurs da artık A0 ünite 1–5'e sahip. 159 ders. Testler 242/242 + 9/9.

## Döngü turu 41 (2026-10-27)
- **Yeni kurs: Kurmancî → Soranî (kmr-ckb)**, ünite 1: Soranî alfabesi 33/33, Hawar harfleriyle eşleştirmeli; lehçeler arası ses denklikleri (v ↔ w, l ↔ ḷ). Katalog testleri 14 hazır / 16 planlı. 161 ders, 14 kurs. Testler 244/244 + 9/9.

## Döngü turu 42 (2026-10-27)
- **Yeni kurs: Soranî → Kurmancî (ckb-kmr)**, ünite 1: Kurmancî alfabesi 31/31, Soranî harfleriyle eşleştirmeli. Soranî açıklamalar anadili konuşuru olmadan yazıldı — öncelikli inceleme gerekli. Katalog testleri 15 hazır / 15 planlı. 163 ders, 15 kurs. Testler 246/246 + 9/9.

## Döngü turu 43 (2026-10-27)
- kmr-ckb ve ckb-kmr ünite 2 (selamlaşma, sayılar). 167 ders. Testler 250/250 + 9/9.

## Döngü turu 44 (2026-10-27)
- kmr-ckb ve ckb-kmr: tanışma + aile. 171 ders. Testler 254/254 + 9/9.

## Döngü turu 45 (2026-10-27)
- kmr-ckb ve ckb-kmr: renkler + yiyecek. 175 ders. Testler 258/258 + 9/9.

## Döngü turu 46 (2026-10-27)
- kmr-ckb ve ckb-kmr: lokanta + günler. Ara sıra zaman aşımına düşen 'sayfalar arasında serbestçe atlanır' testine bekleme süreleri eklendi. 179 ders. Testler 262/262 + 9/9.

## Döngü turu 47 (2026-10-27)
- kmr-ckb ve ckb-kmr: saat (u5.l2). **15 kursun hepsinde A0 ünite 1–5 tamam.**
- İlk A1 dersi: tr-kmr.a1.u1.l1 (şimdiki zaman, günlük fiiller; kmr sözlüğüne 6 fiil). tr-kmr A1 seviyesi `partial`. 182 ders. Testler 265/265 + 9/9.

## Döngü turu 48 (2026-10-27)
- A1: tr-kmr u1.l2 (nereye/nerede/nereden: edat + -ê), en-kmr ve kmr-tr şimdiki zaman. Sözlüğe 5 kmr (dibistan, bazar, li, ji, ku derê) ve 6 tr fiil (-iyor). 185 ders. Testler 268/268 + 9/9.

## Döngü turu 49 (2026-10-27)
- A1 şimdiki zaman: tr-ckb (دە-), tr-fa (می‌), tr-ar (muzari ön ekleri), en-tr (-iyor). Sözlüğe 6 ckb, 6 fa, 6 ar fiil. Not: en-tr A0 dört ünitedir (günler+saat ünite 4'te), eksik yok. 189 ders. Testler 272/272 + 9/9.

## Döngü turu 50 (2026-10-27)
- A1 şimdiki zaman: en-ckb, en-fa, en-ar, ar-en (Arapça konuşanlara: bir muzari ↔ iki İngilizce şimdiki zaman, 3. tekil -s). en sözlüğüne 6 fiil. 193 ders. Testler 276/276 + 9/9.

## Döngü turu 51 (2026-10-27)
- A1 şimdiki zaman: ar-tr, fa-tr, kmr-ckb, ckb-kmr. **15 kursun hepsinde A1 ünite 1 (şimdiki zaman) var.** kmr fiillerine ckb anlamları. 197 ders. Testler 280/280 + 9/9.

## Döngü turu 52 (2026-10-27)
- A1 ünite 2 (geçmiş zaman): tr-kmr (ergatif yapı), kmr-tr (Türkçe ergatif değil), tr-ckb (kişi eki nesnede), en-tr (düzensiz fiil yok). Sözlüğe 6 kmr, 6 tr, 5 ckb geçmiş zaman kaydı. 201 ders. Testler 284/284 + 9/9.

## Döngü turu 53 (2026-10-27)
- A1 geçmiş zaman: en-kmr (ergatif), en-ckb, tr-fa (mastar − ن), tr-ar (mazi). Sözlüğe 5 fa, 6 ar geçmiş zaman kaydı. 205 ders. Testler 288/288 + 9/9.

## Döngü turu 54 (2026-10-27)
- A1 geçmiş zaman: en-fa, en-ar, ar-en (İngilizcede kişi eki yok), ar-tr. en sözlüğüne 6 geçmiş zaman fiili. 209 ders. Testler 292/292 + 9/9.
- Kullanıcının ~/Videos klasörü incelendi: Sorani_Okuma (RegaLabs Aran Soranî TTS — ağırlıklar Apache-2.0 + atıf, örnek/istem sesleri yalnız ticari olmayan; F5 Soranî ses CC BY-NC-ND; Vekol Soranî ASR CC BY-NC 4.0) ve Dönüştürücü (çevrimdışı dosya dönüştürücü). Soranî ses üretimi için lisans onayı kullanıcıya soruldu.

## Döngü turu 55 (2026-10-27)
- A1 geçmiş zaman: fa-tr, kmr-ckb, ckb-kmr — **15 kursun hepsinde A1 ünite 2 (geçmiş zaman) var.** 212 ders. Testler 298/298 + 9/9. Ses bu turda yeniden üretilmedi (ana oturumun Tatoeba sözlük değişiklikleri işlenirken karışmasın diye); birkaç yeni cümlenin sesi sonraki üretimde gelecek.

## Hazır kaynaklardan içe aktarma (2026-10-27)
- **Tatoeba (CC BY 2.0 FR):** ~2.000 örnek cümle sözlük kayıtlarına eklendi (`scripts/import_tatoeba.py`; indirmeler /tmp/zb/tatoeba_dl). Kelime sayfasında her cümlede Tatoeba bağlantısı.
- **Kurdîzan (kaynak gösterilerek kullanım izni):** 1.912 Kurmancî kelime (`kmr.kz.*`, `kz-level-1..4` etiketleri; `scripts/import_kurdizan.py`). Sözlük 2.611 kayda çıktı. Örnek cümleleri ayrı bir dosyadan yüklendiği için henüz alınmadı.
- **Kendi içeriğim:** Tekrarlar → CSV / ZIP (CSV + MP3) içe aktarma; sesler yalnız cihazda (assets).
- **Langosphere (MIT):** 562 Farsça kelime (`fa.ls.*`) + 572 Tatoeba örnek cümle.
- **Kelime dersleri:** `scripts/generate_vocab_lessons.py` Kurdîzan seviye 1 → A1, seviye 2 → A2; tr-kmr ve en-kmr'de 92'şer ders (toplam 184). Otomatik üretilmiş, inceleme bekliyor.
- **Ses:** `scripts/piper_batch.py` ile Piper modeli bir kez yüklenir (eskiden her metin için ayrı süreç); ~5.000 ses 9,5 dakikada.
- **PWA önbelleği:** Sesler artık ilk kurulumda indirilmiyor (73 MB → 7 MB); çalındıkça önbelleğe giriyor, Ayarlar → Ses → "Tüm sesleri çevrimdışı için indir". İçerik hâlâ JS paketine gömülü (6,6 MB): sıradaki iş kurs başına ayrı JSON.
- **Anki desteleri** (kullanıcının indirdikleri, lisanssız) yalnız doğrulama için /tmp/zb/anki_ref'te; Soranî 11–20 Bildetema ile doğrulandı.
- **Kelime dersleri genişletildi** (`generate_vocab_lessons.py` artık kurs tablosuyla çalışır): tr-kmr/en-kmr Kurdîzan 1–4 → A1, A2, B1 (192'şer ders); Kurdîzan'ın Türkçe karşılıklarından 1.585 `tr.kz.*` kaydı (`scripts/import_kurdizan_tr.py`) → kmr-tr (Kurmancî açıklamalı) ve en-tr A1–A2 (85'er ders); Langosphere → en-fa A1–A2 (48 ders) ve tr-fa A1–A2 (30 ders; Türkçe karşılıklar Kurdîzan İngilizce–Türkçe çiftleri üzerinden, 562 kelimenin 359'u). Toplam 838 ders. Tatoeba'dan Türkçe kelimelere 2.671 örnek cümle.
- İçerik artık ayrı `content-*.js` parçasında (10,6 MB, gzip 1,6 MB) ve `json.stringify` ile JSON.parse olarak gömülü (daha hızlı ayrıştırma); uygulama kodu 0,8 MB. Tam tembel yükleme (kurs başına) içerik erişiminin her yerde eşzamanlı olması nedeniyle daha büyük bir yeniden düzenleme gerektiriyor. Sesler 133 MB (depoda).
- **Cümle pratiği dersleri** (`scripts/generate_sentence_lessons.py`, Tatoeba CC BY 2.0 FR): 12 kursta A1/A2/B1 (cümle uzunluğuna göre), kurs ve seviye başına en çok 20 ders, toplam ~614 ders. Uygunsuz içerik filtresi (şiddet, suç, hakaret, içki; Tatoeba suç hikâyesi adları) yalnız İngilizce/Türkçe tarafta çalışır. Arapça ve Farsça yönerge metinleri gözden geçirilmeli.
- Toplam 1.452 ders. İçerik parçası 17,7 MB (gzip 2,6 MB); sesler 242 MB — APK ve masaüstü paketi bu boyutta olur. Sıradaki teknik iş: içeriği kurs başına tembel yüklemek ve sesleri isteğe bağlı paketlere ayırmak.
- Sıradaki içerik: dil bilgisi derslerini A1–A2'de derinleştirmek (şimdiki/geçmiş zamandan sonra: gelecek zaman, emir, soru kalıpları), Soranî/Arapça kelime listeleri, Common Voice gerçek sesleri.

## Dilbilgisi derinleştirme (2026-10-27)
- A1 gelecek zaman, emir ve soru kalıpları 15 kursun hepsinde (ana oturum 21 ders: kmr/tr hedefli; fork 24 ders: ar/fa/ckb/en hedefli, 306eaa3).
- A2 yapabilmek/gerekmek ve karşılaştırma: tr-kmr, en-kmr, kmr-tr, en-tr (8 ders).
- Emir dersi Hînker 1 (Enstîtuya Kurdî ya Stenbolê) ile karşılaştırıldı ve düzeltildi: 'biçe' de doğru emir biçimi; olumsuz emirde me- yanında ne- de kullanılır. Hînker kitapları (kullanıcının PDF'leri) yalnız doğrulama için kullanılıyor, içerik kopyalanmıyor.
- 1.505 ders, 1.591 + 9 test.

## LIDA Stories hikâyeleri (2026-10-27)
- lidastories.net'ten 30 hikâye × 6 dil (kmr, ckb, tr, ar, fa, en) indirildi (180 sayfa, 1.692 sayfa sesi, 119 MB; proje sahibinin onayıyla). Sayfalar tüm dillerde birebir eşleşiyor (282 sayfa/dil).
- `scripts/generate_story_lessons.py`: 15 kursun her birine 30 okuma dersi (A1–B2; 450 ders). Lisans hikâyeye göre: 0002–0013 CC BY-NC-SA 4.0, diğerleri CC BY 4.0; atıflar her dersin provenance'ında.
- Anadili kayıtları `content/audio/<dil>.lida.json` (origin: recorded) + `public/audio/lida/`. Arapçanın ilk sesi bunlar. generate-audio, kaydı olan metinler için yapay ses üretmez.
- Storybooks Canada: siteye betikle erişim bot korumasına takıldığı için metinler Global Storybooks'un açık GitHub deposundan (global-asp/sbc-source) alındı; Arapça sayfa sesleri global-asp/gasp-audio'dan (39 hikâye; parça–sayfa hizası süre ilişkisiyle doğrulandı, r≈0,95). `scripts/import_storybooks.py` + `generate_story_lessons.py … sbc`: Kurmancî içermeyen 10 kursa 40'ar resimli hikâye (400 ders). Lisans ASP ana listesinden: 29 hikâye CC BY 3.0, 11 hikâye CC BY-NC 3.0.
- İçerik parçası ~30 MB'a çıktı (gzip ~4 MB); precache sınırı 48 MB'a yükseltildi. Sıradaki: kurs başına tembel içerik yükleme.
- Ders girişindeki ses uyarısı artık dile göre değil, dersin kendi metinlerine göre (dilde birkaç kayıt olması her dersin sesli olduğu anlamına gelmez).

## Türkçe→İngilizce, Arapça ses, B2–C1 okuma (2026-10-27, gece)
- Yeni kurs **tr-en** (Türkçe üzerinden İngilizce): Türkçe konuşana göre yazılmış 13 A0 dersi (harf adı ≠ ses, q/w/x, j = c, th, w ≠ v, kısa ünlüler, a/an, sıfatın yeri, I'm hungry, on Monday, half past) ve 5 A1 dilbilgisi dersi (geniş zaman -s, geçmiş -ed/düzensiz + didn't, will/going to, emir, do/does/did soruları); üstüne Tatoeba (60), LIDA (30), Storybooks Canada (40), Infopankki (15). 26/26 harf.
- **Arapça yapay ses: Nabra-82M** (Apache-2.0) — `scripts/nabra_batch.py` (Piper ortamındaki espeak-ng + libtashkeel); Whisper-small gidiş-dönüş denetimi CER ~0,19 (anadili kaydı ~0,12). Artık her dilin bir sesi var; ses yokluğu testi yapay ses kapatılarak yapılıyor.
- **B2–C1 okuma (OPUS):** Infopankki (CC BY 4.0; ar/en/fa/tr gündelik hayat, B2) ve TICO-19 (CC0; sağlık, C1) — `scripts/generate_parallel_lessons.py`. Bianet denendi, hizalama kötü olduğu için bırakıldı; TICO Kurmancîsi hatalı olduğundan Kurmancî hedefli TICO dersi yok.
- Yeni kurs **kmr-en** (Îngilîzî bi kurmancî): 13 A0 + 5 A1 dersi Kurmancî açıklamalı, Kurmancîyle karşılaştırmalı (j = c, c = k, x = ks; îzafe ↔ my name / a red hat; -ek ↔ a/an; ergatîv yok: Min nan xwar → I ate bread; Ez ê biçim ≈ I will go); İngilizce sözlüğe Kurmancî karşılıklar eklendi (128 kayıt). Tatoeba 52, LIDA 30, TICO-19 15 ders.
- Yeni kurs **fa-en** (انگلیسی برای فارسی‌زبانان): 13 A0 + 5 A1 dersi Farsça açıklamalı (w ≠ v, th = ث/ذ, başta «e» eklememe: student, ship ≠ sheep, ezafe tersine, he/she ayrımı); İngilizce sözlüğe Farsça karşılıklar (128). Tatoeba 60, LIDA 30, Storybooks 40, Infopankki+TICO 30.
- Yeni kurs **ckb-en** (ئینگلیزی بۆ سۆرانی‌ئاخێوەران): 13 A0 + 5 A1 dersi Soranî açıklamalı (ـێک/ـەکە ↔ a/the, ezafe tersine, he/she, نانم خوارد → I ate); İngilizce sözlüğe Soranî karşılıklar (128). Tatoeba 60, LIDA 30, Storybooks 40, TICO 15. Tatoeba ve Storybooks üreticilerine Soranî arayüz metinleri eklendi.
- Yeni kurs **ckb-tr** (تورکی بۆ سۆرانی‌ئاخێوەران): fa-tr'nin 16 el yazımı dersi Soranî öğrenciye uyarlandı (`/tmp/zb/build_ckbtr.py`: 785 açıklama + 154 seçenek metni Soranîye yeniden yazıldı; ح/ع/ق/غ, bizroke ≈ ı, ortak kelimeler). Türkçe sözlüğe 104 Soranî karşılık. LIDA 30 + Storybooks 40.
- Yeni kurs **kmr-ar** (Erebî bi kurmancî): tr-ar'nin 18 el yazımı dersi Kurmancî öğrenciye uyarlandı (`/tmp/zb/build_adapt.py tr-ar kmr-ar tr kmr`; q/x/ẍ, gelo ↔ هَلْ, yek-şem ↔ الْأَحَد, ergatif). Arapça sözlüğe 135 Kurmancî karşılık. LIDA 30.
- Uyarlama araçları: `/tmp/zb/extract_adapt.py SRC DST OLD` + `/tmp/zb/build_adapt.py SRC DST OLD NEW` (metinler `/tmp/zb/adapt/<DST>/`).
- Yeni kurs **ar-kmr** (الكرمانجية للناطقين بالعربية): ckb-kmr'nin 16 dersi Arapça konuşana uyarlandı (`build_adapt.py ckb-kmr ar-kmr ckb ar`). Kurmancî sözlüğe 114 Arapça karşılık. LIDA 30.
- Yeni kurs **ckb-ar** (عەرەبی بۆ سۆرانی‌ئاخێوەران): tr-ar'nin 18 dersi Soranîye uyarlandı (Arapça hedefli kurslarda ي/ك normalizasyonu kapalı). Arapça sözlüğe 135 Soranî karşılık. LIDA 30 + Storybooks 40.
- İçerik kurs başına JS parçalarına bölündü (`vite.config.ts` manualChunks): tek parça 51 MB'a çıkmıştı; şimdi en büyüğü ~3 MB. Hepsi yine açılışta yükleniyor.
- Yeni kurs **fa-kmr** (کرمانجی برای فارسی‌زبانان): ckb-kmr'nin 16 dersi Farsçaya uyarlandı. Kurmancî sözlüğe 114 Farsça karşılık. LIDA 30.
- Yeni kurs **kmr-fa** (Farisî ji bo kurmancîaxêvan): tr-fa'nın 17 dersi Kurmancîye uyarlandı (di- ↔ می‌، ergatif olmayan Farsça geçmiş). Farsça sözlüğe 127 Kurmancî karşılık. LIDA 30.
- Yeni kurs **ar-ckb** (الكردية السورانية للناطقين بالعربية): tr-ckb'nin 18 dersi Arapçaya uyarlandı (Arapça kaynaklı kurslarda da ي/ك normalizasyonu kapalı). Soranî sözlüğe 123 Arapça karşılık. LIDA 30 + Storybooks 40.
- Yeni kurs **fa-ar** (عربی برای فارسی‌زبانان): tr-ar'nin 18 dersi Farsçaya uyarlandı (Farsçada birleşen Arapça sesler, ٤٥٦/۴۵۶, fiil başta). Arapça sözlüğe 135 Farsça karşılık. LIDA 30 + Storybooks 40.
- Yeni kurs **ar-fa** (الفارسية للناطقين بالعربية): tr-fa'nın 17 dersi Arapçaya uyarlandı (Arapçadaki Farsça alıntılar, Farsçada sadeleşen Arapça sesler). Farsça sözlüğe 127 Arapça karşılık. LIDA 30 + Storybooks 40.
- Yeni kurs **ckb-fa** (فارسی بۆ سۆرانی‌ئاخێوەران): tr-fa'nın 17 dersi Soranîye uyarlandı (دە- ↔ می‌، izafe -î ↔ -e, ergatif olmayan Farsça geçmiş). Farsça sözlüğe 127 Soranî karşılık. LIDA 30 + Storybooks 40.
- Yeni kurs **fa-ckb** (کردی سورانی برای فارسی‌زبانان): tr-ckb'nin 18 dersi Farsçaya uyarlandı (Farsçada birleşen gırtlak sesleri Soranîde ayrı, دە- ↔ می‌، ergatif geçmiş). Soranî sözlüğe 123 Farsça karşılık. LIDA 30 + Storybooks 40.
- **30 yönün hepsi artık içerikli** (en az A0–A1 + hikâyeler). Bu turdaki 7 yeni yön (kmr-fa, ar-ckb, fa-ar, ar-fa, ckb-fa, fa-ckb; önceki turda ckb-ar, fa-kmr) Türkçe kaynaklı kursların uyarlamasıdır; her biri anadili konuşuru incelemesi bekliyor.
- A2 dilbilgisi (yapabilmek/gerekmek/karşılaştırma, 2 ders) 6 kursa daha uyarlandı: ar-kmr, fa-kmr, ckb-kmr (tr-kmr'den) ve ar-tr, fa-tr, ckb-tr (kmr-tr'den). Uyarlama araçlarına ders öneki süzgeci eklendi (`extract_adapt.py SRC DST OLD a2-g1`, `build_adapt.py SRC DST OLD NEW a2-g1`). Kurmancî/Türkçe sözlüğe 55 Arapça/Farsça/Soranî karşılık.
- **Kurs başına tembel ders yükleme**: `src/content/builtin.ts` artık açılışta yalnız dilleri, sözlükleri, kurs haritalarını ve ses listelerini yükler; ders dosyaları kurs başına ayrı parçadır (`vite.config.ts`: yalnız `courses/*/lessons/` → `content-<kurs>`). Kayıtlı/etkin kurslar açılışta, diğerleri kurs haritası ya da ders açılınca yüklenir (`useCourseLessons`, `ensureLessons` — `src/state/AppContext.tsx`). Katalog sayıları kurs haritasından gelir (`lib/pairs.ts`). Açılışta inen içerik ~80 MB → ~10 MB; Service Worker yine hepsini çevrimdışı için önbelleğe alır. Testler `loadAllBuiltinLessons()` kullanır; `builtin.test.ts` tembel yüklemeyi denetler.
- A2 dilbilgisi (yapabilmek/gerekmek/karşılaştırma) Arapça, Farsça, Soranî ve İngilizce hedef için **sıfırdan** yazıldı (tr-ar, tr-fa, tr-ckb, tr-en) ve İngilizce açıklamalı kurslara uyarlandı (en-ar, en-fa, en-ckb): 14 ders. Üretici: `/tmp/zb/a2new/gen.py` (tek spec'ten 13 bölümlü ders; `add_entries`, `add_unit`). Sözlüklere 22 yeni kayıt (`*.a2.*`).
- A2 birimi Arapça ve Farsça hedefli 6 kursa daha uyarlandı: kmr-ar, ckb-ar, fa-ar, kmr-fa, ckb-fa, ar-fa (12 ders).
- A2 birimi (yapabilmek/gerekmek/karşılaştırma) Soranî ve İngilizce hedefli 7 kursa daha uyarlandı (kmr-ckb, ar-ckb, fa-ckb, kmr-en, ckb-en, ar-en, fa-en): **30 kursun hepsinde artık A2 dilbilgisi birimi var.**
- Yeni tematik A1 ünitesi **a1.u3 Şehirde** (yol sorma + alışveriş, 2 ders) Türkçe kaynaklı 5 kursa sıfırdan yazıldı (tr-kmr, tr-ar, tr-fa, tr-ckb, tr-en); her hedef dile 8 yeni sözlük kaydı (`*.a1.*`). Not: yeni Soranî metinlerin sesi yok (RegaLabs sesleri yalnız önceden üretilmiş metinler için; yeni metinler için Aran sesiyle ek üretim gerekir). Üretici artık birim/seviye alıyor (`build(..., unit='a1.u3', level='A1')`, `add_unit(..., after='a1.g1')`).
- a1.u3 Şehirde İngilizce açıklamalı 4 kursa uyarlandı (en-kmr, en-ar, en-fa, en-ckb) ve Türkçe hedef için en-tr'ye sıfırdan yazıldı (tr sözlüğe 8 kayıt): 10 ders.
- a1.u3 Şehirde 7 kursa daha uyarlandı: Türkçe hedefli kmr-tr, ckb-tr, ar-tr, fa-tr (en-tr'den) ve Kurmancî hedefli ckb-kmr, ar-kmr, fa-kmr (tr-kmr'den): 14 ders.
- a1.u3 Şehirde Arapça ve Farsça hedefli 6 kursa daha uyarlandı (kmr-ar, ckb-ar, fa-ar, kmr-fa, ckb-fa, ar-fa): 12 ders.
- a1.u3 Şehirde Soranî ve İngilizce hedefli 7 kursa daha uyarlandı: **30 kursun hepsinde artık A1 Şehirde ünitesi var.**
- Yeni A1 ünitesi **a1.u4 Sağlık** (ağrılar; doktor ve eczane, 2 ders) Türkçe kaynaklı 5 kursa ve en-tr'ye sıfırdan yazıldı (12 ders); her hedef dile 8 sözlük kaydı.
- Soranî ses: yeni Soranî metinlerin (≈2.000) Aran sesiyle üretimi arka planda (`/tmp/zb/ckb_tts2/run3.py`, sonuçlar `/tmp/zb/ckb_tts2/results.json`; bitince `/tmp/zb/ckb_tts/results.json` ile birleştirilip `REGA_AUDIO` ile `generate:audio`).
- a1.u4 Sağlık 8 kursa daha uyarlandı: İngilizce açıklamalı en-kmr, en-ar, en-fa, en-ckb (tr-X'ten) ve Türkçe hedefli kmr-tr, ckb-tr, ar-tr, fa-tr (en-tr'den): 16 ders; toplam 14 kurs.
- a1.u4 Sağlık kalan 16 kursa uyarlandı (X-en, X-kmr, X-ar, X-fa, X-ckb; tr-X'ten, açıklamalar kaynak dilde, akraba kelimeler: derd/درد, dermanxane/داروخانه, نەخۆش/nexweş): 32 ders. **30 kursun hepsinde artık A1 Sağlık ünitesi var.**
- Yeni A2 dilbilgisi birimi **a2.g2 Geçmişte süren olaylar** (-iyordu; -dığında/-ken, 2 ders) Türkçe kaynaklı 5 kursa ve en-tr'ye sıfırdan yazıldı (12 ders); sözlüğe her dilde 2–5 kayıt.
- a2.g2 8 kursa uyarlandı: en-kmr, en-ar, en-fa, en-ckb (tr-X'ten) ve kmr-tr, ckb-tr, ar-tr, fa-tr (en-tr'den): 16 ders; toplam 14 kurs.
- a2.g2 kalan 16 kursa uyarlandı (tr-X'ten; açıklamalar kaynak dilde, karşılaştırmalar kaynak dile göre: di- ↔ دە ↔ می ↔ كَانَ + muzari): 32 ders. **30 kursun hepsinde artık A2 'Geçmişte süren olaylar' birimi var.**
- Yeni A1 ünitesi **a1.u5 Hava ve mevsimler** (hava durumu; mevsimler, 2 ders) Türkçe kaynaklı 5 kursa ve en-tr'ye sıfırdan yazıldı (12 ders); her hedef dile 8 sözlük kaydı.
- a1.u5 8 kursa uyarlandı: en-kmr, en-ar, en-fa, en-ckb (tr-X'ten) ve kmr-tr, ckb-tr, ar-tr, fa-tr (en-tr'den): 16 ders; toplam 14 kurs.
- a1.u5 kalan 16 kursa uyarlandı (tr-X'ten; açıklamalar kaynak dilde): 32 ders. **30 kursun hepsinde artık A1 'Hava ve mevsimler' ünitesi var.**
- Yeni A1 ünitesi **a1.u6 Meslekler ve iş** (meslek sorma; iş yeri, 2 ders) Türkçe kaynaklı 5 kursa ve en-tr'ye sıfırdan yazıldı (12 ders); mevcut sözlük kayıtları (mamoste, xwendekar, okul …) yeniden kullanıldı.
- a1.u6 8 kursa uyarlandı: en-kmr, en-ar, en-fa, en-ckb (tr-X'ten) ve kmr-tr, ckb-tr, ar-tr, fa-tr (en-tr'den): 16 ders; toplam 14 kurs.
- a1.u6 kalan 16 kursa uyarlandı (tr-X'ten; açıklamalar kaynak dilde): 32 ders. **30 kursun hepsinde artık A1 'Meslekler ve iş' ünitesi var.**
- Yeni A1 ünitesi **a1.u7 Ulaşım** (neyle gidiyorsun?; durak ve bilet, 2 ders) Türkçe kaynaklı 5 kursa ve en-tr'ye sıfırdan yazıldı (12 ders); mevcut otobûs/trên/bilet/durak kayıtları yeniden kullanıldı.
- a1.u7 8 kursa uyarlandı: en-kmr, en-ar, en-fa, en-ckb (tr-X'ten) ve kmr-tr, ckb-tr, ar-tr, fa-tr (en-tr'den): 16 ders; toplam 14 kurs.
- a1.u7 kalan 16 kursa uyarlandı (tr-X'ten; açıklamalar kaynak dilde): 32 ders. **30 kursun hepsinde artık A1 'Ulaşım' ünitesi var.**
- Yeni A1 ünitesi **a1.u8 Boş zaman** (ne yapmayı seversin?; hafta sonu ve sıklık zarfları, 2 ders) Türkçe kaynaklı 5 kursa ve en-tr'ye sıfırdan yazıldı (12 ders). Dile özgü noktalar: İngilizce never + olumlu fiil, Türkçe hiç + olumsuz fiil, Kurmancî ji … hez kirin, Farsça را, Arapça masdar (أُحِبُّ القِرَاءَةَ). 
- a1.u8 8 kursa uyarlandı: en-kmr, en-ar, en-fa, en-ckb (tr-X'ten) ve kmr-tr, ckb-tr, ar-tr, fa-tr (en-tr'den): 16 ders; toplam 14 kurs. İngilizce açıklamalı kurslarda Türkçe alıntı kelimelere dayanan doğru/yanlış soruları (dost, daima, muhabbet) İngilizce konuşana uygun doğru önermelerle değiştirildi. 
- a1.u8 kalan 16 kursa uyarlandı (tr-X'ten; açıklamalar kaynak dilde, karşılaştırmalar öğrencinin kendi diline göre: qet/هەرگیز/هرگز/لا … أبدًا olumsuz fiille, İngilizce never olumlu fiille): 32 ders. **30 kursun hepsinde artık A1 'Boş zaman' ünitesi var.** Sıradaki A1 teması: a1.u9 'Evde: odalar ve ev işleri'.
- a1.u9 için 6 kaynak kursun (tr-kmr/ckb/fa/ar/en, en-tr) taslakları yazıldı (/tmp/zb/a1u9/*.py; li … -ê / لە / در / فِي / in the / -DA; Kî/کێ/چه کسی/مَنْ/who/kim). İçeriğe işlendi (12 ders; 4.457 ders). 
- a1.u9 8 kursa uyarlandı (en-kmr/ar/fa/ckb, kmr/ckb/ar/fa-tr): 16 ders; toplam 14 kurs. tr-kmr'de 'xaniyê paqij dikim' → 'malê paqij dikim' (dişil mal, bükümlü -ê) düzeltildi. 
- a1.u9 kalan 16 kursa uyarlandı: 32 ders. **30 kursun hepsinde A1 'Evde' ünitesi var** (4.505 ders). Karşılaştırmalar öğrencinin diline göre (li … -ê / لە / در / فِي, را / ـەکە / الـ; İngilizcede is gerekli). 
- Yeni A1 ünitesi **a1.u10 Giysiler** (ne giyiyorsun? renk + giysi; giy!/çıkar! emirleri hava ile, 2 ders) 6 kaynak kursa sıfırdan yazıldı (12 ders; 4.517 ders). Dile özgü: Kurmancî li xwe kirin + xwe, Soranî لەبەر کردن + ـەکەت, Farsça پوشیده‌ام (şu an giyilen), Arapça renklerde cinsiyet (أَحْمَر/حَمْرَاء), İngilizce trousers çoğul, Türkçe 'kırmızı bir gömlek'. Kurmancî giysi cinsiyetleri (pantol) belirsiz, reviewNotes'ta. 
- a1.u10 8 kursa uyarlandı (en-kmr/ar/fa/ckb, kmr/ckb/ar/fa-tr): 16 ders; 4.533 ders. Farsça açıklamalarda montunu = پالتویت را yapı benzerliği vurgulandı. 
- a1.u10 kalan 16 kursa uyarlandı: 32 ders. **30 kursun hepsinde A1 'Giysiler' ünitesi var** (4.565 ders). kmr/ckb/ar/fa-tr a1.u10.l1'de kalmış İngilizce iki açıklama (colour + bir + noun) çevrildi. 
- Yeni A1 ünitesi **a1.u11 Aylar ve kutlamalar** (doğum günün ne zaman? ay adları ve tarih; kutlama ve davet, 2 ders) 6 kaynak kursa sıfırdan yazıldı (12 ders; 4.577 ders). Dile özgü: Farsçada İran güneş takvimi (فروردین …), Arapçada iki ay dizisi (آذَار / مَارِس), Soranîde Irak ay adları + Kürt güneş takvimi notu, Kurmancî 5ê Adarê, İngilizce on/in, Türkçe İyi ki doğdun! Kurmancî ay adlarının yöresel farkları reviewNotes'ta.
- Soranî Aran sesleri: u8–u11 için 291 yeni metin üretildi ve birleşik eşlemeye eklendi; 2.762 Soranî metin sesli. Sesi olmayan 165 metin çoğunlukla Latin harf karışık (kısaltmalı) cümleler; TTS bunları atlıyor. 
- a1.u11 8 kursa uyarlandı (en-kmr/ar/fa/ckb, kmr/ckb/ar/fa-tr): 16 ders; 4.593 ders. 
- a1.u11 kalan 16 kursa uyarlandı: 32 ders. **30 kursun hepsinde A1 'Aylar ve kutlamalar' ünitesi var** (4.625 ders). Takvim notları öğrencinin diline göre: Farsça kaynaklı kurslarda Soranî güneş ayları (خاکەلێوە, گەلاوێژ, ڕەزبەر …) ve Kurmancî Newroz; Arapça öğrenenlere آذر ≠ آذَار uyarısı. 
- Yeni A1 ünitesi **a1.u12 Tatil** (nereye gittin? / nasıldı?, 2 ders) 6 kaynak kursa sıfırdan yazıldı (12 ders; 4.637 ders). Dile özgü geçmiş zaman: Kurmancî geçişsiz ez çûm ↔ ergatif me avjenî kir; Soranî چووم ↔ مەلەمان کرد; Farsça bileşik fiil شنا کردیم; Arapça كَانَ (şimdide yok, geçmişte var); İngilizce went/swam/ate; Türkçe -DI ve güzeldi. 
- a1.u12 8 kursa uyarlandı (en-kmr/ar/fa/ckb, kmr/ckb/ar/fa-tr): 16 ders; 4.653 ders. 
- a1.u12 kalan 16 kursa uyarlandı: 32 ders. **30 kursun hepsinde A1 'Tatil' ünitesi var** (4.685 ders). Geçmiş zaman karşılaştırmaları öğrencinin diline göre: Soranî öğrenen Kurmancî konuşanlara 'her ikisi de ergatif' (me avjenî kir ↔ مەلەمان کرد). 
- **A2 tematik üniteler başladı.** a2.u1 'Ev kiralamak' (ev arıyorum / evi tarif / kira; iki evi karşılaştırıp seçmek, 2 ders) 6 kaynak kursa sıfırdan yazıldı (12 ders; 4.697 ders). a2.g1'deki karşılaştırma yapısını (ji … -tir / لە … ـتر / از … ـتر / أَفْعَلُ مِنْ / -er than / -DAn daha) gerçek bir durumda kullanır. 
- a2.u1 8 kursa uyarlandı (en-kmr/ar/fa/ckb, kmr/ckb/ar/fa-tr): 16 ders; 4.713 ders. 
- a2.u1 kalan 16 kursa uyarlandı: 32 ders. **30 kursun hepsinde A2 'Ev kiralamak' ünitesi var** (4.745 ders). Karşılaştırma notları öğrencinin diline göre: Kürtçe/Farsça konuşanlara 'aynı yapı' (‎-tir / ـتر / ـتر, ji / لە / از), Arapça konuşanlara أَفْعَلُ ↔ ‎-tir/ـتر. Yük altında bir kez düşen RTL bileşen testi (belge yönü effect'te ayarlanıyor) `waitFor` ile sağlamlaştırıldı. 
- a2.u2 'İş görüşmesi' (meslek ve kaç yıldır yapıldığı, bilinen diller, burada çalışmak istiyorum; çalışma saatleri, maaş, başlama günü; 2 ders) 6 kaynak kursa sıfırdan yazıldı (12 ders; 4757 ders). a2.g1'deki dilek kipini (bixebitim / کار بکەم / کار کنم / أَنْ أَعْمَلَ) ve a2.u1'deki 'iş arıyorum'u kullanır. reviewNotes: '… sal in ku' / 'سێ ساڵە' / 'سه سال است که' süre yapıları; Irak Kürdistanı (cuma-cumartesi) ve İran (cuma) hafta tatili bilgisi. 
- a2.u2 8 kursa (en-kmr/ar/fa/ckb, kmr/ckb/ar/fa-tr) ve kalan 16 kursa uyarlandı: 48 ders. **30 kursun hepsinde A2 'İş görüşmesi' ünitesi var** (4805 ders). Süre yapısı notları öğrencinin diline göre: Farsça konuşanlara Kurmancî 'Sê sal in ku' = 'سه سال است که' (aynı yapı), Arapça konuşanlara مُنْذُ; hafta tatili notları (Türkiye cumartesi-pazar, Irak Kürdistanı cuma-cumartesi, İran cuma). 
- **a2.u3 'Kayıp eşya' 30 kursun hepsinde** (6 kaynak kursa sıfırdan, 24 kursa uyarlama; 60 ders; 4865 ders). Kaybı anlatmak (geçişli geçmiş: ergatif Min … winda kir / جانتاکەم ون کرد / را گم کردم / فَقَدْتُ / lost) ve o sırada ne yapıldığı (a2.g2'nin süren geçmişi + -ken / dema ku / کاتێک / وقتی / بَيْنَمَا / while); çantayı tarif (renk, boy, içindekiler) ve 'bulursanız arayın' (heke / ئەگەر / اگر / إِذَا / if). Uyarlamalar bu turda alan anahtarlı yeni sürücüyle yapıldı (/tmp/zb/u8ad/a2u3drv.py: kaynak dersi alanlarına ayırıp dizin yerine alan adıyla eşler; yinelenen dizeler yüzünden kayan dizin hatası olmaz). 
- **a2.u4 'Randevu almak' 30 kursun hepsinde** (6 kaynak kursa sıfırdan, 24 kursa uyarlama; 60 ders; 4925 ders). Telefonla randevu: istek + dilek kipi, gün/saat sorma, 'olur / olsun'; randevuyu değiştirme (olumsuz yetenek: nikarim / ناتوانم / نمی‌توانم / لَا أَسْتَطِيعُ / can't / -(y)AmA) ve gecikmeyi bildirme (gelecek). Uyarlamalar genel alan anahtarlı sürücüyle (/tmp/zb/u8ad/fdrv.py; anlamlar a2u4g.py, terim tabloları a2u4tt.py, düzyazı a2u4pr*.py). 
- **a2.u5 'Bankada' 30 kursun hepsinde** (6 kaynak kursa sıfırdan, 24 kursa uyarlama; 60 ders; 4985 ders). Hesap açmak ve gereken belgeler ('gerekli': pêwîst / …م پێویستە / لازم / احْتَاجَ إِلَى / need / gerekiyor); form doldurma talimatları (kibar emir). 
- **a2.u6 'Doktorda' 30 kursun hepsinde** (6 kaynak kursa sıfırdan, 24 kursa uyarlama; 60 ders; 5045 ders). Şikâyeti süreyle anlatmak (a2.u2'nin süre yapısı günlerle; 'ne zamandan beri?') ve doktorun önerileri (öğüt: divê / دەبێت / باید / يَجِبُ أَنْ / should / -meli; ilaç talimatları). Hızlandırma (kullanıcı kararı, 2026-10-30): hedef önce A1–B1 tam; B1 dilbilgisi ve B2–C1 açık kaynak dersleri ayrı oturumlarda kendi dallarında yazılıyor (birleştirme, belgeler, sesler ve tam test ana oturumda); her turda `scripts/fast-check.sh <desen>` ile hızlı denetim, tam `npm run check` + Playwright birkaç ünitede bir; araçlar `ZIMAN_ROOT` ile worktree'ye yazabiliyor. 
- **a2.u7 'Postanede' 30 kursun hepsinde** (60 ders; 5105 ders): paket göndermek (fiyat, varış) ve gelmeyen paket (olumsuz geçmiş, '… önce'). Soranî seslendirme işçisi 3'ten 5'e çıkarıldı. 
- **Yan oturum dalları birleştirildi (2026-10-29):**
  - **B1 dilbilgisi b1.g1–g3, 30 kursun hepsinde** (180 ders, dil başına 24 `*.b1.*` sözlük kaydı): koşul cümleleri (gerçek / gerçek dışı), ilgi cümleleri (özne / nesne-yer, dönüş zamiri), dolaylı anlatım (bildirme / soru-rica). Üretim: `/tmp/zb/b1g/` (ünite başına tek veri dosyası; `mk.py uN src|adapt`). reviewNotes'taki başlıca belirsizlikler: Kurmancî geçmiş dilek kipi (bûma, bizaniya), Soranî kişi eki yerleşimi, Farsça اگر وقت داری / داشته باشی, Arapça إِذَا … فَـ / لَوْ … لَـ ve قَالَ إِنَّ / أَخْبَرَ أَنَّ, İngilizce if I were / was.
  - **B2–C1 açık kaynak genişlemesi:** FLORES-200 (CC BY-SA 4.0; 'Dünya ve kültür', hedef tr/en/ar/fa; atıf LICENSES.md'de), Infopankki ar-fa, TICO-19 İngilizce üzerinden eşlenerek (ar-fa, ar-ckb, ckb-fa, ar/fa-kmr). B2 270 → 528, C1 120 → 420 ders; 24 kursa ulaştı. Hizalama süzgeçleri: uzunluk oranı, yinelenen/boş, sayı ve kısaltma uyumu, Arap harfli cümlede Latin özel ad, konu süzgeci. **Kurmancî hedefli kurslarda (5) B2–C1 yok** (TICO/FLORES/NTREX Kurmancîsi hatalı); Soranî hedefte yalnız TICO C1; tr-ckb için kaynak yok. Yeniden üretim: `python3 -I scripts/generate_parallel_lessons.py /tmp/zb/opus /tmp/zb/dl/opus2 /tmp/zb/dl/flores200`.
  - Toplam 5843 ders. Yeni B1/B2/C1 derslerinin sesleri: tr/en/ar/fa Piper ile üretildi; **Soranî sesleri üretilemiyor**: RegaLabs Aran model klasörü (`~/Videos/Sorani_Okuma_Linux_v1_3_8_SESLI_PRATIK`) 2026-10-29 07:48'de kaldırılmış; a2.u7 ve B1 dilbilgisi Soranî metinleri sessiz. Klasör geri gelince: `MISSING_OUT=/tmp/zb/ckb_tts3 npm run generate:audio` → `python3 -I /tmp/zb/ckb_tts3/run4.py` → birleştir → `npm run generate:audio`.
- **B1 tematik ünite b1.u1 'İş yerinde' 30 kursun hepsinde** (60 ders; 5903 ders): işte bir sorunu açıklamak (çünkü, zorunluluk ve son tarih, yardım istemek) ve resmî e-posta (hitap, konu, ek, kapanış). Soranî seslendirme 2026-10-29 öğleden önce 2 işçiyle yeniden başlatıldı (5 işçi belleği bitirip oturumu kapatmıştı; run4.py'de artık bellek bekçisi var).
- **B1 tematik ünite b1.u2 'Olaylar ve haberler' 30 kursun hepsinde** (60 ders; 5963 ders): gördüğün bir olayı anlatmak (süren geçmiş + kısa olay, 'kimse' + olumsuz) ve haberi aktarmak (dolaylı anlatım, 'olabilir', 'bu yüzden'). b1.u1–u2 Soranî metinleri henüz seslendirilmedi (bir sonraki 2 işçili TTS turunda).
- **B1 tematik ünite b1.u3 'Seyahat' 30 kursun hepsinde** (60 ders; 6023 ders): seyahat planı (niyet, karşılaştırma '-den daha', gelecek) ve otelde bir sorunu bildirmek (kibar istek 'siz' biçimiyle, 'olmazsa'). b1.u1–u3 Soranî metinleri henüz seslendirilmedi.
- **Kapsam kararı (kullanıcı, 2026-10-29):** müfredatın hedefi **A0–B1'in 30 kursta tam olması**. B2–C1 zaten yüksek seviye; öğrenci B1'e ulaşırsa devamını kendisi getirir. Mevcut B2/C1 dersleri kalır ama B2–C2 için yeni iş (Kurmancî/Soranî B2 okuma metinleri, KTC/akademik derlem C1) yapılmaz. 'Müfredat bitti' = A0–B1 tam + Soranî sesleri; masaüstü/APK derlemesi ancak ondan sonra.
- **B1 tematik ünite b1.u4 'Fikirler' 30 kursun hepsinde** (60 ders; 6083 ders): görüş bildirmek ('bence', katılmamak, 'belki haklısın ama …') ve öneri yapmak ('ne yapalım?', '-sek nasıl olur?', 'önce … bakalım').
- **B1 tematik ünite b1.u5 'Duygular' 30 kursun hepsinde** (60 ders; 6143 ders): bir duyguyu ve nedenini anlatmak (üzgünüm çünkü …, özlemek, umut) ve iyi habere tepki (sınavı geçtim, ne güzel/sevindim, tebrikler).
- Soranî TTS turu 65: 2 işçiden biri 11:04'te bellek bekçisiyle durdu (o sırada hızlı denetim çalışıyordu); tur 13:10'da durduruldu, biten sesler birleştirildi. Ders: TTS sürerken hızlı denetim de bellek bekçisini tetikleyebiliyor; TTS'yi testlerle aynı anda çalıştırma.
- **B1 tematik ünite b1.u6 'Ev kiralamak' 30 kursun hepsinde** (60 ders; 6203 ders): aranan evi tarif etmek (-i aramak, 'olmamalı', '-se daha iyi olur') ve ev sahibine sorular (ne zaman görebilirim, depozito, 'kiraya dahil mi?').
- Soranî TTS turu 66 (2 işçi, 755 metin, b1.u1–u6 dahil) arka planda sürüyor; bu sırada test çalıştırılmıyor, b1.u6 testleri tur bitince yapılacak.
- **B1 tematik ünite b1.u7 'Resmî işler' 30 kursun hepsinde** (60 ders; 6263 ders): postanede paket göndermek (ne kadar sürer?, yaklaşık) ve kayıp bildirmek (pasaportumu kaybettim, ne yapmam gerekiyor?, önce polise gitmeniz gerekiyor). b1.u6–u7 testleri TTS turu 66 bitince.
- **B1 tematik ünite b1.u8 'Şikâyet ve iade' 30 kursun hepsinde** (60 ders; 6323 ders): mağazada değişim (bana küçük geldi, değiştirebilir miyim?, fişiniz var mı?) ve lokantada kibar şikâyet (yemeğim soğuk, başka bir tane getirebilir misiniz?, özür dileriz). b1.u6–u8 testleri TTS turu 66 bitince.
- **B1 tematik ünite b1.u9 'Sağlıklı yaşam' 30 kursun hepsinde** (60 ders; 6383 ders): eczanede ilaç kullanımı (günde kaç kez, yemekten sonra, yan etki) ve sağlıklı alışkanlıklar (-meye başladım, şekeri azaltmak). b1.u6–u9 testleri TTS turu 66 bitince.
- **B1 tematik ünite b1.u10 'Teknoloji sorunları' 30 kursun hepsinde** (60 ders; 6443 ders): telefon tamiri (ekranı kırıldı, kaça olur, yarına kadar) ve internet sorunu (kapatıp açtınız mı?, hiçbir şey değişmedi). b1.u6–u10 testleri TTS turu 66 bitince.
- **B1 tematik ünite b1.u11 'Çevre' 30 kursun hepsinde** (60 ders; 6503 ders): geri dönüşüm (ayrı kutu, daha az çöp, herkes dikkat etmeli) ve kurak bir yaz (göldeki su azaldı, daha az su kullanmak).
- **B1 tematik ünite b1.u12 'Gelecek ve hayaller' 30 kursun hepsinde** (60 ders; 6563 ders): gelecek planları (beş yıl sonra kendi işimi kurmak, para biriktirmek, umarım başarırım) ve hayal kurmak (piyangoyu kazansaydın ne yapardın; gerçek dışı koşul).
- **B1 tematik ünite b1.u13 'Deneyimler' 30 kursun hepsinde** (60 ders; 6623 ders): yurt dışında yaşamak (hiç … yaşadın mı, üç yıl yaşadım, çok şey öğrendim) ve unutulmaz bir gün (hayatımın en güzel günü, hiç unutmayacağım).
- **B1 tematik ünite b1.u14 'Gelenekler ve anılar' 30 kursun hepsinde** (60 ders; 6683 ders): bayram (aile bir araya gelir, büyükleri ziyaret, yeni kıyafetler) ve çocukken (geçmişteki alışkanlık: giderdik, anlatırdı; o günleri özlüyorum).
- **B1 tematik ünite b1.u15 'Eğitim' 30 kursun hepsinde** (60 ders; 6743 ders): üniversitede (mühendislik okumak, zor ama ilginç dersler, sınavlar) ve dil kursu (haftada iki kez, sabırlı öğretmen).
- **B1 tematik ünite b1.u16 'Spor ve boş zaman' 30 kursun hepsinde** (60 ders; 6803 ders): spor (boş zamanda futbol, pazar maçı, takım kazandı) ve hobiler (resme başlamak, rahatlatan hobi, boş zamanda ne yaparsın).
- **B1 tematik ünite b1.u17 'Medya ve internet' 30 kursun hepsinde** (60 ders; 6863 ders): haberler (internetten okumak, her haber doğru değil, kaynağı kontrol etmek) ve ekran süresi (günde üç saat, azaltmalıyım, telefonu kapatmak).
- **B1 tematik ünite b1.u18 'Rica ve kibarlık' 30 kursun hepsinde** (60 ders; 6923 ders): yardım istemek (bir konuda yardım, mektup çevirmek, sana borçluyum) ve kibarca reddetmek (çok isterdim ama maalesef, başka bir gün olur mu).
- **B1 tematik ünite b1.u19 'İş arama' 30 kursun hepsinde** (60 ders; 6983 ders): iş ilanı (internette gördüm, deneyimli muhasebeci, özgeçmiş gönderdim) ve kendini tanıtmak (takım çalışması, zor durumda sakin kalmak, kendimi geliştirmek).
- **Ses turu 66 + tam denetim (2026-10-29):** 754 Soranî Aran sesi (toplam 4.319); `npm run check` 7.085 test ve Playwright 9 test geçti. Düzeltmeler: B1.u6 başlığı A2.u1 ile aynıydı (tr/fa) → 'Ev arama ve ev sahibi'; Soranî Latin kuralları (ئی = î, Cy- → Ciy-); Vitest işçi yığını 6 GB (vite.config.ts `execArgv`).
- **Ses turu 67:** 407 Soranî Aran sesi daha (toplam 4.726; b1.u6–u19 metinleri). Hızlı denetim geçti.
- **Ek B1 ünitesi b1.u20 'Komşular' 30 kursun hepsinde** (60 ders; 7043 ders): yeni komşular (yan daireye taşınan aile, hoş geldin keki, sıcakkanlı) ve gürültü sorunu (üst kat komşusu, kibarca konuşmak, artık daha sessiz).
- **Ek B1 ünitesi b1.u21 'Yemek pişirmek' 30 kursun hepsinde** (60 ders; 7103 ders): yemek tarifi (emir kipi: doğra, ekle, pişir, koy) ve mutfakta kaza (yemeği yaktım, ocağı kapatmayı unutmuşum, neyse ki).
- **Tam denetim + ses turu 68:** `npm run check` 7.205 test, Playwright 9 test geçti; 61 Soranî Aran sesi daha (toplam 4.787) ve diğer dillerin yeni Piper sesleri.
- **Ek B1 ünitesi b1.u22 'Evcil hayvanlar' 30 kursun hepsinde** (60 ders; 7163 ders): köpeğimiz (barınaktan sahiplenmek, parka götürmek) ve veterinerde (iki gündür yemiyor, ilaç, daha iyi görünüyor).
- **Ek B1 ünitesi b1.u23 'Şehirde ulaşım' 30 kursun hepsinde** (60 ders; 7223 ders): toplu taşıma (işe metroyla, sabahları kalabalık, otobüs daha hızlı) ve trafik (trafikte kaldım, kaza olmuş, toplantıya geç kaldım).
- Ses turu 69: b1.u22–u23 sesleri (56 Soranî; toplam 4.843); tam test geçti (7.325 vitest + 9 Playwright).
- **Ek B1 ünitesi b1.u24 'Arkadaşlık' 30 kursun hepsinde** (60 ders; 7283 ders): eski bir arkadaşa rastlamak ve tartışıp barışmak.
- **Ek B1 ünitesi b1.u25 'Kutlamalar' 30 kursun hepsinde** (60 ders; 7343 ders): kuzenin düğün daveti ve anneye sürpriz parti.
- Ses turu 70: b1.u24–u25 sesleri (57 Soranî; toplam 4.900); tam test geçti (7.445 vitest + 9 Playwright).
- **İlk Linux derlemesi (2026-10-30):** `CARGO_BUILD_JOBS=4 npx tauri build --bundles deb` → `src-tauri/target/release/bundle/deb/Ziman_0.1.0_amd64.deb` (1,1 GB; içerik ve sesler ikilinin içinde; bağımlılık: libwebkit2gtk-4.1-0, libgtk-3-0). Kısa açılış denemesi hatasız.
- **Kullanıcı geri bildirimi (2026-10-30):** Linux'ta ses çalışmıyordu (WebKitGTK; düzeltildi: fetch + blob), ilk ekranda Soranî düğmesi kayıyordu (kısa öz ad), Dilbilgisi sayfası 28 kursta boştu (artık derslerdeki anlatımlar listeleniyor), "yapay ses" etiketi kaldırıldı (bilgi Hakkında ve LICENSES.md'de). Kullanıcı sesin çalıştığını doğruladı.
- **Ek B1 ünitesi b1.u26 'Doğada' 30 kursun hepsinde** (60 ders; 7403 ders): göl kenarında kamp ve ormanda kaybolmak.
- **Ek B1 ünitesi b1.u27 'Müzik ve hobiler' 30 kursun hepsinde** (60 ders; 7463 ders): gitar öğrenmek ve konser.
- **Ek B1 ünitesi b1.u28 'Para ve tasarruf' 30 kursun hepsinde** (60 ders; 7523 ders): para biriktirmek ve borç vermek.
- Ses turu 71: b1.u26–u28 sesleri (93 Soranî; toplam 4.993); tam test geçti (7.629 vitest + 9 Playwright).
- **Paketler (2026-10-30), `release/` klasöründe (git dışı):** Linux x64 .deb, Linux ARM64 .deb (Docker'da Debian 13 ile çapraz derleme; `/tmp/zb/arm/Dockerfile`), Windows NSIS kurulum .exe (x86_64-pc-windows-gnu, rustup araç zinciriyle: `PATH=$HOME/.cargo/bin:$PATH`), Android .apk (JDK 21, `./gradlew assembleDebug`, debug imzalı, tüm sesler içinde), kurulum rehberi PDF (`docs/kurulum-rehberi.html` → `node scripts/print-guide.cjs`).
- Masaüstünde sesler artık ikiliye gömülmüyor (6 GB ara dosya Windows derlemesini kırıyordu): `dist-desktop` (seslersiz) + `bundle.resources` audio/ + Rust'ta `zaudio` adresi. Linux'ta sanal ekranda doğrulandı; Windows ve ARM gerçek cihazda henüz denenmedi. Android emülatörde denendi (ses çalıyor).
- Mac (M serisi) bu bilgisayarda derlenemez. Kullanıcı onayıyla (2026-10-31) özel GitHub deposu açıldı: `helgurt574-cpu/ziman` (yalnız master). GitHub Actions bu hesapta iş akışlarını kaydetmedi (hesap tarafında bir kısıtlama olabilir), `mac.yml` henüz çalışmadı. Bunun yerine Mac paketi Linux'ta hazırlanıyor: `packaging/macos/build_mac.py` — Go başlatıcısı (`packaging/macos/launcher`, arm64+amd64 tek dosya, llvm-lipo; Go darwin/arm64'ü ad-hoc imzalar) uygulamayı 127.0.0.1:47811'den sunar ve Chrome/Edge/Brave `--app` penceresinde ya da Firefox'ta, o da yoksa varsayılan tarayıcıda (Safari) açar; çıktı `release/Ziman_0.1.0_macos.zip` (Ziman.app). Go: `GO=$HOME/.goenv/versions/1.23.1/bin/go` (sistem Go'su GOROOT karışık). Kullanıcının M5 Mac'inde denendi (2026-11-30): bundle bütün olarak imzalı değil (yalnız Go'nun arm64 imzası var, `_CodeSignature` yok), indirilen kopyayı macOS "hasarlı" diye engelliyor — şimdilik `xattr -cr /Applications/Ziman.app` ile açılıyor; kalıcı çözüm rcodesign ile ad-hoc bundle imzası (araç kurulumu onay bekliyor). Açılınca Firefox'ta çalıştı, Safari'de boş sayfa kaldı (nedeni bulunmadı; Safari konsol çıktısı gerekli), bu yüzden başlatıcı Firefox'u Safari'den önce dener. ci.yml yalnız elle çalışır.
- Sıradaki: kullanıcı paketleri deniyor; Mac için yol kararı; Play için imzalı sürüm + dil başına ses paketleri. Kalan: uzman incelemesi (needs_native_review).
- Soranî Aran sesleri tamamlandı (1.996 metin); eski sonuçlar ve hazır seslerle birleşik eşleme: /tmp/zb/ckb_tts/merged.json (2.525 metin), REGA_AUDIO bununla çalıştırılıyor.
- Soranî hedefli 5 kursa (tr/en/kmr/ar/fa-ckb) A0 'Latin harflerle Soranî' dersi eklendi (a0.lat, alfabe ünitesinin ardından): ř ł ḧ ẍ ʿ, ê î û, و = w/u, ی = y/î, yazılmayan kısa i; yazıyı soran alıştırmalarda seçenekler Arap harfli kalır (ckb-Arab). Tek başına yazılmış harfler artık harf değeriyle çevriliyor.
- Sıradaki: yeni Soranî metinler için Aran sesiyle ek ses üretimi; Kurmancî/Soranî için B2+ kaynak arayışı.
- Kullanıcı kararı (2026-10-28): masaüstü (Tauri) ve APK derlemesi içerik bitene kadar yapılmayacak; öncelik müfredat.
- **Soranî Latin harfle (kullanıcı kararı, 2026-10-28):** Soranî her yerde Latin harfle öne, Arap harfli yazım altta küçük gösterilir (Ayarlar → Görünüm → Soranî yazısı: Latin+Arap / yalnız Latin / yalnız Arap). Çeviri çalışma anında `src/lib/ckbLatin.ts` ile yapılır (içerik dosyaları ve sesler Arap harfli kalır); yazım düzeni ř ł ḧ ẍ ʿ ê î û; yazılmayan kısa i (bizroke) hece kurallarıyla tahmin edilir (sözlük örneklerinin ~%95'i), sözlükteki elle yazılmış okunuşlar önce gelir. Hedefi Soranî olan kurslarda açıklamaların içindeki Soranî parçalar da Latin harfle gösterilir; Arapça/Farsça alıntılar (hareke, ZWNJ, Arapçaya özgü harf) çevrilmez. Yazılan cevaplar Latin harfle de kabul edilir (rr/ll, h/x gevşek). Eksikler: arayüz metinleri (ckb arayüz dili) hâlâ Arap harfli; özel adlar küçük harfle çıkabilir; A0 alfabe dersleri Arap harflerini öğretiyor — Latin harf tablosu dersi eklenmeli.
- **Kullanıcının önerdiği kaynaklar (2026-10-28) — değerlendirme:**
  - KTC (Kurdish Textbooks Corpus, github.com/KurdishBLARK/KTC): Soranî okul kitapları 1–12. sınıf, ~694 bin kelime, CC BY-NC-SA 4.0 → B1–C1 okuma dersleri (ders lisansı NC-SA olarak işaretlenmeli).
  - InterdialectCorpus (github.com/KurdishBLARK/InterdialectCorpus): Soranî–Kurmancî 12.327 paralel cümle (+ İngilizce az), haber dili, CC BY-NC-SA 4.0. **Denendi, kullanılmadı (2026-10-28):** uzunluk oranı ve Kürtçe siyaset/şiddet sözcük süzgecinden sonra bile çiftlerin bir kısmı tam çeviri değil (bir tarafta fazladan yan cümle) ve içerik ağırlıkla siyasi haber (tecrit, miting, yaralı çocuklar). Üretici süzgeci (KU_BLOCK) başka Kürtçe derlemler için kodda duruyor.
  - Mendeley wgp928kh4z (UKH + Kürt Akademisi, 2026): temizlenmiş Soranî akademik metin derlemi, 15 alan, CC BY 4.0 → C1–C2 okuma (en serbest lisans).
  - Mem û Zîn (Ehmedê Xanî, Wikisource): Kurmancî klasik, kamu malı metin (Wikisource CC BY-SA) → C2 edebiyat; sayfada yalnız Destpêk var, diğer bölümler aranmalı.
  - Common Voice 27.0 Kurmancî (Mozilla Data Collective): 95 bin klip, 709 konuşmacı, CC0 → insan sesli Kurmancî cümleler; ama sayfa 'yeniden barındırma/paylaşma yasak' diyor: uygulamaya klip koymanın bu şarta uyup uymadığı netleşmeli; indirme hesap gerektirebilir (kullanıcı indirir).
  - Central Kurdish TTS 1.0 (Melbourne Üni., MDC): tek konuşmacılı 2 saat 18 dk Soranî ses, CC BY 4.0 → ticari olmayan şartı olmayan bir Soranî ses modeli eğitmek için aday (RegaLabs NC sesinin yerine).
  - Kurdiname (DergiPark): açık erişim, CC BY-NC 4.0, Kurmancî/Zazaca/Soranî makaleler → C1 okuma.
  - Qalaai Zanist (LFU): CC BY 4.0; dergi İngilizce/Kürtçe/Arapça → Soranî akademik makaleler C1–C2.
  - DOAJ 2717-0039: sayfa erişimi engelledi (403), değerlendirilemedi.


## Konu kelime dersleri ve sayılar (2026-10-31)
- Kullanıcı geri bildirimi: "örnek sayısı az" (gökkuşağında 6 renk, 10 meslek), "10'dan sonrası, 100, 1000 öğretilmeli", "tüm kursların içeriği dolu dolu olsun"; B2–C2 şimdilik yok, paketler içerik bitince tek tek (Linux → Mac → Windows → APK).
- **Yeni üreteç `scripts/generate_topic_lessons.py`:** `scripts/vocab/<seviye>-<sıra>-<konu>.tsv` dosyaları altı dilde paralel kelime listesi (+ resim, Farsça okunuş) ve örnek cümleler taşır; her konu 30 kursun hepsinde `<seviye>.vt-<konu>` ünitesi olur (12'şer kelimelik dersler: kelimeler, cümleler, dinleme, okuma-yazma, konuşma, iki yönlü çeviri, eşleştirme, değerlendirme). Sözlükte aynı kelime + aynı İngilizce anlam varsa kayıt yeniden kullanılır (eş sesliler ayrı kalır); ayraç içi ("ay (takvim)") yalnız anlamda görünür. İsteğe bağlı `<dosya>.rules`: hedef dil × öğrenci dili için kural paragrafları (sayılarda kullanıldı). Üreteç yeniden çalıştırılmadan önce `git checkout a0cb527e4 -- content/lexicon` (temiz sözlük) önerilir; dersleri ve üniteleri kendisi silip yeniden yazar.
- **36 konu, 1.045 kavram, 2.610 ders (30 kursta 87'şer):** A1: sayılar (11–19, onlar, bileşik, yüzler, bin, milyon, sıra sayıları; her hedef dil için ayrı kural: Arapçada birler önce ve sayı-isim uyumu, Farsçada دویست/سیصد/پانصد ve tekil isim, Kürtçede «û», İngilizcede -teen/-ty ve yıllar), aile, renkler (gökkuşağının 7 rengi), yiyecek-içecek, meyve-sebze, ev, meslekler (48), vücut-sağlık, giysiler, hava-mevsimler, günler-aylar, saat-zaman, ulaşım-yön, şehir, hayvanlar, okul, hobiler-spor, sıfatlar, günlük fiiller, duygular; A2: alışveriş, seyahat, doktorda, doğa, teknoloji, mutfak, iş hayatı, ev işleri, insanları tanımlamak; B1: çevre, medya, toplum-devlet, eğitim, para-banka, ilişkiler-hayat, kültür-kutlamalar. Sözlük filtresine konu adları (6 arayüz dili) eklendi.
- **Kelime başına örnek cümle:** `scripts/vocab/<konu>.ex` (tr anahtar + 6 dil); konu derslerinde "Kelimeler cümlede" bölümü, sözlük kayıtlarında örnek, eski derslerin ek bölümünde 6 cümleye kadar. 14 yeni konu (A2: postane, hareketler, malzemeler, köy, coğrafya, miktarlar; B1: sorunlar, konut, hastane, dijital, ekonomi, soyut kavramlar, iletişim, araba): toplam 58 konu, 1.489 kavram ve 1.489 örnek cümle, 3.870 ders. Sözlük sayfası 120'şer kelime gösteriyor (bellek).
- Konu üniteleri artık ilgili ünitenin hemen ardından açılıyor (`ANCHOR`); eski tematik derslere (913 ders) ilgili konudan "Daha fazla kelime" (≤24) ve 3 örnek cümle eklendi (`enrich_old_lessons`; ders başına en çok 2 konu, üst seviye konu alt seviye derse girmez).
- Ses turları 72–73: tüm dillerde yeni konu sesleri; Soranî Aran 1.444 ses daha (toplam 6.383, 91 metin sessiz). Tam test geçti (10.691 vitest + 9 Playwright). 44 konu, 3.060 ders.
- **15 konu daha (2026-11-01):** A2: daha fazla yiyecek, spor, vücut ve bakım, aksesuarlar, aletler, daha fazla hayvan, bitkiler; B1: karakter, duygular 2, sanat, göç, zaman ifadeleri, zarflar, önemli fiiller, önemli sıfatlar. Toplam 73 konu, 1.806 kavram (her biri örnek cümleli), 4.770 ders. İçerik testi 6 GB yığını aştığı için vitest `--max-old-space-size=8192`. Ses turu 75: Soranî Aran 2.678 ses daha (toplam 9.061, 91 metin sessiz); tam test geçti (12.401 vitest + 9 Playwright).
- **İkinci örnek + 20 konu (2026-11-01):** `<konu>.ex2` dosyaları (aynı biçim) ikinci örnek cümleyi taşır; A1 konularının 687 kelimesinin hepsine ikinci örnek yazıldı (derslerde "Kelimeler cümlede" bölümü ve sözlük örneklerinde). 20 yeni konu: A1 günlük kalıplar ("Kolay gelsin", "Geçmiş olsun"…); A2 insanlar ve roller, evde 2, günlük hareketler 2, duyular, dükkânlar, oyun ve eğlence, müzik ve çalgılar (dengbêj, def, zurna), ulaşım 2, mutfak kültürü, şehirde 2; B1 tarih, soyut kavramlar 2, daha fazla sıfat, önemli fiiller 2, inanç ve gelenekler, doğa olayları, iş dünyası, bağlaçlar, insan ilişkileri. Toplam 93 konu, 2.250 kavram, 5.970 ders; tr/kmr dışı hedefli kurslar ~2.360–2.430 kelime (tr-kmr 3.721). Soranî ses artık ekran kartıyla (CUDA torch `~/.cache/zb-torchcu`, PYTHONPATH ile; şablon `/tmp/zb/tpl/run_gpu.py`), cümle başına ~2,5 sn. Ses turu 76: Soranî 1.752 ses GPU ile 68 dk (toplam 10.813, 90 metin sessiz); tam test geçti (13.601 vitest + 9 Playwright).
- **A2–B1 ikinci örnek (2026-11-01):** A2 ve B1 konularının bütün kelimelerine (~1.560) ikinci örnek cümle yazıldı (`.ex2`). Artık 93 konunun her kelimesinin (kalıp satırları hariç) iki örnek cümlesi var. Ses turu 77: Soranî 1.518 ses GPU ile 63 dk (toplam 12.331, 89 metin sessiz). Vitest ana süreci 4 GB'ı aştı; `npm test` artık 8 GB bellekle çalışıyor. Tam test geçti (13.601 vitest + 9 Playwright).
- **Sesler 32 kbit (2026-11-01):** Windows NSIS kurulumu 2 GB sınırını aştı (sesler 2,0 GB). Bütün sesler 48→32 kbit mono 22,05 kHz yeniden kodlandı (1,4 GB); `generate-audio.ts` artık 32 kbit üretiyor. Bilgisayar 2×8 GB vitest işçisiyle dondu: vitest artık tek işçi (`maxWorkers: 1`, ana süreç 6 GB), testler `nice -n 19` ile ve ağır işler tek tek (tam vitest ~48 dk). /tmp tmpfs olduğundan yeniden başlatmada `/tmp/zb` (TTS araçları, merged.json) silindi; bir sonraki ses turunda yeniden kurulmalı.
- **Android ses paketleri (2026-11-01):** APK en fazla 65.535 dosya alabiliyor (sesler 92.641). `scripts/android-dist.mjs` dist/'i `dist-android/`'e kopyalar; sesleri klasör başına ~1 MB'lık `audio-packs/<klasör>/<n>.bin` dosyalarında birleştirir (1.186 paket, `index.json` = [paket, başlangıç, uzunluk]). Android'de `src/audio/packedAudio.ts` paketi okuyup sesi içinden keser. Capacitor `webDir: 'dist-android'`; `npm run android:sync` bunu kendisi yapar. Emülatörde (ziman_test, `ANDROID_AVD_HOME=~/.config/.android/avd`) ses çaldı. Paketler (2026-11-01, `release/`): Linux x64/ARM64 .deb 1,25 GB (internetsiz denendi), Mac .zip 1,29 GB, Windows .exe 1,40 GB, APK 1,22 GB.
- **Soranî Arap harfleriyle önde (2026-11-02, kullanıcı kararı):** Soranî resmi olarak Arap harfli Kürt alfabesiyle yazıldığı için yeni varsayılan `ckbScript: 'arabLatin'`: Arap harfli asıl yazım önde, Latin okunuş altta küçük (satır içinde ruby, blokta `.ckb-arab-main` + `.ckb-latin-sub`). Eski 'both' (Latin önde), 'latin', 'arab' Ayarlar'da duruyor; yalnız açıkça seçenlerde kalıcı. `ckbLatinPrimary()` yön/klavye kararlarını verir. Vite izleyicisi derleme klasörlerini ve sesleri yok sayıyor (dosya izleme sınırı doluyordu, geliştirme sunucusu değişiklikleri görmüyordu).
- **Linux mikrofon (2026-11-03):** WebKitGTK'da mikrofon akışı kapalıydı ve izin isteği yanıtsız kalınca reddediliyordu ("Mikrofon izni verilmedi"). `src-tauri/src/lib.rs` → `allow_microphone`: `enable-media-stream` açılır, yalnız ses aygıtı isteklerine izin verilir (kamera/ekran reddedilir). Ayrıca WebKitGTK'da `MediaRecorder.stop()` web sürecini kilitliyordu: kayıt artık her platformda Web Audio + WAV (`src/audio/wavRecorder.ts`). Xvfb'de gerçek mikrofonla denendi: kaydet, durdur, dinle çalışıyor. Reddedilince yeniden deneme düğmesi kalıyor.
- **Arapça ses: Coqui XTTS-v2 (2026-11-03):** Nabra seslerinde DC kayması ve 80 Hz altı uğultu (enerjinin ~%8'i) Windows dizüstü hoparlöründe titreşimli duyuluyordu. Proje sahibi Piper Kareem, Meta MMS ve XTTS-v2'yi dinleyip XTTS-v2 "Claribel Dervla" kadın sesini seçti ve Coqui CPML lisansını açıkça kabul etti (ticari değil, satılmayacak). 14.239 ses `scripts/xtts_batch.py` ile GPU'da (~2 sa; 2 işlemci iş parçacığı, sıcaklık koruması: ekran kartı 80°C / işlemci 90°C) üretildi, `PRERENDERED.ar` + `XTTS_AUDIO` ile MP3'e çevrildi; uğultu %0,04. Ortam kalıcı: `~/.cache/zb-tts` (xtts venv, model, ar_xtts/out). `AUDIO_LANGS=ar` yalnız istenen dili işler (araçları eksik dillerin seslerini korur). 31 metin "şüpheli" (çoğu virgüllü kelime listesi, duraklamalar yüzünden uzun).
- **Renkli, Duolingo tarzı görünüm (2026-11-04, kullanıcı isteği):** varsayılan tema açık ve renkli (yeşil ana renk, "basılınca çöken" kalın düğmeler, ünite renkleri `--unit-1..6`; yazılı yüzeylerde 4.5:1 okunabilirlik eşiğini geçen koyu tonlar, parlak tonlar yalnız süs). Ana sayfa = tek ders yolu (`src/ui/components/LessonPath.tsx`: renkli ünite başlıkları, zikzak yuvarlak ders düğmeleri, sıradaki ders büyük + "Başla" balonu; kurs sayfası da aynı yolu kullanır, `lesson-link <durum>` sınıfları korundu). Araçlar yeni Pratik sayfasında (`/practice`, renkli kutular). Alt menü: Ana sayfa, Pratik, Tekrarlar, İlerlemem, Ayarlar. Üst çubuk: seri, puan, bekleyen kart, profil adı. Ders ekranı: kalın ilerleme çubuğu, büyük seçenekler, tam genişlik "Kontrol et", yeşil/kırmızı geri bildirim kutusu. Tam test geçti.
- **Dersler iki katı + tekrar + sınav + sonsuz pratik (2026-11-04, kullanıcı isteği):** `src/content/practice.ts` kurs dersleri yüklenirken BELLEKTE üretir (dosya yok; 15.000 dosya paketi ~140 MB büyütüyor, testleri bellek sınırına dayıyordu): her yazılmış dersin arkasına `<ders>.p` pratik dersi (~15 alıştırma: dinle-seç, anlam, "hangisi … demek", eşleştirme, cümle kurma, cümle anlamı; önceki 3 dersin kelimeleri karışık), her ünite sonuna `<ünite>.rv` tekrarı, her seviye sonuna `<kurs>.<seviye>.ck` ünitesinde seviye sınavı (geçme %80). Yalnız derslerde zaten olan doğrulanmış kelime çiftleri ve örnek cümleler kullanılır (sesler hazır); aynı lisanslı dersler karışır; metinler yalnız ana dilde; tohumlu karıştırma → aynı girdi aynı çıktı. Toplam 28.330 ders (14.837 üretilen; tr-kmr A1 157→326). Ders yolunda 💪 pratik, 🔁 tekrar, 🏆 sınav. Pratik sayfasında "♾️ Sonsuz pratik" (bitirilen derslerden her tur 15 karışık soru, "Bir tur daha"). Testler: `setPracticeExpansion(false)` ile ağır testlerde kapalı, content.test 5 kursta, app.test 3 kursta üretip örnek oynatır; `validate:content` hepsini denetler (14 sn).
- **Kaydırma yeri (2026-11-04, kullanıcı isteği):** ders yolu kaydırma yerini sayfa başına `sessionStorage`'da tutar (`ziman-path-scroll:home:<kurs>` / `course:<kurs>`; yalnız kaydırırken kaydedilir, ayrılırken değil — o anda yeni sayfa çizilmiş olur). Kayıt yoksa sıradaki derse kaydırır. Her yeni sayfa en üstten açılır. Dersteki "Çık" ve sonuçtaki "Haritaya dön" geldiğin sayfaya döner (geçmiş yoksa kurs sayfası).
- **Büyük üniteler (2026-11-04, kullanıcı isteği):** ünitelerin çoğu 2 dersliydi (tr-kmr 181 ünitenin 130'u). `generate_topic_lessons.py` artık kelime konusunu aynı seviyedeki bağlı asıl ünitenin İÇİNE katar; önceki seviyeye bağlı konular bağ noktası başına tek "Kelime hazinesi: A, B, C…" ünitesinde toplanır; 3 dersten küçük kalan konu ünitesi bir öncekine katılır. 11'den milyona sayılar (`FIRST_IN_LEVEL`) A1'in en başında, 1–10'un hemen ardından. Ders kimlikleri değişmedi (ilerleme korunur). tr-kmr: 181→101 ünite, asıl ünitede ort. 2,9→4,8 ders; 22 küçük ünite gerçek konu ünitesi (İş arama, Komşular…), büyütmek için yeni ders yazmak gerekir. Tam test geçti.
- **Paketler (2026-11-04), `release/`:** Linux x64/ARM64 .deb 1,27 GB (internetsiz denendi), Mac .zip 1,30 GB, Windows .exe 1,52 GB, APK 1,24 GB. APK emülatörde: yeni görünüm, mikrofon izni soruldu, kayıt + dinleme çalıştı. PDF rehber güncellendi (tarih, boyutlar, "mikrofon çalışmıyor" satırı). Not: kurs seçimindeki "N hazır ders" yalnız yazılmış dersleri sayar (pratik dersleri kurs açılınca üretilir).
- **Android ekrana sığma (2026-11-05, kullanıcı bildirdi):** sistem yazı boyutu (ör. %130) WebView yazılarını büyütüp düzeni taşırıyordu → `MainActivity` `setTextZoom(100)` (uygulamanın kendi Yazı boyutu ayarı var). Dar ekran CSS'i (≤520px): üst çubuk tek satır ("Kurslar" düğmesi ve profil adı gizli; kurslar Pratik → Dersler'den), alt menü etiketleri `.nav-label` kısalır, `.shell` `overflow-x: clip`, ders yolunda zikzak `min(3.4rem, 10vw)`, düğüm genişliği `min(9rem, 40vw)`, Pratik kutuları 2 sütun. Emülatörde 720x1520, %130 yazıyla doğrulandı. Ardından kullanıcının telefonunda (Samsung, büyük ekran yakınlaştırma) uygulama ~280 px genişlik görüyor, yazılar yine devdi → kök yazı boyutu `calc(min(100%, 4.1vw) * var(--font-scale))`: 390 px'ten dar ekranda bütün rem ölçüleri orantılı küçülür. Emülatörde 1080x2340 / 620 dpi (~280 px) + %130 yazıyla doğrulandı. Kullanıcının telefonunda uygulama içi yazı boyutu %150 kayıtlıydı: bir kerelik sıfırlama (`fontScaleReset-2026-11-05`; öğrenci kendisi seçerse dokunulmaz), aralık %85–%130. Kaydırırken yapışkan üst çubukta eski yazıların izi kalıyordu (Samsung WebView): `.topbar`, `.lesson-top`, `.bottom-nav` ayrı katman (`translateZ(0)`), `overflow-x: clip` yalnız `.path`'te. Telefonda hâlâ ders yolunun beyaz yazıları/kutuları üst çubuğun üstüne çiziliyordu (Samsung WebView, transform'lu öğeler ayrı katman): zikzak artık `position: relative; inset-inline-start` ile, "BAŞLA" balonunun zıplama animasyonu kaldırıldı. ASIL NEDEN (telefon adb ile bağlanınca bulundu, Samsung S24 FE, Android 15, WebView 156): Capacitor 8 SystemBars + `viewport-fit=cover` uygulamayı durum çubuğunun altına uzatıyor; gece modunda beyaz saat/pil simgeleri açık üst çubuğun üstüne biniyordu. Çözüm: `--sat`/`--sab` (env + Capacitor'ın `--safe-area-inset-*` değişkenleri), `.shell` üst payı, yapışkan çubuklar `inset-block-start: var(--sat)`, `body::before` durum çubuğu zemini; `SystemBars.setStyle` temaya göre (açık temada LIGHT = koyu simge), capacitor.config `SystemBars: { style: 'LIGHT', initialViewportFitValueHint: 'cover' }`. Telefonda doğrulandı. Telefon: 1080x2340, 450 dpi (~384 px genişlik).
- **Farsça ses + üç düzeltme (2026-11-05, kullanıcı bildirdi):** Farsça ses Piper `fa_IR-gyro-medium` (amir anlaşılmaz bulundu; kullanıcı gyro'yu seçti; lisans tam belirtilmemiş → `piper-fa-gyro`, LICENSES.md; ticari kullanımda değiştirilmeli); 14.424 ses yeniden üretildi (`AUDIO_LANGS=fa PIPER_BIN=~/.cache/zb-tts/venv/bin/piper PIPER_VOICES=~/.cache/zb-tts/voices`, 20 dk, 4 çekirdek). (1) Uzun Soranî metin ruby içinde satır kıramıyor, sağdan sola ekranlarda yana taşıyordu → 24 karakterden uzun / 3+ boşluklu metin `.ckb-dual-stack` (iki ayrı kırılabilir satır); `.stimulus` sarılır. (2) "İlerleme kaydedilmiyor": yarıda kalan ders kaybolmuyordu ama baştan başlıyordu, geçilemeyen ders yolda hiç değişmiyordu → yarım ders `localStorage` (`ziman-lesson-run:<profil>:<ders>:v<sürüm>`) ile kaldığı yerden sürer ("Kaldığın yerden devam · Baştan başla"); denenmiş-geçilmemiş düğüm kesikli halka + en iyi puan. (3) Sonuç ekranında "Tam öğrenemedim, sonra tekrar göster": `LessonProgress.relearnAt` = tamamlanan ders sayısı + 3; zamanı gelince ana sayfada "🔁 Tekrar zamanı" kartı; ders yeniden geçilince silinir. Tam test geçti.
- Tüm konu dersleri `needs_native_review`; özellikle denetlenecek: Kurmancî etek/fistan, tûfrengî; Soranî حیجز, پوور/خاڵە, مەوعید, کتری; Arapça غَالٍ, Kürtçe ay adları (Kanûna Paşîn …).

- **İngilizce: 570 yeni dilbilgisi dersi ve ses onarımı (2026-12-03, kullanıcı isteği "ingilizceye biraz daha ekleme, bozuk sesler var"):**
  - `scripts/generate_english_grammar.py` tek tanımdan beş İngilizce hedefli kursa (tr/kmr/ckb/ar/fa-en) öğrencinin dilinde açıklamalı dersler yazar (idempotent; kelimeler sözlükte varsa yeniden kullanılır, eksik çeviri tamamlanır, eş yazılışlı başka anlam varsa `force` ile `en.gr.*` yeni kayıt). Kurs başına 114 ders, 38 ünite: A1 g2–g4 (there is/are; a/an/the + çoğul; in/on/at; me/my/his; Present Continuous; this/that; was/were; always/never; I'd like), A2 g3–g5 (Present Perfect; some/any/much/many; phrasal verbs; should/have to; -ly zarflar; too/enough; already/yet/just; mine/whose; into/across/through), B1 g4–g7 (edilgen; used to; -ing/to; might; have been -ing; question tags; although/however/despite; So do I; I wish; If I had known; make/do; so/such), 6. tur: A2 g6 (I'm meeting… tomorrow; myself/each other; the red one / ones) ve B1 g8 (must be/can't be; have something done; had better/would rather) — 30 ders, sözlükte 13 yeni kayıt, 94 yeni ses (4'ü aday seçimiyle onarıldı; kalan 2 uyarı yalnız 'Ali' adının tanınması). 7. tur: A2 g7 (bored/boring; edat + -ing; both/either/neither) ve B1 g9 (should have/could have; will be -ing / will have done; be/get used to) — 30 ders, sözlükte 9 yeni kayıt, 91 yeni ses (2'si aday seçimiyle onarıldı); 8. tur (2026-12-04 gecesi): A1 g5 ('s; have got; Let's/Shall we) ve B1 g10 (virgüllü ilgi cümlesi; unless/in case/as long as; to/in order to/so that) — 30 ders, 8 yeni sözlük kaydı, 97 yeni ses (7'si onarıldı). `speechText()` artık boşluklu "/"yi ("arrived / to arrive") "slash" yerine virgüllü duraklama okutuyor (7 ses yenilendi); 9–11. turlar (2026-12-04 gecesi, birlikte test edildi): A2 g8 (want you to; the best … ever; a few/a little), B1 g11 (edilgen zamanlar; be supposed to; dolaylı sorular), A1 g6 (Did you…?; there was/were; ago/last), B1 g12 (Past Perfect; give up/look after/find out; as … as / the more …), A2 g9 (Who called? / Who did you call?; I'll (teklif, söz); go + -ing), B1 g13 (mustn't / don't have to; make/let; wish + would) — 90 ders, 26 yeni sözlük kaydı, 296 yeni ses (22'si onarıldı; eşleştirmelerde 'sb' "S B" okunduğu için 'someone' yazıldı, '…' içeren etiketler sadeleştirildi). 12. tur: A2 g10 (I've been / I went; much bigger; for/during/while/until), B1 g14 (was going to; depend on / apologise for; Would you mind -ing?) — 30 ders, 9 sözlük kaydı, 97 ses (2'si onarıldı). 13–14. turlar: A1 g7 (and/but/so; next to/between; How long/often/far), B1 g15 (must have done; stop doing / stop to do; because of / as a result), A2 g11 (more carefully; Could you / May I; first/then/finally), B1 g16 (when I arrive; most of / none of; could / managed to) — 60 ders, 16 sözlük kaydı, 179 ses (5'i onarıldı). 15. tur: A1 g8 (düzensiz çoğullar; tarihler; like -ing / want to), B1 g17 (the man I spoke to; even though / even if; get) — 30 ders, 3 sözlük kaydı, 90 ses (4'ü onarıldı; 'I like …ing' gibi etiketler tam ifadeyle değiştirildi). 16. tur: A2 g12 (decide to; a friend of mine; too many / not enough), B1 g18 (It's easy to…; özne olarak -ing; whatever/wherever) — 30 ders, 6 sözlük kaydı, 95 ses. 17. tur: A1 g9 (can/can't; -s/-es yazımı; sıfat sırası), B1 g19 (prefer … to; a ten-minute walk; in addition / on the other hand) — 30 ders, 6 sözlük kaydı, 92 ses (5'i onarıldı). 18. tur: A2 g13 (I think it'll; something/anything/nothing; somebody/everywhere), B1 g20 (run out of / come up with; It is said that; would) — 30 ders, 12 sözlük kaydı, 95 ses (4'ü onarıldı). 19. tur: A1 g10 (by bus / on foot; kısa cevaplar; sınıf dili), B1 g21 (I saw him leave; sonekler; önekler) — 30 ders, 6 sözlük kaydı, sesler tarandı (7'si onarıldı). Tur sesleri için `~/.cache/zb-tts/work/round_audio.sh <no>`, testler için `run_tests.sh`. Birim testleri artık ~48 dk sürüyor (13.700 ders, "bütün dersler çözülebilir" testi tek başına ~45 dk); vitest işçisi 8 GB sınırda çöp toplamada takılıyordu → `vite.config.ts` işçi yığını 12 GB, `npm test` ana süreç 8 GB. Hepsi `needs_native_review`. en-fa ve tr-fa a1-u11-l1'de Farsça ay adları yanlışlıkla `lang: en/tr` işaretliydi → `fa`.
  - İngilizce ses taraması: 17.913 sesin hepsi faster-whisper (medium, ekran kartında) ile dinletilip metinle karşılaştırıldı (sayılar yazıya çevrilerek, İngiliz/Amerikan yazımı eşitlenerek). Uzun cümleler sağlam; sorun tek kelimelik/kısa seslerdeydi (LJSpeech ilk sesi yutuyor ya da bozuyor). Şüpheli ~1.800 ses için Piper'la 5–8 aday üretilip en iyi anlaşılan seçildi: 1.167 ses değiştirildi; ~340 çok kısa ses (tek harf, "by", "bin" gibi; tanıma programının da zorlandığı) olduğu gibi kaldı. Araçlar `~/.cache/zb-tts/work` (asr.py, score.py, textnorm.py, repair_synth*.py; ASR venv `~/.cache/zb-tts/asr`, LD_LIBRARY_PATH = pip nvidia cublas/cudnn).
  - `generate-audio.ts`: `speechText()` İngilizcede okunacak metni ekrandakinden ayırır: Arap harfli parçalar okunmaz (ayraç içindeyse atılır, cümle içindeyse ses üretilmez), "he/she" → "he or she", "time(s)" → "times", "1 000 000" → "1000000", ayraç içi virgülle duraklama. Değişen metinlerin dosya adı (karma) değişir. eSpeak artık yalnız Piper sesi olmayan dilde gerekli.
  - Bilgisayar: disk RTX 4060'lı makineden Legion Pro 7 (RTX 5080) makineye geçmişti; Kali'nin 550 sürücüsü RTX 5080'i desteklemiyordu ve BIOS GPU modu kartı kapatmıştı. Kullanıcı modu "Dynamic" yaptı; NVIDIA deposundan `nvidia-open` 620.70.10 kuruldu (Debian `nvidia-cuda-toolkit` kaldırıldı), nouveau `/etc/modprobe.d/blacklist-nouveau.conf` ile engellendi.

## Sıradaki adaylar
1. APK'yı gerçek bir telefonda / emülatörde denemek.
2. Arayüz çevirilerini tamamlamak (kmr, ckb, ar, fa) — anadili konuşuru incelemesiyle.
3. Sıradaki turlar: (a) Soranî sesleri (RegaLabs Aran, üretim sürüyor) projeye bağlamak, atıf: 'Powered by RegaLabs'; (b) ~~A1'i derinleştirmek: yön sorma, alışveriş, sağlık, -ebilmek~~ — 30 kursta yapıldı (a1.u3, a1.u4, a2.g1); sıradaki A1 teması: hava ve mevsimler (a1.u5); (c) Arapça için lisansı uygun ses araştırması; (d) dil uzmanı incelemesi listesi.
3b. ~~Arapça alfabe verisine ة ve آ/أ/إ eklemek~~ — yapıldı (ar alfabesi 33 harf).
4. Dosya adaptörleri için Capacitor Filesystem / Tauri fs eklentileri.
5. e2e'ye axe ile renk kontrastı denetimi.
6. Dil uzmanı incelemesi (bkz. CURRICULUM.md → "Dil uzmanı incelemesi gereken noktalar").

## İngilizce ek dilbilgisi ve ses düzeltmesi (2026-12-03)
- **Yeni dersler:** `scripts/generate_english_grammar.py` İngilizce hedefli beş kursa (tr/kmr/ckb/ar/fa-en) aynı tanımdan, öğrencinin dilinde açıklamalı 6'şar ders yazar (30 ders): A1 `a1.g2` (there is/are; a/an/the ve çoğul; in/on/at), A2 `a2.g3` (Present Perfect + for/since; some/any, much/many; phrasal verbs). Sözlükte 12 yeni/tamamlanan kayıt (`en.gr.*`). Hepsi needs_native_review.
- **Bozuk İngilizce sesler:** Piper yazı çözücüsü "/"yi "slash", "time(s)"ı "time S", "1 000 000"ı "one zero zero zero", Arap harflerini "Arabic letter sheen…" diye okuyordu. `generate-audio.ts` → `speechText()`: okunacak metin ekrandakinden ayrı (ayraç → virgüllü duraklama, a/b → a or b, sayı grupları birleşir; Arap harfli parça varsa ses üretilmez). Değişen metnin dosya adı da değişir: 403 ses yeniden üretildi, 8 metin sessiz. en-fa ve tr-fa a1-u11-l1'de Farsça ay adları yanlışlıkla 'en'/'tr' etiketliydi → 'fa'. eSpeak artık yalnız Piper sesi olmayan dilde gerekiyor.
- Ses taraması (faster-whisper ile her sesi metinle karşılaştırma) başlatıldı, bitmedi; araç `~/.cache/zb-tts/work/asr.py`. /tmp tmpfs: kalıcı işler `~/.cache/zb-tts/` altında.
- Bilgisayar değişti (2026-11-08): Lenovo Legion Pro 7 16IAX10H, RTX 5080 (Blackwell). Kali'nin 550 sürücüsü desteklemiyor → NVIDIA deposundan `nvidia-open` 620.70.10 kuruldu (Debian `nvidia-cuda-toolkit` kaldırıldı); Lenovo GPU modu "Dynamic" olmalı ("Hybrid-iGPU only" kartı kapatıyor).
