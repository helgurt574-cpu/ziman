import type { CapacitorConfig } from '@capacitor/cli';

/**
 * Android paketi. Uygulama tüm dosyaları cihazdan sunar (dist/ → APK içine);
 * hiçbir uzak sunucu adresi yapılandırılmaz, böylece internetsiz çalışır.
 */
const config: CapacitorConfig = {
  appId: 'org.ziman.dilokulu',
  appName: 'Ziman',
  webDir: 'dist',
  android: {
    allowMixedContent: false,
    webContentsDebuggingEnabled: false,
  },
};

export default config;
