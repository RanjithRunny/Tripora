import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: '../../tests/e2e',
  fullyParallel: true,
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:5173',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'mobile-chrome',
      use: { browserName: 'chromium', viewport: { width: 390, height: 844 } },
    },
    {
      name: 'desktop-chrome',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: [
    {
      command: 'pnpm --filter @globetales/api start',
      url: 'http://localhost:4000/health',
      env: { API_URL: 'http://localhost:4000', WEB_URL: 'http://localhost:5173' },
      reuseExistingServer: true,
    },
    {
      env: { VITE_GRAPHQL_URL: 'http://localhost:4000/graphql' },
      command: 'pnpm dev --host localhost --port 5173 --strictPort',
      url: 'http://localhost:5173',
      reuseExistingServer: true,
    },
  ],
});
