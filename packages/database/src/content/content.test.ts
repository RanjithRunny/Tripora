import { fileURLToPath } from 'node:url';
import { PrismaClient } from '@prisma/client';
import { expect, it } from 'vitest';
import { coverage } from './coverage';
import { importContent } from './import';
import { loadContent, validateContent } from './validate';
import { kinds, type Content } from './schema';
import { assets } from './validate';

const date = '2025-01-01';
const review = { state: 'VERIFIED', reviewer: 'Test fixture', reviewed: date } as const;
const row = { ...review, source: 'fixture' };
const local = { ...row, city: 'japan/kyoto' };
const fixture: Content = {
  sources: [
    {
      ...review,
      slug: 'fixture',
      title: 'Synthetic fixture',
      publisher: 'Test',
      url: 'https://fixtures.globetales.dev/test',
      accessed: date,
    },
    {
      ...review,
      slug: 'image',
      title: 'Test photo',
      publisher: 'Test',
      url: assets.get('kinkaku')!.source,
      accessed: date,
    },
  ],
  countries: [{ ...row, slug: 'japan', name: 'Fixture', continent: 'Asia', currencyCode: 'JPY' }],
  cities: [{ ...row, country: 'japan', slug: 'kyoto', name: 'Fixture', summary: 'Test' }],
  dishes: [{ ...row, slug: 'test', name: 'Test', description: 'Test' }],
  recommendations: [{ ...local, dish: 'test', rank: 1 }],
  attractions: [{ ...local, name: 'Test', description: 'Test', rank: 1 }],
  media: [
    {
      ...review,
      source: 'image',
      slug: 'kinkaku',
      targets: ['country:japan', 'city:japan/kyoto'],
      rank: 1,
    },
  ],
  budgets: [
    {
      ...local,
      currencyCode: 'JPY',
      effectiveFrom: date,
      lodgingBasis: 'PERSON_SHARING_DOUBLE',
      methodology: 'Test double occupancy',
      validUntil: '2025-04-01',
      accommodationMinMinor: 10,
      accommodationMaxMinor: 20,
      foodMinMinor: 1,
      foodMaxMinor: 2,
    },
  ],
  climate: [{ ...local, month: 1, averageHighCelsiusTenths: 10, averageLowCelsiusTenths: -5 }],
  insights: [{ ...local, rank: 1, title: 'Test', body: 'Test', category: 'tip', advantage: true }],
};

it('loads all editorial files without relying on the application database', () => {
  const data = loadContent(fileURLToPath(new URL('../../../../data/content/', import.meta.url)));
  expect(coverage(data).countries).toHaveLength(11);
  const reviewed = new Set(
    data.recommendations.filter((r) => r.state !== 'DRAFT').map((r) => r.city + '/' + r.rank),
  );
  expect(coverage(data).completed.recommendations.count).toBeLessThanOrEqual(reviewed.size);
});
it('counts reviewed recommendations separately from complete cities and reports partial months', () => {
  const data = validateContent(fixture);
  const report = coverage(data);
  expect(report.completed.recommendations.count).toBe(1);
  expect(report.completed.cities.count).toBe(0);
  expect(report.countries.find((c) => c.slug === 'japan')!.cities[0]!.missingMonths).toHaveLength(
    11,
  );
  data.recommendations = [{ city: local.city, dish: 'test', rank: 1, state: 'DRAFT' }];
  expect(coverage(data).completed.recommendations.count).toBe(0);
  expect(coverage(data).missing.sources).toEqual(['recommendations:japan/kyoto:test']);
});
const invalid: Record<string, (data: Content) => void> = {
  slug: (d) => {
    d.cities[0]!.slug = 'Not Valid';
  },
  orphan: (d) => {
    d.recommendations[0]!.dish = 'missing';
  },
  duplicate: (d) => d.climate.push(d.climate[0]!),
  rank: (d) => {
    d.recommendations[0]!.rank = 11;
  },
  expiredRange: (d) => {
    d.budgets[0]!.validUntil = '2024-12-31';
  },
  doubleOverflow: (d) => {
    d.budgets[0]!.accommodationMaxMinor = 2147483647;
  },
  price: (d) => {
    d.budgets[0]!.foodMinMinor = 3;
  },
  url: (d) => {
    d.sources[0]!.url = 'http://example.org';
  },
  attribution: (d) => {
    d.media[0]!.source = 'fixture';
  },
  licence: (d) => {
    d.media[0]!.slug = 'unknown';
  },
  attachment: (d) => d.media[0]!.targets.push('country:japan'),
  provenance: (d) => {
    delete d.countries[0]!.source;
  },
  dependency: (d) => {
    d.sources[0]!.state = 'DRAFT';
  },
  reviewer: (d) => {
    delete d.countries[0]!.reviewer;
  },
  chronology: (d) => {
    d.cities[0]!.reviewed = '2024-01-01';
  },
  premature: (d) => {
    Object.assign(d.cities[0]!, { state: 'PUBLISHED', published: date });
  },
};
it.each(Object.entries(invalid))('rejects invalid %s', (_, change) => {
  const data = structuredClone(fixture);
  change(data);
  expect(() => validateContent(data)).toThrow();
});
it('stages, rolls back conflicts and publishes once with intact relationships', async () => {
  const db = new PrismaClient();
  try {
    const data = structuredClone(fixture);
    const draft = {
      ...data,
      countries: [{ ...data.countries[0]!, state: 'DRAFT' }],
      cities: [],
      media: [],
      recommendations: [],
      attractions: [],
      budgets: [],
      climate: [],
      insights: [],
    };
    await importContent(db, draft);
    expect((await importContent(db, data)).updated).toBe(1);
    expect(await db.country.count()).toBe(0);
    const before = await db.contentEntry.findMany({ orderBy: { key: 'asc' } });
    expect((await importContent(db, data)).unchanged).toBe(11);
    expect(await db.contentEntry.findMany({ orderBy: { key: 'asc' } })).toEqual(before);
    await expect(importContent(db, draft)).rejects.toThrow('Missing previously');
    for (const k of kinds)
      for (const r of data[k]) {
        r.state = 'PUBLISHED';
        r.published = date;
      }
    const conflict = await db.dish.create({
      data: { slug: 'test', name: 'Conflict', description: 'Test' },
    });
    await expect(importContent(db, data)).rejects.toThrow();
    expect(await db.country.count()).toBe(0);
    expect(await db.contentEntry.count({ where: { state: 'PUBLISHED' } })).toBe(0);
    await db.dish.delete({ where: { id: conflict.id } });
    expect((await importContent(db, data)).published).toBe(11);
    expect((await importContent(db, data)).unchanged).toBe(11);
    expect(await db.cityDish.count()).toBe(1);
    const menu = await db.cityDish.findFirstOrThrow({ include: { city: true, dish: true } });
    expect(menu.city.slug).toBe('kyoto');
    expect(menu.dish.slug).toBe('test');
    expect(menu.rank).toBe(1);
    expect(await db.cityImage.count()).toBe(1);
    expect(await db.countryImage.count()).toBe(1);
    expect(await db.dailyBudget.findFirst()).toMatchObject({
      verificationStatus: 'ESTIMATED',
      accommodationMinMinor: 20,
      accommodationMaxMinor: 40,
      verifiedAt: new Date(date),
      validUntil: new Date('2025-04-01'),
      sourceId: 'sources:fixture',
    });
    await expect(importContent(db, fixture)).rejects.toThrow('immutable');
  } finally {
    await db.$disconnect();
  }
});
