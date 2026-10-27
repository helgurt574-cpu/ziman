import { detectPlatform } from './platform';

/**
 * Service Worker yalnızca web/PWA'da kaydedilir. Capacitor ve Tauri dosyaları
 * zaten cihazdan sunar. Geliştirme sunucusunda SW devre dışıdır.
 */
export async function setupServiceWorker(onOfflineReady?: () => void) {
  if (import.meta.env.DEV || detectPlatform() !== 'web' || !('serviceWorker' in navigator)) return;
  const { registerSW } = await import('virtual:pwa-register');
  registerSW({ immediate: true, onOfflineReady });
}
