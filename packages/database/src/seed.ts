import { seedMedia } from './media';
import { seedDestinations } from './destinationSamples';
import { z } from 'zod';
import { PrismaClient, VerificationStatus } from '@prisma/client';

process.env.DATABASE_URL ??= 'file:../../../data/globetales.db';

const client = new PrismaClient();

async function main(prisma: import('@prisma/client').Prisma.TransactionClient) {
  const source = await prisma.dataSource.upsert({
    where: { slug: 'globetales-demonstration' },
    update: {},
    create: {
      slug: 'globetales-demonstration',
      title: 'GlobeTales demonstration dataset',
      publisher: 'GlobeTales',
      url: 'urn:globetales:demonstration',
      verificationStatus: VerificationStatus.DEMONSTRATION,
      notes: 'Unverified seed content for development only.',
    },
  });

  const countries = z
    .array(
      z.tuple([
        z.string().min(1),
        z.string().regex(/^[a-z-]+$/),
        z.string().min(1),
        z.string().regex(/^[A-Z]{3}$/),
      ]),
    )
    .length(11)
    .parse([
      ['India', 'india', 'Asia', 'INR'],
      ['China', 'china', 'Asia', 'CNY'],
      ['United Kingdom', 'united-kingdom', 'Europe', 'GBP'],
      ['Japan', 'japan', 'Asia', 'JPY'],
      ['Italy', 'italy', 'Europe', 'EUR'],
      ['United States', 'united-states', 'North America', 'USD'],
      ['Switzerland', 'switzerland', 'Europe', 'CHF'],
      ['Malaysia', 'malaysia', 'Asia', 'MYR'],
      ['United Arab Emirates', 'united-arab-emirates', 'Asia', 'AED'],
      ['Australia', 'australia', 'Oceania', 'AUD'],
      ['New Zealand', 'new-zealand', 'Oceania', 'NZD'],
    ]);

  for (const [name, slug, continent, currencyCode] of countries) {
    await prisma.country.upsert({
      where: { slug },
      update: {},
      create: {
        name,
        slug,
        continent,
        currencyCode,
        verificationStatus: VerificationStatus.DEMONSTRATION,
        sourceId: source.id,
      },
    });
  }

  const japan = await prisma.country.findUniqueOrThrow({ where: { slug: 'japan' } });

  const kyoto = await prisma.city.upsert({
    where: { countryId_slug: { countryId: japan.id, slug: 'kyoto' } },
    update: {},
    create: {
      countryId: japan.id,
      slug: 'kyoto',
      name: 'Kyoto',
      summary: 'A demonstration guide for temple gardens, craft and seasonal cuisine.',
      latitude: 35.0116,
      longitude: 135.7681,
      timezone: 'Asia/Tokyo',
      verificationStatus: VerificationStatus.DEMONSTRATION,
      sourceId: source.id,
    },
  });

  const tokyo = await prisma.city.upsert({
    where: { countryId_slug: { countryId: japan.id, slug: 'tokyo' } },
    update: {},
    create: {
      countryId: japan.id,
      slug: 'tokyo',
      name: 'Tokyo',
      summary: 'A demonstration guide to neighbourhood culture and contemporary Japan.',
      latitude: 35.6762,
      longitude: 139.6503,
      timezone: 'Asia/Tokyo',
      verificationStatus: VerificationStatus.DEMONSTRATION,
      sourceId: source.id,
    },
  });

  await seedDestinations(prisma, source.id);
  await seedMedia(prisma);
  const samples = await prisma.city.findMany({
    where: {
      sourceId: source.id,
      verificationStatus: 'DEMONSTRATION',
      OR: [
        { country: { slug: 'japan' }, slug: { in: ['kyoto', 'tokyo'] } },
        { country: { slug: 'united-kingdom' }, slug: { in: ['london', 'edinburgh'] } },
      ],
    },
  });
  const examples: Record<string, [string, number, number, number, number]> = {
    kyoto: ['JPY', 7000, 18000, 2000, 4500],
    tokyo: ['JPY', 9000, 22000, 2500, 5000],
    london: ['GBP', 9500, 19500, 2500, 5000],
    edinburgh: ['GBP', 7500, 14500, 1800, 4200],
  };
  for (const city of samples) {
    const [currencyCode, accommodationMinMinor, accommodationMaxMinor, foodMinMinor, foodMaxMinor] =
      examples[city.slug]!;
    const id = 'demo-' + city.slug + '-budget';
    const sample = {
      currencyCode,
      accommodationMinMinor,
      accommodationMaxMinor,
      foodMinMinor,
      foodMaxMinor,
      methodology:
        'Illustrative inputs per room per night and per traveller per day. No market survey.',
    };
    await prisma.dailyBudget.upsert({
      where: { id },
      update: {},
      create: { id, cityId: city.id, sourceId: source.id, ...sample },
    });
    await prisma.dailyBudget.updateMany({
      where: { id, cityId: city.id, verificationStatus: 'DEMONSTRATION', sourceId: source.id },
      data: sample,
    });
  }
  for (const city of [kyoto, tokyo]) {
    if (city.verificationStatus !== 'DEMONSTRATION' || city.sourceId !== source.id) continue;

    for (const month of [3, 4, 5]) {
      await prisma.monthlyClimate.upsert({
        where: { cityId_month: { cityId: city.id, month } },
        update: {},
        create: {
          cityId: city.id,
          month,
          averageHighCelsiusTenths: 180,
          averageLowCelsiusTenths: 90,
          verificationStatus: VerificationStatus.DEMONSTRATION,
          sourceId: source.id,
        },
      });
    }
    await prisma.bestVisitMonth.upsert({
      where: { cityId_month: { cityId: city.id, month: 4 } },
      update: {},
      create: {
        cityId: city.id,
        month: 4,
        rank: 1,
        reason: 'Demonstration seasonal recommendation.',
        verificationStatus: VerificationStatus.DEMONSTRATION,
        sourceId: source.id,
      },
    });

    await prisma.travelInsight.upsert({
      where: { cityId_category_rank: { cityId: city.id, category: 'planning', rank: 1 } },
      update: {},
      create: {
        cityId: city.id,
        category: 'planning',
        title: 'Demonstration advantage',
        body: 'Replace with verified planning insight.',
        advantage: true,
        rank: 1,
        verificationStatus: VerificationStatus.DEMONSTRATION,
        sourceId: source.id,
      },
    });
  }
}
try {
  await client.$transaction(main, { timeout: 60000 });
  console.log('Seeded demonstration records.');
} finally {
  await client.$disconnect();
}
