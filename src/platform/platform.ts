/**
 * Platform soyutlaması. Web (PWA), Android (Capacitor) ve masaüstü (Tauri)
 * aynı React kodunu çalıştırır; yalnızca dosya kaydetme/açma ve Service
 * Worker gibi farklar burada toplanır.
 */
export type PlatformKind = 'web' | 'capacitor' | 'tauri';

export function detectPlatform(): PlatformKind {
  const w = globalThis as unknown as { Capacitor?: { isNativePlatform?: () => boolean }; __TAURI_INTERNALS__?: unknown; __TAURI__?: unknown };
  if (w.Capacitor?.isNativePlatform?.()) return 'capacitor';
  if (w.__TAURI_INTERNALS__ || w.__TAURI__) return 'tauri';
  return 'web';
}

export interface FileAdapter {
  /** Kullanıcıya dosya kaydettirir (yedek, paket dışa aktarma). */
  save(name: string, data: Blob): Promise<'saved' | 'shared' | 'cancelled'>;
  /** Kullanıcıdan dosya seçmesini ister. */
  pick(accept: string): Promise<{ name: string; bytes: Uint8Array } | null>;
}

/** Tarayıcı ve WebView'larda çalışan varsayılan uygulama. */
export const webFiles: FileAdapter = {
  async save(name, data) {
    const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
    const file = new File([data], name, { type: data.type });
    // Android WebView'da indirme bağlantısı çalışmadığı için paylaşım sayfası tercih edilir
    if (detectPlatform() !== 'web' && nav.canShare?.({ files: [file] })) {
      try { await nav.share({ files: [file], title: name }); return 'shared'; } catch { return 'cancelled'; }
    }
    const url = URL.createObjectURL(data);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
    return 'saved';
  },
  pick(accept) {
    return new Promise((resolve) => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = accept;
      input.onchange = async () => {
        const f = input.files?.[0];
        if (!f) return resolve(null);
        resolve({ name: f.name, bytes: new Uint8Array(await f.arrayBuffer()) });
      };
      input.click();
    });
  },
};

export const files: FileAdapter = webFiles;
