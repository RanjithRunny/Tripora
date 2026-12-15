import { execFileSync } from 'node:child_process';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';
import { PrismaClient, VerificationStatus } from '@prisma/client';

const prisma = new PrismaClient();

beforeEach(async () => {
  await prisma.country.deleteMany();
  await prisma.dish.deleteMany();
  await prisma.dataSource.deleteMany();
});

afterAll(async () => prisma.$disconnect());

describe('GlobeTales database foundation', () => {
  it('enforces unique country slugs', async () => {
    await prisma.country.create({
      data: {
        name: 'Testland',
        slug: 'testland',
        continent: 'Europe',
        currencyCode: 'EUR',
        verificationStatus: VerificationStatus.DEMONSTRATION,
      },
    });
    await expect(
      prisma.country.create({
        data: { name: 'Duplicate', slug: 'testland', continent: 'Europe', currencyCode: 'EUR' },
      }),
    ).rejects.toThrow();
  });

  it('supports country-city-dish many-to-many relationships', async () => {
    const country = await prisma.country.create({
      data: { name: 'Japan', slug: 'japan-test', continent: 'Asia', currencyCode: 'JPY' },
    });
    const city = await prisma.city.create({
      data: {
        countryId: country.id,
        name: 'Tokyo',
        slug: 'tokyo-test',
        summary: 'Demonstration city',
      },
    });
    const dish = await prisma.dish.create({
      data: { name: 'Ramen', slug: 'ramen-test', description: 'Demonstration dish' },
    });
    await prisma.cityDish.create({ data: { cityId: city.id, dishId: dish.id, rank: 1 } });

    const result = await prisma.city.findUnique({
      where: { id: city.id },
      include: { country: true, dishes: { include: { dish: true } } },
    });
    expect(result?.country.slug).toBe('japan-test');
    expect(result?.dishes[0]?.dish.slug).toBe('ramen-test');
  });

  it('cascades city deletion from country deletion', async () => {
    const country = await prisma.country.create({
      data: { name: 'Cascade', slug: 'cascade-test', continent: 'Europe', currencyCode: 'EUR' },
    });
    const city = await prisma.city.create({
      data: { countryId: country.id, name: 'City', slug: 'cascade-city', summary: 'Cascade test' },
    });
    await prisma.country.delete({ where: { id: country.id } });
    expect(await prisma.city.findUnique({ where: { id: city.id } })).toBeNull();
  });
});

it('preserves reviewed climate data on repeat seeds', async () => {
  const run = (file: string) => execFileSync(process.execPath, ['--import', 'tsx', file]);
  run('src/seed.ts');
  const original = await prisma.monthlyClimate.findFirstOrThrow();
  await prisma.monthlyClimate.update({
    where: { id: original.id },
    data: { verificationStatus: 'VERIFIED', averageHighCelsiusTenths: 222 },
  });
  run('src/seed.ts');
  run('src/validate.ts');
  expect(await prisma.monthlyClimate.count()).toBe(6);
  expect(await prisma.city.count()).toBe(110);
  expect(await prisma.cityDish.count()).toBe(1100);
  expect(await prisma.monthlyClimate.findUnique({ where: { id: original.id } })).toMatchObject({
    verificationStatus: 'VERIFIED',
    averageHighCelsiusTenths: 222,
  });
}, 30000);
