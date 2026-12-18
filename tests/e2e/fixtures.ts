import { test as base } from '@playwright/test';
export { expect, type Page } from '@playwright/test';
export const test = base.extend({
  page: async ({ page }, use) => {
    await page.route('**/graphql', async (route) => {
      const op = route.request().postDataJSON()?.operationName;
      if (op === 'LocalWeather' || op === 'ClimateHistory') {
        await route.fulfill({
          json: { data: { [op === 'LocalWeather' ? 'cityWeather' : 'climateHistory']: null } },
        });
      } else await route.continue();
    });
    await use(page);
  },
});
