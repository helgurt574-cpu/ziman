# İçerik biçimi (format sürümü 1)

Bütün içerik `content/` altındaki JSON dosyalarıdır. Biçimin tek doğruluk kaynağı `src/content/schema.ts` içindeki zod şemalarıdır; bu belge onun okunabilir özetidir. Her değişiklikten sonra:

```bash
npm run validate:content
```

## Klasör düzeni

```
content/
  licenses.json                      İçerik lisansları
  languages/<kod>.json               Dil: alfabe, ses birimleri, yazı sistemi
  lexicon/<kod>.json                 O dilin sözlüğü (bütün kurslar paylaşır)
  audio/<kod>.json                   Ses listesi (dosyalar public/audio/ altında)
  courses/<kaynak>-<hedef>/
    course.json                      Kurs, seviyeler, üniteler, dilbilgisi konuları
    lessons/*.json                   Dersler
```

Kimlikler küçük harf, rakam, `.`, `-`, `_` içerir. Dil kodları BCP-47 biçimindedir (`tr`, `kmr`, `ckb`, `ckb-Latn`). Kelime kimlikleri `<dil>.<kelime>` (örn. `kmr.roj`), harf kimlikleri `<dil>-<ad>` (örn. `kmr-ee` = ê) biçimindedir.

## Ortak yapılar

**LText** — dile göre metin; kursun açıklama dili (`source`) zorunludur, diğerleri isteğe bağlıdır:

```json
{ "tr": "Bu ekmektir.", "en": "This is bread." }
```

**LangText** — belirli bir dildeki metin: `{ "text": "roj", "lang": "kmr" }`. Emoji uyaranlar için `"lang": "und"`.

**Provenance** — her dil, sözlük, kurs, ders ve ses listesinde zorunlu:

```json
{
  "authors": ["Ad Soyad"],
  "source": "isteğe bağlı kaynak",
  "license": "cc-by-sa-4.0",
  "reviewStatus": "draft | needs_native_review | native_reviewed | expert_verified",
  "reviewers": ["İnceleyen"],
  "reviewNotes": "Neyin doğrulanması gerektiği"
}
```

Yalnızca `expert_verified` "doğrulanmış" sayılır. İncelenmemiş metni bu durumla işaretlemeyin.

## Dil (`kind: "language"`)

| Alan | Açıklama |
|---|---|
| `code`, `endonym`, `names` | Kod, kendi adı, diğer dillerdeki adları |
| `script` | `Latn` ya da `Arab` |
| `direction` | `ltr` / `rtl` |
| `hasCase`, `caseLocale` | Büyük/küçük harf var mı; küçültme için yerel ayar (Türkçe İ/ı için `tr`) |
| `ttsLangTags` | Kabul edilen TTS dil etiketleri. `*` ile biten önek eşleşir (`tr*`), diğerleri tam eşleşir. Başka dilin sesinin seçilmemesi için dar tutun |
| `alphabet[]` | `id, order, glyph, upper?, name, spoken?, translit?, ipa, kind (vowel/consonant/semivowel/sign), joinsNext?` — Arap yazısında `joinsNext` zorunludur |
| `phonemes[]` | `id, ipa, description (LText), articulation?` |

## Sözlük (`kind: "lexicon"`)

```json
{
  "id": "kmr.roj", "lemma": "roj", "ipa": "roːʒ", "pos": "noun", "gender": "feminine", "image": "☀️",
  "forms": [{ "form": "roja", "features": { "izafe": "feminine" }, "note": { "tr": "..." } }],
  "senses": [
    { "id": "kmr.roj.1", "glosses": { "tr": ["gün"], "en": ["day"] } },
    { "id": "kmr.roj.2", "glosses": { "tr": ["güneş"] }, "context": { "tr": "..." }, "register": "neutral" }
  ],
  "examples": [{ "text": "Roj germ e.", "translations": { "tr": "Güneş sıcak." } }],
  "related": [{ "type": "family", "entryId": "kmr.rojbas" }, { "type": "false_friend", "text": "dar", "lang": "tr", "note": { "tr": "..." } }],
  "tags": ["time"]
}
```

`pos`: noun, verb, adjective, adverb, pronoun, preposition, postposition, conjunction, interjection, numeral, particle, phrase, suffix.
`related.type`: synonym, antonym, family, compound_part, see_also, false_friend.

## Kurs (`kind: "course"`)

```json
{
  "id": "tr-kmr", "version": "0.1.0", "source": "tr", "target": "kmr",
  "explanationLanguages": ["tr", "en"],
  "levels": [
    { "code": "A0", "status": "partial", "units": [
      { "id": "tr-kmr.a0.u1", "title": {...}, "description": {...}, "icon": "🔤",
        "lessons": [
          { "id": "tr-kmr.a0.u1.l1", "status": "available" },
          { "id": "tr-kmr.a0.u1.l3", "status": "planned", "title": { "tr": "..." } }
        ] }
    ] },
    { "code": "A1", "status": "planned", "units": [] }
  ],
  "grammarTopics": [ ... ]
}
```

`explanationLanguages[0]` öğrencinin ana dili (`source`) olmalıdır. `planned` dersin dosyası olmaz ama başlığı olmalıdır.

**GrammarTopic:** `id, title, explanation, rule, examples[] (Sentence), comparison?, commonMistakes[] ({wrong, right, why}), exceptions[], table? ({caption, headers[], rows[][]})`.

