import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import records from '../../../data/sources/photographs.json';

export const photograph = z
  .strictObject({
    id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    kind: z.enum(['food', 'people', 'culture', 'destination']),
    author: z.string().trim().min(1),
    alt: z.string().trim().min(8),
    source: z
      .url()
      .regex(/^https:\/\/commons\.wikimedia\.org\/w\/index\.php\?title=File:[^&]+&oldid=\d+$/),
    original: z
      .url()
      .regex(
        /^https:\/\/upload\.wikimedia\.org\/wikipedia\/commons\/[a-f0-9]\/[a-f0-9]{2}\/[^/]+\.jpg$/,
      ),
    sha256: z.string().regex(/^[0-9a-f]{64}$/),
    licence: z.literal('CC0 1.0'),
    licenceUrl: z.literal('https://creativecommons.org/publicdomain/zero/1.0/'),
    reviewed: z.iso.date(),
    reviewer: z.string().trim().min(1),
    status: z.literal('RIGHTS_CLEARED'),
    width: z.number().int().min(480).max(1280),
  })
  .refine(
    (r) => r.original.split('/').pop() === r.source.split('File:')[1]?.split('&')[0],
    'Source and original must match',
  );
export const photographs = z
  .array(photograph)
  .refine((items) => new Set(items.map((i) => i.id)).size === items.length, 'Duplicate media ID')
  .parse(records);

export async function seedMedia(db: Prisma.TransactionClient) {
  for (const p of photographs) {
    const slug = 'commons-' + p.id;
    const source = await db.dataSource.upsert({
      where: { slug },
      update: {},
      create: {
        slug,
        title: p.alt,
        publisher: 'Wikimedia Commons',
        url: p.source,
        licenceUrl: p.licenceUrl,
        accessedAt: new Date(p.reviewed),
        verificationStatus: 'VERIFIED',
        notes: 'CC0 file page reviewed by ' + p.reviewer,
      },
    });
    const media = await db.mediaAsset.upsert({
      where: { id: slug },
      update: {},
      create: {
        id: slug,
        url: '/media/' + p.id + '-' + p.width + '.webp',
        thumbnailUrl: '/media/' + p.id + '-480.webp',
        altText: p.alt,
        photographer: p.author,
        attribution: p.author + ' · Wikimedia Commons · ' + p.licence,
        licenceName: p.licence,
        licenceUrl: p.licenceUrl,
        licenceStatus: p.status,
        verificationStatus: 'VERIFIED',
        sourceId: source.id,
      },
    });
    const mediaId = media.id;
    if (p.kind === 'food') {
      const dish = await db.dish.findUniqueOrThrow({ where: { slug: p.id } });
      const dishId = dish.id;
      await db.dishImage.upsert({
        where: { dishId_mediaId: { dishId, mediaId } },
        update: {},
        create: { dishId, mediaId, rank: 100 },
      });
    } else {
      const country = await db.country.findUniqueOrThrow({
        where: { slug: p.id === 'noodles' ? 'china' : 'japan' },
      });
      const countryId = country.id;
      const rank = p.kind === 'culture' ? 101 : 100;
      await db.countryImage.upsert({
        where: { countryId_mediaId: { countryId, mediaId } },
        update: {},
        create: { countryId, mediaId, rank },
      });
      if (country.slug === 'japan') {
        const { id: cityId } = await db.city.findUniqueOrThrow({
          where: { countryId_slug: { countryId, slug: 'kyoto' } },
        });
        await db.cityImage.upsert({
          where: { cityId_mediaId: { cityId, mediaId } },
          update: {},
          create: { cityId, mediaId, rank },
        });
      }
    }
  }
}
