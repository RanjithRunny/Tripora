import { z } from 'zod';
import type { PrismaClient, VerificationStatus } from '@globetales/database';
import { locate } from './weather';
import evidence from '../../../data/sources/dietary-reviews.json';

const diet = z.enum(['VEGAN', 'VEGETARIAN', 'HALAL']);
const reviews = z
  .array(
    z.strictObject({
      dish: z.string().min(1),
      diet,
      source: z.url({ protocol: /^https$/ }),
      reviewedAt: z.iso.date(),
      verificationStatus: z.literal('VERIFIED'),
    }),
  )
  .parse(evidence);
const kind = z.enum(['CITY', 'COUNTRY', 'DISH', 'ATTRACTION']);
export const discoveryInput = z
  .strictObject({
    query: z
      .string()
      .trim()
      .max(80)
      .regex(/^[^<>%_\\]*$/)
      .default(''),
    kind: kind.optional(),
    country: z
      .string()
      .max(90)
      .regex(/^[a-z0-9-]+$/)
      .optional(),
    continent: z.string().trim().min(1).max(50).optional(),
    month: z.int().min(1).max(12).optional(),
    style: z.enum(['Budget', 'Comfortable', 'Luxury']).optional(),
    currency: z
      .string()
      .regex(/^[A-Z]{3}$/)
      .optional(),
    maximum: z.number().nonnegative().max(1e9).optional(),
    diet: diet.optional(),
    sort: z.enum(['EDITORIAL', 'NAME', 'BUDGET']).default('EDITORIAL'),
    saved: z.array(z.string().max(400)).max(500).optional(),
    limit: z.int().min(1).max(50).default(12),
    offset: z.int().min(0).max(10000).default(0),
  })
  .refine((a) => a.currency || (a.maximum === undefined && a.sort !== 'BUDGET'));

