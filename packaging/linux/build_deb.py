#!/usr/bin/env python3
"""Linux .deb paketi (amd64 / arm64): kurulum hiçbir zaman internet istemez.

Tauri'nin kendi paketi WebKitGTK'yi *zorunlu* bağımlılık yapar; o kütüphane yoksa kurulum
internetten indirme ister. Bu paket ise onu yalnızca *önerir* ve iki program taşır:
  - ziman-native: Tauri penceresi (WebKitGTK kuruluysa kullanılır)
  - ziman-browser: Go başlatıcısı (packaging/macos/launcher) — WebKitGTK yoksa uygulamayı
    bu bilgisayara açık bir adresten sunar ve tarayıcıda (Chromium --app ya da varsayılan) açar.
/usr/bin/ziman hangisinin kullanılacağına kendisi karar verir.

  python3 packaging/linux/build_deb.py amd64 src-tauri/target/release/ziman
  python3 packaging/linux/build_deb.py arm64 src-tauri/target/aarch64-unknown-linux-gnu/release/ziman
Önce: npm run build && node scripts/desktop-dist.mjs (dist/ ve dist-desktop/).
Ortam: GO (varsayılan: go)
"""
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
CONF = json.loads((ROOT / 'src-tauri' / 'tauri.conf.json').read_text())
VERSION = CONF['version']
GO = os.environ.get('GO', 'go')
GOARCH = {'amd64': 'amd64', 'arm64': 'arm64'}

WRAPPER = """#!/bin/sh
# Ziman: WebKitGTK kuruluysa yerel pencere, değilse tarayıcıda açılır (internet gerekmez).
# Tarayıcı kipini zorlamak için: ZIMAN_BROWSER=1 ziman
if [ -z "$ZIMAN_BROWSER" ] && command -v ldd >/dev/null 2>&1 \\
   && ldd /usr/bin/ziman-native >/dev/null 2>&1 \\
   && ! ldd /usr/bin/ziman-native 2>/dev/null | grep -q "not found"; then
  exec /usr/bin/ziman-native "$@"
fi
ZIMAN_WEB=/usr/lib/Ziman/web exec /usr/lib/Ziman/ziman-browser "$@"
"""

DESKTOP = """[Desktop Entry]
Categories=Education;
Comment=Çevrimdışı çok dilli dil okulu
Exec=ziman
StartupWMClass=ziman
Icon=ziman
Name=Ziman
Terminal=false
Type=Application
"""


def run(cmd, **kw):
    print('+', ' '.join(map(str, cmd)))
    subprocess.run(cmd, check=True, **kw)


def main(arch: str, native: Path):
    if arch not in GOARCH:
        sys.exit('mimari: amd64 ya da arm64')
    dist, desk = ROOT / 'dist', ROOT / 'dist-desktop'
    for need in (native, dist / 'audio', desk / 'index.html'):
        if not need.exists():
            sys.exit(f'eksik: {need}')
    # NTFS'de izinler 777 görünür ve dpkg-deb reddeder: hazırlık klasörü Linux dosya sisteminde
    work = Path(os.environ.get('ZIMAN_DEB_WORK', str(Path.home() / '.cache' / 'ziman-deb'))) / f'build-{arch}'
    if work.exists():
        shutil.rmtree(work)
    lib = work / 'usr' / 'lib' / 'Ziman'
    (work / 'usr' / 'bin').mkdir(parents=True)
    lib.mkdir(parents=True)

    shutil.copy2(native, work / 'usr' / 'bin' / 'ziman-native')
    (work / 'usr' / 'bin' / 'ziman').write_text(WRAPPER)
    (work / 'usr' / 'bin' / 'ziman').chmod(0o755)

    env = {k: v for k, v in os.environ.items() if k != 'GOROOT'}
    env.update(CGO_ENABLED='0', GOOS='linux', GOARCH=GOARCH[arch], GOTOOLCHAIN='local')
    run([GO, 'build', '-trimpath', '-ldflags=-s -w', '-o', str(lib / 'ziman-browser'), '.'],
        cwd=ROOT / 'packaging' / 'macos' / 'launcher', env=env)

    # Sesler bir kez: yerel pencere /usr/lib/Ziman/audio'dan okur, tarayıcı kipi web/audio bağlantısından
    # Aynı diskteyse sabit bağlantı (hızlı), değilse kopya
    same = os.stat(dist).st_dev == os.stat(work).st_dev
    cp = os.link if same else shutil.copy2
    shutil.copytree(dist / 'audio', lib / 'audio', copy_function=cp)
    shutil.copytree(desk, lib / 'web', copy_function=cp)
    (lib / 'web' / 'audio').symlink_to('../audio')

    apps = work / 'usr' / 'share' / 'applications'
    apps.mkdir(parents=True)
    (apps / 'Ziman.desktop').write_text(DESKTOP)
    icons = ROOT / 'src-tauri' / 'icons'
    for size, name in ((32, '32x32.png'), (64, '64x64.png'), (128, '128x128.png'), (256, '128x128@2x.png'), (512, 'icon.png')):
        d = work / 'usr' / 'share' / 'icons' / 'hicolor' / f'{size}x{size}' / 'apps'
        d.mkdir(parents=True)
        shutil.copy2(icons / name, d / 'ziman.png')

    size_kb = sum(f.stat().st_size for f in work.rglob('*') if f.is_file() and not f.is_symlink()) // 1024
    (work / 'DEBIAN').mkdir()
    (work / 'DEBIAN' / 'control').write_text(f"""Package: ziman
Version: {VERSION}
Architecture: {arch}
Maintainer: Ziman <ziman@localhost>
Installed-Size: {size_kb}
Recommends: libwebkit2gtk-4.1-0, libgtk-3-0
Section: education
Priority: optional
Description: Ziman — çevrimdışı çok dilli dil okulu
 Türkçe, İngilizce, Kurmancî, Soranî, Arapça ve Farsça arasında 30 kurs.
 Kurulum ve kullanım için internet gerekmez. WebKitGTK kuruluysa kendi
 penceresinde, değilse bilgisayardaki tarayıcıda açılır.
""")
    out = ROOT / 'release' / f'Ziman_{VERSION}_linux_{arch}.deb'
    out.parent.mkdir(exist_ok=True)
    run(['dpkg-deb', '--root-owner-group', '-Zgzip', '-z3', '--build', str(work), str(out)])
    shutil.rmtree(work)
    print(out, f'{out.stat().st_size / 2**30:.2f} GiB')


if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], Path(sys.argv[2]).resolve())
