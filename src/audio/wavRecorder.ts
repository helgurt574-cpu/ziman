/**
 * Mikrofon kaydı: MediaRecorder yerine Web Audio ile ham ses toplanır ve WAV'a çevrilir.
 * Linux'taki WebKitGTK'da (masaüstü uygulaması) MediaRecorder.stop() web sürecini kilitliyor;
 * bu yol her motorda aynı çalışır ve kodlayıcı (GStreamer eklentisi vb.) gerektirmez.
 */
export interface WavRecording {
  /** Kaydı bitirir, mikrofonu kapatır ve WAV dosyasını döndürür. */
  stop(): Promise<Blob>;
}

type AudioContextCtor = typeof AudioContext;

export function wavRecordingSupported(): boolean {
  if (typeof window === 'undefined') return false;
  const w = window as unknown as { AudioContext?: AudioContextCtor; webkitAudioContext?: AudioContextCtor };
  return typeof navigator.mediaDevices?.getUserMedia === 'function' && !!(w.AudioContext || w.webkitAudioContext);
}

export async function startWavRecording(stream: MediaStream): Promise<WavRecording> {
  const w = window as unknown as { AudioContext?: AudioContextCtor; webkitAudioContext?: AudioContextCtor };
  const Ctx = (w.AudioContext ?? w.webkitAudioContext)!;
  const ctx = new Ctx();
  const source = ctx.createMediaStreamSource(stream);
  // ScriptProcessorNode eskimiş sayılsa da bütün motorlarda var; AudioWorklet ayrı modül dosyası ister
  const proc = ctx.createScriptProcessor(4096, 1, 1);
  const chunks: Float32Array[] = [];
  proc.onaudioprocess = (e) => { chunks.push(new Float32Array(e.inputBuffer.getChannelData(0))); };
  source.connect(proc);
  proc.connect(ctx.destination); // işlemcinin çalışması için gerekli; çıkışı sessizdir
  if (ctx.state === 'suspended') await ctx.resume();
  let result: Promise<Blob> | undefined;
  return {
    stop() {
      result ??= (async () => {
        proc.onaudioprocess = null;
        proc.disconnect();
        source.disconnect();
        stream.getTracks().forEach((tr) => tr.stop());
        const rate = ctx.sampleRate;
        await ctx.close().catch(() => undefined);
        return encodeWav(chunks, rate);
      })();
      return result;
    },
  };
}

/** Mono Float32 parçalarını 16 bit PCM WAV dosyasına çevirir. */
export function encodeWav(chunks: Float32Array[], sampleRate: number): Blob {
  const samples = chunks.reduce((n, c) => n + c.length, 0);
  const buf = new ArrayBuffer(44 + samples * 2);
  const v = new DataView(buf);
  const str = (o: number, s: string) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  str(0, 'RIFF');
  v.setUint32(4, 36 + samples * 2, true);
  str(8, 'WAVE');
  str(12, 'fmt ');
  v.setUint32(16, 16, true); // fmt bölümü boyutu
  v.setUint16(20, 1, true); // PCM
  v.setUint16(22, 1, true); // mono
  v.setUint32(24, sampleRate, true);
  v.setUint32(28, sampleRate * 2, true); // bayt/sn
  v.setUint16(32, 2, true); // blok hizası
  v.setUint16(34, 16, true); // bit
  str(36, 'data');
  v.setUint32(40, samples * 2, true);
  let o = 44;
  for (const c of chunks) {
    for (let i = 0; i < c.length; i++, o += 2) {
      const s = Math.max(-1, Math.min(1, c[i]));
      v.setInt16(o, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    }
  }
  return new Blob([buf], { type: 'audio/wav' });
}
