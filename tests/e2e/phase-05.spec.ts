import { expect, test, type Page } from '@playwright/test';

async function capture(page: Page, view: string, guide: string) {
  if (!process.env.CAPTURE_GUIDES) return;
  await page.evaluate(async () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    await document.fonts.ready;
    await Promise.all(
      [...document.images].map((image) => {
        image.loading = 'eager';
        return image.decode().catch(() => undefined);
      }),
    );
  });
  await page.screenshot({
    path: '../../docs/screenshots/phase-05/' + guide + '-' + view + '.png',
    fullPage: true,
    animations: 'disabled',
  });
}
test('country to city, section links, gallery keyboard controls and related guide', async ({
  page,
}, info) => {
  test.setTimeout(90000);
  const view = info.project.name.startsWith('mobile') ? 'mobile' : 'desktop';
  if (view === 'desktop') await page.setViewportSize({ width: 1440, height: 940 });
  await page.goto('/destinations/japan', { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('heading', { level: 1, name: 'Japan' })).toBeVisible();
  await expect(page.locator('#cities li')).toHaveCount(10);
  await expect(page).toHaveTitle(/Japan travel guide/);
  await capture(page, view, 'japan');
  await page.getByRole('link', { name: /Kyoto/ }).first().click();
  await expect(page).toHaveURL(/japan\/kyoto$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Kyoto' })).toBeVisible();
  await expect(page.locator('#food li')).toHaveCount(10);
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', /japan\/kyoto$/);
  await expect(page.locator('#budget')).toContainText('JPY');
  await capture(page, view, 'kyoto');
  const nav = page.getByRole('navigation', { name: 'Guide sections' });
  await nav.getByRole('link', { name: 'Climate' }).click();
  await expect(page).toHaveURL(/#climate$/);
  await expect(page.locator('#climate')).toBeFocused();
  await nav.getByRole('link', { name: 'Culture' }).click();
  const opener = page.getByRole('button', { name: /Open photo 1:/ });
  await opener.click();
  const viewer = page.getByRole('dialog', { name: 'Photo viewer' });
  await expect(viewer).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await expect(viewer).toContainText('Photo 2 of');
  await page.keyboard.press('ArrowLeft');
  await expect(viewer).toContainText('Photo 1 of');
  await page.keyboard.press('Escape');
  await expect(opener).toBeFocused();
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
  }
  await page.locator('#explore a').first().click();
  await expect(page).not.toHaveTitle(/Kyoto/);
  await expect(page.locator('#budget')).toContainText('not available');
  await page
    .getByRole('navigation', { name: 'Breadcrumb' })
    .getByRole('link', { name: 'Japan' })
    .click();
  await expect(page.getByRole('heading', { level: 1, name: 'Japan' })).toBeVisible();
});
test('missing city offers a return to destinations', async ({ page }) => {
  await page.goto('/destinations/japan/missing-city');
  await expect(page.getByText('City not found')).toBeVisible();
  await expect(
    page.getByRole('main').getByRole('link', { name: 'Explore destinations' }),
  ).toHaveAttribute('href', '/destinations');
});
