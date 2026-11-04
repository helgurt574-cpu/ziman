import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { addDocument, emptyBundle, type LoadIssue } from '../src/content/bundle';
import { expandPracticeLessons } from '../src/content/practice';

export const CONTENT_DIR = join(import.meta.dirname, '..', 'content');

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith('.json') ? [p] : [];
  });
}

/** content/ klasörünü Node ortamında okuyup içerik demeti üretir. */
export function loadContentFromDisk(dir = CONTENT_DIR) {
  const bundle = emptyBundle();
  const issues: LoadIssue[] = [];
  for (const file of walk(dir)) {
    const rel = relative(dir, file);
    let raw: unknown;
    try {
      raw = JSON.parse(readFileSync(file, 'utf8'));
    } catch (e) {
      issues.push({ file: rel, message: `JSON okunamadı: ${(e as Error).message}` });
      continue;
    }
    issues.push(...addDocument(bundle, rel, raw));
  }
  // Otomatik pratik dersleri uygulamadaki gibi bellekte üretilir (doğrulama ve ses üretimi de görsün)
  for (const id of bundle.courses.keys()) expandPracticeLessons(bundle, id);
  return { bundle, issues };
}
