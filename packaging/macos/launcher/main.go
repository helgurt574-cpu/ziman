// Ziman — macOS başlatıcısı.
//
// Mac için yerel (Tauri) derleme Apple araçları gerektirdiğinden Linux'ta yapılamıyor.
// Bu küçük program Ziman.app'in içindeki web uygulamasını (Contents/Resources/web) yalnızca
// bu bilgisayara açık bir adreste (127.0.0.1) sunar ve onu ayrı bir uygulama penceresi olarak
// açar: Chrome / Edge / Brave varsa "--app" penceresiyle, yoksa Firefox'ta, o da yoksa varsayılan tarayıcıda.
// İnternet kullanılmaz. Sabit port, ilerleme kayıtlarının (IndexedDB) her açılışta aynı
// yerde kalmasını sağlar.
//
// İki kip vardır:
//   - Simgeye tıklanınca (kipsiz): gerekirse kendini Uygulamalar klasörüne kurar, sunucu
//     çalışmıyorsa onu ayrı bir süreç olarak başlatır, pencereyi açar ve HEMEN ÇIKAR.
//     Böylece macOS uygulamayı "açık" saymaz; simgeye her tıklayışta pencere yeniden açılır.
//   - "--serve": arka planda sunucu; uzun süre istek gelmezse kendini kapatır.
package main

import (
	"errors"
	"fmt"
	"net"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strings"
	"sync/atomic"
	"syscall"
	"time"
)

const (
	port      = 47811
	idleLimit = 8 * time.Hour // hiç istek gelmezse sunucu kendini kapatır
)

func executable() string {
	exe, err := os.Executable()
	if err != nil {
		return ""
	}
	if real, err := filepath.EvalSymlinks(exe); err == nil {
		return real
	}
	return exe
}

func webDir() string {
	if dir := os.Getenv("ZIMAN_WEB"); dir != "" {
		return dir
	}
	return filepath.Join(filepath.Dir(executable()), "..", "Resources", "web")
}

// Sunucunun gerçek adresi burada tutulur (port başka programdaysa geçici port seçilir).
func stateFile() string {
	dir, err := os.UserConfigDir()
	if err != nil {
		dir = os.TempDir()
	}
	return filepath.Join(dir, "Ziman", "server-url")
}

func serverURL() string {
	if b, err := os.ReadFile(stateFile()); err == nil {
		if u := strings.TrimSpace(string(b)); strings.HasPrefix(u, "http://127.0.0.1:") {
			return u
		}
	}
	return fmt.Sprintf("http://127.0.0.1:%d/", port)
}

func isZiman(base string) bool {
	client := http.Client{Timeout: 2 * time.Second}
	res, err := client.Get(base + "__ziman")
	if err != nil {
		return false
	}
	defer res.Body.Close()
	return res.StatusCode == http.StatusOK && res.Header.Get("X-Ziman") == "1"
}

func notify(text string) {
	if runtime.GOOS == "darwin" {
		_ = exec.Command("osascript", "-e", fmt.Sprintf(`display notification %q with title "Ziman"`, text)).Run()
	}
}

func alert(text string) {
	fmt.Fprintln(os.Stderr, "Ziman:", text)
	if runtime.GOOS == "darwin" {
		_ = exec.Command("osascript", "-e",
			fmt.Sprintf(`display dialog %q buttons {"Tamam"} default button 1 with icon stop with title "Ziman"`, text)).Run()
	}
}

