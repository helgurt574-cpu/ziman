import type { CapacitorConfig } from '@capacitor/cli';

/**
 * Android paketi. Uygulama tüm dosyaları cihazdan sunar (dist-android/ → APK içine; sesler
 * paket dosyalarında birleşik, bkz. scripts/android-dist.mjs);
 * hiçbir uzak sunucu adresi yapılandırılmaz, böylece internetsiz çalışır.
 */
const config: CapacitorConfig = {
  appId: 'org.ziman.dilokulu',
  appName: 'Ziman',
  webDir: 'dist-android',
  plugins: {
    // Uygulama ekranın tepesine kadar uzanır; durum çubuğu payı CSS'te (--sat). Açık temada koyu simgeler.
    SystemBars: { style: 'LIGHT', initialViewportFitValueHint: 'cover' },
  },
  android: {
    allowMixedContent: false,
    webContentsDebuggingEnabled: false,
  },
};

export default config;
