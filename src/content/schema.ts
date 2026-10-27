/**
 * İçerik formatının tek doğruluk kaynağı.
 *
 * Bütün ders içerikleri (yerleşik ya da sonradan içe aktarılan) bu şemalarla
 * doğrulanır; TypeScript tipleri de buradan türetilir. Biçim değişirse
 * CONTENT_FORMAT.md ve FORMAT_VERSION birlikte güncellenmelidir.
 */
import { z } from 'zod';

export const FORMAT_VERSION = 1;

/** BCP-47 benzeri dil kodu: tr, en, kmr, ckb, ar, ileride fa, de, zza ... */
export const LangCode = z.string().regex(/^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$/, 'Geçersiz dil kodu');
export type LangCode = z.infer<typeof LangCode>;

const Id = z.string().regex(/^[a-z0-9][a-z0-9._-]*$/, 'Kimlikler küçük harf, rakam, nokta, tire ve alt çizgiden oluşmalı');

/** Dile göre yerelleştirilmiş metin: { tr: "...", en: "..." } */
export const LText = z.record(LangCode, z.string().min(1));
export type LText = z.infer<typeof LText>;

/** Belirli bir dilde yazılmış metin (hedef dil örnekleri, seçenekler...) */
export const LangText = z.object({ text: z.string().min(1), lang: LangCode });
export type LangText = z.infer<typeof LangText>;

export const ReviewStatus = z.enum([
  'draft', // taslak; öğrencilere "taslak" olarak gösterilir
  'needs_native_review', // yazar tarafından hazırlandı, anadili konuşuru/uzman incelemesi bekliyor
  'native_reviewed', // en az bir anadili konuşuru inceledi
  'expert_verified', // dil uzmanı onayladı — yalnızca bu durum "doğrulanmış" sayılır
]);
export type ReviewStatus = z.infer<typeof ReviewStatus>;

export const Provenance = z.object({
  authors: z.array(z.string()).min(1),
  source: z.string().optional(),
  license: Id,
  reviewStatus: ReviewStatus,
  reviewers: z.array(z.string()).default([]),
  reviewNotes: z.string().optional(),
});
export type Provenance = z.infer<typeof Provenance>;

export const ContentLicense = z.object({
  id: Id,
  spdx: z.string(),
  name: z.string(),
  url: z.string(),
  attributionRequired: z.boolean(),
  shareAlike: z.boolean(),
});
export type ContentLicense = z.infer<typeof ContentLicense>;

// ---------------------------------------------------------------------------
// Dil, alfabe ve sesler
// ---------------------------------------------------------------------------

export const Phoneme = z.object({
  id: Id,
  ipa: z.string(),
  /** Açıklama dili → tanım. Çifte özgü karşılaştırmalar kurs içinde tutulur. */
  description: LText,
  articulation: LText.optional(),
});
export type Phoneme = z.infer<typeof Phoneme>;

export const AlphabetCharacter = z.object({
  id: Id,
  order: z.number().int().nonnegative(),
  glyph: z.string().min(1),
  upper: z.string().optional(),
  /** Harfin hedef dildeki adı */
  name: z.string(),
  /** Harf seslendirilirken okunacak metin (verilmezse `name`) */
  spoken: z.string().optional(),
  /** Latin harfleriyle okunuşu (Arap alfabeli diller için) */
  translit: z.string().optional(),
  ipa: z.string(),
  kind: z.enum(['vowel', 'consonant', 'semivowel', 'sign']),
  /** Arap yazısı: harf kendinden sonraki (soldaki) harfe bağlanıyor mu? */
  joinsNext: z.boolean().optional(),
  phonemes: z.array(Id).default([]),
});
export type AlphabetCharacter = z.infer<typeof AlphabetCharacter>;

export const Language = z.object({
  kind: z.literal('language'),
  formatVersion: z.literal(FORMAT_VERSION),
  code: LangCode,
  endonym: z.string(),
  names: LText,
  script: z.enum(['Latn', 'Arab']),
  direction: z.enum(['ltr', 'rtl']),
  /** Bu dil için kabul edilen TTS dil etiketleri (küçük harf, önek eşleşmesi). */
  ttsLangTags: z.array(z.string()).default([]),
  /** Büyük/küçük harf ayrımı yazı sisteminde var mı? */
  hasCase: z.boolean(),
  /** toLocaleLowerCase için kullanılacak yerel ayar (Türkçe İ/ı için önemli). */
  caseLocale: z.string().optional(),
  variety: z.string().optional(),
  alphabet: z.array(AlphabetCharacter).min(1),
  phonemes: z.array(Phoneme).default([]),
  provenance: Provenance,
});
export type Language = z.infer<typeof Language>;

