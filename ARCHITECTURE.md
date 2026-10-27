# Mimari

## İlkeler

1. **Offline-first:** Temel işlevlerin hiçbiri ağa bağlı değildir. İçerik, yazı tipleri ve sesler derlemeye gömülür ya da kullanıcı tarafından paketle kurulur.
2. **İçerik koddan ayrıdır:** Diller, kurslar, dersler, sözlükler ve ses listeleri `content/` altındaki sürümlü JSON dosyalarıdır. Yeni dil ya da kurs eklemek için çekirdek kod değişmez.
3. **Tek kod tabanı:** Web (PWA), Android (Capacitor) ve masaüstü (Tauri) aynı React uygulamasını çalıştırır; platform farkları küçük bir adaptör katmanında toplanır.
4. **Dürüstlük kodda da kuraldır:** Doğrulayıcı; gerekçesiz yanlış seçeneğe, eksik ana dil açıklamasına, olmayan derse "hazır" denmesine izin vermez. Ses yoksa başka dilin sesi kullanılmaz; telaffuz için sahte puan üretilmez.

## Katmanlar

```
content/                 Açık içerik (JSON): diller, sözlükler, kurslar, dersler, ses listeleri
public/audio/            Ses dosyaları (şimdilik eSpeak ile üretilmiş yapay sesler)
src/content/
  schema.ts              zod şemaları = içerik biçiminin tek doğruluk kaynağı (TS tipleri buradan)
  bundle.ts              Ham belgelerden çalışma zamanı demeti; paket dışa aktarma
  validate.ts            Çapraz başvuru ve pedagojik kurallar
  builtin.ts             Vite import.meta.glob ile yerleşik içerik
  packages.ts            .ziman.json / .zip paket içe aktarma (fflate)
src/lib/
  text.ts                Unicode normalleştirme, cevap karşılaştırma, harekeler, yön, Arap yazısı biçimleri
  srs.ts                 SM-2 planlayıcı (Scheduler arayüzü arkasında; FSRS'ye geçilebilir)
  pairs.ts               n·(n−1) dil yönü
src/db/
  db.ts                  Dexie (IndexedDB) şeması, sürümlü
  repo.ts                Profiller, kayıtlar, ilerleme, hata geçmişi, tekrar kartları, istatistik
  backup.ts              Yedek dosyası (JSON) dışa/içe aktarma
src/audio/AudioService.ts  Ses öncelik sırası ve oynatma
src/platform/            Platform tespiti, dosya kaydet/aç adaptörü, Service Worker kaydı
src/i18n/                Arayüz çevirileri (i18next) — ders içeriğinden ayrı
src/state/AppContext.tsx Uygulama durumu (içerik, ayarlar, profil, aktif kurs)
src/ui/                  Sayfalar, ders oynatıcı, alıştırma bileşenleri
scripts/                 Doğrulama, paket üretimi, ses üretimi (Node)
```

## Teknoloji seçimleri ve gerekçeleri

| Seçim | Neden |
|---|---|
| React + TypeScript + Vite | Geniş ekosistem; tip güvenliği içerik şemasından arayüze kadar uzanır; Vite hızlı ve PWA eklentisi olgun |
| zod | Şema hem çalışma zamanında (paket kurulumu) hem derlemede (TS tipleri) tek kaynak |
| Dexie / IndexedDB | Tarayıcı, Android WebView ve Tauri WebView'da aynı API; sürümlü şema yükseltmeleri |
| vite-plugin-pwa (Workbox) | Bütün derleme çıktısını (JS, CSS, yazı tipleri, sesler) ön belleğe alır; e2e testiyle çevrimdışı doğrulandı |
| i18next | Çoğul kuralları, yedek dil zinciri, RTL dilleri |
| HashRouter | Aynı derleme `file://` (Capacitor/Tauri) ve http altında değişiklik olmadan çalışır |
| Göreli taban yolu (`base: './'`) | Aynı nedenle |
| fflate | Küçük, bağımlılıksız ZIP (paketler için) |
| @fontsource Noto Sans / Noto Sans Arabic (OFL) | Kurmancî ê/î/û, Türkçe ı/ğ ve Soranî ڕ/ڵ/ێ/ۆ/ە harflerini kapsar; yerel olarak paketlenir |
| SQLite | **Henüz kullanılmadı.** Mevcut içerik boyutu (birkaç yüz KB) için JSON + IndexedDB yeterli. Büyük sözlük paketleri geldiğinde (on binlerce kayıt) paket içinde SQLite (sql.js/wa-sqlite) değerlendirilecek |

## Veri modeli

İstenen kavramların karşılıkları (hepsi `src/content/schema.ts` ve `src/db/db.ts` içinde):

