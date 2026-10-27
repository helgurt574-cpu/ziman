/**
 * İlerleme verisinin dışa aktarımı ve geri yüklenmesi. Dosya açık, belgelenmiş
 * bir JSON biçimidir (bkz. CONTENT_FORMAT.md → "Yedek dosyası").
 */
import { z } from 'zod';
import { db, USER_TABLES } from './db';

export const BACKUP_FORMAT = 'ziman-backup';
export const BACKUP_VERSION = 1;

const BackupFile = z.object({
  format: z.literal(BACKUP_FORMAT),
  version: z.number().int().max(BACKUP_VERSION),
  exportedAt: z.string(),
  tables: z.object({
    profiles: z.array(z.record(z.string(), z.unknown())),
    enrollments: z.array(z.record(z.string(), z.unknown())),
    lessonProgress: z.array(z.record(z.string(), z.unknown())),
    attempts: z.array(z.record(z.string(), z.unknown())),
    reviewCards: z.array(z.record(z.string(), z.unknown())),
    settings: z.array(z.record(z.string(), z.unknown())),
  }),
});
export type BackupFile = z.infer<typeof BackupFile>;

export async function exportBackup(): Promise<BackupFile> {
  const tables = {} as BackupFile['tables'];
  for (const t of USER_TABLES) tables[t] = (await db.table(t).toArray()) as Record<string, unknown>[];
  return { format: BACKUP_FORMAT, version: BACKUP_VERSION, exportedAt: new Date().toISOString(), tables };
}

export function parseBackup(json: unknown): BackupFile {
  const r = BackupFile.safeParse(json);
  if (!r.success) throw new Error('Geçersiz yedek dosyası: ' + r.error.issues.slice(0, 3).map((i) => i.path.join('.') + ' ' + i.message).join('; '));
  return r.data;
}

/** mode 'replace': mevcut kullanıcı verisini silip yedekle değiştirir; 'merge': üzerine yazar/ekler. */
export async function restoreBackup(file: BackupFile, mode: 'replace' | 'merge' = 'replace') {
  await db.transaction('rw', USER_TABLES.map((t) => db.table(t)), async () => {
    for (const t of USER_TABLES) {
      const table = db.table(t);
      if (mode === 'replace') await table.clear();
      const rows = file.tables[t];
      if (t === 'attempts' && mode === 'merge') {
        // Otomatik artan kimlik çakışmasın diye birleştirmede yeni kimlik verilir
        await table.bulkAdd(rows.map(({ id: _id, ...rest }) => rest));
      } else {
        await table.bulkPut(rows);
      }
    }
  });
}
