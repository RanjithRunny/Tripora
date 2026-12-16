import { expect, it } from 'vitest';
import { metadata, routes, siteOrigin, tags } from './seo';
const origin = 'https://example.org';
it('keeps static summaries and canonical links unique across the catalogue', () => {
  const all = routes.map((path) => metadata(path, origin));
  expect(routes.filter((path) => path.startsWith('/destinations/'))).toHaveLength(121);
  for (const field of ['title', 'description', 'canonical'] as const)
    expect(new Set(all.map((page) => page[field])).size).toBe(routes.length);
  const city = metadata('/destinations/japan/kyoto/', origin);
  expect(city.structured.about?.name).toBe('Kyoto, Japan');
  expect(tags(city)['og:url']).toBe(origin + '/destinations/japan/kyoto');
  expect(metadata('/search', origin).index).toBe(false);
  expect(metadata('/destinations/not-real', origin).index).toBe(false);
});
it('requires a bare origin without credentials, paths or query data', () => {
  for (const value of [
    'http://example.org',
    'https://name@example.org',
    'https://example.org/path',
    'https://example.org?q=1',
  ])
    expect(() => siteOrigin(value)).toThrow();
  expect(siteOrigin(origin)).toBe(origin);
});
