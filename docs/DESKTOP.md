# Masaüstü uygulaması (Tauri 2)

Masaüstü sürümü, derlenmiş web uygulamasını (`dist/`) yerel bir pencerede çalıştıran ince bir Tauri 2 kabuğudur
(`src-tauri/`). Ağ erişimi, uzak içerik ya da ek yetki tanımlı değildir; dersler, sözlük ve sesler pakete gömülüdür.

## Linux (Debian / Kali / Ubuntu) için gerekenler

Bu makinede (Kali, 2026-10-27) denetlendi:

| Bileşen | Durum |
|---|---|
| Rust / Cargo 1.95, rustup | ✅ var |
| `@tauri-apps/cli` 2.12.4 | ✅ var (`npx tauri`) |
| GTK 3 geliştirme paketi | ✅ var |
| OpenSSL | ✅ var |
| WebKitGTK 4.1 geliştirme paketi (`webkit2gtk-4.1`, `javascriptcoregtk-4.1`) | ❌ yok (yalnız çalışma kitaplığı kurulu) |
| libsoup 3 geliştirme paketi | ❌ yok |
| librsvg geliştirme paketi | ❌ yok |
| Ayatana AppIndicator geliştirme paketi | ❌ yok (sistem tepsisi kullanılmıyor; isteğe bağlı) |
| patchelf (AppImage paketi için) | ❌ yok |

Kurulum (yönetici şifresi gerekir, kullanıcı çalıştırır):

```bash
sudo apt update
sudo apt install libwebkit2gtk-4.1-dev libsoup-3.0-dev libjavascriptcoregtk-4.1-dev librsvg2-dev libayatana-appindicator3-dev patchelf build-essential curl wget file
```

## Çalıştırma ve derleme

```bash
npx tauri dev        # geliştirme penceresi (Vite sunucusu + Tauri)
npx tauri build      # sürüm derlemesi: .deb, .rpm, AppImage
```

Çıktılar `src-tauri/target/release/bundle/` altına yazılır.

Notlar:

- AppImage paketi ilk derlemede `linuxdeploy` aracını internetten indirir. İnternetsiz derlemek gerekirse
  `npx tauri build --bundles deb,rpm` kullanılabilir.
- Paket `public/audio` altındaki bütün sesleri içerir; bu yüzden sürüm derlemesi ses üretimi ve içerik
  commit'leri bittikten sonra yapılmalıdır.
- Windows (`.msi`/`.exe`) ve macOS (`.dmg`) paketleri kendi işletim sistemlerinde derlenmelidir; bu Linux
  makinesinde çapraz derleme yapılmadı.

## Durum

- [x] Yapılandırma (`src-tauri/tauri.conf.json`, yetkiler yalnız `core:default`)
- [x] Rust bağımlılıkları indirildi (`cargo fetch`)
- [x] Sistem paketleri kuruldu (2026-10-27; Kali aynası senkronize olurken `apt update` hata verirse güncellemesiz `sudo apt install …` yeterli)
- [x] Rust kabuğu derlendi (`cargo build`, geliştirme profili)
- [ ] `npx tauri dev` duman testi
- [ ] `npx tauri build` sürüm derlemesi ve pencerede elle deneme — içerik tamamlanınca (proje sahibinin kararı)
