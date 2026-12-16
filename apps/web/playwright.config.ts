import { defineConfig, devices } from '@playwright/test';

const apiPort = Number(process.env.E2E_API_PORT || 4000);
const webPort = Number(process.env.E2E_WEB_PORT || 5173);
const api = 'http://localhost:' + apiPort;
const web = 'http://localhost:' + webPort;
export default defineConfig({
  testDir: '../../tests/e2e',
  fullyParallel: true,
  expect: { timeout: 15000 },
  reporter: 'list',
  use: {
    baseURL: web,
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'mobile-chrome',
      testIgnore: '**/phase-11.spec.ts', // This suite sets its own viewport matrix.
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
      url: api + '/health',
      env: { API_URL: api, WEB_URL: web },
      reuseExistingServer: true,
    },
    {
      env: { VITE_GRAPHQL_URL: api + '/graphql' },
      command: 'pnpm dev --host localhost --port ' + webPort + ' --strictPort',
      url: web,
      reuseExistingServer: true,
    },
  ],
});