// ---------------------------------------------------------------------------
// Sözcük bilgisi
// ---------------------------------------------------------------------------

export const PartOfSpeech = z.enum([
  'noun', 'verb', 'adjective', 'adverb', 'pronoun', 'preposition', 'postposition',
  'conjunction', 'interjection', 'numeral', 'particle', 'phrase', 'suffix',
]);

export const WordForm = z.object({
  form: z.string(),
  /** Örn. { number: 'plural' }, { case: 'oblique' }, { izafe: 'feminine' } */
  features: z.record(z.string(), z.string()),
  note: LText.optional(),
});
export type WordForm = z.infer<typeof WordForm>;

export const Sense = z.object({
  id: Id,
  /** Açıklama dili → olası karşılıklar (ilk eleman birincil karşılık) */
  glosses: z.record(LangCode, z.array(z.string().min(1)).min(1)),
  context: LText.optional(),
  register: z.enum(['neutral', 'formal', 'informal', 'colloquial']).default('neutral'),
});
export type Sense = z.infer<typeof Sense>;

export const Example = z.object({
  text: z.string(),
  translations: LText,
  /** Dış kaynak kimliği, örn. "tatoeba:12345" (CC BY 2.0 FR; atıf LICENSES.md) */
  source: z.string().optional(),
});

export const VocabularyEntry = z.object({
  id: Id,
  lemma: z.string().min(1),
  translit: z.string().optional(),
  ipa: z.string().optional(),
  pos: PartOfSpeech,
  gender: z.enum(['masculine', 'feminine', 'none']).optional(),
  forms: z.array(WordForm).default([]),
  senses: z.array(Sense).min(1),
  examples: z.array(Example).default([]),
  related: z.array(z.object({
    type: z.enum(['synonym', 'antonym', 'family', 'compound_part', 'see_also', 'false_friend']),
    entryId: Id.optional(),
    text: z.string().optional(),
    lang: LangCode.optional(),
    note: LText.optional(),
  })).default([]),
  /** Görsel: emoji ya da pakete gömülü görsel varlığının kimliği */
  image: z.string().optional(),
  audio: Id.optional(),
  tags: z.array(z.string()).default([]),
  /** Verilmezse sözlüğün genel kaynak bilgisi geçerlidir. */
  provenance: Provenance.optional(),
});
export type VocabularyEntry = z.infer<typeof VocabularyEntry>;

export const Lexicon = z.object({
  kind: z.literal('lexicon'),
  formatVersion: z.literal(FORMAT_VERSION),
  language: LangCode,
  provenance: Provenance,
  entries: z.array(VocabularyEntry),
});
export type Lexicon = z.infer<typeof Lexicon>;

// ---------------------------------------------------------------------------
// Cümleler ve dilbilgisi
// ---------------------------------------------------------------------------

export const SegmentRole = z.enum([
  'subject', 'verb', 'object', 'noun', 'adjective', 'izafe', 'suffix', 'root',
  'copula', 'question', 'negation', 'particle', 'preposition', 'time', 'place', 'other',
]);
export type SegmentRole = z.infer<typeof SegmentRole>;

export const Sentence = z.object({
  id: Id,
  lang: LangCode,
  /** Dilbilgisel renklendirme için parçalar; birleşimleri `text` ile aynı olmalı. */
  segments: z.array(z.object({ text: z.string(), role: SegmentRole.optional() })).min(1),
  translations: LText,
  literal: LText.optional(),
  note: LText.optional(),
});
export type Sentence = z.infer<typeof Sentence>;

export const GrammarTopic = z.object({
  id: Id,
  title: LText,
  explanation: LText,
  rule: LText,
  examples: z.array(Sentence).min(1),
  comparison: LText.optional(),
  commonMistakes: z.array(z.object({ wrong: z.string(), right: z.string(), why: LText })).default([]),
  exceptions: z.array(LText).default([]),
  table: z.object({
    caption: LText,
    headers: z.array(LText),
    rows: z.array(z.array(z.string())),
  }).optional(),
});
export type GrammarTopic = z.infer<typeof GrammarTopic>;

// ---------------------------------------------------------------------------
// Alıştırmalar
// ---------------------------------------------------------------------------

export const Skill = z.enum([
  'letter_recognition', 'pronunciation', 'vocabulary', 'grammar', 'reading',
  'listening', 'writing', 'speaking', 'translation', 'retention',
]);
export type Skill = z.infer<typeof Skill>;

const ExerciseBase = z.object({
  id: Id,
  skill: Skill,
  prompt: LText,
  /** Ekranda soru ile birlikte gösterilen hedef dil uyaranı */
  stimulus: LangText.optional(),
  /** Doğru cevaptan sonra her durumda gösterilecek genel açıklama */
  explanation: LText,
});

