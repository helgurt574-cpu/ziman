/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// Göreli taban yolu: aynı derleme hem web sunucusunda, hem Capacitor (Android)
// hem de Tauri (masaüstü) içinde dosya sisteminden çalışabilsin diye.
export default defineConfig({
  base: './',
  // Ders içerikleri pakete gömülü olduğu için ana paket büyüktür; bilinçli bir tercih.
  // İçerik JSON'u JSON.parse("…") olarak gömülür (büyük nesne değişmezinden çok daha hızlı ayrıştırılır)
  json: { stringify: true },
  // Derleme klasörleri ve sesler (on binlerce dosya) izlenmez: aksi halde dosya izleme sınırı dolar
  // ve geliştirme sunucusu değişiklikleri görmez.
  server: {
    watch: {
      ignored: ['**/src-tauri/target/**', '**/android/**', '**/dist*/**', '**/release/**', '**/packaging/**', '**/public/audio/**'],
    },
  },
  build: {
    chunkSizeWarningLimit: 1500,
    rollupOptions: {
      output: {
        // Ders/sözlük içeriği koddan ayrı ve kurs başına ayrı parçalarda: kod ya da tek bir kurs
        // değişince yalnız o parça yeniden indirilir; her parça precache sınırının altında kalır.
        manualChunks: (id) => {
          if (!(id.includes('/content/') && id.endsWith('.json'))) return undefined;
          // Ders dosyaları kurs başına ayrı (tembel yüklenen) parça; kurs haritaları (course.json) çekirdekte
          const course = id.match(/\/content\/courses\/([a-z]+-[a-z]+)\/lessons\//);
          if (course) return `content-${course[1]}`;
          const audio = id.match(/\/content\/audio\/([a-z]+)/);
          if (audio) return `content-audio-${audio[1]}`;
          return 'content-core';
        },
      },
    },
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: false, // kayıt src/platform/serviceWorker.ts içinde yapılır
      includeAssets: ['icon.svg'],
      manifest: {
        name: 'Ziman — Dijital Dil Okulu',
        short_name: 'Ziman',
        description: 'Çevrimdışı çalışan çok dilli dil okulu',
        lang: 'tr',
        start_url: './',
        scope: './',
        display: 'standalone',
        background_color: '#f7f5fb',
        theme_color: '#6d5bd0',
        icons: [{ src: 'icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }],
      },
      workbox: {
        // Ders içerikleri JS paketine gömülü olduğu için tüm uygulama + yazı tipleri önbelleğe alınır.
        // Sesler (~80 MB) ilk kurulumda indirilmez: çalındıkça önbelleğe girer; Ayarlar'dan hepsi indirilebilir.
        globPatterns: ['**/*.{js,css,html,svg,woff2,woff,json,webp,png}'],
        runtimeCaching: [{
          urlPattern: ({ url }) => /\/audio\/([a-z]+\/[0-9a-f]+|(lida|sbc)\/[a-z]+\/[0-9]+-[0-9]+)\.(mp3|ogg)$/.test(url.pathname),
          handler: 'CacheFirst',
          options: { cacheName: 'ziman-audio' },
        }],
        // İçerik kurs başına parçalara bölündü (en büyüğü birkaç MB); sınır aşılırsa derleme durur.
        // Hepsi yine açılışta yüklenir — kalıcı çözüm: kurs başına tembel yükleme (DEVAM.md).
        maximumFileSizeToCacheInBytes: 24 * 1024 * 1024,
        navigateFallback: 'index.html',
        // Yeni sürüm beklemeden etkinleşsin; açık sayfa bellekteki sürümle devam eder,
        // yeni içerik bir sonraki açılışta gelir.
        skipWaiting: true,
        clientsClaim: true,
        cleanupOutdatedCaches: true,
      },
    }),
  ],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}', 'scripts/**/*.test.ts'],
    css: false,
    // 4.000+ ders taranırken ve arka planda ses üretilirken 5 sn / 10 sn sınırları yük altında aşılabiliyor
    testTimeout: 20_000,
    hookTimeout: 30_000,
    // ~7.000 ders ve 6.000 sözlük kaydıyla sözlük ekranı + axe taraması varsayılan V8 yığınını aşıyor;
    // 8 GB'ta işçi sınıra dayanıp çöp toplamada takıldı (2026-12-03, 240 İngilizce dilbilgisi dersiyle) → 12 GB
    execArgv: ['--max-old-space-size=12288'],
    // 30 GB'lık geliştirme bilgisayarı birden çok 8 GB'lık işçiyle dondu (2026-11-01): tek işçi
    maxWorkers: 1,
  },
});