func openWindow(url string) {
	if os.Getenv("ZIMAN_NO_OPEN") != "" {
		fmt.Println("Ziman:", url)
		return
	}
	if runtime.GOOS == "linux" {
		openWindowLinux(url)
		return
	}
	if runtime.GOOS != "darwin" {
		fmt.Println("Ziman:", url)
		return
	}
	home, _ := os.UserHomeDir()
	profile := filepath.Join(home, "Library", "Application Support", "Ziman", "browser")
	for _, app := range []string{"Google Chrome", "Microsoft Edge", "Brave Browser", "Chromium"} {
		if _, err := os.Stat(filepath.Join("/Applications", app+".app")); err == nil {
			cmd := exec.Command("open", "-na", app, "--args",
				"--app="+url, "--user-data-dir="+profile, "--no-first-run", "--no-default-browser-check")
			if cmd.Run() == nil {
				return
			}
		}
	}
	// Safari'de uygulama boş sayfa olarak kalıyor (M5, 2026-11-30); Firefox varsa onu tercih et
	for _, app := range []string{"Firefox", "Firefox Developer Edition", "Firefox Nightly"} {
		if _, err := os.Stat(filepath.Join("/Applications", app+".app")); err == nil {
			if exec.Command("open", "-a", app, url).Run() == nil {
				return
			}
		}
	}
	_ = exec.Command("open", url).Run() // Safari ya da varsayılan tarayıcı
}

// Linux: WebKitGTK yoksa bu başlatıcı kullanılır. Chromium tabanlı bir tarayıcı varsa ayrı
// uygulama penceresi (--app), yoksa varsayılan tarayıcı (xdg-open, ör. Firefox).
func openWindowLinux(url string) {
	dataHome := os.Getenv("XDG_DATA_HOME")
	if dataHome == "" {
		home, _ := os.UserHomeDir()
		dataHome = filepath.Join(home, ".local", "share")
	}
	profile := filepath.Join(dataHome, "ziman", "browser")
	for _, name := range []string{"chromium", "chromium-browser", "google-chrome", "google-chrome-stable", "microsoft-edge", "brave-browser"} {
		if path, err := exec.LookPath(name); err == nil {
			cmd := exec.Command(path, "--app="+url, "--user-data-dir="+profile, "--no-first-run", "--no-default-browser-check")
			cmd.SysProcAttr = &syscall.SysProcAttr{Setsid: true}
			if cmd.Start() == nil {
				_ = cmd.Process.Release()
				return
			}
		}
	}
	if path, err := exec.LookPath("xdg-open"); err == nil {
		_ = exec.Command(path, url).Run()
		return
	}
	fmt.Println("Ziman:", url)
}

// Ziman.app Uygulamalar klasörü dışından (ör. Masaüstü, İndirilenler) açıldıysa kendini
// /Applications'a (yazılamıyorsa ~/Applications'a) kopyalar ve oradan açılır. true dönerse
// yeni kopya başlatılmıştır; bu süreç çıkmalıdır.
func installToApplications() bool {
	if runtime.GOOS != "darwin" || os.Getenv("ZIMAN_NO_INSTALL") != "" {
		return false
	}
	bundle := filepath.Clean(filepath.Join(filepath.Dir(executable()), "..", ".."))
	if !strings.HasSuffix(bundle, ".app") {
		return false
	}
	home, _ := os.UserHomeDir()
	userApps := filepath.Join(home, "Applications")
	if strings.HasPrefix(bundle, "/Applications/") || strings.HasPrefix(bundle, userApps+"/") {
		return false
	}
	targets := []string{"/Applications"}
	if home != "" {
		targets = append(targets, userApps)
	}
	notify("Ziman, Uygulamalar klasörüne kuruluyor (bir-iki dakika sürebilir)…")
	for _, dir := range targets {
		if err := os.MkdirAll(dir, 0o755); err != nil {
			continue
		}
		dest := filepath.Join(dir, "Ziman.app")
		_ = os.RemoveAll(dest) // eski sürüm varsa yenisiyle değiştirilir; ilerleme kayıtları ayrı yerde durur
		if err := exec.Command("ditto", bundle, dest).Run(); err != nil {
			_ = os.RemoveAll(dest)
			continue
		}
		// Bu kopya kullanıcının kendi kurulumu: indirme işaretini kaldır ki her açılışta engellenmesin
		_ = exec.Command("xattr", "-dr", "com.apple.quarantine", dest).Run()
		if exec.Command("open", "-n", dest).Run() == nil {
			notify("Ziman kuruldu: " + dest + ". Masaüstündeki kopyayı ve zip dosyasını silebilirsin.")
			return true
		}
	}
	return false // kurulamadıysa bulunduğu yerden çalışmaya devam eder
}

