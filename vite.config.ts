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
  build: {
    chunkSizeWarningLimit: 1500,
    rollupOptions: {
      output: {
        // Ders/sözlük içeriği ayrı dosyada: yalnız kod değişince büyük içerik yeniden indirilmez
        manualChunks: (id) => (id.includes('/content/') && id.endsWith('.json') ? 'content' : undefined),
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
        // İçerik şimdilik tek JS parçasına gömülü (~26 MB, sıkıştırılmış aktarımda birkaç MB);
        // sınır aşılırsa derleme durur. Kalıcı çözüm: kurs başına tembel yükleme (DEVAM.md).
        maximumFileSizeToCacheInBytes: 48 * 1024 * 1024,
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
  },
});
