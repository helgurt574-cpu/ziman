import { describe, expect, it } from 'vitest';
import { checkTypedAnswer, detectDirection, directionOf, foldMarks, normalizeAnswer, positionalForms, splitWords } from './text';

describe('normalizeAnswer', () => {
  it('Türkçe İ/ı büyük-küçük harf dönüşümünü yerel ayarla yapar', () => {
    expect(normalizeAnswer('IŞIK', { caseLocale: 'tr' })).toBe('ışık');
    expect(normalizeAnswer('İYİ', { caseLocale: 'tr' })).toBe('iyi');
    // Yerel ayarsız dönüşüm Türkçe için yanlış olurdu:
    expect('IŞIK'.toLowerCase()).not.toBe('ışık');
  });

  it('NFD ile yazılmış ê / ü harflerini NFC ile eşitler', () => {
    const nfd = 'dê'; // d + e + birleşen şapka
    expect(nfd).not.toBe('dê');
    expect(normalizeAnswer(nfd)).toBe('dê');
    expect(normalizeAnswer('gün')).toBe('gün');
  });

  it('kenar noktalamasını ve fazla boşluğu atar', () => {
    expect(normalizeAnswer('  Rojbaş!  ')).toBe('rojbaş');
    expect(normalizeAnswer('«Günaydın»')).toBe('günaydın');
    expect(normalizeAnswer('هذه   خريطة.')).toBe('هذه خريطة');
    expect(normalizeAnswer('ما هذا؟')).toBe('ما هذا');
  });

  it('Arapça harekeleri ve tatwili isteğe göre yok sayar', () => {
    expect(normalizeAnswer('خَرِيطَة')).toBe('خريطة');
    expect(normalizeAnswer('خـريطة')).toBe('خريطة');
    expect(normalizeAnswer('خَرِيطَة', { ignoreHarakat: false })).toBe('خَرِيطَة');
  });

  it('görünmez yön işaretlerini temizler ama Arap-Hint rakamlarını korur', () => {
    expect(normalizeAnswer('‏نان‎')).toBe('نان');
    expect(normalizeAnswer('٣٤')).toBe('٣٤');
  });
});

describe('checkTypedAnswer', () => {
  const kmr = { answers: ['pirtûk'], nearMisses: [{ answer: 'pırtûk', why: { tr: 'ı yok' } }], lang: 'kmr' };

  it('doğru cevabı kabul eder', () => {
    expect(checkTypedAnswer('Pirtûk', kmr).status).toBe('correct');
  });

  it('şapka unutulursa "işaret" yakın hatası verir, sessizce kabul etmez', () => {
    const v = checkTypedAnswer('pirtuk', kmr);
    expect(v.status).toBe('near_miss');
    expect(v.status === 'near_miss' && v.reason).toBe('marks');
  });

  it('bilinen hatayı gerekçesiyle döndürür', () => {
    const v = checkTypedAnswer('pırtûk', kmr);
    expect(v).toMatchObject({ status: 'near_miss', reason: 'known', why: { tr: 'ı yok' } });
  });

  it('alternatif doğru cevapları kabul edip kanonik biçimi bildirir', () => {
    const v = checkTypedAnswer('roj baş', { answers: ['Rojbaş!', 'Roj baş'], lang: 'kmr' });
    expect(v).toMatchObject({ status: 'correct', alternative: true, canonical: 'Rojbaş!' });
  });

  it('Soranîde Arapça klavyeden gelen ك/ي harflerini not düşerek kabul eder', () => {
    const v = checkTypedAnswer('كي', { answers: ['کی'], lang: 'ckb' });
    expect(v).toMatchObject({ status: 'correct', note: 'keyboard_variant' });
  });

  it('Arapçada ك/ي dönüştürülmez (Arapçada doğru harfler onlardır)', () => {
    expect(checkTypedAnswer('کتاب', { answers: ['كتاب'], lang: 'ar' }).status).not.toBe('correct');
  });

  it('Soranî ڕ yerine ر yazılırsa yakın hata sayılır', () => {
    expect(checkTypedAnswer('دار', { answers: ['ڕۆژ'], lang: 'ckb' })).toMatchObject({ status: 'wrong' });
    expect(checkTypedAnswer('روژ', { answers: ['ڕۆژ'], lang: 'ckb' })).toMatchObject({ status: 'near_miss', reason: 'marks' });
    expect(checkTypedAnswer('رۆژ', { answers: ['ڕۆژ'], lang: 'ckb' })).toMatchObject({ status: 'near_miss', reason: 'marks' });
  });

  it('boş ya da alakasız cevap yanlıştır', () => {
    expect(checkTypedAnswer('  ', kmr).status).toBe('wrong');
    expect(checkTypedAnswer('kitap', kmr).status).toBe('wrong');
  });
});

describe('foldMarks', () => {
  it('işaretli harfleri katlar', () => {
    expect(foldMarks('êîûüöışç')).toBe('eiuuoisc');
  });
});

describe('positionalForms', () => {
  it('çift yönlü bağlanan harf için dört farklı biçim üretir', () => {
    const f = positionalForms('ب', true);
    expect(new Set(Object.values(f)).size).toBe(4);
    expect(f.initial).toBe('بـ');
    expect(f.final).toBe('ـب');
  });
  it('sola bağlanmayan harfte baş biçim = tek biçim, orta = son', () => {
    const f = positionalForms('د', false);
    expect(f.initial).toBe(f.isolated);
    expect(f.medial).toBe(f.final);
  });
});

describe('yön', () => {
  it('dil koduna göre yön', () => {
    expect(directionOf('ckb')).toBe('rtl');
    expect(directionOf('fa')).toBe('rtl');
    expect(directionOf('ar')).toBe('rtl');
    expect(directionOf('kmr')).toBe('ltr');
    expect(directionOf('ckb-Latn')).toBe('ltr');
    expect(directionOf('und')).toBe('auto');
  });
  it('metindeki ilk güçlü karaktere göre yön', () => {
    expect(detectDirection('123 نان')).toBe('rtl');
    expect(detectDirection('roj نان')).toBe('ltr');
    expect(detectDirection('123')).toBe('auto');
  });
});

describe('splitWords', () => {
  it('Kurmancî ve Soranî kelimelerini noktalamadan ayırır', () => {
    expect(splitWords('Rojbaş! Ev nan e.', 'kmr')).toEqual(['Rojbaş', 'Ev', 'nan', 'e']);
    expect(splitWords('نان، دار.', 'ckb')).toEqual(['نان', 'دار']);
  });

  it('Soranî cevap Latin harfle de yazılabilir (ř/rr, ł/ll gevşek)', () => {
    expect(checkTypedAnswer('baran', { answers: ['باران'], lang: 'ckb' })).toMatchObject({ status: 'correct' });
    expect(checkTypedAnswer('Emrro', { answers: ['ئەمڕۆ'], lang: 'ckb' })).toMatchObject({ status: 'correct' });
    expect(checkTypedAnswer('emro', { answers: ['ئەمڕۆ'], lang: 'ckb' })).toMatchObject({ status: 'correct' });
    expect(checkTypedAnswer('sur', { answers: ['سوور'], lang: 'ckb' })).toMatchObject({ status: 'near_miss', reason: 'marks' });
    expect(checkTypedAnswer('nan', { answers: ['باران'], lang: 'ckb' })).toMatchObject({ status: 'wrong' });
  });
});
