package org.ziman.dilokulu;

import android.os.Bundle;
import android.webkit.WebSettings;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Android'in sistem yazı boyutu (ör. %130) WebView'deki bütün yazıları büyütüp düzeni ekrandan
        // taşırıyordu. Uygulamanın kendi "Yazı boyutu" ayarı var (Ayarlar → Görünüm): sistem büyütmesi kapalı.
        WebSettings settings = getBridge().getWebView().getSettings();
        settings.setTextZoom(100);
    }
}
