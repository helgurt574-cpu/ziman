import { describe, expect, it } from 'vitest';
import { encodeWav } from './wavRecorder';

describe('WAV kodlama', () => {
  it('16 bit mono PCM başlığı ve örnekleri doğru yazar', async () => {
    const blob = encodeWav([new Float32Array([0, 1]), new Float32Array([-1, 0.5])], 48000);
    expect(blob.type).toBe('audio/wav');
    const v = new DataView(await blob.arrayBuffer());
    const tag = (o: number) => String.fromCharCode(...[0, 1, 2, 3].map((i) => v.getUint8(o + i)));
    expect([tag(0), tag(8), tag(12), tag(36)]).toEqual(['RIFF', 'WAVE', 'fmt ', 'data']);
    expect(v.byteLength).toBe(44 + 4 * 2);
    expect(v.getUint16(22, true)).toBe(1);
    expect(v.getUint32(24, true)).toBe(48000);
    expect(v.getUint32(40, true)).toBe(8);
    expect([0, 1, 2, 3].map((i) => v.getInt16(44 + i * 2, true))).toEqual([0, 0x7fff, -0x8000, 16383]);
  });
});
