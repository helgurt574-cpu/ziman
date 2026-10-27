/**
 * İçerik paketlerinin içe aktarılması. Paketler internetsiz dağıtım için
 * tasarlanmıştır: tek bir `.ziman.json` dosyası ya da `package.json` + ses
 * dosyaları içeren bir `.zip`. USB bellekle başka cihaza taşınabilir.
 */
import { unzipSync, strFromU8 } from 'fflate';
import { ContentPackage } from './schema';
import { emptyBundle, mergePackage, type ContentBundle } from './bundle';
import { validateBundle, type ValidationIssue } from './validate';
import { addLoadedBuiltinLessons, loadAllBuiltinLessons, loadBuiltinContent } from './builtin';
import { db } from '../db/db';

export interface ImportReport {
  ok: boolean;
  packageId?: string;
  version?: string;
  courses: string[];
  issues: ValidationIssue[];
  assetCount: number;
}

const AUDIO_TYPES: Record<string, string> = { mp3: 'audio/mpeg', ogg: 'audio/ogg', opus: 'audio/ogg', wav: 'audio/wav', m4a: 'audio/mp4' };

export function readPackageBytes(bytes: Uint8Array): { pkg: unknown; assets: Map<string, Uint8Array> } {
  const isZip = bytes[0] === 0x50 && bytes[1] === 0x4b;
  if (!isZip) return { pkg: JSON.parse(new TextDecoder().decode(bytes)), assets: new Map() };
  const files = unzipSync(bytes);
  const manifestName = Object.keys(files).find((n) => n === 'package.json' || n.endsWith('/package.json'));
  if (!manifestName) throw new Error('ZIP içinde package.json bulunamadı');
  const prefix = manifestName.slice(0, -'package.json'.length);
  const assets = new Map<string, Uint8Array>();
  for (const [name, data] of Object.entries(files)) {
    if (name === manifestName || name.endsWith('/')) continue;
    assets.set(name.slice(prefix.length).replace(/^audio\//, ''), data);
  }
  return { pkg: JSON.parse(strFromU8(files[manifestName])), assets };
}

/** Paketi yerleşik içerikle birlikte doğrular; hata varsa kurulmaz. */
export function checkPackage(raw: unknown, base: ContentBundle = loadBuiltinContent().bundle) {
  // Not: çağıran, doğrulama için bütün yerleşik dersleri önceden yüklemeli (bkz. importPackage).
  const parsed = ContentPackage.safeParse(raw);
  if (!parsed.success) {
    return {
      pkg: undefined,
      issues: parsed.error.issues.slice(0, 20).map((i) => ({ severity: 'error' as const, where: i.path.join('.'), message: i.message })),
    };
  }
  const merged = cloneBundle(base);
  mergePackage(merged, parsed.data);
  const issues = validateBundle(merged);
  return { pkg: parsed.data, issues };
}

export async function importPackage(bytes: Uint8Array): Promise<ImportReport> {
  const { pkg: raw, assets } = readPackageBytes(bytes);
  const { pkg, issues } = checkPackage(raw, (await loadAllBuiltinLessons()).bundle);
  const errors = issues.filter((i) => i.severity === 'error');
  if (!pkg || errors.length) return { ok: false, courses: [], issues, assetCount: 0 };
  const referenced = new Set(pkg.audio.flatMap((m) => m.assets.map((a) => a.file)));
  await db.transaction('rw', [db.packages, db.assets], async () => {
    await db.assets.where('packageId').equals(pkg.id).delete();
    await db.packages.put({ id: pkg.id, version: pkg.version, importedAt: Date.now(), data: pkg });
    for (const [path, data] of assets) {
      if (!referenced.has(path)) continue;
      const ext = path.split('.').pop() ?? '';
      const copy = new Uint8Array(data); // ayrı ArrayBuffer'a kopyala
      await db.assets.put({ id: `${pkg.id}/${path}`, packageId: pkg.id, blob: new Blob([copy.buffer as ArrayBuffer], { type: AUDIO_TYPES[ext] ?? 'application/octet-stream' }) });
    }
  });
  return { ok: true, packageId: pkg.id, version: pkg.version, courses: pkg.courses.map((c) => c.id), issues, assetCount: referenced.size };
}

export async function removePackage(id: string) {
  await db.transaction('rw', [db.packages, db.assets], async () => {
    await db.packages.delete(id);
    await db.assets.where('packageId').equals(id).delete();
  });
}

/** Yerleşik içerik + kurulu paketler. Kurulu paket aynı kimlikli içeriği günceller. */
export async function loadAllContent(): Promise<ContentBundle> {
  const bundle = cloneBundle(loadBuiltinContent().bundle);
  const pkgs = await db.packages.toArray();
  for (const p of pkgs) mergePackage(bundle, p.data);
  // Beklerken yüklenen yerleşik dersler de girsin (paketteki aynı kimlikli ders önceliklidir)
  return addLoadedBuiltinLessons(bundle);
}

export function cloneBundle(b: ContentBundle): ContentBundle {
  const out = emptyBundle();
  b.licenses.forEach((v, k) => out.licenses.set(k, v));
  b.languages.forEach((v, k) => out.languages.set(k, v));
  b.lexicons.forEach((v, k) => out.lexicons.set(k, new Map(v)));
  b.courses.forEach((v, k) => out.courses.set(k, v));
  b.lessons.forEach((v, k) => out.lessons.set(k, v));
  b.audio.forEach((v, k) => out.audio.set(k, new Map(v)));
  b.origins.forEach((v, k) => out.origins.set(k, v));
  return out;
}
