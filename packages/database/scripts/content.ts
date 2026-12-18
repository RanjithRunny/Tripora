import { format, resolveConfig } from 'prettier';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { closeSync, openSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { PrismaClient } from '@prisma/client';
import { coverage, markdown } from '../src/content/coverage';
import { loadContent } from '../src/content/validate';
import { importContent } from '../src/content/import';

const root = fileURLToPath(new URL('../../../', import.meta.url));
async function run() {
  const [command, folder, ...extra] = process.argv.slice(2);
  if (!command || !['validate', 'coverage', 'import'].includes(command) || extra.length)
    throw new Error('Expected validate, coverage or import and an optional input directory');
  const data = loadContent(resolve(root, folder ?? 'data/content'));
  const report = coverage(data);
  if (command === 'validate') {
    console.log('Valid editorial dataset', report.totals);
  } else if (command === 'coverage') {
    const json = JSON.stringify(report, null, 2) + '\n';
    if (folder) {
      process.stdout.write(json);
      return;
    }
    for (const [filename, body] of Object.entries({
      'content-coverage.json': json,
      'CONTENT_COVERAGE.md': markdown(report),
    })) {
      const filepath = join(root, 'docs', filename);
      writeFileSync(filepath, await format(body, { ...(await resolveConfig(filepath)), filepath }));
    }
    console.log(report.completed, report.totals);
  } else {
    // Never inherit a running application's DATABASE_URL for editorial writes.
    const path = join(root, 'data/editorial.db');
    const url = 'file:' + path.replaceAll('\\', '/');
    closeSync(openSync(path, 'a'));
    const cli = createRequire(import.meta.url)
      .resolve('prisma/package.json')
      .replace('package.json', 'build/index.js');
    execFileSync(process.execPath, [cli, 'migrate', 'deploy'], {
      cwd: join(root, 'packages/database'),
      env: { ...process.env, DATABASE_URL: url },
      stdio: 'inherit',
    });
    const db = new PrismaClient({ datasourceUrl: url });
    try {
      console.log('Editorial import', await importContent(db, data));
    } finally {
      await db.$disconnect();
    }
  }
}
run().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : 'Content operation failed');
  process.exitCode = 1;
});
