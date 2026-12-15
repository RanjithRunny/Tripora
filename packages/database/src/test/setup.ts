import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll } from 'vitest';

const directory = mkdtempSync(join(tmpdir(), 'globetales-'));
writeFileSync(join(directory, 'test.db'), '');
process.env.DATABASE_URL = 'file:' + join(directory, 'test.db').replaceAll('\\', '/');
afterAll(() => rmSync(directory, { recursive: true, force: true }));
execFileSync(
  process.execPath,
  [
    createRequire(import.meta.url)
      .resolve('prisma/package.json')
      .replace('package.json', 'build/index.js'),
    'migrate',
    'deploy',
  ],
  { stdio: 'inherit', cwd: fileURLToPath(new URL('../../', import.meta.url)) },
);
