import type { PartialMessages } from './tr';

/** واجهة عربية — ترجمة أولية؛ المفاتيح الناقصة تظهر بالإنجليزية. تحتاج إلى مراجعة متحدث أصلي. */
const ar: PartialMessages = {
  common: { loading: 'جارٍ التحميل…', continue: 'متابعة', back: 'رجوع', delete: 'حذف', more: 'تفاصيل', less: 'إخفاء', skip: 'انتقل إلى المحتوى', mainNav: 'التنقل الرئيسي', chooseCourse: 'اختر دورة أولًا.' },
  areas: { home: 'الرئيسية', lessons: 'الدروس', alphabet: 'الحروف والنطق', grammar: 'القواعد', words: 'الكلمات', listening: 'الاستماع', speaking: 'المحادثة', reading: 'القراءة', writing: 'الكتابة', translation: 'الترجمة', library: 'المكتبة', review: 'المراجعة', exams: 'الاختبارات', progress: 'تقدّمي', settings: 'الإعدادات', partial: 'قيد التطوير' },
  onboarding: {
    tagline: 'تعلّم لغة جديدة من الصفر وبشكل منهجي عبر لغة تعرفها. يعمل دون اتصال بالإنترنت.',
    uiLanguage: 'لغة الواجهة', name: 'اسمك', namePlaceholder: 'يمكنك استخدام اسم مستعار', defaultName: 'متعلّم',
    nativeLanguage: 'ما اللغة التي تعرفها؟ (ستكون الشروح بها)', nativeHint: 'لغتك الأم أو أقوى لغة لديك، وقد تختلف عن لغة الواجهة.',
    targetLanguage: 'ما اللغة التي تريد تعلّمها عبر {{lang}}؟',
    plannedNote: 'يمكن اختيار كل الاتجاهات. الدورات المعلَّمة بـ«المحتوى قيد الإعداد» لا تحتوي دروسًا بعد، لكن لوحة الحروف تعمل.',
  },
  home: { hello: 'مرحبًا يا {{name}}!', learning: 'أنت تتعلّم {{target}} عبر {{source}}.', continue: 'تابع من حيث توقفت', start: 'ابدأ الدرس الأول', lessonsDone: 'دروس مكتملة', dueCards: 'بطاقات مستحقة', dailyGoal: 'هدف اليوم', streak: 'أيام متتالية', areas: 'مجالات التعلّم' },
  courses: { alphabetCoverage: 'تغطية الأبجدية: {{taught}} من {{total}} حرفًا', alphabetMissing: 'حروف لم تُدرَّس بعد',
    title: 'كل الدورات', all: 'الدورات', planned: 'المحتوى قيد الإعداد', lessonsReady_zero: 'لا دروس جاهزة', lessonsReady_one: 'درس واحد جاهز', lessonsReady_two: 'درسان جاهزان', lessonsReady_few: '{{count}} دروس جاهزة', lessonsReady_many: '{{count}} درسًا جاهزًا', lessonsReady_other: '{{count}} درس جاهز', enrolled: 'مسجَّل',
    enroll: 'سجّل في هذه الدورة', makeActive: 'اجعلها الدورة النشطة', pairTitle: '{{target}} عبر {{source}}',
    noContentYet: 'لم تُكتب دروس لهذا الاتجاه بعد. يمكنك التسجيل، وستظهر الدروس عند إضافة حزمة محتوى.',
    levelStatus: { available: 'جاهز', partial: 'جاهز جزئيًا', planned: 'لا يوجد محتوى' },
    lessonState: { completed: 'مكتمل', available: 'يمكنك البدء', locked: 'أكمل الدرس السابق', planned: 'قيد الإعداد' },
  },
  lesson: {
    exit: 'خروج', progress: 'الخطوة {{current}} من {{total}}', start: 'ابدأ الدرس', finish: 'أنهِ الدرس', retry: 'إعادة', outcomes: 'في نهاية هذا الدرس',
    level: 'المستوى', duration: 'المدة', difficulty: 'الصعوبة', contentStatus: 'حالة المحتوى', minutes_zero: '{{count}} دقيقة', minutes_one: 'دقيقة واحدة', minutes_two: 'دقيقتان', minutes_few: '{{count}} دقائق', minutes_many: '{{count}} دقيقة', minutes_other: '{{count}} دقيقة',
    unverified: 'لم يعتمد هذا الدرسَ متحدثٌ أصلي أو خبير لغوي بعد',
  },
  exercise: {
    check: 'تحقّق', correct: 'صحيح!', incorrect: 'ليس صحيحًا', correctAnswer: 'الإجابة الصحيحة', yourAnswer: 'إجابتك', why: 'لماذا؟',
    options: 'الخيارات', true: 'صواب', false: 'خطأ', listen: 'استمع', typeHere: 'اكتب هنا…', tapTiles: 'اضغط على القطع بالترتيب',
    skip: 'تخطَّ هذا التمرين', skipped: 'تم تخطي التمرين ولم يُحتسب في الدرجة.',
    needsAudio: 'يحتاج هذا التمرين إلى صوت، لكن لا يوجد على جهازك صوت موثوق دون اتصال لـ{{lang}}. لا نستخدم صوت لغة أخرى أبدًا.',
    marksHint: 'قريب جدًا! انتبه إلى العلامات: الحروف مثل ê/e وü/u وı/i أصوات مختلفة وقد تغيّر المعنى.',
  },
  results: { passed: 'نجحت في الدرس!', notPassed: 'حُفظ الدرس — لنتدرّب أكثر قليلًا', bySkill: 'حسب المهارة', backToMap: 'خريطة التعلّم', goReview: 'بطاقات المراجعة', retry: 'أعد الدرس' },
  audio: {
    synthetic: 'صوت اصطناعي', unavailable: 'لا يوجد صوت', slow: 'ببطء',
    noneForLanguage: 'لا يوجد على هذا الجهاز صوت موثوق لـ{{lang}}. يستمر الدرس نصيًّا، وتُتخطّى تمارين الصوت دون احتسابها.',
    syntheticForLanguage: 'أصوات {{lang}} حاليًا اصطناعية (eSpeak) وقد يكون النطق تقريبيًا.',
  },
  review: { show: 'أظهر الإجابة', grades: { again: 'مرة أخرى', hard: 'صعب', good: 'جيد', easy: 'سهل' } },
  alphabet: {
    title: 'أبجدية {{lang}}', name: 'الاسم', kind: 'النوع',
    kinds: { vowel: 'حرف علة', consonant: 'حرف ساكن', semivowel: 'شبه حرف علة', sign: 'علامة' },
    positions: { isolated: 'منفصل', initial: 'أول', medial: 'وسط', final: 'آخر' },
    relation: { same: 'كما في لغتك', similar: 'مشابه', different: 'يُقرأ بشكل مختلف', new: 'صوت جديد' },
  },
  skills: { letter_recognition: 'التعرّف على الحروف', pronunciation: 'النطق', vocabulary: 'المفردات', grammar: 'القواعد', reading: 'فهم المقروء', listening: 'فهم المسموع', writing: 'الكتابة', speaking: 'المحادثة', translation: 'الترجمة', retention: 'التذكّر طويل المدى' },
  settings: { profile: 'الملف الشخصي', uiLanguage: 'لغة الواجهة', theme: 'المظهر', fontSize: 'حجم الخط', none: 'لا شيء' },
};

export default ar;
