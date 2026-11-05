# Lisanslar

## Önerilen lisanslar (proje sahibi ilk sürümden önce onaylamalı)

**Sesler hakkında:** Derslerdeki sesler yapay sestir (bilgisayarla üretildi; anadili konuşuru kaydı değildir); hikâyelerdeki bazı sesler anadili kaydıdır (LIDA, Global ASP). Arayüzde ses düğmelerinin yanında ayrıca belirtilmez; bu bilgi Ayarlar → Hakkında bölümünde ve burada yer alır. Telaffuz yaklaşıktır.

| Bölüm | Lisans | Gerekçe |
|---|---|---|
| Uygulama kodu (`src/`, `scripts/`, `tests/`) | **GPL-3.0-or-later** ([LICENSE](LICENSE)) | Uygulamanın ve türevlerinin özgür kalmasını sağlar. Kullanılan bütün bağımlılıklar (MIT, Apache-2.0, MPL-2.0, OFL-1.1) GPL-3.0 ile uyumludur |
| Ders içerikleri (`content/courses`, `content/lexicon`) | **CC BY-SA 4.0** | Wikimedia/Wiktionary ile aynı lisans; öğretmenler içeriği uyarlayıp paylaşabilir, türevler de açık kalır. CC BY-SA 4.0, GPL-3.0 ile tek yönlü uyumludur |
| Dil verileri (alfabe, harf adları) | **CC0 1.0** | Standart alfabeler olgusal bilgidir; serbestçe kullanılabilmeli |
| Yapay sesler (`public/audio`) | Dile göre değişir | İngilizce (Piper ljspeech): **CC0**. Farsça (Piper gyro, 2026-11-05'ten beri): lisansı tam belirtilmemiş, ücretsiz dağıtımda kullanılıyor, ticari kullanımda değiştirilmeli. Kurmancî (Piper berfin_renas): **CC BY-NC 4.0**. Türkçe (Piper dfki): **CC BY-NC-SA 4.0**. Her ses listesi (`content/audio/*.json`) kendi lisansını taşır |

Uygulama Google Play'e konacaksa GPL-3.0 bir engel değildir. App Store dağıtımında GPL ile ilgili bilinen uyumsuzluklar nedeniyle bu karar yeniden değerlendirilmelidir. Daha esnek bir kod lisansı istenirse (ör. MPL-2.0 ya da Apache-2.0), bütün kod şimdilik tek bir yazara ait olduğundan değişiklik hâlâ kolaydır.

Her içerik dosyası kendi `provenance.license` alanını taşır. İçe aktarılan paketler kendi lisanslarını getirir ve uygulamanın **Ayarlar → Hakkında** bölümünde listelenir.

## Çalışma zamanı bağımlılıkları (uygulamaya paketlenenler)

| Paket | Lisans |
|---|---|
| react, react-dom, react-router-dom | MIT |
| dexie, dexie-react-hooks | Apache-2.0 |
| i18next, react-i18next | MIT |
| zod | MIT |
| fflate | MIT |
| @fontsource/noto-sans, @fontsource/noto-sans-arabic (Noto yazı tipleri) | SIL OFL 1.1 |
| workbox (vite-plugin-pwa ile üretilen Service Worker'a gömülür) | MIT |

Doğrulama: `npm ls --omit=dev --all` ağacındaki bütün paketler MIT (14), Apache-2.0 (3) ya da OFL-1.1 (2) lisanslıdır (2026-10-27 tarihinde tarandı).

## Geliştirme bağımlılıkları (pakete girmez)

TypeScript (Apache-2.0), Vite, Vitest, ESLint, typescript-eslint, @vitejs/plugin-react, vite-plugin-pwa, jsdom, Testing Library, tsx (MIT), Playwright (Apache-2.0), fake-indexeddb (Apache-2.0), axe-core (MPL-2.0).

## Piper ses modelleri — lisans durumu (2026-10-27 tarandı)

| Dil | Ses | Lisans | Kullanım |
|---|---|---|---|
| İngilizce | en_US-ljspeech-medium | Kamu malı (LJ Speech) | ✅ Kullanılıyor |
| Farsça | fa_IR-gyro-medium | Belirtilmemiş: Piper resmi ses deposu; kaynak model "Persian TTS Male" VITS (OpenRAIL), veri setinin lisansı yazılmamış | ✅ Kullanılıyor (2026-11-05, proje sahibi seçti; ticari kullanımda değiştirilmeli) |
| Farsça (eski) | fa_IR-amir-medium | CC0 | Artık kullanılmıyor (anlaşılmaz bulundu) |
| Kurmancî | ku_TR-berfin_renas-medium (Berfin & Renas) | CC BY-NC 4.0 (temel model Blizzard 2013 lisanslı) | ✅ Kullanılıyor — proje sahibinin onayıyla (2026-10-27) |
| Türkçe | tr_TR-dfki-medium | CC BY-NC-SA 4.0 | ✅ Kullanılıyor — proje sahibinin onayıyla (2026-10-27) |
| Türkçe | fahrettin, fettah | — | ❌ Piper deposundan kaldırılmış |
| Arapça | ar_JO-kareem-medium | Belirtilmemiş | ❌ Lisans netleşmeden kullanılmaz |
| Soranî | — (Piper'da Soranî ses yok) | — | Bkz. RegaLabs bölümü |

**Önemli:** Kurmancî ve Türkçe ses dosyaları **ticari olmayan** lisanslıdır. Uygulama ücretsiz dağıtıldığı sürece kullanılabilir; uygulama satılırsa, reklamla gelir elde edilirse ya da ticari bir kuruma verilirse bu iki dilin sesleri açık lisanslı seslerle ya da anadili kayıtlarıyla değiştirilmelidir. Atıf: "Kurmancî sesler: Piper berfin_renas (Berfin, Renas), CC BY-NC 4.0; Türkçe sesler: Piper dfki, CC BY-NC-SA 4.0".

Uzun vadeli seçenek: Mozilla Common Voice'un CC0 lisanslı Kurmancî ve Soranî kayıtlarıyla açık lisanslı bir ses eğitmek.

## Soranî ses: RegaLabs-TTS "Aran"

Soranî ses dosyaları (`public/audio/ckb/`, `content/audio/ckb.json`) **RegaLabs-TTS** ile üretildi: CosyVoice 3 temel modeli (Apache-2.0) + RegaLabs'ın Soranî ince ayarı ve "Aran" sesi. Model, proje sahibinin bilgisayarındaki *Sorani Okuma* paketinden yerel olarak çalıştırıldı; internet kullanılmadı.

- Lisans: model ağırlıkları ve kod **Apache-2.0 + zorunlu atıf**; hazır istem/örnek sesler **yalnız ticari olmayan** kullanım için. Ziman ücretsiz ve ticari olmadığından kullanılabilir; proje sahibi onayladı (2026-10-27) ve RegaLabs e-postayla olumlu yanıt verip "Powered by RegaLabs" atfını istedi.
- **Zorunlu atıf:** "Voice synthesized using RegaLabs-TTS by RegaLabs" · **Powered by RegaLabs**. Atıf, ses kaydı bilgisinde (`provenance.authors`), uygulamanın Ayarlar → Hakkında ve lisanslar bölümünde (`content/licenses.json`, kimlik `regalabs-tts`) ve burada yer alır.
- Yasak kullanımlar (lisansın 4. maddesi): gerçek bir kişinin sesini izinsiz taklit, aldatıcı/zararlı içerik. Ziman yalnızca ders metinlerini seslendirir.
- Uygulama ticari kullanılırsa bu sesler, ticari kullanıma açık bir istem sesiyle ya da anadili kayıtlarıyla değiştirilmelidir.
- Yeniden üretim: sesler önce RegaLabs çalışanıyla WAV olarak üretilir, sonra `REGA_AUDIO=<metin→wav JSON> npm run generate:audio` MP3'e çevirir. `REGA_AUDIO` yoksa mevcut MP3'ler korunur.
- Harf adları (bê, cîm…) seslendirme için Soranî yazısıyla (بێ، جیم…) okutuldu; parantez içindeki Türkçe açıklamalar okunmadı.

## Örnek cümleler: Tatoeba

Sözlük kayıtlarındaki `source: "tatoeba:<id>"` taşıyan örnek cümleler [Tatoeba](https://tatoeba.org) projesinden alınmıştır. Lisans: **CC BY 2.0 FR** (bazı cümleler CC0). Atıf: "Tatoeba (tatoeba.org), CC BY 2.0 FR". Her cümlenin kimliği kayıtta durur ve uygulamada cümlenin Tatoeba sayfasına bağlanır. İçe aktarma: `python3 -I scripts/import_tatoeba.py <indirme-klasörü>` (2026-10-27, ~1.230 cümle). Cümleler gönüllülerce yazılmıştır ve anadili incelemesinden geçmemiştir; Arapçada harekesiz eşleme yüzünden eş yazımlı farklı biçimler (ör. كَتَبْتُ / كُتبت) eşleşmiş olabilir.

## Kurmancî kelime listesi: Kurdîzan

`kmr.kz.*` kimlikli 1.912 sözlük kaydı [Kurdîzan](https://kurdizan.net)'ın 2.000 kelimelik listesinden (`/vocabulary/words.json`) aktarılmıştır. Site sahipleri proje sahibine **kaynak gösterilerek kullanım** izni vermiştir (2026-10-27). Lisans kimliği: `kurdizan-permission`. Atıf: "Kelime listesi: Kurdîzan (kurdizan.net)". Kayıtların kendi `provenance` alanı vardır ve anadili incelemesi bekler. İçe aktarma: `python3 -I scripts/import_kurdizan.py <words.json>`. Bu izin yalnız Kurdîzan için geçerlidir; içerik başka bir lisansla yeniden dağıtılacaksa sahiplerine yeniden danışılmalıdır.

## Farsça kelime listesi: Langosphere

`fa.ls.*` kimlikli 562 sözlük kaydı [Langosphere](https://github.com/Idea-atmosphere/Langosphere) projesinin `app/src/main/assets/default_dict.txt` İngilizce–Farsça sözlüğünden aktarılmıştır. Lisans: **MIT** (atıf: "Farsça kelime listesi: Langosphere, MIT"). İlk Farsça karşılık lemma alındı; Türkçe karşılık yoktur. İçe aktarma: `python3 -I scripts/import_langosphere.py <default_dict.txt>`.

## Hikâyeler ve anadili kayıtları: LIDA Stories

Okuma dersleri (`*.lida.s<no>`) ve `public/audio/lida/` altındaki sesler [LIDA Stories](https://lidastories.net) projesinden alınmıştır (Global Storybooks ailesi; Espen Stranger-Johannessen ve ekibi). 30 hikâye Kurmancî, Soranî, Türkçe, Arapça, Farsça ve İngilizce olarak aynı sayfa düzeniyle yayımlanır; her sayfayı anadili konuşuru seslendirmiştir. Lisans hikâyeye göre değişir: 0001 ve 0014–0030 **CC BY 4.0**, 0002–0013 **CC BY-NC-SA 4.0** (ticari olmayan kullanım, aynı lisansla paylaşım). Her dersin `provenance` alanında yazar, resimleyen, çevirmen ve seslendiren adları ile hikâye sayfasının bağlantısı durur; ses manifestleri (`content/audio/<dil>.lida.json`) en kısıtlayıcı lisansla (CC BY-NC-SA 4.0) işaretlidir. İndirme 2026-10-27, proje sahibinin onayıyla (180 hikâye sayfası, ~1.700 sayfa sesi). Üretim: `python3 -I scripts/generate_story_lessons.py <stories.json> <ses-klasörü>`. Metinler yayımcıdan olduğu gibi alınmıştır; Farsça metinler konuşma diliyle yazılmıştır.

## Resimli hikâyeler: Storybooks Canada / African Storybook

Resimli hikâye dersleri (`*.sbc.s<no>`) [Storybooks Canada](https://storybookscanada.ca) çevirilerinden alınmıştır; metinler projenin açık deposu [global-asp/sbc-source](https://github.com/global-asp/sbc-source) üzerinden indirildi (2026-10-27). Hikâyelerin aslı [African Storybook](https://africanstorybook.org)'tandır; lisans her hikâye için ASP ana listesine göre ([MASTER.md](https://github.com/global-asp/global-asp/blob/master/MASTER.md)) **CC BY 3.0** (29 hikâye) ya da **CC BY-NC 3.0** (11 hikâye). Yazar, resimleyen ve çevirmen adları her dersin `provenance` alanındadır. Arapça sayfa sesleri [global-asp/gasp-audio](https://github.com/global-asp/gasp-audio) deposundaki gönüllü kayıtlardır (aynı lisanslar; `public/audio/sbc/ar/`, `content/audio/ar.sbc.json`). Üretim: `python3 -I scripts/import_storybooks.py <sbc-source> <MASTER.md> <gasp-audio> <sbc.json>` ve `python3 -I scripts/generate_story_lessons.py <sbc.json> <gasp-audio> sbc`.

## Arapça yapay ses: Coqui XTTS-v2 (2026-11-03'ten beri)

Arapça yapay sesler [Coqui XTTS-v2](https://huggingface.co/coqui/XTTS-v2) ile, hazır "Claribel Dervla" kadın sesiyle üretildi (`scripts/xtts_batch.py`, proje sahibinin bilgisayarında ekran kartıyla; internet kullanılmadı).

- Lisans: **Coqui Public Model License (CPML)** — model ve ürettiği çıktılar **yalnız ticari olmayan** amaçla kullanılabilir. Ziman ücretsizdir ve satılmayacaktır; proje sahibi sözleşmeyi 2026-11-03'te açıkça kabul etti ("ticari değil, satmak yok"). Uygulama ticari kullanılırsa Arapça sesler değiştirilmelidir.
- Atıf: ses kaydı bilgisinde (`provenance.authors`), Ayarlar → Hakkında'daki ses notunda ve lisanslar bölümünde (`content/licenses.json`, kimlik `coqui-cpml`).
- Neden değişti: önceki Nabra-82M seslerinde DC kayması ve 80 Hz altı uğultu vardı (enerjinin ~%8'i); dizüstü hoparlörlerinde titreşimli duyuluyordu. Proje sahibi üç seçeneği (Piper Kareem, Meta MMS, XTTS-v2) dinleyip XTTS-v2 kadın sesini seçti.
- Yeniden üretim: `COQUI_TOS_AGREED=1 TTS_HOME=<model> <xtts-venv>/bin/python scripts/xtts_batch.py ar.missing.json <klasör>` → `XTTS_AUDIO=<klasör>/results.json npm run generate:audio`.

## Arapça yapay ses: Nabra-82M (2026-11-03'e kadar; artık kullanılmıyor)

Arapça yapay sesler [Nabra-82M](https://huggingface.co/oddadmix/Nabra-82M-v0.1) (oddadmix; Kokoro-82M ince ayarı, **Apache-2.0**) ile üretildi; ONNX dosyaları [marwanelamami/nabra-82m-sherpa-onnx](https://huggingface.co/marwanelamami/nabra-82m-sherpa-onnx) (Apache-2.0). Ön işleme (hareke tamamlama ve fonemleme) Piper paketindeki libtashkeel ve espeak-ng ile `scripts/nabra_batch.py` içinde yapılır; Nabra'nın eğitim hattındaki fonem temizliği bu betikte yeniden yazıldı (yayımcının G2P betiği çalıştırılmadı). Kalite denetimi: 25 cümlelik örnekte Whisper-small ile gidiş-dönüş harf hata oranı Nabra'da ~0,19, LIDA anadili kayıtlarında ~0,12 (Whisper yalnız denetim için kullanıldı, uygulamaya girmez). Üretim: `NABRA_DIR=<nabra> PIPER_BIN=… npm run generate:audio`.

## B2–C1 okuma: Infopankki, TICO-19 (OPUS) ve FLORES-200

`*.opip.*` dersleri [Infopankki](https://www.infopankki.fi) metinlerinden (Finlandiya'da göçmenler için gündelik hayat bilgisi; OPUS sürümü v1, **CC BY 4.0**), `*.optc.*` dersleri [TICO-19](https://tico-19.github.io) çeviri belleğinden (COVID-19 sağlık metinleri, **CC0**) üretildi; ikisi de [OPUS](https://opus.nlpl.eu) üzerinden indirildi (2026-10-27). Cümle hizalaması otomatik olduğu için kısaltma/sayı tutarlılığı, uzunluk oranı ve noktalama ile süzüldü. TICO-19'un Kurmancî çevirilerinde yazım hataları sık olduğundan Kurmancî yalnız açıklama dili olarak kullanılır. Bianet (CC BY-SA 4.0) denendi, eşleşmeler çoğu zaman çeviri olmadığı için kullanılmadı. 2026-10-29: Infopankki ar-fa çifti eklendi; TICO-19 çok yönlü paralel olduğundan OPUS'ta yalnız İngilizceyle eşlenmiş diller (ar-fa, ar-ckb, ckb-fa, ar/fa-kmr) aynı İngilizce cümle üzerinden birleştirildi.

`*.opfl.*` dersleri [FLORES-200](https://github.com/facebookresearch/flores) değerlendirme derleminden (NLLB Team, Meta AI; Wikinews, Wikivoyage ve Wikibooks'tan 2009 cümlenin profesyonel çevirileri; **CC BY-SA 4.0**, 2026-10-29 indirildi) üretildi; bu dersler de CC BY-SA 4.0'dır. Siyaset, suç, savaş, kaza ve din konulu cümleler meta veriden, şiddet vb. sözcük içerenler İngilizce cümleden elendi. FLORES'in Kurmancî ve Soranî çevirilerinde anlam/yazım hataları görüldüğünden bu iki dil yalnız açıklama dili olarak kullanılır. NTREX-128 (CC BY-SA 4.0) denendi; Kurmancîsi bozuk, içeriği ağırlıkla siyaset ve spor haberi olduğu için kullanılmadı. Üretim: `python3 -I scripts/generate_parallel_lessons.py <opus-klasörü> <ek-opus-klasörü> <flores-klasörü>`.

## Başvuru kaynakları (uygulamaya kopyalanmaz)

Kullanıcının indirdiği AnkiWeb desteleri (Kurmancî/Soranî; lisansları belirtilmemiş) yalnız yazım ve anlam **doğrulaması** için okunur; içerikleri depoya aktarılmaz.

## Harici araçlar

| Araç | Lisans | Kullanım |
|---|---|---|
| eSpeak / eSpeak NG | GPL-3.0 | Yalnızca `scripts/generate-audio.ts` içinde, derleme dışında, ayrı bir program olarak çağrılır. Koda dahil edilmez |
| Piper (piper-tts 1.8) | GPL-3.0-or-later | Aynı şekilde harici araç; `PIPER_BIN` ve `PIPER_VOICES` ortam değişkenleriyle |
| LAME | LGPL-2.0 | Aynı şekilde, yalnız MP3 dönüştürme için harici program |
| Capacitor (isteğe bağlı, Android) | MIT | |
| Tauri (isteğe bağlı, masaüstü) | MIT / Apache-2.0 | |

## Kurallar

- AGPL/GPL-2.0-only lisanslı kod, lisans uyumu incelenmeden kopyalanmaz.
- Telif hakkı korunan kitap, şarkı, video ya da ders kitabı içeriği depoya eklenmez. Kütüphane yalnızca kullanıcının kendi cihazındaki dosyaları açar.
- Anki `.apkg` desteği eklenmeden önce Anki'nin AGPL-3.0 lisanslı koduna bağımlılık doğmaması için biçim, bağımsız bir uygulamayla okunmalıdır.
- Wiktionary vb. kaynaklardan aktarılan içerik CC BY-SA atfıyla `provenance.source` alanına yazılmalıdır.
