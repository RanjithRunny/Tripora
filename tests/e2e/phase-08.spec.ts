import { test, expect } from '@playwright/test';
test('plan a Kyoto day trip and compare countries without a rate provider', async ({ page }) => {
  await page.route('**/graphql', async (route) => {
    if (route.request().postData()?.includes('PlannerExchange'))
      await route.fulfill({ json: { data: { exchangeRates: null } } });
    else await route.continue();
  });
  await page.goto('/destinations/japan/kyoto');
  await page.getByRole('link', { name: 'Plan a stay in Kyoto' }).click();
  await expect(page.getByLabel('Minimum room rate')).toHaveValue('7000');
  await page.getByLabel('Nights').fill('0');
  await page.getByLabel('Days').fill('1');
  await page.getByLabel('Travellers').fill('3');
  await expect(page.locator('aside')).toContainText('JPY 6,000');
  await page.getByRole('button', { name: 'Luxury', exact: true }).click();
  await expect(page.locator('aside')).toContainText('JPY 12,000');
  await page.getByLabel('Display currency').selectOption('USD');
  await expect(page.locator('aside')).toContainText('Conversion unavailable');
  await expect(page.getByRole('heading', { name: 'United Kingdom' })).toBeVisible();
  await page.getByLabel('Minimum food rate').fill('99999');
  await expect(page.locator('aside')).toContainText('minimum at or below maximum');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('converts group totals and handles manual zero-night visits', async ({ page }) => {
  await page.route('**/graphql', async (route) => {
    if (!route.request().postData()?.includes('PlannerExchange')) return route.continue();
    await route.fulfill({
      json: {
        data: {
          exchangeRates: {
            __typename: 'ExchangeSnapshot',
            provider: 'Fixture',
            fetchedAt: '2026-12-15T12:00:00Z',
            stale: false,
            rates: [{ __typename: 'ExchangeRate', quote: 'JPY', date: '2026-12-15', rate: 200 }],
          },
        },
      },
    });
  });
  await page.goto('/budget-planner?city=japan/kyoto');
  await expect(page.getByLabel('Minimum room rate')).toHaveValue('7000');
  await page.getByLabel('Display currency').selectOption('EUR');
  await expect(page.locator('aside')).toContainText('EUR 185.00');
  await page.getByLabel('Destination').selectOption('india/jaipur');
  await page.getByLabel('Nights').fill('0');
  await page.getByLabel('Minimum food rate').fill('50');
  await page.getByLabel('Maximum food rate').fill('100');
  await expect(page.locator('aside')).toContainText('INR 400.00');
});
