#!/usr/bin/env python3
"""Windows kurulum dosyasını (NSIS) hızlı üretir.

Tauri'nin ürettiği installer.nsi 95 bin ses dosyasını tek tek "File" satırıyla ekliyor; makensis her
satırda klasörü baştan taradığı için bu saatler sürüyor (karesel). Bu betik o satırları tek bir
"File /r" ile değiştirir ve paketi NTFS yerine Linux dosya sisteminde hazırlar (~4 dk).

Kullanım (önce: npx tauri build --target x86_64-pc-windows-gnu --bundles nsis; makensis adımı
yavaşsa durdurulabilir, installer.nsi o zamana kadar yazılmış olur):
    python3 -I packaging/windows/build_nsis.py
Çıktı: release/Ziman_<sürüm>_windows_x64-setup.exe
"""
import json, shutil, subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
VERSION = json.loads((ROOT / 'src-tauri' / 'tauri.conf.json').read_text())['version']
SRC = ROOT / 'src-tauri' / 'target' / 'x86_64-pc-windows-gnu' / 'release' / 'nsis' / 'x64'
W = Path.home() / '.cache' / 'ziman-win'

shutil.rmtree(W, ignore_errors=True)
shutil.copytree(SRC, W)
shutil.copytree(ROOT / 'dist', W / 'dist')
dist_prefix = str(ROOT / 'src-tauri') + '/../dist/'
lines = (W / 'installer.nsi').read_text(encoding='utf-8').replace(dist_prefix, str(W / 'dist') + '/').split('\n')
out, done = [], False
for l in lines:
    if l.lstrip().startswith('File /a "/oname=audio\\'):
        if not done:
            ind = l[:len(l) - len(l.lstrip())]
            out += [ind + 'SetOutPath "$INSTDIR\\audio"', ind + f'File /r "{W}/dist/audio/*.*"', ind + 'SetOutPath $INSTDIR']
            done = True
        continue
    out.append(l)
(W / 'installer.nsi').write_text('\n'.join(out), encoding='utf-8')
subprocess.run(['makensis', '-INPUTCHARSET', 'UTF8', '-OUTPUTCHARSET', 'UTF8', '-V1', 'installer.nsi'], cwd=W, check=True)
dst = ROOT / 'release' / f'Ziman_{VERSION}_windows_x64-setup.exe'
shutil.copy2(W / 'nsis-output.exe', dst)
print(dst, f'{dst.stat().st_size / 2**30:.2f} GiB')