export const ChoiceOption = z.object({
  id: Id,
  text: z.string().min(1),
  lang: LangCode,
  /** Bu seçenek neden yanlış (ya da doğru)? Yanlış seçenekte zorunlu. */
  why: LText.optional(),
});
export type ChoiceOption = z.infer<typeof ChoiceOption>;

export const MultipleChoiceExercise = ExerciseBase.extend({
  type: z.literal('multiple_choice'),
  options: z.array(ChoiceOption).min(2),
  correct: Id,
});

export const ListenChooseExercise = ExerciseBase.extend({
  type: z.literal('listen_choose'),
  audio: LangText,
  options: z.array(ChoiceOption).min(2),
  correct: Id,
});

export const TrueFalseExercise = ExerciseBase.extend({
  type: z.literal('true_false'),
  statement: LText,
  answer: z.boolean(),
});

export const BuildExercise = ExerciseBase.extend({
  type: z.literal('build'),
  /** letters: harf sıralama, syllables: hece birleştirme, words: kelime sıralama */
  unit: z.enum(['letters', 'syllables', 'words']),
  lang: LangCode,
  tiles: z.array(z.string().min(1)).min(2),
  answers: z.array(z.array(z.string())).min(1),
});

export const TypeAnswerExercise = ExerciseBase.extend({
  type: z.literal('type_answer'),
  /** Dikte için seslendirilecek metin (ses yoksa alıştırma atlanır, puana sayılmaz). */
  audio: LangText.optional(),
  mode: z.enum(['translate_to_target', 'translate_to_source', 'dictation', 'fill_blank', 'transcribe']),
  /** Beklenen cevabın dili */
  lang: LangCode,
  /** İlk eleman kanonik cevaptır; diğerleri kabul edilen alternatiflerdir. */
  answers: z.array(z.string().min(1)).min(1),
  /** Bilinen tipik hatalar ve gerekçeleri */
  nearMisses: z.array(z.object({ answer: z.string(), why: LText })).default([]),
  /** Bu alıştırmada ünlü/harekeler gibi işaretler göz ardı edilsin mi? */
  ignoreHarakat: z.boolean().default(true),
  /** Ekranda gösterilecek hızlı harf tuşları (klavyede olmayan harfler) */
  keyboard: z.array(z.string()).default([]),
});

export const MatchPairsExercise = ExerciseBase.extend({
  type: z.literal('match_pairs'),
  pairs: z.array(z.object({ left: LangText, right: LangText })).min(2),
});

export const Exercise = z.discriminatedUnion('type', [
  MultipleChoiceExercise,
  ListenChooseExercise,
  TrueFalseExercise,
  BuildExercise,
  TypeAnswerExercise,
  MatchPairsExercise,
]);
export type Exercise = z.infer<typeof Exercise>;
export type ExerciseType = Exercise['type'];

// ---------------------------------------------------------------------------
// Ders ve bölümler
// ---------------------------------------------------------------------------

/** Standart ders şablonunun 16 bölümü (bkz. CURRICULUM.md) */
export const TemplateSlot = z.enum([
  'objective', 'review', 'explanation', 'interactive', 'audio', 'vocabulary',
  'grammar', 'sentences', 'listening', 'reading_writing', 'speaking',
  'translate_to_target', 'translate_to_source', 'assessment', 'feedback', 'summary',
]);
export type TemplateSlot = z.infer<typeof TemplateSlot>;

const SectionBase = z.object({ id: Id, slot: TemplateSlot, title: LText });

export const Section = z.discriminatedUnion('type', [
  SectionBase.extend({ type: z.literal('review'), points: z.array(LText).min(1) }),
  SectionBase.extend({
    type: z.literal('explanation'),
    /** Paragraflar. Ek açıklama dilleri de aynı yapıda tutulur. */
    paragraphs: z.array(LText).min(1),
    callout: LText.optional(),
  }),
  SectionBase.extend({
    type: z.literal('letters'),
    letters: z.array(z.object({
      letterId: Id,
      /** Öğrencinin ana diliyle karşılaştırma */
      relation: z.enum(['same', 'similar', 'different', 'new']),
      note: LText,
      words: z.array(Id).default([]),
    })).min(1),
  }),
  SectionBase.extend({
    type: z.literal('word_anatomy'),
    intro: LText,
    words: z.array(z.object({ entryId: Id, letters: z.array(Id).min(1), note: LText.optional() })).min(1),
  }),
  SectionBase.extend({
    type: z.literal('vocabulary'),
    words: z.array(z.object({ entryId: Id, note: LText.optional() })).min(1),
  }),
  SectionBase.extend({ type: z.literal('grammar'), topicId: Id }),
  SectionBase.extend({ type: z.literal('sentences'), sentences: z.array(Sentence).min(1) }),
  SectionBase.extend({
    type: z.literal('speaking'),
    intro: LText,
    prompts: z.array(z.object({ text: z.string(), lang: LangCode, translation: LText })).min(1),
  }),
  SectionBase.extend({
    type: z.literal('exercises'),
    /** assessment: dersin geçme puanına sayılır */
    assessment: z.boolean().default(false),
    exercises: z.array(Exercise).min(1),
  }),
  SectionBase.extend({ type: z.literal('summary'), points: z.array(LText).min(1) }),
]);
export type Section = z.infer<typeof Section>;
export type SectionType = Section['type'];

