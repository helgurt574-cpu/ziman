import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Yazı tipleri pakete gömülür; hiçbir yazı tipi internetten çağrılmaz.
import '@fontsource/noto-sans/latin-400.css';
import '@fontsource/noto-sans/latin-ext-400.css';
import '@fontsource/noto-sans/latin-700.css';
import '@fontsource/noto-sans/latin-ext-700.css';
import '@fontsource/noto-sans-arabic/arabic-400.css';
import '@fontsource/noto-sans-arabic/arabic-700.css';
import './styles/global.css';
import './i18n';
import App from './App';
import { setupServiceWorker } from './platform/serviceWorker';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

void setupServiceWorker();
