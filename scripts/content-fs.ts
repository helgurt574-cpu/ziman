import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { addDocument, emptyBundle, type LoadIssue } from '../src/content/bundle';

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
  return { bundle, issues };
}