type Item = {
  kind: z.infer<typeof kind>;
  name: string;
  path: string;
  rank: number;
  verificationStatus: VerificationStatus;
  location?: string;
  daily?: number;
  currency?: string;
};
type Pin = { name: string; path: string; latitude: number; longitude: number; country: boolean };
// Illustrative editorial order, independent of prices and verification.
const picks = [
  'japan/kyoto',
  'united-kingdom/edinburgh',
  'india/jaipur',
  'italy/rome',
  'japan/tokyo',
  'united-kingdom/london',
];
export async function discover(db: PrismaClient, a: z.output<typeof discoveryInput>) {
  const now = new Date();
  const today = new Date(now.toISOString().slice(0, 10));
  const eligible = a.diet
    ? reviews
        .filter((r) => r.diet === a.diet && Date.parse(r.reviewedAt) <= now.getTime())
        .map((r) => r.dish)
    : undefined;
  const country = {
    ...(a.country && { slug: a.country }),
    ...(a.continent && { continent: a.continent }),
  };
  const dish = eligible ? { slug: { in: eligible } } : {};
  const name = { contains: a.query };
  const priced = !!(a.style || a.currency);
  const budget = {
    ...(a.currency && { currencyCode: a.currency }),
    AND: [
      { OR: [{ validUntil: null }, { validUntil: { gte: today } }] },
      { OR: [{ effectiveFrom: null }, { effectiveFrom: { lte: now } }] },
    ],
  };
  const scoped = !!(priced || eligible || a.month);
  const wantDishes = !a.kind || a.kind === 'DISH';
  const wantAttractions = !a.kind || a.kind === 'ATTRACTION';
  const rows = await db.city.findMany({
    where: {
      country,
      ...(a.month && { bestVisitMonths: { some: { month: a.month } } }),
      ...(eligible && { dishes: { some: { dish } } }),
      ...(priced && { budgets: { some: budget } }),
      OR: [
        { name },
        { country: { OR: [{ name }, { continent: name }] } },
        { attractions: { some: { name } } },
        { dishes: { some: { dish: { ...dish, name } } } },
      ],
    },
    orderBy: [{ name: 'asc' }, { id: 'asc' }],
    include: {
      country: true,
      budgets: { where: budget, orderBy: [{ effectiveFrom: 'desc' }, { id: 'asc' }], take: 1 },
      attractions: {
        where: { name, NOT: { name: 'Demonstration landmark' } },
        select: { id: true, name: true, verificationStatus: true, rank: true },
        ...(!wantAttractions && { take: 0 }),
      },
      dishes: {
        where: { dish: { ...dish, name } },
        select: {
          rank: true,
          dish: { select: { slug: true, name: true, verificationStatus: true } },
        },
        ...(!wantDishes && { take: 0 }),
      },
    },
  });
  const items = new Map<string, Item>(),
    points = new Map<string, Pin>();
  const saved = a.saved && new Set(a.saved);
  function add(i: Item, p?: Pin) {
    if ((a.kind && a.kind !== i.kind) || (saved && !saved.has(i.path))) return;
    const prev = items.get(i.path);
    if (
      !prev ||
      (a.currency && (i.daily ?? Infinity) < (prev.daily ?? Infinity)) ||
      (i.daily === prev.daily && i.rank < prev.rank)
    )
      items.set(i.path, i);
    if (p && !points.has(p.path)) points.set(p.path, p);
  }
  const matches = (s: string) => s.toLowerCase().includes(a.query.toLowerCase());
  for (const c of rows) {
    const b = c.budgets[0];
    const factor = { Budget: 7, Comfortable: 10, Luxury: 20 }[a.style ?? 'Comfortable'];
    const digits = b
      ? (new Intl.NumberFormat('en', {
          style: 'currency',
          currency: b.currencyCode,
        }).resolvedOptions().maximumFractionDigits ?? 2)
      : 2;
    const daily = b
      ? (Math.round((b.accommodationMinMinor * factor) / 10) +
          Math.round((b.foodMinMinor * factor) / 10)) /
        10 ** digits
      : undefined;
    if (a.maximum !== undefined && (daily === undefined || daily > a.maximum)) continue;
    const linkedBudget = a.currency && daily !== undefined ? { daily, currency: a.currency } : {};
    const base = '/destinations/' + c.country.slug;
    const key = c.country.slug + '/' + c.slug;
    const path = base + '/' + c.slug;
    const index = picks.indexOf(key),
      rank = index < 0 ? 100 : index;
    const pos = locate(c);
    const pin = pos && { ...pos, name: c.name, path, country: false };
    if (matches(c.name))
      add(
        {
          path,
          name: c.name,
          kind: 'CITY',
          rank,
          location: c.country.name,
          verificationStatus: c.verificationStatus,
          ...(daily !== undefined && b ? { daily, currency: b.currencyCode } : {}),
        },
        pin,
      );
    if (matches(c.country.name) || matches(c.country.continent))
      add(
        {
          path: base,
          name: c.country.name,
          kind: 'COUNTRY',
          ...linkedBudget,
          rank: 200 + rank,
          location: c.country.continent,
          verificationStatus: c.country.verificationStatus,
        },
        pin && { ...pin, name: c.country.name, path: base, country: true },
      );
    for (const t of c.attractions)
      add({
        path: path + '#place-' + encodeURIComponent(t.id),
        name: t.name,
        location: c.name,
        kind: 'ATTRACTION',
        ...linkedBudget,
        rank: 400 + t.rank,
        verificationStatus: t.verificationStatus,
      });
    for (const d of c.dishes)
      add({
        path: '/food/' + d.dish.slug,
        name: d.dish.name,
        kind: 'DISH',
        ...linkedBudget,
        rank: 500 + d.rank,
        verificationStatus: d.dish.verificationStatus,
      });
  }
  if (!scoped && (!a.kind || a.kind === 'COUNTRY' || wantDishes)) {
    if (!a.kind || a.kind === 'COUNTRY')
      for (const c of await db.country.findMany({
        where: { ...country, OR: [{ name }, { continent: name }] },
      }))
        add({
          path: '/destinations/' + c.slug,
          name: c.name,
          kind: 'COUNTRY',
          rank: 300,
          location: c.continent,
          verificationStatus: c.verificationStatus,
        });
    if (wantDishes && !a.continent && !a.country)
      for (const d of await db.dish.findMany({ where: { name } }))
        add({
          path: '/food/' + d.slug,
          name: d.name,
          kind: 'DISH',
          rank: 1000,
          verificationStatus: d.verificationStatus,
        });
  }
  const sorted = [...items.values()].sort(
    (x, y) =>
      (a.sort === 'EDITORIAL'
        ? x.rank - y.rank
        : a.sort === 'BUDGET'
          ? (x.daily ?? Infinity) - (y.daily ?? Infinity)
          : 0) ||
      x.name.localeCompare(y.name, 'en') ||
      x.path.localeCompare(y.path),
  );
  return {
    total: sorted.length,
    items: sorted.slice(a.offset, a.offset + a.limit),
    points: [...points.values()],
  };
}
