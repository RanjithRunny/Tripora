import { locate } from './weather';
import type { weatherService } from './weather';
import type { exchangeProvider } from './exchange';
import { dishProfile } from './cuisine';
import DataLoader from 'dataloader';
import type { PrismaClient } from '@globetales/database';
import { travelService } from './service';

function group<T>(fetchRows: (ids: string[]) => Promise<T[]>, key: (row: T) => string) {
  return new DataLoader<string, T[]>(async (ids) => {
    const groups = new Map<string, T[]>();
    for (const row of await fetchRows([...ids])) {
      const id = key(row);
      const bucket = groups.get(id) ?? [];
      if (bucket.length < 50) bucket.push(row);
      groups.set(id, bucket);
    }
    return ids.map((id) => groups.get(id) ?? []);
  });
}

export function context(
  db: PrismaClient,
  rates: ReturnType<typeof exchangeProvider>,
  weather: ReturnType<typeof weatherService>,
) {
  return {
    service: travelService(db),
    rates,
    weather,
    budgetCities: () =>
      db.city.findMany({
        where: { budgets: { some: {} } },
        orderBy: [{ name: 'asc' }, { id: 'asc' }],
        take: 150,
      }),
    sources: group(
      (ids) => db.dataSource.findMany({ where: { id: { in: ids } } }),
      (r) => r.id,
    ),
    countries: group(
      (ids) => db.country.findMany({ where: { id: { in: ids } } }),
      (r) => r.id,
    ),
    cities: group(
      (ids) => db.city.findMany({ where: { countryId: { in: ids } }, orderBy: { name: 'asc' } }),
      (r) => r.countryId,
    ),
    dishes: group(
      (ids) =>
        db.cityDish.findMany({
          where: { cityId: { in: ids } },
          orderBy: { rank: 'asc' },
          include: { dish: true },
        }),
      (r) => r.cityId,
    ),
    attractions: group(
      (ids) => db.attraction.findMany({ where: { cityId: { in: ids } }, orderBy: { rank: 'asc' } }),
      (r) => r.cityId,
    ),
    budgets: group(
      (ids) =>
        db.dailyBudget.findMany({
          where: { cityId: { in: ids } },
          orderBy: { effectiveFrom: 'desc' },
        }),
      (r) => r.cityId,
    ),
    climates: group(
      (ids) =>
        db.monthlyClimate.findMany({ where: { cityId: { in: ids } }, orderBy: { month: 'asc' } }),
      (r) => r.cityId,
    ),
    insights: group(
      (ids) =>
        db.travelInsight.findMany({ where: { cityId: { in: ids } }, orderBy: { rank: 'asc' } }),
      (r) => r.cityId,
    ),
    bestVisitMonths: group(
      (ids) =>
        db.bestVisitMonth.findMany({ where: { cityId: { in: ids } }, orderBy: { rank: 'asc' } }),
      (r) => r.cityId,
    ),
    countryImages: group(
      (ids) =>
        db.countryImage.findMany({
          where: { countryId: { in: ids } },
          orderBy: { rank: 'asc' },
          include: { media: true },
        }),
      (r) => r.countryId,
    ),
    cityImages: group(
      (ids) =>
        db.cityImage.findMany({
          where: { cityId: { in: ids } },
          orderBy: { rank: 'asc' },
          include: { media: true },
        }),
      (r) => r.cityId,
    ),
    dishCities: group(
      (ids) =>
        db.cityDish.findMany({
          where: { dishId: { in: ids } },
          orderBy: [{ rank: 'asc' }, { city: { name: 'asc' } }],
          include: { city: true },
        }),
      (r) => r.dishId,
    ),
    dishImages: group(
      (ids) =>
        db.dishImage.findMany({
          where: { dishId: { in: ids } },
          orderBy: { rank: 'asc' },
          include: { media: true },
        }),
      (r) => r.dishId,
    ),
  };
}
type Context = ReturnType<typeof context>;
type Row = { id: string };
const provenance = {
  source: async (row: { sourceId: string | null }, _: unknown, c: Context) =>
    row.sourceId ? (await c.sources.load(row.sourceId))[0] : null,
};
function query(key: keyof Context['service']) {
  return (_: unknown, args: unknown, c: Context) => c.service[key](args);
}
const images =
  (key: 'countryImages' | 'cityImages' | 'dishImages') =>
  async (row: Row, _: unknown, c: Context) =>
    (await c[key].load(row.id)).map((i) => i.media);
export const resolvers = {
  Query: {
    cityWeather: async (_: unknown, args: unknown, c: Context) =>
      c.weather.forecast(await c.service.city(args)),
    climateHistory: async (_: unknown, args: unknown, c: Context) =>
      c.weather.history(await c.service.city(args)),
    exchangeRates: (_: unknown, args: unknown, c: Context) => c.rates(),
    budgetCities: (_: unknown, args: unknown, c: Context) => c.budgetCities(),
    countries: query('countries'),
    country: query('country'),
    cities: query('cities'),
    city: query('city'),
    dishes: query('dishes'),
    dish: query('dish'),
    search: query('search'),
    discovery: query('discovery'),
    cityBudget: query('cityBudget'),
    cityClimate: query('cityClimate'),
  },
  Country: {
    ...provenance,
    images: images('countryImages'),
    cities: (row: Row, _: unknown, c: Context) => c.cities.load(row.id),
  },
  City: {
    point: async (row: import('@globetales/database').City, _: unknown, c: Context) => {
      const country = (await c.countries.load(row.countryId))[0];
      if (!country) return null;
      const point = locate({ ...row, country });
      return (
        point && {
          ...point,
          name: row.name,
          path: '/destinations/' + country.slug + '/' + row.slug,
          country: false,
        }
      );
    },
    ...provenance,
    images: images('cityImages'),
    country: async (row: { countryId: string }, _: unknown, c: Context) =>
      (await c.countries.load(row.countryId))[0],
    dishes: (row: Row, _: unknown, c: Context) => c.dishes.load(row.id),
    attractions: (row: Row, _: unknown, c: Context) => c.attractions.load(row.id),
    budgets: (row: Row, _: unknown, c: Context) => c.budgets.load(row.id),
    climates: (row: Row, _: unknown, c: Context) => c.climates.load(row.id),
    insights: (row: Row, _: unknown, c: Context) => c.insights.load(row.id),
    bestVisitMonths: (row: Row, _: unknown, c: Context) => c.bestVisitMonths.load(row.id),
  },
  Dish: {
    ...provenance,
    profile: dishProfile,
    cities: async (row: Row, _: unknown, c: Context) =>
      (await c.dishCities.load(row.id)).map((link) => link.city),
    images: images('dishImages'),
  },
  DailyBudget: {
    ...provenance,
    verifiedAt: (row: { verifiedAt: Date | null }) => row.verifiedAt?.toISOString(),
    validUntil: (row: { validUntil: Date | null }) => row.validUntil?.toISOString(),
    effectiveFrom: (row: { effectiveFrom: Date | null }) => row.effectiveFrom?.toISOString(),
  },
  SearchResult: provenance,
  Attraction: provenance,
  MediaAsset: provenance,
  MonthlyClimate: provenance,
  TravelInsight: provenance,
  BestVisitMonth: provenance,
};
