/**
 * Android paketindeki sesler: APK'nın dosya sayısı sınırı yüzünden sesler
 * audio-packs/<klasör>/<n>.bin paketlerinde birleşik durur (bkz. scripts/android-dist.mjs).
 * Bir ses istendiğinde klasörün index.json'u (bir kez) ve ilgili ~1 MB'lık paket okunur,
 * ses paketin içinden kesilir. Son okunan birkaç paket bellekte tutulur.
 */
type Entry = [shard: number, offset: number, length: number];

const MAX_SHARDS = 6;
const indexes = new Map<string, Promise<Record<string, Entry> | null>>();
const shards = new Map<string, Promise<Blob>>();

function loadIndex(base: string, dir: string) {
  let p = indexes.get(dir);
  if (!p) {
    p = fetch(`${base}audio-packs/${dir}/index.json`)
      .then((r) => (r.ok ? r.json() : null))
      .then((j: { files?: Record<string, Entry> } | null) => j?.files ?? null)
      .catch(() => null);
    indexes.set(dir, p);
    // başarısız okuma kalıcı olmasın
    void p.then((v) => { if (!v) indexes.delete(dir); });
  }
  return p;
}

function loadShard(base: string, dir: string, shard: number) {
  const key = `${dir}/${shard}`;
  let p = shards.get(key);
  if (p) {
    shards.delete(key);
    shards.set(key, p); // en son kullanılan sona
    return p;
  }
  p = fetch(`${base}audio-packs/${key}.bin`).then((r) => {
    if (!r.ok) throw new Error(`paket okunamadı: ${key}`);
    return r.blob();
  });
  shards.set(key, p);
  p.catch(() => shards.delete(key));
  while (shards.size > MAX_SHARDS) shards.delete(shards.keys().next().value!);
  return p;
}

/** "tr/abc.mp3" gibi bir ses dosyasını paketlerden okur; bulunamazsa undefined. */
export async function packedAudioBlob(file: string, base: string): Promise<Blob | undefined> {
  const slash = file.indexOf('/');
  if (slash < 0) return undefined;
  const dir = file.slice(0, slash);
  const name = file.slice(slash + 1);
  try {
    const entry = (await loadIndex(base, dir))?.[name];
    if (!entry) return undefined;
    const [shard, offset, length] = entry;
    const blob = await loadShard(base, dir, shard);
    return blob.slice(offset, offset + length, 'audio/mpeg');
  } catch {
    return undefined;
  }
}

/** Testler için önbellekleri temizler. */
export function resetPackedAudio() {
  indexes.clear();
  shards.clear();
}
