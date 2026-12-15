import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { expect, it } from 'vitest';
import { z } from 'zod';
import { loadContent } from './validate';

const data = loadContent(fileURLToPath(new URL('../../../../data/content/', import.meta.url)));
const selection = [
  'delhi',
  'mumbai',
  'jaipur',
  'agra',
  'varanasi',
  'udaipur',
  'bengaluru',
  'kochi',
  'chennai',
  'kolkata',
];

it.each(selection)('keeps a complete editorial itinerary for %s', (slug) => {
  const city = 'india/' + slug;
  const profile = data.cities.find((c) => c.country === 'india' && c.slug === slug);
  expect(profile?.latitude).toEqual(expect.any(Number));
  expect(profile?.longitude).toEqual(expect.any(Number));
  expect(profile?.summary).toBeTruthy();
  const menu = data.recommendations.filter((r) => r.city === city);
  expect(menu.map((r) => r.rank).sort((a, b) => a - b)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  for (const r of menu)
    expect(data.dishes.find((d) => d.slug === r.dish)?.description).toBeTruthy();
  expect(data.attractions.filter((r) => r.city === city).length).toBeGreaterThanOrEqual(2);
  expect(data.insights.filter((r) => r.city === city).map((r) => r.category)).toEqual(
    expect.arrayContaining(['tip', 'season', 'culture', 'advantage', 'disadvantage']),
  );
  expect(data.climate.filter((r) => r.city === city)).toHaveLength(12);
  expect(
    data.budgets.some(
      (r) =>
        r.city === city &&
        r.currencyCode === 'INR' &&
        r.foodMinMinor > 0 &&
        r.accommodationMinMinor > 0,
    ),
  ).toBe(true);
});

it('keeps India photo research separate from deliverable assets', () => {
  const files = z
    .array(
      z.strictObject({
        city: z.string(),
        kind: z.enum(['destination', 'culture', 'food']),
        dish: z.string().optional(),
        source: z.string(),
        author: z.string().min(1),
        licence: z.string().min(1),
        licenceUrl: z.url({ protocol: /^https$/ }),
      }),
    )
    .parse(
      JSON.parse(
        readFileSync(
          new URL('../../../../data/sources/india-photography.json', import.meta.url),
          'utf8',
        ),
      ),
    );
  for (const slug of selection)
    expect(
      files
        .filter((f) => f.city === 'india/' + slug)
        .map((f) => f.kind)
        .sort(),
    ).toEqual(['culture', 'destination', 'food']);
  for (const file of files) {
    const source = data.sources.find((s) => s.slug === file.source);
    expect(source?.url).toMatch(/^https:\/\/commons\.wikimedia\.org\//);
    expect(source?.reviewed).toBeTruthy();
    if (file.kind === 'food')
      expect(data.recommendations.some((r) => r.city === file.city && r.dish === file.dish)).toBe(
        true,
      );
  }
});
