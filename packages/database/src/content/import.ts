import { createHash } from 'node:crypto';
import type { Prisma, PrismaClient } from '@prisma/client';
import { identity, kinds, type Content, type Item } from './schema';
import { assets, validateContent } from './validate';

function entry(kind: string, row: Item) {
  const key = kind + ':' + identity(row);
  const payload = JSON.parse(JSON.stringify(row)) as Prisma.InputJsonObject;
  const digest = createHash('sha256')
    .update(JSON.stringify([payload, 'targets' in row ? assets.get(row.slug) : null]))
    .digest('hex');
  return { key, kind, payload, digest, state: row.state };
}

// Only new, explicitly published records reach the API-facing tables.
// A foreign uniqueness conflict rolls back staging and publication together.
async function publish(tx: Prisma.TransactionClient, data: Content, keys: Set<string>) {
  const live = (kind: string, row: Item) =>
    keys.has(kind + ':' + identity(row)) && row.state === 'PUBLISHED';
  const provenance = (r: { source?: string | undefined }) =>
    ({ verificationStatus: 'VERIFIED', sourceId: 'sources:' + r.source }) as const;
  for (const r of data.sources.filter((r) => live('sources', r))) {
    await tx.dataSource.create({
      data: {
        id: 'sources:' + r.slug,
        slug: r.slug,
        title: r.title,
        publisher: r.publisher,
        url: r.url,
        accessedAt: new Date(r.accessed),
        verificationStatus: 'VERIFIED',
      },
    });
  }
  for (const r of data.countries.filter((r) => live('countries', r))) {
    await tx.country.create({
      data: {
        id: 'country:' + r.slug,
        slug: r.slug,
        name: r.name,
        continent: r.continent,
        currencyCode: r.currencyCode,
        tagline: r.tagline ?? null,
        ...provenance(r),
      },
    });
  }
  for (const r of data.cities.filter((r) => live('cities', r))) {
    await tx.city.create({
      data: {
        id: 'city:' + identity(r),
        countryId: 'country:' + r.country,
        slug: r.slug,
        name: r.name,
        summary: r.summary!,
        timezone: r.timezone ?? null,
        latitude: r.latitude ?? null,
        longitude: r.longitude ?? null,
        ...provenance(r),
      },
    });
  }
  for (const r of data.dishes.filter((r) => live('dishes', r))) {
    await tx.dish.create({
      data: {
        id: 'dish:' + r.slug,
        slug: r.slug,
        name: r.name,
        description: r.description!,
        ...provenance(r),
      },
    });
  }
  for (const r of data.recommendations.filter((r) => live('recommendations', r))) {
    await tx.cityDish.create({
      data: {
        cityId: 'city:' + r.city,
        dishId: 'dish:' + r.dish,
        rank: r.rank,
        isFeatured: r.rank === 1,
      },
    });
  }
  for (const r of data.attractions.filter((r) => live('attractions', r))) {
    await tx.attraction.create({
      data: {
        id: 'attraction:' + identity(r),
        cityId: 'city:' + r.city,
        name: r.name,
        rank: r.rank,
        description: r.description!,
        ...provenance(r),
      },
    });
  }
  for (const r of data.budgets.filter((r) => live('budgets', r))) {
    const occupancy = r.lodgingBasis === 'ROOM' ? 1 : 2;
    await tx.dailyBudget.create({
      data: {
        id: 'budget:' + identity(r),
        cityId: 'city:' + r.city,
        currencyCode: r.currencyCode,
        effectiveFrom: new Date(r.effectiveFrom),
        methodology: r.methodology,
        verifiedAt: new Date(r.reviewed!),
        validUntil: new Date(r.validUntil),
        accommodationMinMinor: r.accommodationMinMinor * occupancy,
        accommodationMaxMinor: r.accommodationMaxMinor * occupancy,
        foodMinMinor: r.foodMinMinor,
        foodMaxMinor: r.foodMaxMinor,
        ...provenance(r),
        verificationStatus: 'ESTIMATED',
      },
    });
  }
  for (const r of data.climate.filter((r) => live('climate', r))) {
    await tx.monthlyClimate.create({
      data: {
        id: 'climate:' + identity(r),
        cityId: 'city:' + r.city,
        month: r.month,
        averageHighCelsiusTenths: r.averageHighCelsiusTenths,
        averageLowCelsiusTenths: r.averageLowCelsiusTenths,
        rainfallMillimetres: r.rainfallMillimetres ?? null,
        ...provenance(r),
      },
    });
  }
  for (const r of data.insights.filter((r) => live('insights', r))) {
    await tx.travelInsight.create({
      data: {
        id: 'insight:' + identity(r),
        cityId: 'city:' + r.city,
        category: r.category,
        rank: r.rank,
        title: r.title,
        body: r.body,
        advantage: r.advantage,
        ...provenance(r),
      },
    });
  }
  for (const r of data.media.filter((r) => live('media', r))) {
    const p = assets.get(r.slug)!;
    const mediaId = 'commons-' + p.id;
    await tx.mediaAsset.create({
      data: {
        id: mediaId,
        url: '/media/' + p.id + '-' + p.width + '.webp',
        thumbnailUrl: '/media/' + p.id + '-480.webp',
        altText: p.alt,
        photographer: p.author,
        attribution: p.author + ' · Wikimedia Commons · ' + p.licence,
        licenceStatus: p.status,
        licenceName: p.licence,
        licenceUrl: p.licenceUrl,
        ...provenance(r),
      },
    });
    for (const target of r.targets) {
      const link = { mediaId, rank: r.rank };
      if (target.startsWith('country:'))
        await tx.countryImage.create({ data: { ...link, countryId: target } });
      else if (target.startsWith('city:'))
        await tx.cityImage.create({ data: { ...link, cityId: target } });
      else await tx.dishImage.create({ data: { ...link, dishId: target } });
    }
  }
}

export async function importContent(db: PrismaClient, input: unknown) {
  const data = validateContent(input);
  const entries = kinds.flatMap((kind) => data[kind].map((row) => entry(kind, row)));
  return db.$transaction(
    async (tx) => {
      const existing = await tx.contentEntry.findMany({
        select: { key: true, digest: true, state: true },
      });
      const previous = new Map(existing.map((r) => [r.key, r]));
      const changes = entries.filter((r) => previous.get(r.key)?.digest !== r.digest);
      const keys = new Set(entries.map((r) => r.key));
      for (const old of existing) {
        if (!keys.has(old.key))
          throw new Error(
            'Missing previously imported record ' + old.key + '; automatic removal is disabled',
          );
      }
      const additions = changes.filter((r) => !previous.has(r.key));
      for (const record of changes) {
        const old = previous.get(record.key);
        if (!old) continue;
        if (old.state === 'PUBLISHED')
          throw new Error('Published record is immutable: ' + record.key);
        await tx.contentEntry.update({ where: { key: record.key }, data: record });
      }
      if (additions.length) await tx.contentEntry.createMany({ data: additions });
      await publish(tx, data, new Set(changes.map((r) => r.key)));
      return {
        inserted: additions.length,
        updated: changes.length - additions.length,
        unchanged: entries.length - changes.length,
        published: changes.filter((r) => r.state === 'PUBLISHED').length,
      };
    },
    { timeout: 60000 },
  );
}
