// Masaüstü kabuğu: yalnızca derlenmiş web uygulamasını (dist-desktop/) yerel olarak sunar.
// Ağ erişimi, uzak içerik ya da ek yetki tanımlanmamıştır.
// Sesler (~1,3 GB) ikiliye gömülmez: paketin kaynak klasöründe (resources/audio) durur ve
// "zaudio" adresinden okunur. Gömülü olsaydı ara dosya 6 GB'ı aşıyor, Windows derlemesi kırılıyordu.
use std::borrow::Cow;
use tauri::http::{Response, StatusCode};
use tauri::Manager;

/// Yalnız "dil/dosya.mp3" biçimindeki yollara izin verilir (.. ya da mutlak yol yok).
fn safe_audio_path(path: &str) -> Option<&str> {
    let p = path.trim_start_matches('/');
    let ok = !p.is_empty()
        && !p.contains("..")
        && p.chars().all(|c| c.is_ascii_alphanumeric() || matches!(c, '/' | '-' | '_' | '.'));
    ok.then_some(p)
}

fn content_type(path: &str) -> &'static str {
    match path.rsplit('.').next() {
        Some("ogg") | Some("opus") => "audio/ogg",
        Some("wav") => "audio/wav",
        Some("m4a") => "audio/mp4",
        _ => "audio/mpeg",
    }
}

/// Linux (WebKitGTK): mikrofon akışı varsayılan olarak kapalıdır ve izin istekleri yanıtsız kalınca
/// reddedilir; konuşma alıştırmaları "mikrofon izni verilmedi" der. Burada akış açılır ve yalnız
/// ses aygıtı (mikrofon) isteklerine izin verilir; kamera ve ekran paylaşımı reddedilir.
#[cfg(target_os = "linux")]
fn allow_microphone(window: &tauri::WebviewWindow) {
    use webkit2gtk::{
        glib::prelude::Cast, PermissionRequestExt, SettingsExt, UserMediaPermissionRequest,
        UserMediaPermissionRequestExt, WebViewExt,
    };
    let _ = window.with_webview(|webview| {
        let view = webview.inner();
        if let Some(settings) = view.settings() {
            settings.set_enable_media_stream(true);
        }
        view.connect_permission_request(|_, request| {
            match request.downcast_ref::<UserMediaPermissionRequest>() {
                Some(media) if media.is_for_audio_device() && !media.is_for_video_device() => request.allow(),
                _ => request.deny(),
            }
            true
        });
    });
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .setup(|_app| {
            #[cfg(target_os = "linux")]
            if let Some(window) = _app.get_webview_window("main") {
                allow_microphone(&window);
            }
            Ok(())
        })
        .register_uri_scheme_protocol("zaudio", |ctx, request| {
            let respond = |status: StatusCode, mime: &str, body: Vec<u8>| {
                Response::builder()
                    .status(status)
                    .header("Content-Type", mime)
                    .header("Access-Control-Allow-Origin", "*")
                    .body(Cow::Owned(body))
                    .expect("geçerli yanıt")
            };
            let Some(rel) = safe_audio_path(request.uri().path()) else {
                return respond(StatusCode::BAD_REQUEST, "text/plain", Vec::new());
            };
            let file = ctx
                .app_handle()
                .path()
                .resource_dir()
                .map(|dir| dir.join("audio").join(rel));
            match file.and_then(|f| std::fs::read(f).map_err(Into::into)) {
                Ok(bytes) => respond(StatusCode::OK, content_type(rel), bytes),
                Err(_) => respond(StatusCode::NOT_FOUND, "text/plain", Vec::new()),
            }
        })
        .run(tauri::generate_context!())
        .expect("Ziman başlatılamadı");
}
