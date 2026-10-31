// Ziman — macOS başlatıcısı.
//
// Mac için yerel (Tauri) derleme Apple araçları gerektirdiğinden Linux'ta yapılamıyor.
// Bu küçük program Ziman.app'in içindeki web uygulamasını (Contents/Resources/web) yalnızca
// bu bilgisayara açık bir adreste (127.0.0.1) sunar ve onu ayrı bir uygulama penceresi olarak
// açar: Chrome / Edge / Brave varsa "--app" penceresiyle, yoksa varsayılan tarayıcıda.
// İnternet kullanılmaz. Sabit port, tarayıcıdaki ilerleme kayıtlarının (IndexedDB) her
// açılışta aynı yerde kalmasını sağlar.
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
	"sync/atomic"
	"time"
)

const (
	port      = 47811
	idleLimit = 8 * time.Hour // hiç istek gelmezse sunucu kendini kapatır
)

func webDir() (string, error) {
	if dir := os.Getenv("ZIMAN_WEB"); dir != "" {
		return dir, nil
	}
	exe, err := os.Executable()
	if err != nil {
		return "", err
	}
	if exe, err = filepath.EvalSymlinks(exe); err != nil {
		return "", err
	}
	return filepath.Join(filepath.Dir(exe), "..", "Resources", "web"), nil
}

// Aynı port Ziman tarafından zaten kullanılıyorsa (uygulama açıksa) yalnızca pencere açılır.
func alreadyRunning(base string) bool {
	client := http.Client{Timeout: 2 * time.Second}
	res, err := client.Get(base + "__ziman")
	if err != nil {
		return false
	}
	defer res.Body.Close()
	return res.StatusCode == http.StatusOK && res.Header.Get("X-Ziman") == "1"
}

func openWindow(url string) {
	if os.Getenv("ZIMAN_NO_OPEN") != "" || runtime.GOOS != "darwin" {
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
	_ = exec.Command("open", url).Run() // Safari ya da varsayılan tarayıcı
}

func main() {
	dir, err := webDir()
	if err == nil {
		_, err = os.Stat(filepath.Join(dir, "index.html"))
	}
	if err != nil {
		fmt.Fprintln(os.Stderr, "Ziman: uygulama dosyaları bulunamadı:", err)
		os.Exit(1)
	}

	base := fmt.Sprintf("http://127.0.0.1:%d/", port)
	ln, err := net.Listen("tcp", fmt.Sprintf("127.0.0.1:%d", port))
	if err != nil {
		if alreadyRunning(base) {
			openWindow(base)
			return
		}
		// Port başka bir programda: geçici bir porta geç (bu oturumun ilerlemesi ayrı tutulur)
		if ln, err = net.Listen("tcp", "127.0.0.1:0"); err != nil {
			fmt.Fprintln(os.Stderr, "Ziman: sunucu başlatılamadı:", err)
			os.Exit(1)
		}
		base = fmt.Sprintf("http://%s/", ln.Addr().String())
	}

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
				os.Exit(0)
			}
		}
	}()
	go func() {
		time.Sleep(300 * time.Millisecond)
		openWindow(base)
	}()

	srv := &http.Server{Handler: mux, ReadHeaderTimeout: 10 * time.Second}
	if err := srv.Serve(ln); err != nil && !errors.Is(err, http.ErrServerClosed) {
		fmt.Fprintln(os.Stderr, "Ziman:", err)
		os.Exit(1)
	}
}
