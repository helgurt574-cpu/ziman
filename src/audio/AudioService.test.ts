import { afterEach, describe, expect, it, vi } from 'vitest';
import { AudioService, desktopAudioUrl } from './AudioService';
import { audioKey, type ContentBundle, type ResolvedAudio } from '../content/bundle';
import { resetPackedAudio } from './packedAudio';

const asset = { file: 'ckb/abc.mp3', origin: 'synthetic', language: 'ckb', origin_package: 'builtin' } as unknown as ResolvedAudio;
const bundle = {
  languages: new Map(),
  audio: new Map([['ckb', new Map([[audioKey('silav'), asset]])]]),
} as unknown as ContentBundle;

/** Çalınan adresleri kaydeden sahte <audio>; play() hemen biter. */
function fakeAudio() {
  const srcs: string[] = [];
  class FakeAudio {
    onended?: () => void;
    onerror?: () => void;
    playbackRate = 1;
    constructor(public src: string) { srcs.push(src); }
    play() { queueMicrotask(() => this.onended?.()); return Promise.resolve(); }
    pause() {}
  }
  vi.stubGlobal('Audio', FakeAudio);
  return srcs;
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  resetPackedAudio();
});

describe('AudioService yerleşik sesler', () => {
  it('tarayıcıda dosyayı doğrudan adresinden çalar', async () => {
    const srcs = fakeAudio();
    const fetchSpy = vi.fn();
    vi.stubGlobal('fetch', fetchSpy);
    expect(await new AudioService(bundle, true).play('silav', 'ckb')).toBe(true);
    expect(srcs).toEqual([`${import.meta.env.BASE_URL}audio/ckb/abc.mp3`]);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('masaüstünde (Tauri) sesi paket klasöründen (zaudio) fetch ile alıp blob adresinden çalar ve önbelleğe alır', async () => {
    const srcs = fakeAudio();
    vi.stubGlobal('__TAURI_INTERNALS__', {});
    const fetchSpy = vi.fn(async () => new Response(new Blob(['x'], { type: 'audio/mpeg' })));
    vi.stubGlobal('fetch', fetchSpy);
    const createUrl = vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:ziman/1');
    const service = new AudioService(bundle, true);
    expect(await service.play('silav', 'ckb')).toBe(true);
    expect(await service.play('silav', 'ckb')).toBe(true);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(fetchSpy).toHaveBeenCalledWith('zaudio://localhost/ckb/abc.mp3');
    expect(createUrl).toHaveBeenCalledTimes(1);
    expect(srcs).toEqual(['blob:ziman/1', 'blob:ziman/1']);
  });

  it('masaüstünde zaudio adresi yoksa (geliştirme modu) uygulama adresine geri döner', async () => {
    fakeAudio();
    vi.stubGlobal('__TAURI_INTERNALS__', {});
    const fetchSpy = vi.fn(async (u: string) => (u.startsWith('zaudio:') ? new Response(null, { status: 404 }) : new Response(new Blob(['x']))));
    vi.stubGlobal('fetch', fetchSpy);
    vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:ziman/2');
    expect(await new AudioService(bundle, true).play('silav', 'ckb')).toBe(true);
    expect(fetchSpy.mock.calls.map((c) => c[0])).toEqual(['zaudio://localhost/ckb/abc.mp3', `${import.meta.env.BASE_URL}audio/ckb/abc.mp3`]);
  });

  it('Android\'de sesi paket dosyasından keserek çalar; dizin ve paket bir kez okunur', async () => {
    const srcs = fakeAudio();
    vi.stubGlobal('Capacitor', { isNativePlatform: () => true });
    const base = import.meta.env.BASE_URL;
    const fetchSpy = vi.fn(async (u: string) => {
      if (u === `${base}audio-packs/ckb/index.json`) return new Response(JSON.stringify({ v: 1, files: { 'abc.mp3': [3, 2, 3] } }));
      if (u === `${base}audio-packs/ckb/3.bin`) return new Response('xxSESyy');
      return new Response(null, { status: 404 });
    });
    vi.stubGlobal('fetch', fetchSpy);
    const blobs: Blob[] = [];
    vi.spyOn(URL, 'createObjectURL').mockImplementation((b) => { blobs.push(b as Blob); return 'blob:ziman/3'; });
    const service = new AudioService(bundle, true);
    expect(await service.play('silav', 'ckb')).toBe(true);
    expect(await service.play('silav', 'ckb')).toBe(true);
    expect(fetchSpy).toHaveBeenCalledTimes(2);
    expect(blobs).toHaveLength(1);
    expect(await blobs[0].text()).toBe('SES');
    expect(blobs[0].type).toBe('audio/mpeg');
    expect(srcs).toEqual(['blob:ziman/3', 'blob:ziman/3']);
  });

  it('Android\'de ses pakette yoksa çalmaz', async () => {
    fakeAudio();
    vi.stubGlobal('Capacitor', { isNativePlatform: () => true });
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ v: 1, files: {} }))));
    expect(await new AudioService(bundle, true).play('silav', 'ckb')).toBe(false);
  });

  it('Windows masaüstünde zaudio adresi http://zaudio.localhost biçimindedir', () => {
    vi.stubGlobal('navigator', { userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Edg/130' });
    expect(desktopAudioUrl('ckb/abc.mp3')).toBe('http://zaudio.localhost/ckb/abc.mp3');
  });
});