// Sunucu çalışmıyorsa ayrı (bu süreçten bağımsız) bir süreç olarak başlatır ve hazır olmasını bekler.
func ensureServer() (string, error) {
	if base := serverURL(); isZiman(base) {
		return base, nil
	}
	_ = os.Remove(stateFile())
	cmd := exec.Command(executable(), "--serve")
	cmd.Env = os.Environ()
	cmd.SysProcAttr = &syscall.SysProcAttr{Setsid: true}
	if err := cmd.Start(); err != nil {
		return "", err
	}
	_ = cmd.Process.Release()
	for i := 0; i < 100; i++ {
		time.Sleep(100 * time.Millisecond)
		if base := serverURL(); isZiman(base) {
			return base, nil
		}
	}
	return "", errors.New("sunucu zamanında başlamadı")
}

func serve() {
	dir := webDir()
	if _, err := os.Stat(filepath.Join(dir, "index.html")); err != nil {
		fmt.Fprintln(os.Stderr, "Ziman: uygulama dosyaları bulunamadı:", err)
		os.Exit(1)
	}
	ln, err := net.Listen("tcp", fmt.Sprintf("127.0.0.1:%d", port))
	if err != nil {
		if isZiman(fmt.Sprintf("http://127.0.0.1:%d/", port)) {
			return // zaten çalışıyor
		}
		// Port başka bir programda: geçici bir porta geç (bu oturumun ilerlemesi ayrı tutulur)
		if ln, err = net.Listen("tcp", "127.0.0.1:0"); err != nil {
			fmt.Fprintln(os.Stderr, "Ziman: sunucu başlatılamadı:", err)
			os.Exit(1)
		}
	}
	base := fmt.Sprintf("http://%s/", ln.Addr().String())
	_ = os.MkdirAll(filepath.Dir(stateFile()), 0o755)
	_ = os.WriteFile(stateFile(), []byte(base), 0o644)

	var last atomic.Int64
	last.Store(time.Now().Unix())
	files := http.FileServer(http.Dir(dir))
	mux := http.NewServeMux()
	mux.HandleFunc("/__ziman", func(w http.ResponseWriter, _ *http.Request) {
		w.Header().Set("X-Ziman", "1")
		_, _ = w.Write([]byte("ok"))
	})
	mux.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		last.Store(time.Now().Unix())
		files.ServeHTTP(w, r)
	})
	go func() {
		for range time.Tick(time.Minute) {
			if time.Since(time.Unix(last.Load(), 0)) > idleLimit {
				_ = os.Remove(stateFile())
				os.Exit(0)
			}
		}
	}()
	srv := &http.Server{Handler: mux, ReadHeaderTimeout: 10 * time.Second}
	if err := srv.Serve(ln); err != nil && !errors.Is(err, http.ErrServerClosed) {
		fmt.Fprintln(os.Stderr, "Ziman:", err)
		os.Exit(1)
	}
}

func main() {
	if len(os.Args) > 1 && os.Args[1] == "--serve" {
		serve()
		return
	}
	if installToApplications() {
		return
	}
	if _, err := os.Stat(filepath.Join(webDir(), "index.html")); err != nil {
		alert("Uygulama dosyaları bulunamadı. Ziman'ı yeniden kurmayı dene.")
		os.Exit(1)
	}
	base, err := ensureServer()
	if err != nil {
		alert("Ziman başlatılamadı: " + err.Error())
		os.Exit(1)
	}
	openWindow(base)
}
