import { defineConfig } from 'vitest/config';
export default defineConfig({
  test: { setupFiles: ['../../packages/database/src/test/setup.ts'], hookTimeout: 30000 },
});
