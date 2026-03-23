import { defineConfig, devices } from '@playwright/test';
import fs from 'fs';
import path from 'path';

// 🧹 Limpieza automática (Auto-clean)
// Esto asegura que la historia de Allure se borre sin importar cómo ejecutes los tests (npx o npm)
const allureResultsPath = path.join(process.cwd(), 'allure-results');
if (fs.existsSync(allureResultsPath)) {
  fs.rmSync(allureResultsPath, { recursive: true, force: true });
}

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1, // Restrict to 1 worker globally to avoid Amazon's anti-bot/Captcha mechanisms
  reporter: [['html'], ['allure-playwright', { detail: true, suiteTitle: false }]],
  use: {
    trace: 'on-first-retry',
    screenshot: 'on',
    video: 'on',
  },
  projects: [
    { name: 'setup', testMatch: /.*\.setup\.ts/ },
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
    /* 
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    */
  ],
});
