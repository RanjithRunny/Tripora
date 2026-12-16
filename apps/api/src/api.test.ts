import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { PrismaClient } from '@globetales/database';
import { createApi } from './server';
import { config } from './config';
const db = new PrismaClient();
const settings = config({ NODE_ENV: 'test' });
const api = createApi(db, settings);
const send = (query: string, server = api) =>
  server.fetch('http://localhost/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: settings.WEB_URL },
    body: JSON.stringify({ query }),
  });
beforeAll(async () => {
  const source = await db.dataSource.create({
    data: { slug: 'example', title: 'Fixture', url: 'urn:fixture' },
  });
  await db.country.create({
    data: {
      name: 'Testland',
      slug: 'testland',
      continent: 'Europe',
      currencyCode: 'EUR',
      sourceId: source.id,
      cities: {
        create: {
          slug: 'town',
          name: 'Town',
          summary: 'Fixture',
          attractions: { create: { name: 'Museum', description: 'Fixture', rank: 1 } },
          bestVisitMonths: { create: { month: 4, rank: 1 } },
          dishes: {
            create: {
              rank: 1,
              dish: { create: { slug: 'soup', name: 'Soup', description: 'Demo' } },
            },
          },
          climates: { create: { month: 3 } },
          budgets: {
            create: {
              currencyCode: 'EUR',
              accommodationMinMinor: 1,
              accommodationMaxMinor: 2,
              foodMinMinor: 3,
              foodMaxMinor: 4,
            },
          },
        },
      },
    },
  });
  await db.country.create({
    data: { name: 'Alpha', slug: 'alpha', continent: 'Europe', currencyCode: 'EUR' },
  });
});
afterAll(() => db.$disconnect());
describe('Yoga with migrated SQLite', () => {
  it('filters SQLite discovery, groups nearby results and validates pagination', async () => {
    const query = async (input: string) =>
      (
        await send('{discovery(input:{' + input + '}){total items{kind name daily currency path}}}')
      ).json();
    expect(await query('query:"Muse"')).toMatchObject({
      data: { discovery: { total: 1, items: [{ kind: 'ATTRACTION', name: 'Museum' }] } },
    });
    expect(
      await query(
        'country:"testland" continent:"Europe" month:4 currency:"EUR" maximum:0.08 style:Luxury kind:CITY sort:BUDGET',
      ),
    ).toMatchObject({
      data: { discovery: { total: 1, items: [{ name: 'Town', daily: 0.08, currency: 'EUR' }] } },
    });
    for (const filter of ['month:5', 'currency:"EUR" maximum:0.03', 'diet:VEGAN', 'saved:[]'])
      expect(await query(filter)).toMatchObject({ data: { discovery: { total: 0 } } });
    expect(await query('limit:1 offset:1 sort:NAME')).toMatchObject({
      data: { discovery: { total: 5, items: [{ name: 'Museum' }] } },
    });
    for (const bad of ['limit:51', 'offset:-1', 'month:13', 'maximum:3', 'query:"%"'])
      expect(await query(bad)).toMatchObject({
        errors: [{ extensions: { code: 'BAD_USER_INPUT' } }],
      });
  });
  it('isolates weather unavailability and validates destination keys', async () => {
    const response = await send(
      '{cityWeather(countrySlug:"testland",citySlug:"town"){stale} climateHistory(countrySlug:"testland",citySlug:"town"){period}}',
    );
    expect(await response.json()).toEqual({ data: { cityWeather: null, climateHistory: null } });
    const bad = await send('{cityWeather(countrySlug:"bad!",citySlug:"town"){temperature}}');
    expect(await bad.json()).toMatchObject({
      errors: [{ extensions: { code: 'BAD_USER_INPUT' } }],
    });
  });
  it('returns city estimates with validity and source fields', async () => {
    const response = await send(
      '{budgetCities{slug country{slug} budgets{currencyCode methodology verifiedAt validUntil source{title}}}}',
    );
    expect(await response.json()).toEqual({
      data: {
        budgetCities: [
          {
            slug: 'town',
            country: { slug: 'testland' },
            budgets: [
              {
                currencyCode: 'EUR',
                methodology: null,
                verifiedAt: null,
                validUntil: null,
                source: null,
              },
            ],
          },
        ],
      },
    });
  });
  it('serves health, CORS and a bounded sorted page', async () => {
    expect((await api.fetch('http://localhost/health')).status).toBe(200);
    const response = await send('{countries(continent:"Europe",limit:1,offset:1,sort:DESC){slug}}');
    expect(response.headers.get('access-control-allow-origin')).toBe(settings.WEB_URL);
    expect(await response.json()).toEqual({ data: { countries: [{ slug: 'alpha' }] } });
  });
  it('resolves the catalogue, provenance, city relations, estimates and search', async () => {
    const result = await (
      await send(`{
 country(slug:"testland"){source{title} verificationStatus cities{name}}
 cities(countrySlug:"testland"){country{name} dishes{rank dish{name}}}
 city(countrySlug:"testland",citySlug:"town"){summary attractions{name} insights{title} bestVisitMonths{month} images{licenceStatus}}
 dishes(citySlug:"town"){slug}
 dish(slug:"soup"){name}
 search(query:"Tow"){kind countrySlug}
 cityBudget(countrySlug:"testland",citySlug:"town"){currencyCode}
 cityClimate(countrySlug:"testland",citySlug:"town"){month}
 }`)
    ).json();
    expect(result).toEqual({
      data: {
        country: {
          source: { title: 'Fixture' },
          verificationStatus: 'DEMONSTRATION',
          cities: [{ name: 'Town' }],
        },
        cities: [{ country: { name: 'Testland' }, dishes: [{ rank: 1, dish: { name: 'Soup' } }] }],
        city: {
          summary: 'Fixture',
          attractions: [{ name: 'Museum' }],
          insights: [],
          bestVisitMonths: [{ month: 4 }],
          images: [],
        },
        dishes: [{ slug: 'soup' }],
        dish: { name: 'Soup' },
        search: [{ kind: 'CITY', countrySlug: 'testland' }],
        cityBudget: [{ currencyCode: 'EUR' }],
        cityClimate: [{ month: 3 }],
      },
    });
  });
  it('batches cities across countries', async () => {
    const spy = vi.spyOn(db.city, 'findMany');
    await send('{countries{name cities{slug}}}');
    expect(spy).toHaveBeenCalledTimes(1);
    spy.mockRestore();
  });
  it('masks database failures', async () => {
    const spy = vi.spyOn(db.country, 'findMany').mockImplementationOnce(() => {
      throw new Error('private database path');
    });
    const response = await (await send('{countries{name}}')).text();
    expect(response).toContain('Unable to load travel data');
    expect(response).not.toContain('private database path');
    spy.mockRestore();
  });
  it('rejects malformed arguments and invalid configuration', async () => {
    expect(() => config({ API_URL: 'bad' })).toThrow('API_URL');
    expect(() => config({ NODE_ENV: 'production', WEB_URL: 'http://example.org' })).toThrow(
      'HTTPS',
    );
    expect(await (await send('{countries(limit:51){name}}')).text()).toContain('BAD_USER_INPUT');
  });
  it('does not allow a different web origin', async () => {
    const response = await api.fetch('http://localhost/graphql', {
      method: 'OPTIONS',
      headers: { Origin: 'https://untrusted.example', 'Access-Control-Request-Method': 'POST' },
    });
    expect(response.headers.get('access-control-allow-origin')).not.toBe(
      'https://untrusted.example',
    );
  });
  it('bounds depth and expanded fragment cost', async () => {
    for (const query of [
      '{countries{cities{country{cities{country{cities{country{cities{name}}}}}}}}}',
      '{countries{' + '...F '.repeat(140) + '}} fragment F on Country {name}',
    ]) {
      expect(await (await send(query)).text()).toContain('QUERY_LIMIT');
    }
  });
  it('protects production responses and bounds POST requests', async () => {
    const server = createApi(db, { ...settings, NODE_ENV: 'production' });
    const res = await send('{countries{name}}', server);
    expect(res.headers.get('content-security-policy')).toContain("frame-ancestors 'none'");
    expect(res.headers.get('cache-control')).toBe('no-store');
    expect(res.headers.get('x-content-type-options')).toBe('nosniff');
    const post = (headers: Record<string, string>) =>
      server.fetch('http://localhost/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...headers },
        body: '{}',
      });
    expect((await post({ origin: 'https://untrusted.example' })).status).toBe(403);
    expect((await post({ 'content-length': '262145' })).status).toBe(413);
    const query =
      '{' + Array.from({ length: 17 }, (_, i) => 'p' + i + ':countries{name}').join(' ') + '}';
    expect(await (await send(query, server)).text()).toContain('QUERY_LIMIT');
  });
  it('limits requests per window', async () => {
    const server = createApi(db, { ...settings, RATE_LIMIT: 1 });
    await send('{countries{name}}', server);
    expect((await send('{countries{name}}', server)).status).toBe(429);
  });
});

it('keeps saved-path and name filters scoped to the matching city', async () => {
  const result = await send(
    '{discovery(input:{query:"Tow",kind:CITY,saved:["/destinations/testland/town"]}){total items{path}}}',
  );
  expect(await result.json()).toEqual({
    data: { discovery: { total: 1, items: [{ path: '/destinations/testland/town' }] } },
  });
});
