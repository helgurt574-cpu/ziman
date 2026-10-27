import type { PartialMessages } from './tr';

/** ڕووکاری سۆرانی — وەرگێڕانی سەرەتایی؛ کلیلە نەبووەکان بە ئینگلیزی پیشان دەدرێن. پێویستی بە پێداچوونەوەی ئاخێوەری زگماک هەیە. */
const ckb: PartialMessages = {
  common: { loading: 'بارکردن…', continue: 'بەردەوام بە', back: 'گەڕانەوە', delete: 'سڕینەوە', chooseCourse: 'سەرەتا خولێک هەڵبژێرە.' },
  areas: { home: 'سەرەکی', lessons: 'وانەکان', alphabet: 'ئەلفوبێ و دەربڕین', grammar: 'ڕێزمان', words: 'وشەکان', listening: 'گوێگرتن', speaking: 'قسەکردن', reading: 'خوێندنەوە', writing: 'نووسین', translation: 'وەرگێڕان', library: 'کتێبخانە', review: 'پێداچوونەوە', exams: 'تاقیکردنەوەکان', progress: 'پێشکەوتنی من', settings: 'ڕێکخستنەکان' },
  onboarding: { uiLanguage: 'زمانی ڕووکار', name: 'ناوت', nativeLanguage: 'چ زمانێک دەزانیت؟ (ڕوونکردنەوەکان بەو زمانە دەبن)', targetLanguage: 'دەتەوێت لە ڕێگەی {{lang}}ەوە چ زمانێک فێر بیت؟' },
  home: { hello: 'سڵاو، {{name}}!' },
  lesson: { exit: 'دەرچوون', start: 'دەستپێکردنی وانە', finish: 'تەواوکردنی وانە' },
  exercise: { check: 'پشکنین', correct: 'ڕاستە!', incorrect: 'هەڵەیە', correctAnswer: 'وەڵامی ڕاست', yourAnswer: 'وەڵامی تۆ', why: 'بۆچی؟', true: 'ڕاست', false: 'هەڵە', listen: 'گوێ بگرە' },
  alphabet: { positions: { isolated: 'تەنیا', initial: 'سەرەتا', medial: 'ناوەڕاست', final: 'کۆتایی' } },
};

export default ckb;
