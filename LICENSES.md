# Lisanslar

## Önerilen lisanslar (proje sahibi ilk sürümden önce onaylamalı)

| Bölüm | Lisans | Gerekçe |
|---|---|---|
| Uygulama kodu (`src/`, `scripts/`, `tests/`) | **GPL-3.0-or-later** ([LICENSE](LICENSE)) | Uygulamanın ve türevlerinin özgür kalmasını sağlar. Kullanılan bütün bağımlılıklar (MIT, Apache-2.0, MPL-2.0, OFL-1.1) GPL-3.0 ile uyumludur |
| Ders içerikleri (`content/courses`, `content/lexicon`) | **CC BY-SA 4.0** | Wikimedia/Wiktionary ile aynı lisans; öğretmenler içeriği uyarlayıp paylaşabilir, türevler de açık kalır. CC BY-SA 4.0, GPL-3.0 ile tek yönlü uyumludur |
| Dil verileri (alfabe, harf adları) | **CC0 1.0** | Standart alfabeler olgusal bilgidir; serbestçe kullanılabilmeli |
| Yapay sesler (`public/audio`) | **CC0 1.0** | İngilizce: Piper en_US-ljspeech (LJ Speech, kamu malı). Farsça: Piper fa_IR-amir (veri seti CC0). Kurmancî ve Türkçe: eSpeak (kural tabanlı; çıktısı programın GPL lisansına tabi değildir) |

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
| Farsça | fa_IR-amir-medium | CC0 | ✅ Kullanılıyor |
| Kurmancî | ku_TR-berfin_renas-medium | CC BY-NC 4.0 (temel model Blizzard 2013 lisanslı) | ⏸ Ticari olmayan lisans — proje sahibinin kararı bekleniyor |
| Türkçe | tr_TR-dfki-medium | CC BY-NC-SA 4.0 | ⏸ Aynı nedenle bekliyor |
| Türkçe | fahrettin, fettah | — | ❌ Piper deposundan kaldırılmış |
| Arapça | ar_JO-kareem-medium | Belirtilmemiş | ❌ Lisans netleşmeden kullanılmaz |
| Soranî | — | — | Ses yok |

Uzun vadeli seçenek: Mozilla Common Voice'un CC0 lisanslı Kurmancî ve Soranî kayıtlarıyla açık lisanslı bir ses eğitmek.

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