| Kavram | Nerede |
|---|---|
| Language, AlphabetCharacter, Phoneme | `Language` (alfabe, ses birimleri, yazı sistemi, yön, TTS etiketleri) |
| LanguagePair | `src/lib/pairs.ts` — dillerden türetilir; kurs kimliği `kaynak-hedef` |
| Course, Level, Unit | `Course.levels[].units[]` |
| Lesson, LearningObjective | `Lesson` (`objective`, `outcomes`, ön koşul, süre, zorluk, hedef harf/kelime/dilbilgisi) |
| VocabularyEntry, Translation, WordForm | `VocabularyEntry` → `senses[].glosses` (dil başına birden çok karşılık), `forms[]` (özelliklerle), `related[]` (eş/zıt anlam, aile, bileşen, sahte eş) |
| GrammarTopic, Sentence, Dialogue | `GrammarTopic` (kural, karşılaştırma, sık hatalar, istisnalar, tablo), `Sentence` (renklendirme için rollü parçalar). Diyalog türü henüz yok — `Sentence` dizileriyle planlanıyor |
| Exercise, ExerciseAnswer, AlternativeAnswer | `Exercise` birleşik türü; `answers[]` (ilk kanonik, diğerleri kabul edilen alternatifler), `nearMisses[]` (gerekçeli bilinen hatalar), seçeneklerde `why` |
| AudioAsset, MediaAsset | `AudioManifest.assets[]` (`recorded` / `synthetic`). Görseller şimdilik emoji; `image` alanı varlık kimliği de alabilir |
| ContentPackage, ContentLicense | `ContentPackage`, `ContentLicense`; her içerikte `provenance` (yazar, kaynak, lisans, inceleme durumu, inceleyenler) |
| LearnerProfile, Progress, Assessment | `profiles`, `lessonProgress` (en iyi/son puan, geçti mi, ders sürümü) tabloları |
| ReviewCard, ReviewSchedule | `reviewCards` (SM-2 durumu kartın içinde; `scheduler` alanı planlayıcıyı belirtir) |
| ErrorHistory | `attempts` (her deneme: alıştırma, beceri, doğru mu, ilk deneme mi, cevap, zaman) |

**Çift yönlü pedagoji:** Ortak veriler (alfabe, sözlük) dil düzeyinde yeniden kullanılır; açıklamalar, karşılaştırmalar, öğretim sırası ve alıştırmalar **kurs** düzeyindedir. Bu yüzden Türkçe→Kurmancî ile Kurmancî→Türkçe ayrı dosyalardır ve bir test bunların ters kopya olmadığını denetler.

**Sürümleme:** Ders `version` alanı artırıldığında öğrencinin eski ilerlemesi silinmez; haritada "ders güncellendi" notu çıkar. Veri tabanı şeması `this.version(n)` ile yükseltilir.

## Ses altyapısı

`AudioService.resolve()` öncelik sırası:

1. Anadili konuşuru kaydı (`origin: recorded`) — şu an yok
2. Pakete gömülü yapay ses (`origin: synthetic`, eSpeak) — Ayarlar'dan kapatılabilir
3. Cihazda kurulu, `localService` (çevrimdışı) olduğunu bildiren TTS sesi — yalnızca dilin `ttsLangTags` listesiyle eşleşirse
4. Çevrimiçi ses hizmetleri — bu sürümde yok

Hiçbiri yoksa `null` döner; arayüz 🔇 gösterir, ses gerektiren alıştırmalar atlanır ve puana sayılmaz. Kurmancî için `ku`, Soranî için `ckb`/`ku-arab` etiketleri ayrı tutulur; biri ötekinin sesiyle seslendirilmez.

## Yazı yönü (RTL/LTR)

- `<html dir>` arayüz dilinden gelir; her içerik parçası kendi `lang` ve `dir` özniteliğiyle çizilir (`Txt` bileşeni). Böylece Türkçe bir açıklamanın içindeki Soranî kelime doğru yönde görünür.
- CSS yalnızca mantıksal özellikler kullanır (`margin-inline-start`, `inset-inline-end` ...); yön oklar `.arrow` ile aynalanır.
- Arap yazısında harf biçimleri yazı tipinin şekillendirmesine bırakılır (`positionalForms` tatwil ekler); sola bağlanmayan harfler `joinsNext: false` ile verilir ve doğrulayıcı Arap yazılı dillerde bu alanı zorunlu tutar.

## Platform adaptörleri

`src/platform/platform.ts` içindeki `FileAdapter` yedek ve paket dosyalarının kaydedilip açılmasını soyutlar. Şu an tek uygulama (web) vardır: tarayıcıda indirme bağlantısı, Capacitor/Tauri'de paylaşım sayfası (Web Share) kullanılır. Yerel dosya sistemi eklentileri (`@capacitor/filesystem`, `@tauri-apps/plugin-fs`) ile adaptörlerin yazılması bir sonraki adımdır.

## Gelecek genişleme noktaları

- **Yeni dil:** `content/languages/<kod>.json` eklemek yeterli; 30 yön otomatik olarak 42'ye çıkar.
- **Yeni kurs:** `content/courses/<kaynak-hedef>/course.json` + ders dosyaları.
- **FSRS:** `Scheduler` arayüzünü uygulayan yeni planlayıcı; kartlardaki `scheduler` alanıyla geçiş.
- **Öğretmen paneli:** Şema ve doğrulayıcı hazır; panel aynı zod şemalarını kullanarak form üretebilir.
