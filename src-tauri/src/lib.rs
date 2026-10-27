// Masaüstü kabuğu: yalnızca derlenmiş web uygulamasını (dist/) yerel olarak sunar.
// Ağ erişimi, uzak içerik ya da ek yetki tanımlanmamıştır.
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .run(tauri::generate_context!())
        .expect("Ziman başlatılamadı");
}
