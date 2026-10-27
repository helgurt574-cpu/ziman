# Testler

| Komut | Kapsam | Ortam |
|---|---|---|
| `npm run validate:content` | Bütün içerik dosyaları: şema, çapraz başvurular, pedagojik kurallar, Unicode | Node |
| `npm test` | Birim + bileşen testleri | Vitest, jsdom, fake-indexeddb |
| `npm run test:e2e` | Uçtan uca testler (üretim derlemesi + Service Worker) | Playwright, Chromium (masaüstü + Pixel 7 görünümü) |
| `npm run check` | İçerik + tip denetimi + lint + `npm test` | |

Playwright, sistemde `chromium` ya da `google-chrome` varsa onu kullanır (`PW_CHROMIUM_PATH` ile değiştirilebilir). Yoksa önce `npx playwright install chromium` çalıştırın.

## Test dosyaları

| Dosya | Neyi denetler |
|---|---|
| `src/lib/text.test.ts` | Türkçe İ/ı, NFC/NFD (ê), Arapça hareke/tatwil, yön işaretleri, alternatif cevaplar, işaret hataları (ê/e, ڕ/ر), Arapça klavye ك/ي, konum biçimleri, RTL/LTR tespiti, kelime sınırları |
| `src/lib/srs.test.ts` | SM-2 aralıkları, unutma, kolaylık alt sınırı, derece sırası |
| `src/content/content.test.ts` | İçerik geçerli; 6 dil / 30 yön; her kurs hedef alfabenin tamamını öğretir; 4 hazır kurs; Kurmancî ≠ Soranî yazı sistemi; ckb/fa'da Arapça ك/ي yok; tr-kmr ile kmr-tr ters kopya değil; roj/rojbaş ilişkisi; hiçbir içerik uzman onaylı gösterilmiyor; ckb/ar için yanlış ses yok; doğrulayıcı hataları yakalıyor; paket dışa/içe aktarma ve bozuk paket reddi |
| `src/db/db.test.ts` | İki kurs ayrı ilerleme; en iyi puan korunur; yeniden açılışta kalıcılık; tekrar kartı planlama; beceri istatistikleri ve hata geçmişi; yedek dışa/içe aktarma; geçersiz yedek reddi |
| `src/ui/pages/io.test.ts` | CSV (RFC 4180) ve Unicode; SRT/VTT ayrıştırma |
| `src/i18n/i18n.test.ts` | Arayüz çevirilerinde eksik/fazla anahtar, yer tutucuların korunması, Arapçanın 6 çoğul kategorisi, ckb/fa harf denetimi |
| `src/test/app.test.tsx` | **Bütün 1505 ders botla baştan sona çözülür (içerik regresyonu)**; uygulamanın tamamı: dersleri baştan sona çözen bot (`lessonBot.ts`), yanlış cevap gerekçesi, kayıt, Arapça RTL ders, Soranî'de ses olmadan atlama, 9 ekranda axe erişilebilirlik denetimi, 30 hücreli kurs kataloğu, içeriksiz seviyeler |
| `tests/e2e/smoke.spec.ts` | İlk açılış akışı, **hiçbir dış adrese istek olmaması**, 6 dilin her biri ana dil → 5 hedef (masaüstü + mobil) |
| `tests/e2e/flow.spec.ts` | Kurmancî dersi tamamlanır, harf sesi yerel mp3'ten çalar, yeniden açılışta korunur, ikinci kurs ayrı; Kurmancî/Soranî yazı ve yazı tipi; Arapça arayüz RTL düzeni |
| `tests/e2e/offline.spec.ts` | SW kurulduktan sonra **ağ kapalıyken** sayfa açılır, ders baştan sona çözülür, ses ve yazı tipi ön bellekten gelir, ilerleme kaydedilir |
| `tests/e2e/backup.spec.ts` | Yedek indirilir, boş bir tarayıcı bağlamında (başka cihaz) geri yüklenir |

## Kabul kriterleri

Son çalıştırma: 2026-10-27 — `npm test`: **1591/1591**, `npm run test:e2e`: **9/9**, `validate:content`, `tsc`, `eslint`: temiz.

| # | Kriter | Durum | Kanıt |
|---|---|---|---|
| 1 | Beş (altı) dilden herhangi biri ana dil seçilebilir | ✅ | e2e smoke #2 |
| 2 | Kalan diller hedef dil olarak seçilebilir | ✅ | e2e smoke #2, content.test (30 yön) |
| 3 | İki kursa kayıt, ayrı ilerleme | ✅ | db.test, e2e flow #1 |
| 4 | Alfabe dersi dinlenip çalışılabilir | ⚠️ Kurmancî/Türkçe/İngilizce/Farsça'da **yapay** sesle; Soranî ve Arapça'da ses yok (metinle çalışılır) | e2e flow #1 (mp3 yanıtı) |
| 5 | Kurmancî ve Soranî farklı yazı sistemleriyle doğru görüntülenir | ✅ | e2e flow #2, content.test |
| 6 | Türkçe açıklamalı Kurmancî dersi tamamlanır | ✅ | app.test, e2e flow #1 |
| 7 | Kurmancî açıklamalı Türkçe dersi tamamlanır | ✅ | app.test, e2e offline |
| 8 | Arapça açıklamalı İngilizce dersi görüntülenir | ✅ | app.test, e2e flow #3, e2e backup |
| 9 | Yanlış cevaptan sonra nedenini öğrenir | ✅ | app.test, e2e flow #1 |
| 10 | Ders, puan ve tekrar verileri yeniden açılışta korunur | ✅ | db.test, e2e flow #1 |
| 11 | Paketler yüklendikten sonra internetsiz çalışır | ✅ (web/PWA). Android APK derlendi ama denenmedi; masaüstü derlenmedi | e2e offline |
| 12 | Hiçbir zorunlu varlık internetten çağrılmaz | ✅ | e2e smoke #1 |
| 13 | İlerleme dışa aktarılıp geri yüklenebilir | ✅ | db.test, e2e backup |
| 14 | Kod testleri ve temel erişilebilirlik kontrolleri başarılı | ✅ — axe (renk kontrastı hariç; jsdom hesaplayamaz) | app.test |

## Bilinen sınırlar

- Service Worker güncelleme akışı (eski sürümden yeniye geçiş) yalnızca elle denendi; otomatik testi yok.
- Renk kontrastı otomatik denetlenmiyor (jsdom); e2e'ye axe eklenmesi planlanıyor.
- Ekran okuyucuyla (NVDA, TalkBack) elle deneme yapılmadı.
- Android debug APK'sı derlendi (`./gradlew assembleDebug`, JDK 21) ama emülatör/cihaz olmadığı için çalıştırılmadı.
- Masaüstü (Tauri) derlenmedi: bu makinede `libwebkit2gtk-4.1-dev` kurulu değil. CI iş akışında tanımlı ama henüz çalıştırılmadı.
- `npm audit`: üretim bağımlılıklarında 0 açık; geliştirme araçlarında (`@capacitor/cli` → `uuid`) 3 orta düzey bulgu, uygulamaya girmiyor.
- Firefox ve Safari'de e2e çalıştırılmadı.
