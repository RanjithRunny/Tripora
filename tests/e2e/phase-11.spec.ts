import AxeBuilder from '@axe-core/playwright';
import { test, expect, type Page } from './fixtures';

const widths = [320, 375, 390, 768, 1024, 1440, 1920];
async function layout(page: Page, name: string, width: number) {
  await page.evaluate(() => document.fonts.ready);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
    name + ' at ' + width,
  ).toBeLessThanOrEqual(width);
  expect(await page.locator('main img:not([alt])').count()).toBe(0);
  if (process.env.CAPTURE_QUALITY && [320, 768, 1440].includes(width)) {
    await page.screenshot({
      path: '../../docs/screenshots/phase-11/' + name + '-' + width + '.jpg',
      quality: 80,
      animations: 'disabled',
    });
  }
}
test.describe('responsive production review', () => {
  for (const width of widths)
    test('navigation, gallery, charts, search and budget at ' + width, async ({ page }) => {
      test.setTimeout(120000);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.setViewportSize({ width, height: 900 });
      await page.route('**/graphql', async (route) => {
        const op = route.request().postDataJSON()?.operationName;
        if (op === 'PlannerExchange')
          return route.fulfill({ json: { data: { exchangeRates: null } } });
        if (op === 'ClimateHistory')
          return route.fulfill({
            json: {
              data: {
                climateHistory: {
                  __typename: 'ClimateHistory',
                  period: '2015-2024',
                  source: 'https://open-meteo.com/',
                  fetchedAt: new Date().toISOString(),
                  months: Array.from({ length: 12 }, (_, i) => ({
                    __typename: 'ClimateAverage',
                    month: i + 1,
                    low: i,
                    high: i + 12,
                    rainfall: i * 10,
                  })),
                },
              },
            },
          });
        return route.fallback();
      });
      await page.goto('/search?kind=CITY');
      await expect(page.getByRole('button', { name: 'Compare Kyoto' })).toBeVisible();
      await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
      if (width < 768) {
        const menu = page.getByRole('button', { name: 'Open navigation' });
        await menu.click();
        await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible();
        await page.keyboard.press('Escape');
        await expect(menu).toBeFocused();
      } else await expect(page.getByRole('navigation', { name: 'Primary' })).toBeVisible();
      await page.getByLabel('Travel style').selectOption('Budget');
      await expect(page.getByText('4 results', { exact: true })).toBeVisible();
      await layout(page, 'search', width);
      await page.getByRole('link', { name: 'Kyoto', exact: true }).click();
      await expect(page.locator('head link[rel=canonical]')).toHaveAttribute(
        'href',
        /destinations\/japan\/kyoto$/,
      );
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /Kyoto/);
      const opener = page.getByRole('button', { name: /Open photo 1:/ });
      await opener.click();
      await expect(page.getByRole('dialog')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(opener).toBeFocused();
      await page.getByRole('button', { name: 'Load historical climate' }).click();
      await expect(page.locator('#climate li')).toHaveCount(24);
      await page.locator('#climate').evaluate((el) => el.scrollIntoView());
      await layout(page, 'climate', width);
      await page.getByRole('link', { name: 'Plan a stay in Kyoto' }).click();
      await expect(page.getByLabel('Minimum room rate')).toHaveValue('7000');
      await page.getByLabel('Days').fill('2');
      await page.getByLabel('Nights').fill('1');
      await page.getByLabel('Travellers').fill('1');
      await expect(page.locator('aside')).toContainText('11,000');
      await page.evaluate(() => scrollTo(0, 0));
      await layout(page, 'budget', width);
    });
  for (const [path, ready] of [
    ['/', 'a[aria-label="Explore Japan"]'],
    ['/search', 'main li h2'],
    ['/destinations/japan/kyoto', '#climate'],
    ['/budget-planner', 'aside'],
  ] as const) {
    test('accessibility sample ' + path, async ({ page }) => {
      test.setTimeout(90000);
      await page.goto(path);
      await page.locator(ready).first().waitFor();
      const report = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      console.log(
        'AXE',
        path,
        JSON.stringify(
          report.violations.map((v) => [
            v.id,
            v.impact,
            v.nodes.length,
            v.nodes.slice(0, 6).map((n) => n.target),
          ]),
        ),
      );
      expect(
        report.violations
          .filter((v) => v.impact === 'critical' || v.impact === 'serious')
          .map((v) => v.id),
      ).toEqual([]);
    });
  }
});
