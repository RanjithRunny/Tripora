import { z } from 'zod';

export const slug = z
  .string()
  .max(90)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const text = z.string().trim().min(1).max(4000);
const date = z.iso.date().refine((d) => d <= new Date().toISOString().slice(0, 10), 'Future date');
const currency = z.string().regex(/^[A-Z]{3}$/);
const rank = z.int32().positive();
const city = z.string().refine((value) => {
  const parts = value.split('/');
  return parts.length === 2 && parts.every((s) => slug.safeParse(s).success);
}, 'Expected country-slug/city-slug');
const review = {
  state: z.enum(['DRAFT', 'VERIFIED', 'PUBLISHED']),
  reviewer: text.optional(),
  reviewed: date.optional(),
  published: date.optional(),
};
const record = { ...review, source: slug.optional() };
const https = z
  .url({ protocol: /^https$/ })
  .refine((s) => {
    if (!URL.canParse(s)) return false;
    const url = new URL(s);
    return (
      !url.username &&
      !url.password &&
      url.hostname.includes('.') &&
      !/(^|\.)(localhost|invalid|test|local|example|example\.(org|com|net))$/.test(url.hostname) &&
      !/^\d+(?:\.\d+){3}$/.test(url.hostname)
    );
  }, 'Public HTTPS source required')
  .transform((s) => new URL(s).href);
const money = z.int32().nonnegative();
const temperature = z.int32().min(-1000).max(700);
export const schema = z.strictObject({
  sources: z.array(
    z.strictObject({ ...review, slug, title: text, publisher: text, url: https, accessed: date }),
  ),
  countries: z.array(
    z.strictObject({
      ...record,
      slug,
      name: text,
      continent: z.enum([
        'Africa',
        'Asia',
        'Europe',
        'North America',
        'South America',
        'Oceania',
        'Antarctica',
      ]),
      currencyCode: currency,
      tagline: text.optional(),
    }),
  ),
  cities: z.array(
    z.strictObject({
      ...record,
      slug,
      name: text,
      country: slug,
      summary: text.optional(),
      timezone: text.optional(),
      latitude: z.number().min(-90).max(90).optional(),
      longitude: z.number().min(-180).max(180).optional(),
    }),
  ),
  dishes: z.array(z.strictObject({ ...record, slug, name: text, description: text.optional() })),
  recommendations: z.array(z.strictObject({ ...record, city, dish: slug, rank: rank.max(10) })),
  attractions: z.array(
    z.strictObject({ ...record, city, rank, name: text, description: text.optional() }),
  ),
  media: z.array(
    z.strictObject({
      ...record,
      slug,
      rank,
      targets: z.array(z.string().regex(/^(country|dish|city):[a-z0-9/-]+$/)).min(1),
    }),
  ),
  budgets: z.array(
    z
      .strictObject({
        ...record,
        city,
        currencyCode: currency,
        effectiveFrom: date,
        methodology: text,
        validUntil: z.iso.date(),
        lodgingBasis: z.enum(['ROOM', 'PERSON_SHARING_DOUBLE']),
        accommodationMinMinor: money,
        accommodationMaxMinor: money,
        foodMinMinor: money,
        foodMaxMinor: money,
      })
      .refine(
        (b) =>
          b.validUntil >= b.effectiveFrom &&
          (b.lodgingBasis === 'ROOM' || b.accommodationMaxMinor <= 1073741823) &&
          b.accommodationMinMinor <= b.accommodationMaxMinor &&
          b.foodMinMinor <= b.foodMaxMinor,
        'Invalid budget range, validity or room conversion',
      ),
  ),
  climate: z.array(
    z
      .strictObject({
        ...record,
        city,
        month: z.int().min(1).max(12),
        averageLowCelsiusTenths: temperature,
        averageHighCelsiusTenths: temperature,
        rainfallMillimetres: z.int32().nonnegative().optional(),
      })
      .refine(
        (c) => c.averageLowCelsiusTenths <= c.averageHighCelsiusTenths,
        'Low cannot exceed high',
      ),
  ),
  insights: z.array(
    z.strictObject({
      ...record,
      city,
      rank,
      category: slug,
      title: text,
      body: text,
      advantage: z.boolean(),
    }),
  ),
});

export type Content = z.output<typeof schema>;
export type Kind = keyof Content;
export type Item = Content[Kind][number];
export const kinds = Object.keys(schema.shape) as Kind[];
export const cityKey = (c: Content['cities'][number]) => c.country + '/' + c.slug;

// Stable keys match the natural uniqueness constraints of the normalized tables.
export function identity(row: Item) {
  if ('country' in row) return cityKey(row);
  if ('slug' in row) return row.slug;
  if ('dish' in row) return row.city + ':' + row.dish;
  if ('month' in row) return row.city + ':' + row.month;
  if ('effectiveFrom' in row) return [row.city, row.currencyCode, row.effectiveFrom].join(':');
  if ('category' in row) return [row.city, row.category, row.rank].join(':');
  return row.city + ':' + row.rank;
}
