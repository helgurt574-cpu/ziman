import { describe, expect, it } from 'vitest';
import { cardsFromCsv, cardsToCsv, parseCsv } from './reviewIo';
import { subtitleToText } from './Library';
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
