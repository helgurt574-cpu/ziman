import type { PartialMessages } from './tr';

/** رابط فارسی — ترجمهٔ اولیه؛ کلیدهای ناقص به انگلیسی نمایش داده می‌شوند. نیاز به بازبینی گویشور بومی دارد. */
const fa: PartialMessages = {
  common: { loading: 'در حال بارگذاری…', continue: 'ادامه', back: 'بازگشت', delete: 'حذف', more: 'جزئیات', less: 'پنهان کردن', chooseCourse: 'ابتدا یک دوره انتخاب کنید.' },
  areas: { home: 'خانه', lessons: 'درس‌ها', alphabet: 'الفبا و تلفظ', grammar: 'دستور زبان', words: 'واژه‌ها', listening: 'شنیدن', speaking: 'گفتار', reading: 'خواندن', writing: 'نوشتن', translation: 'ترجمه', library: 'کتابخانه', review: 'مرور', exams: 'آزمون‌ها', progress: 'پیشرفت من', settings: 'تنظیمات', partial: 'در حال توسعه' },
  onboarding: {
    tagline: 'یک زبان تازه را از صفر و به‌صورت نظام‌مند، از راه زبانی که می‌دانید، بیاموزید. بدون اینترنت هم کار می‌کند.',
    uiLanguage: 'زبان رابط', name: 'نام شما', defaultName: 'زبان‌آموز',
    nativeLanguage: 'چه زبانی می‌دانید؟ (توضیحات به این زبان خواهد بود)', targetLanguage: 'می‌خواهید از راه {{lang}} چه زبانی را یاد بگیرید؟',
  },
  home: { hello: 'سلام {{name}}!', learning: 'شما {{target}} را از راه {{source}} یاد می‌گیرید.', start: 'شروع درس نخست', continue: 'ادامه از همان‌جا' },
  courses: { alphabetCoverage: 'پوشش الفبا: {{taught}} از {{total}} حرف', alphabetMissing: 'حروفی که هنوز آموزش داده نشده‌اند', planned: 'محتوا در حال آماده‌سازی است', enroll: 'ثبت‌نام در این دوره', levelStatus: { available: 'آماده', partial: 'بخشی آماده', planned: 'بدون محتوا' } },
  lesson: { exit: 'خروج', start: 'شروع درس', finish: 'پایان درس', minutes_other: '{{count}} دقیقه' },
  exercise: { check: 'بررسی', correct: 'درست است!', incorrect: 'درست نیست', correctAnswer: 'پاسخ درست', yourAnswer: 'پاسخ شما', why: 'چرا؟', true: 'درست', false: 'نادرست', listen: 'گوش کنید', skip: 'رد کردن این تمرین' },
  results: { passed: 'درس را با موفقیت گذراندید!', backToMap: 'نقشهٔ یادگیری' },
  audio: { synthetic: 'صدای مصنوعی', unavailable: 'صدا موجود نیست' },
  review: { show: 'نمایش پاسخ', grades: { again: 'دوباره', hard: 'سخت', good: 'خوب', easy: 'آسان' } },
  alphabet: { positions: { isolated: 'جدا', initial: 'آغازین', medial: 'میانی', final: 'پایانی' } },
};

export default fa;
