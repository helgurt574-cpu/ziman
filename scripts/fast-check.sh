#!/usr/bin/env bash
# Hızlı denetim: içerik + tip + lint + bot dışı birim testleri + yalnız deseni tutan derslerin bot testleri.
# Kullanım: scripts/fast-check.sh 'a2.u5|a2.u6'   (desen, ders kimliklerinde aranır)
# Tam denetim (npm run check + playwright) birkaç ünitede bir çalıştırılmalı.
set -e
PATTERN="${1:?ders deseni gerekli, ör. a2.u5}"
npm run -s validate:content
npm run -s typecheck
npm run -s lint
npx vitest run --exclude src/test/app.test.tsx ${FAST_WORKERS:+--maxWorkers=$FAST_WORKERS}
npx vitest run src/test/app.test.tsx ${FAST_WORKERS:+--maxWorkers=$FAST_WORKERS} -t "ders akışı|ekranlar|$PATTERN"