export const CEFR = z.enum(['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
export type CEFR = z.infer<typeof CEFR>;

export const Lesson = z.object({
  kind: z.literal('lesson'),
  formatVersion: z.literal(FORMAT_VERSION),
  id: Id,
  courseId: Id,
  version: z.number().int().positive(),
  level: CEFR,
  title: LText,
  objective: LText,
  outcomes: z.array(LText).min(1),
  estimatedMinutes: z.number().int().positive(),
  difficulty: z.number().int().min(1).max(5),
  prerequisites: z.array(Id).default([]),
  targetLetters: z.array(Id).default([]),
  targetWords: z.array(Id).default([]),
  grammarTopics: z.array(Id).default([]),
  /** Geçme eşiği (0-1). Değerlendirme bölümündeki ilk denemeler üzerinden hesaplanır. */
  passThreshold: z.number().min(0).max(1).default(0.7),
  sections: z.array(Section).min(1),
  provenance: Provenance,
});
export type Lesson = z.infer<typeof Lesson>;

export const LessonRef = z.object({
  id: Id,
  /** available: içerik var; planned: müfredatta var ama henüz yazılmadı */
  status: z.enum(['available', 'planned']),
  /** planned dersler için başlık (ders dosyası olmadığından) */
  title: LText.optional(),
});

export const Course = z.object({
  kind: z.literal('course'),
  formatVersion: z.literal(FORMAT_VERSION),
  id: Id,
  version: z.string().regex(/^\d+\.\d+\.\d+$/),
  source: LangCode,
  target: LangCode,
  title: LText,
  description: LText,
  /** Açıklamaların yazıldığı diller; ilk eleman birincil (öğrencinin ana dili) */
  explanationLanguages: z.array(LangCode).min(1),
  levels: z.array(z.object({
    code: CEFR,
    status: z.enum(['available', 'partial', 'planned']),
    units: z.array(z.object({
      id: Id,
      title: LText,
      description: LText,
      icon: z.string().optional(),
      lessons: z.array(LessonRef),
    })),
  })),
  grammarTopics: z.array(GrammarTopic).default([]),
  provenance: Provenance,
});
export type Course = z.infer<typeof Course>;

// ---------------------------------------------------------------------------
// Ses varlıkları
// ---------------------------------------------------------------------------

export const AudioAsset = z.object({
  id: Id,
  /** Seslendirilen metin; arama normalleştirilmiş metinle yapılır */
  text: z.string().min(1),
  /** Pakete göre göreli dosya yolu (örn. kmr/roj.mp3) */
  file: z.string().regex(/^[a-z0-9][a-z0-9/._-]*\.(mp3|ogg|opus|wav|m4a)$/),
  /** recorded: anadili konuşuru kaydı; synthetic: yapay ses (TTS/eSpeak) */
  origin: z.enum(['recorded', 'synthetic']),
  voice: z.string().optional(),
  speaker: z.string().optional(),
});
export type AudioAsset = z.infer<typeof AudioAsset>;

export const AudioManifest = z.object({
  kind: z.literal('audio'),
  formatVersion: z.literal(FORMAT_VERSION),
  language: LangCode,
  assets: z.array(AudioAsset),
  provenance: Provenance,
});
export type AudioManifest = z.infer<typeof AudioManifest>;

/** Taşınabilir içerik paketi: USB ile aktarılabilen tek dosya (JSON ya da ZIP içinde). */
export const ContentPackage = z.object({
  kind: z.literal('package'),
  formatVersion: z.literal(FORMAT_VERSION),
  id: Id,
  version: z.string().regex(/^\d+\.\d+\.\d+$/),
  title: LText,
  createdAt: z.string(),
  licenses: z.array(ContentLicense),
  languages: z.array(Language),
  lexicons: z.array(Lexicon),
  courses: z.array(Course),
  lessons: z.array(Lesson),
  audio: z.array(AudioManifest).default([]),
});
export type ContentPackage = z.infer<typeof ContentPackage>;
