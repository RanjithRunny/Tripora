import { discover, discoveryInput } from './discovery';
import type { PrismaClient } from '@globetales/database';
import { createGraphQLError } from 'graphql-yoga';
import { z } from 'zod';

const slug = z
  .string()
  .max(90)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const term = z
  .string()
  .trim()
  .min(1)
  .max(80)
  .refine((v) => !/[<>%_\\]/.test(v));
const page = z.object({
  limit: z.number().int().min(1).max(50),
  offset: z.number().int().min(0).max(1000),
  sort: z.enum(['ASC', 'DESC']),
  query: term.optional(),
});
const bySlug = z.object({ slug });
const location = z.object({ countrySlug: slug, citySlug: slug });
function parse<T>(schema: z.ZodType<T>, args: unknown) {
  const result = schema.safeParse(args);
  if (!result.success)
    throw createGraphQLError('Invalid query arguments', { extensions: { code: 'BAD_USER_INPUT' } });
  return result.data;
}
function options({ limit, offset, sort }: z.infer<typeof page>) {
  const direction = sort === 'ASC' ? ('asc' as const) : ('desc' as const);
  return { take: limit, skip: offset, orderBy: [{ name: direction }, { id: direction }] };
}
function cityFilter({ countrySlug, citySlug }: z.infer<typeof location>) {
  return { slug: citySlug, country: { slug: countrySlug } };
}

export function travelService(db: PrismaClient) {
  return {
    discovery(input: unknown) {
      return discover(db, parse(z.object({ input: discoveryInput }), input).input);
    },
    countries(input: unknown) {
      const a = parse(page.extend({ continent: term.optional() }), input);
      return db.country.findMany({
        ...options(a),
        where: {
          ...(a.continent && { continent: a.continent }),
          ...(a.query && { name: { contains: a.query } }),
        },
      });
    },
    country(input: unknown) {
      return db.country.findUnique({ where: parse(bySlug, input) });
    },
    cities(input: unknown) {
      const a = parse(page.extend({ countrySlug: slug.optional() }), input);
      return db.city.findMany({
        ...options(a),
        where: {
          ...(a.countrySlug && { country: { slug: a.countrySlug } }),
          ...(a.query && { name: { contains: a.query } }),
        },
      });
    },
    city(input: unknown) {
      return db.city.findFirst({
        where: cityFilter(parse(location, input)),
        include: { country: { select: { slug: true } } },
      });
    },
    dishes(input: unknown) {
      const a = parse(
        page.extend({ countrySlug: slug.optional(), citySlug: slug.optional() }),
        input,
      );
      return db.dish.findMany({
        ...options(a),
        where: {
          ...(a.query && { name: { contains: a.query } }),
          ...((a.citySlug || a.countrySlug) && {
            cities: {
              some: {
                city: {
                  ...(a.citySlug && { slug: a.citySlug }),
                  ...(a.countrySlug && { country: { slug: a.countrySlug } }),
                },
              },
            },
          }),
        },
      });
    },
    dish(input: unknown) {
      return db.dish.findUnique({ where: parse(bySlug, input) });
    },
    cityBudget(input: unknown) {
      const a = parse(
        location.extend({
          currencyCode: z
            .string()
            .regex(/^[A-Z]{3}$/)
            .optional(),
        }),
        input,
      );
      return db.dailyBudget.findMany({
        where: { city: cityFilter(a), ...(a.currencyCode && { currencyCode: a.currencyCode }) },
        orderBy: [{ effectiveFrom: 'desc' }, { id: 'asc' }],
        take: 50,
      });
    },
    cityClimate(input: unknown) {
      return db.monthlyClimate.findMany({
        where: { city: cityFilter(parse(location, input)) },
        orderBy: { month: 'asc' },
        take: 12,
      });
    },
    async search(input: unknown) {
      const a = parse(page.extend({ query: term }), input);
      const fields = { name: true, slug: true, sourceId: true, verificationStatus: true } as const;
      const name = { contains: a.query };
      const opts = { ...options(a), skip: 0, take: a.offset + a.limit };
      const [countries, cities, dishes, attractions] = await Promise.all([
        db.country.findMany({
          ...opts,
          where: { OR: [{ name }, { continent: name }] },
          select: fields,
        }),
        db.city.findMany({
          ...opts,
          where: { name },
          select: { ...fields, country: { select: { slug: true } } },
        }),
        db.dish.findMany({ ...opts, where: { name }, select: fields }),
        db.attraction.findMany({
          ...opts,
          where: { name },
          include: { city: { include: { country: true } } },
        }),
      ]);
      return [
        ...attractions.map((a) => ({
          ...a,
          kind: 'ATTRACTION',
          slug: a.city.slug,
          countrySlug: a.city.country.slug,
        })),
        ...countries.map((c) => ({ ...c, kind: 'COUNTRY' })),
        ...cities.map((c) => ({ ...c, kind: 'CITY', countrySlug: c.country.slug })),
        ...dishes.map((d) => ({ ...d, kind: 'DISH' })),
      ]
        .sort(
          (x, y) => (x.name < y.name ? -1 : x.name > y.name ? 1 : 0) * (a.sort === 'ASC' ? 1 : -1),
        )
        .slice(a.offset, a.offset + a.limit);
    },
  };
}
