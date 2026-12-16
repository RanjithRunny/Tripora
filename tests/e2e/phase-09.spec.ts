import { test, expect as baseExpect } from './fixtures';
const expect = baseExpect.configure({ timeout: 15000 });
test('separates stale conditions from forecast, climate and monthly recommendations', async ({
  page,
}) => {
  const now = new Date().toISOString();
  await page.route('**/graphql', async (route) => {
    const op = route.request().postDataJSON()?.operationName;
    if (op === 'LocalWeather')
      return route.fulfill({
        json: {
          data: {
            cityWeather: {
              __typename: 'CityWeather',
              timezone: 'Asia/Tokyo',
              temperature: 20,
              feelsLike: 19,
              humidity: 70,
              windSpeed: 3,
              condition: 'Overcast',
              stale: true,
              observedAt: now,
              fetchedAt: now,
              source: 'https://open-meteo.com/',
              days: Array.from({ length: 7 }, (_, i) => ({
                __typename: 'WeatherDay',
                date: '2026-04-0' + (i + 1),
                low: 10,
                high: 20,
                sunrise: '06:10',
                sunset: '18:00',
                condition: 'Overcast',
              })),
            },
          },
        },
      });
    if (op === 'ClimateHistory')
      return route.fulfill({
        json: {
          data: {
            climateHistory: {
              __typename: 'ClimateHistory',
              period: '2015–2024',
              source: 'https://open-meteo.com/',
              fetchedAt: now,
              months: Array.from({ length: 12 }, (_, i) => ({
                __typename: 'ClimateAverage',
                month: i + 1,
                high: 20,
                low: 12,
                rainfall: 55,
              })),
            },
          },
        },
      });
    return route.fallback();
  });
  await page.goto('/destinations/japan/kyoto');
  const weather = page.locator('#weather');
  await expect(weather.getByRole('alert')).toContainText('Outdated');
  await expect(weather.locator('li')).toHaveCount(7);
  await weather.getByRole('button', { name: 'Fahrenheit' }).click();
  await expect(weather).toContainText('68°F');
  await page.getByRole('button', { name: 'Load historical climate' }).click();
  await expect(page.locator('#climate li')).toHaveCount(24);
  await expect(page.locator('#climate')).toContainText('55 mm');
  await expect(page.locator('#seasons h3')).toContainText('January');
  await page.getByRole('button', { name: 'Prioritise the event' }).click();
  await expect(page.locator('#seasons h3')).toContainText('April');
});
test('keeps the city guide usable during provider failures', async ({ page }) => {
  await page.goto('/destinations/japan/tokyo');
  await expect(page.locator('#weather')).toContainText('forecast unavailable');
  await page.getByRole('button', { name: 'Load historical climate' }).click();
  await expect(page.locator('#climate')).toContainText('archive unavailable');
  await expect(page.locator('#seasons li')).toHaveCount(12);
});
