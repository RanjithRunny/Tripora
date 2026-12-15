import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { PrismaClient } from '@prisma/client';

process.env.DATABASE_URL ??= 'file:../../../data/globetales.db';
const prisma = new PrismaClient();
const backupDirectory = path.resolve(process.cwd(), '../../data/backups');
const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
const backupPath = path.join(backupDirectory, `globetales-${timestamp}.db`);

try {
  await mkdir(backupDirectory, { recursive: true });
  await prisma.country.count();
  await prisma.$executeRaw`VACUUM INTO ${backupPath}`;
  console.log(`Database backup created: ${backupPath}`);
} finally {
  await prisma.$disconnect();
}
