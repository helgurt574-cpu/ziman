#!/bin/bash
# İmzasız Play paketini (release/Ziman_<sürüm>_play-unsigned.aab) bir keystore.properties dosyasındaki
# anahtarla imzalar. Parolalar dosyadan ortam değişkenine okunur, ekrana yazılmaz.
# Kullanım: bash scripts/sign-aab.sh "/yol/keystore.properties"
set -euo pipefail
PROPS="${1:?keystore.properties yolu gerekli}"
DIR="$(cd "$(dirname "$PROPS")" && pwd)"
get() { grep -E "^$1=" "$PROPS" | head -1 | cut -d= -f2- | tr -d '\r'; }
STORE="$(get storeFile)"; [[ "$STORE" = /* ]] || STORE="$DIR/$STORE"
ALIAS="$(get keyAlias)"
export ZS_STOREPASS="$(get storePassword)" ZS_KEYPASS="$(get keyPassword)"
cd "$(dirname "$0")/.."
V=$(node -p "require('./package.json').version")
IN="release/Ziman_${V}_play-unsigned.aab"; OUT="release/Ziman_${V}_play.aab"
JDK=/usr/lib/jvm/java-21-openjdk-amd64/bin
"$JDK/jarsigner" -keystore "$STORE" -storepass:env ZS_STOREPASS -keypass:env ZS_KEYPASS \
  -sigalg SHA256withRSA -digestalg SHA-256 -signedjar "$OUT" "$IN" "$ALIAS"
"$JDK/jarsigner" -verify "$OUT" | tail -1
ls -la "$OUT"
