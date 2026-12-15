import { expect, test } from '@playwright/test';

test('discover a country, city menu and dish through GraphQL', async ({ page }) => {
  await page.goto('/food');
  await page.getByRole('link', { name: 'Japan', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('A taste of Japan');
  await page.getByRole('link', { name: 'Kyoto', exact: true }).click();
  await expect(page.getByRole('main').locator('ol').last().locator('li')).toHaveCount(10);
  await page.getByRole('link', { name: /Ramen/ }).first().click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Ramen');
  await expect(page.getByText('ラーメン')).toBeVisible();
  await expect(page.getByText(/No verified allergen/)).toBeVisible();
  await expect(page.getByRole('link', { name: /Douglas Perkins/ }).first()).toHaveAttribute(
    'href',
    /commons.wikimedia.org/,
  );
  await expect(page.getByRole('heading', { name: 'Related dishes' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByRole('link', { name: /Kyoto.*Japan/ }).click();
  await expect(page).toHaveURL(/destinations\/japan\/kyoto$/);
});
test('search, paging, and photographic credit links', async ({ page }) => {
  await page.goto('/food');
  await page.getByRole('button', { name: 'Next', exact: true }).click();
  await expect(page.getByText('Page 2', { exact: true })).toBeVisible();
  await page.getByRole('searchbox', { name: 'Search dishes' }).fill('soba');
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Soba', exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Photography credits' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Photography credits');
  await page.getByRole('button', { name: /Open photo 1: Miso ramen/ }).click();
  const viewer = page.getByRole('dialog');
  await expect(viewer.getByRole('link', { name: 'CC0 1.0' })).toHaveAttribute(
    'href',
    'https://creativecommons.org/publicdomain/zero/1.0/',
  );
  await page.keyboard.press('Escape');
  await expect(viewer).not.toBeVisible();
});
