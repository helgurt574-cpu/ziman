// Kurulum rehberini (docs/kurulum-rehberi.html) A4 PDF'e basar:
//   node scripts/print-guide.cjs release/Ziman_Kurulum_Rehberi.pdf
// Sistemdeki Chromium kullanılır (CHROMIUM_PATH ile değiştirilebilir).
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const out = process.argv[2] ?? 'release/Ziman_Kurulum_Rehberi.pdf';
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/bin/chromium' });
  const page = await browser.newPage();
  await page.goto('file://' + path.resolve(__dirname, '../docs/kurulum-rehberi.html'));
  await page.pdf({
    path: out, format: 'A4', printBackground: true,
    displayHeaderFooter: true, headerTemplate: '<span></span>',
    footerTemplate: '<div style="font-size:8pt;width:100%;text-align:center;color:#888;font-family:Noto Sans">Ziman kurulum rehberi · <span class="pageNumber"></span> / <span class="totalPages"></span></div>',
    margin: { top: '16mm', bottom: '18mm', left: '0', right: '0' },
  });
  await browser.close();
  console.log(out);
})();
