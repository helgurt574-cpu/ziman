/**
 * Yerel veri tabanı (IndexedDB / Dexie). Kullanıcının bütün öğrenme verisi
 * yalnızca cihazda tutulur; dışa aktarma/geri yükleme ile taşınabilir.
 *
 * Şema değişikliklerinde `version(n)` artırılır ve gerekirse `upgrade`
 * yazılır — eski ilerleme verisi asla silinmez.
 */
import Dexie, { type EntityTable } from 'dexie';
import type { ContentPackage, Skill } from '../content/schema';
import type { SrsState } from '../lib/srs';

export interface LearnerProfile {
  id: string;
  name: string;
  nativeLang: string;
  uiLang: string;
  /** Ana dile ek olarak gösterilecek açıklama dili (örn. 'en'); yoksa yalnız ana dil. */
  extraExplanationLang?: string;
  createdAt: number;
}

export interface Enrollment {
  id: string; // `${profileId}:${courseId}`
  profileId: string;
  courseId: string;
  courseVersion: string;
  enrolledAt: number;
  lastLessonId?: string;
  lastActiveAt: number;
}

export interface LessonProgress {
  id: string; // `${profileId}:${lessonId}`
  profileId: string;
  courseId: string;
  lessonId: string;
  lessonVersion: number;
  status: 'in_progress' | 'completed';
  bestScore: number; // 0-1
  lastScore: number;
  passed: boolean;
  attempts: number;
  points: number;
  completedAt?: number;
  updatedAt: number;
  /**
   * "Tam öğrenemedim": öğrenci bu dersi yeniden görmek istedi. Kurstaki tamamlanmış ders sayısı bu
   * değere ulaşınca ders ana sayfada "Tekrar zamanı" olarak öne çıkar; ders yeniden geçilince silinir.
   */
  relearnAt?: number;
}

export interface AttemptRecord {
  id?: number;
  profileId: string;
  courseId: string;
  lessonId: string;
  exerciseId: string;
  skill: Skill;
  correct: boolean;
  firstTry: boolean;
  answer: string;
  at: number;
}

export interface ReviewCard extends SrsState {
  id: string; // `${profileId}:${courseId}:${kind}:${refId}`
  profileId: string;
  courseId: string;
  /** custom: kullanıcının CSV ile içe aktardığı serbest kart */
  kind: 'word' | 'letter' | 'custom';
  refId: string;
  front?: string;
  back?: string;
  /** Kendi içeriğim: cihazdaki ses dosyası (assets tablosunda) */
  audioAsset?: string;
  createdAt: number;
  scheduler: string;
}

export interface InstalledPackage {
  id: string;
  version: string;
  importedAt: number;
  data: ContentPackage;
}

/** İçe aktarılan paketlerle gelen ikili dosyalar (ses, görsel). */
export interface StoredAsset {
  id: string; // `${packageId}/${path}`
  packageId: string;
  blob: Blob;
}

export interface Setting {
  key: string;
  value: unknown;
}

export class ZimanDB extends Dexie {
  profiles!: EntityTable<LearnerProfile, 'id'>;
  enrollments!: EntityTable<Enrollment, 'id'>;
  lessonProgress!: EntityTable<LessonProgress, 'id'>;
  attempts!: EntityTable<AttemptRecord, 'id'>;
  reviewCards!: EntityTable<ReviewCard, 'id'>;
  packages!: EntityTable<InstalledPackage, 'id'>;
  assets!: EntityTable<StoredAsset, 'id'>;
  settings!: EntityTable<Setting, 'key'>;

  constructor(name = 'ziman') {
    super(name);
    this.version(1).stores({
      profiles: 'id, createdAt',
      enrollments: 'id, profileId, courseId, [profileId+courseId]',
      lessonProgress: 'id, profileId, [profileId+courseId], lessonId',
      attempts: '++id, profileId, [profileId+courseId], [profileId+skill], lessonId, at',
      reviewCards: 'id, profileId, [profileId+courseId], due',
      packages: 'id',
      assets: 'id, packageId',
      settings: 'key',
    });
  }
}

export let db = new ZimanDB();

/** Testler için ayrı veri tabanı adıyla yeniden başlatma. */
export function useDatabase(instance: ZimanDB) {
  db = instance;
}

export const USER_TABLES = ['profiles', 'enrollments', 'lessonProgress', 'attempts', 'reviewCards', 'settings'] as const;
export type UserTable = (typeof USER_TABLES)[number];
