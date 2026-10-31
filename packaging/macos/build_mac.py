#!/usr/bin/env python3
"""Mac (Apple Silicon + Intel) paketi: Linux'ta Ziman.app hazırlar ve .zip'e koyar.

Yerel Tauri derlemesi Apple araçları gerektirdiği için Mac'te Go ile yazılmış küçük bir
başlatıcı kullanılır (launcher/main.go): uygulamayı yalnızca bu bilgisayara açık bir adreste
sunar ve ayrı bir uygulama penceresinde açar. Go, darwin/arm64 ikililerini kendisi ad-hoc imzalar.

  python3 packaging/macos/build_mac.py            # dist/ (sesler dahil) hazır olmalı: npm run build
Çıktı: release/Ziman_<sürüm>_macos.zip
Ortam: GO (varsayılan: go), LIPO (varsayılan: llvm-lipo-19)
"""
import json
import os
import plistlib
import shutil
import subprocess
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
HERE = Path(__file__).resolve().parent
WORK = ROOT / 'packaging' / 'macos' / 'build'
VERSION = json.loads((ROOT / 'src-tauri' / 'tauri.conf.json').read_text())['version']
GO = os.environ.get('GO', 'go')
LIPO = os.environ.get('LIPO', 'llvm-lipo-19')
STORED = {'.mp3', '.ogg', '.opus', '.png', '.webp', '.woff', '.woff2', '.zip'}


def run(cmd, **kw):
    print('+', ' '.join(map(str, cmd)))
    subprocess.run(cmd, check=True, **kw)


def build_launcher(out: Path):
    env = {k: v for k, v in os.environ.items() if k != 'GOROOT'}
    env.update(CGO_ENABLED='0', GOOS='darwin', GOTOOLCHAIN='local')
    slices = []
    for arch in ('arm64', 'amd64'):
        target = WORK / f'ziman-{arch}'
        run([GO, 'build', '-trimpath', '-ldflags=-s -w', '-o', str(target), '.'],
            cwd=HERE / 'launcher', env={**env, 'GOARCH': arch})
        slices.append(str(target))
    run([LIPO, '-create', '-output', str(out), *slices])
    out.chmod(0o755)


def build_app() -> Path:
    dist = ROOT / 'dist'
    if not (dist / 'index.html').exists() or not (dist / 'audio').exists():
        sys.exit('dist/ eksik: önce "npm run build" çalıştır')
    if WORK.exists():
        shutil.rmtree(WORK)
    app = WORK / 'Ziman.app'
    (app / 'Contents' / 'MacOS').mkdir(parents=True)
    (app / 'Contents' / 'Resources').mkdir(parents=True)
    build_launcher(app / 'Contents' / 'MacOS' / 'Ziman')
    shutil.copytree(dist, app / 'Contents' / 'Resources' / 'web')
    shutil.copy2(ROOT / 'src-tauri' / 'icons' / 'icon.icns', app / 'Contents' / 'Resources' / 'Ziman.icns')
    with (app / 'Contents' / 'Info.plist').open('wb') as f:
        plistlib.dump({
            'CFBundleName': 'Ziman', 'CFBundleDisplayName': 'Ziman', 'CFBundleExecutable': 'Ziman',
            'CFBundleIdentifier': 'org.ziman.dilokulu', 'CFBundlePackageType': 'APPL',
            'CFBundleShortVersionString': VERSION, 'CFBundleVersion': VERSION,
            'CFBundleIconFile': 'Ziman', 'LSMinimumSystemVersion': '11.0',
            'LSApplicationCategoryType': 'public.app-category.education',
            # Pencere tarayıcıda açılır; başlatıcı arka planda çalışır, Dock'ta ayrı simge göstermez
            'LSUIElement': True, 'NSHighResolutionCapable': True,
        }, f)
    return app


def make_zip(app: Path) -> Path:
    out_dir = ROOT / 'release'
    out_dir.mkdir(exist_ok=True)
    out = out_dir / f'Ziman_{VERSION}_macos.zip'
    if out.exists():
        out.unlink()
    with zipfile.ZipFile(out, 'w', allowZip64=True) as z:
        for path in sorted(app.parent.rglob('*')):
            if path.is_dir() or not str(path).startswith(str(app)):
                continue
            rel = path.relative_to(app.parent)
            info = zipfile.ZipInfo.from_file(path, str(rel))
            info.create_system = 3  # Unix: çalıştırma izni (Contents/MacOS/Ziman) korunur
            info.external_attr = (path.stat().st_mode & 0xFFFF) << 16
            info.compress_type = zipfile.ZIP_STORED if path.suffix.lower() in STORED else zipfile.ZIP_DEFLATED
            with path.open('rb') as src, z.open(info, 'w', force_zip64=True) as dst:
                shutil.copyfileobj(src, dst, 1 << 20)
    return out


if __name__ == '__main__':
    out = make_zip(build_app())
    print(out, f'{out.stat().st_size / 2**30:.2f} GiB')
