/**
 * Uygulamayla birlikte gelen yerleşik içerik. Vite derleme sırasında tüm
 * JSON dosyalarını pakete gömer; böylece Service Worker önbelleğiyle birlikte
 * internet olmadan da kullanılabilir.
 */
import { addDocument, emptyBundle, type ContentBundle, type LoadIssue } from './bundle';

const modules = import.meta.glob('../../content/**/*.json', { eager: true, import: 'default' });

let cached: { bundle: ContentBundle; issues: LoadIssue[] } | undefined;

export function loadBuiltinContent() {
  if (cached) return cached;
  const bundle = emptyBundle();
  const issues: LoadIssue[] = [];
  // Lisans dosyası önce yüklensin (sıra yalnızca okunabilirlik için)
  const files = Object.keys(modules).sort((a, b) => Number(b.endsWith('licenses.json')) - Number(a.endsWith('licenses.json')));
  for (const file of files) issues.push(...addDocument(bundle, file, modules[file]));
  cached = { bundle, issues };
  return cached;
}
