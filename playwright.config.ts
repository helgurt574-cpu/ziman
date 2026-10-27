import { defineConfig, devices } from '@playwright/test';
import { existsSync } from 'node:fs';

/**
 * Uçtan uca testler üretim derlemesi (vite preview) üzerinde çalışır; böylece
 * Service Worker ve çevrimdışı önbellek gerçekten denenir.
 * Tarayıcı: PW_CHROMIUM_PATH > sistemdeki chromium > Playwright'ın indirdiği chromium.
 */
const systemChromium = process.env.PW_CHROMIUM_PATH ?? ['/usr/bin/chromium', '/bin/chromium', '/usr/bin/google-chrome'].find(existsSync);

export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 60_000,
  fullyParallel: false,
  workers: 1,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: 'http://localhost:4173',
    locale: 'tr-TR',
    trace: 'retain-on-failure',
    serviceWorkers: 'allow',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], launchOptions: systemChromium && !process.env.CI ? { executablePath: systemChromium } : {} },
    },
    {
      name: 'mobile',
      use: { ...devices['Pixel 7'], launchOptions: systemChromium && !process.env.CI ? { executablePath: systemChromium } : {} },
      testMatch: /smoke/,
    },
  ],
  webServer: {
    command: 'npx vite build && npx vite preview --port 4173 --strictPort',
    url: 'http://localhost:4173',
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
