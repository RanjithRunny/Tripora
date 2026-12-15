import { createServer } from 'node:http';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { PrismaClient } from '@globetales/database';
import { config } from './config';
import { createApi, log } from './server';

const env = fileURLToPath(new URL('../../../.env', import.meta.url));
if (existsSync(env)) process.loadEnvFile(env);
const settings = config(process.env);
const db = new PrismaClient({ datasourceUrl: settings.DATABASE_URL });
const url = new URL(settings.API_URL);
const server = createServer(createApi(db, settings));
let closing = false;
function shutdown() {
  if (closing) return;
  closing = true;
  const timeout = setTimeout(() => server.closeAllConnections(), 10000);
  server.close(async () => {
    clearTimeout(timeout);
    await db.$disconnect();
    log('shutdown');
  });
}
process.once('SIGINT', shutdown);
process.once('SIGTERM', shutdown);
server.on('error', () => {
  log('server_error');
  process.exitCode = 1;
  shutdown();
});
try {
  await db.country.count();
  server.listen(Number(url.port || 80), url.hostname, () =>
    log('listening', { endpoint: settings.API_URL + settings.GRAPHQL_PATH }),
  );
} catch {
  log('database_unavailable');
  await db.$disconnect();
  process.exitCode = 1;
}
