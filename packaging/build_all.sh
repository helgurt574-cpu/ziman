#!/bin/bash
# Bütün paketleri sırayla (aynı anda tek ağır iş) derler ve release/'e koyar:
# Linux x64 + ARM64 .deb (internetsiz kurulup açılış denenir), Mac .zip, Windows .exe, Android .apk.
# Kullanım: bash packaging/build_all.sh   (günlükler: /tmp/zb/b_*.log)
# Gerekenler: rustup (+ x86_64-pc-windows-gnu), Go 1.23 (~/.goenv), Docker imajları ziman-arm64-build,
# dz-arm64-ubuntu:24.04, ubuntu:24.04; JDK 21 ve Android SDK (~/Android/Sdk); llvm-lipo-19; makensis.
cd "$(dirname "$0")/.." || exit 1
mkdir -p /tmp/zb
export PATH=$HOME/.cargo/bin:$PATH CARGO_BUILD_JOBS=4 GO=$HOME/.goenv/versions/1.23.1/bin/go
probe() { # $1 = imaj, $2 = .deb, $3 = bekleme (sn), $4 = ek docker seçenekleri
  timeout 900 docker run --rm --network none $4 -v "$PWD/release:/r:ro" "$1" bash -c \
    "dpkg -i /r/$2 >/dev/null 2>&1; echo dpkg=\$?; (ZIMAN_NO_OPEN=1 ziman >/tmp/z.log 2>&1 &); sleep $3; exec 3<>/dev/tcp/127.0.0.1/47811 && printf 'GET / HTTP/1.0\r\n\r\n' >&3 && head -1 <&3"
}

nice -n 10 npx tauri build --no-bundle > /tmp/zb/b_amd.log 2>&1 \
  && nice -n 10 python3 -I packaging/linux/build_deb.py amd64 src-tauri/target/release/ziman > /tmp/zb/b_debamd.log 2>&1
echo amd=$?
probe ubuntu:24.04 Ziman_0.1.0_linux_amd64.deb 4

nice -n 10 docker run --rm --cpus=4 --user "$(id -u):$(id -g)" -e HOME=/tmp -e CARGO_BUILD_JOBS=4 \
  -v "$PWD:/work" -v "$HOME/.cargo/registry:/usr/local/cargo/registry" -w /work ziman-arm64-build \
  npx tauri build --target aarch64-unknown-linux-gnu --no-bundle --config '{"build":{"beforeBuildCommand":""}}' > /tmp/zb/b_arm.log 2>&1 \
  && nice -n 10 python3 -I packaging/linux/build_deb.py arm64 src-tauri/target/aarch64-unknown-linux-gnu/release/ziman > /tmp/zb/b_debarm.log 2>&1
echo arm=$?
probe dz-arm64-ubuntu:24.04 Ziman_0.1.0_linux_arm64.deb 15 "--cpus=2 --platform linux/arm64"

nice -n 10 python3 -I packaging/macos/build_mac.py > /tmp/zb/b_mac.log 2>&1
echo mac=$?

nice -n 10 npx tauri build --target x86_64-pc-windows-gnu --bundles nsis > /tmp/zb/b_win.log 2>&1 \
  && cp src-tauri/target/x86_64-pc-windows-gnu/release/bundle/nsis/Ziman_0.1.0_x64-setup.exe release/Ziman_0.1.0_windows_x64-setup.exe
echo win=$?

nice -n 10 node scripts/android-dist.mjs && nice -n 10 npx cap sync android > /tmp/zb/b_sync.log 2>&1 \
  && (cd android && JAVA_HOME=/usr/lib/jvm/java-21-openjdk-amd64 ANDROID_HOME=$HOME/Android/Sdk nice -n 10 ./gradlew assembleDebug --no-daemon -q > /tmp/zb/b_gradle.log 2>&1) \
  && cp android/app/build/outputs/apk/debug/app-debug.apk release/Ziman_0.1.0_android.apk
echo apk=$?

ls -la release
echo DONE