**Sentence:** `id, lang, segments[] ({text, role?}), translations, literal?, note?`. Roller: subject, verb, object, noun, adjective, izafe, suffix, root, copula, question, negation, particle, preposition, time, place, other. Boşluklar ayrı parça olarak (rolsüz) yazılır.

## Ders (`kind: "lesson"`)

Üst bilgi: `id, courseId, version, level, title, objective, outcomes[], estimatedMinutes, difficulty (1-5), prerequisites[], targetLetters[], targetWords[], grammarTopics[], passThreshold (0-1), sections[]`.

Her bölüm `id, slot, title, type` taşır (`slot` için bkz. CURRICULUM.md). Bölüm türleri:

| `type` | Alanlar |
|---|---|
| `review`, `summary` | `points[]` (LText) |
| `explanation` | `paragraphs[]`, `callout?` |
| `letters` | `letters[]: { letterId, relation (same/similar/different/new), note, words[] }` |
| `word_anatomy` | `intro`, `words[]: { entryId, letters[] (harf kimlikleri), note? }` — harfler kelimeyi birebir oluşturmalı |
| `vocabulary` | `words[]: { entryId, note? }` |
| `grammar` | `topicId` |
| `sentences` | `sentences[]` |
| `speaking` | `intro`, `prompts[]: { text, lang, translation }` |
| `exercises` | `assessment` (bool), `exercises[]` |

### Alıştırmalar

Ortak alanlar: `id, type, skill, prompt (LText), stimulus? (LangText), explanation (LText)`.

| `type` | Ek alanlar |
|---|---|
| `multiple_choice` | `options[]: { id, text, lang, why? }`, `correct` — **doğru olmayan her seçenekte `why` zorunlu** |
| `listen_choose` | `audio (LangText)`, `options[]`, `correct` — ses yoksa atlanır |
| `true_false` | `statement (LText)`, `answer` |
| `build` | `unit (letters/syllables/words)`, `lang`, `tiles[]` (çeldirici parçalar olabilir), `answers[][]` |
| `type_answer` | `mode (translate_to_target/translate_to_source/dictation/fill_blank/transcribe)`, `lang`, `answers[]` (ilk = kanonik), `nearMisses[]: { answer, why }`, `ignoreHarakat` (varsayılan true), `keyboard[]` (ekran harf tuşları), `audio?` (dikte için zorunlu) |
| `match_pairs` | `pairs[]: { left (LangText), right (LangText) }` |

`skill`: letter_recognition, pronunciation, vocabulary, grammar, reading, listening, writing, speaking, translation, retention.

**Cevap karşılaştırma:** NFC, kenar noktalaması, fazla boşluk ve büyük/küçük harf (dilin yerel ayarıyla) yok sayılır; Arapça harekeler varsayılan olarak yok sayılır. Kurmancî ê/î/û, Türkçe ü/ö/ı/ğ ve Soranî ڕ/ڵ/ۆ/ێ gibi işaretler **asla sessizce kabul edilmez**; bunlar "işaret hatası" olarak gerekçesiyle gösterilir. Soranî ve Farsçada Arapça klavyeden gelen ك/ي kabul edilir ve bir not gösterilir.

## Ses listesi (`kind: "audio"`)

```json
{ "kind": "audio", "formatVersion": 1, "language": "kmr", "provenance": {...},
  "assets": [{ "id": "kmr.abc", "text": "roj", "file": "kmr/abc.mp3", "origin": "synthetic", "voice": "espeak-1.48:ku" }] }
```

Ses, seslendirilen **metne** göre bulunur (büyük/küçük harf ve kenar noktalaması önemsiz). `recorded` (anadili kaydı) her zaman `synthetic` sesin önüne geçer. Anadili kaydı eklemek için dosyayı `public/audio/<dil>/` altına koyup listeye `"origin": "recorded", "speaker": "..."` ile ekleyin.

## Taşınabilir paket (`kind: "package"`)

`npm run build:packs` ya da uygulama içinden üretilir. Alanlar: `id, version, title, createdAt, licenses[], languages[], lexicons[], courses[], lessons[], audio[]`. İki biçim:

- `<kurs>.ziman.json` — yalnız metin
- `<kurs>.ziman.zip` — kökte `package.json` + `audio/<dil>/<dosya>.mp3`

Kurulumdan önce paket, yerleşik içerikle birleştirilip aynı doğrulayıcıdan geçirilir; hata varsa kurulmaz.

## Yedek dosyası (`format: "ziman-backup"`)

Kullanıcı verisi, içerik değil: `{ format, version, exportedAt, tables: { profiles, enrollments, lessonProgress, attempts, reviewCards, settings } }`. Her tablo IndexedDB satırlarının düz JSON halidir.

## Yeni dil eklemek (örnek: Zazakî)

1. `content/languages/zza.json` — alfabe, yön, `ttsLangTags`, provenance.
2. İsteğe bağlı: `src/i18n/locales/zza.ts` ve `src/i18n/index.ts` listesine ekleme (arayüz dili olarak).
3. `npm run validate:content` → artık 7 dil, 42 yön görünür (hepsi "planlanıyor").
4. Kurs yazmak için `content/courses/tr-zza/` vb. oluşturun.
