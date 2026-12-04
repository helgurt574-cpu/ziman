// Play Store görselleri: 512×512 simge ve 1024×500 tanıtım görseli (Chromium ile çizilir).
// Kullanım: node store/play/make_graphics.mjs
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const svg = readFileSync(join(here, '../../packaging/icon/ziman.svg'), 'utf8')
  .replace('rx="112"', 'rx="0"'); // Play simgesi köşeleri kendisi yuvarlar: tam kare
const bubble = svg.replace(/<rect[^>]*\/>/, '');

const browser = await chromium.launch({ executablePath: ['/usr/bin/chromium', '/usr/bin/google-chrome'].find((p) => { try { readFileSync(p); return true; } catch { return false; } }) });
const page = await browser.newPage({ deviceScaleFactor: 1 });

await page.setViewportSize({ width: 512, height: 512 });
await page.setContent(`<style>html,body{margin:0}</style>${svg.replace('<svg ', '<svg width="512" height="512" ')}`);
await page.screenshot({ path: join(here, 'icon-512.png'), omitBackground: false });

await page.setViewportSize({ width: 1024, height: 500 });
await page.setContent(`<!doctype html><meta charset="utf-8"><style>
  html,body{margin:0;width:1024px;height:500px;overflow:hidden;font-family:'Noto Sans','DejaVu Sans',sans-serif}
  .bg{width:1024px;height:500px;background:linear-gradient(135deg,#7d6ae6,#4632ad);display:flex;align-items:center;gap:56px;padding:0 72px;box-sizing:border-box;color:#fff}
  .logo{width:260px;height:260px;flex:none}
  h1{font-size:96px;margin:0 0 8px;letter-spacing:1px}
  p{font-size:34px;margin:0 0 18px;opacity:.95}
  .langs{font-size:26px;opacity:.9;white-space:nowrap}
</style><div class="bg"><div class="logo">${bubble.replace('<svg ', '<svg width="260" height="260" ')}</div>
<div><h1>Ziman</h1><p>İnternetsiz dil okulu</p><div class="langs" dir="ltr">${["Türkçe","Kurdî","کوردی","العربية","فارسی","English"].map((x) => `<bdi>${x}</bdi>`).join(" · ")}</div></div></div>`);
await page.screenshot({ path: join(here, 'feature-graphic-1024x500.png') });

await browser.close();
console.log('ok');
