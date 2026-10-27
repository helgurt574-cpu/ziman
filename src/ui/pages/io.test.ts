import { describe, expect, it } from 'vitest';
import { cardsFromCsv, cardsToCsv, parseCsv } from './reviewIo';
import { subtitleToText } from './Library';
import { strToU8, zipSync } from 'fflate';
import { personalCardsFromCsv, readPersonalPack } from './personalImport';
import type { ReviewCard } from '../../db/db';

describe('CSV', () => {
  it('tırnak, virgül ve satır sonu içeren hücreleri doğru ayrıştırır', () => {
    expect(parseCsv('a,"b, c","d ""e"""\r\n"x\ny",z\n')).toEqual([['a', 'b, c', 'd "e"'], ['x\ny', 'z']]);
  });

  it('dışa aktarılan kartlar yeniden içe aktarılabilir (Unicode korunur)', () => {
    const card = { kind: 'word', due: 0, interval: 1, ease: 2.5, reps: 1, lapses: 0 } as ReviewCard;
    const csv = cardsToCsv([card, card], () => ({ front: 'ڕۆژ, "gün"', back: 'gün / güneş' }));
    expect(csv.startsWith('﻿')).toBe(true);
    expect(cardsFromCsv(csv)).toEqual([{ front: 'ڕۆژ, "gün"', back: 'gün / güneş' }, { front: 'ڕۆژ, "gün"', back: 'gün / güneş' }]);
  });
});

describe('altyazı', () => {
  it('SRT zaman damgalarını ve numaraları ayıklar', () => {
    const srt = '1\n00:00:01,000 --> 00:00:02,000\nRojbaş!\n\n2\n00:00:03,000 --> 00:00:04,000\n<i>Ev nan e.</i>\n';
    expect(subtitleToText(srt)).toBe('Rojbaş!\n\nEv nan e.');
  });
  it('VTT başlığını atar', () => {
    expect(subtitleToText('WEBVTT\n\n00:01.000 --> 00:02.000\nسڵاو')).toBe('سڵاو');
  });
});


describe('kendi içeriğim (CSV / ZIP)', () => {
  it('başlıktaki sütun adlarını kullanır; audio sütunu isteğe bağlıdır', () => {
    expect(personalCardsFromCsv('back,front,audio\ngün,roj,sesler/Roj.mp3\nay,heyv,\n')).toEqual([
      { front: 'roj', back: 'gün', audio: 'roj.mp3' },
      { front: 'heyv', back: 'ay' },
    ]);
    expect(personalCardsFromCsv('roj,gün\n')).toEqual([{ front: 'roj', back: 'gün' }]);
  });

  it('ZIP içindeki CSV ve sesleri okur; pakette olmayan sesin bağlantısını kaldırır', () => {
    const zip = zipSync({
      'kartlar/liste.csv': strToU8('front,back,audio\nroj,gün,roj.mp3\nşev,gece,yok.mp3\n'),
      'kartlar/roj.mp3': new Uint8Array([1, 2, 3]),
      '__MACOSX/kartlar/._roj.mp3': new Uint8Array([0]),
    });
    const pack = readPersonalPack('benim.zip', zip);
    expect(pack.cards).toEqual([{ front: 'roj', back: 'gün', audio: 'roj.mp3' }, { front: 'şev', back: 'gece' }]);
    expect([...pack.audio.keys()]).toEqual(['roj.mp3']);
    expect(pack.audio.get('roj.mp3')!.type).toBe('audio/mpeg');
  });

  it('içinde CSV olmayan ZIP hata verir', () => {
    expect(() => readPersonalPack('x.zip', zipSync({ 'a.mp3': new Uint8Array([1]) }))).toThrow('no-csv');
  });
});
