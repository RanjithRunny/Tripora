import { expect, test } from '@playwright/test';

test('renders the Phase 01 design system showcase', async ({ page }) => {
  await page.goto('/design-system');
  await expect(page.getByRole('heading', { name: 'GlobeTales design system' })).toBeVisible();
  await expect(page.getByText('Reusable editorial cards')).toBeVisible();
});

test('shows no horizontal overflow at requested responsive widths', async ({ page }) => {
  for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/design-system');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow, `horizontal overflow at ${width}px`).toBe(false);
  }
});

test('renders the premium homepage', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'The world is waiting for you.' })).toBeVisible();
  await expect(page.getByText('Explore all 11 countries')).toBeVisible();
});

test('filters countries and opens a destination', async ({ page }) => {
  await page.goto('/destinations');
  await expect(page.getByRole('heading', { name: 'Explore the world' })).toBeVisible();
  await page.getByRole('button', { name: 'Europe' }).click();
  await expect(page.getByText('3 countries')).toBeVisible();
  await page.getByRole('link', { name: 'Explore Italy' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Italy', exact: true })).toBeVisible();
});

test('searches the GraphQL catalogue', async ({ page }) => {
  await page.goto('/search?q=Japan');
  await expect(page.getByText('1 result')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Search GlobeTales' })).toBeVisible();
});

test('shows no horizontal overflow at requested widths', async ({ page }) => {
  for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow, `horizontal overflow at ${width}px`).toBe(false);
  }
});

test('shows sourced country data and seeded city guides', async ({ page }) => {
  await page.goto('/destinations/japan');
  await expect(page.getByText(/GlobeTales demonstration dataset/)).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Kyoto' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Tokyo' })).toBeVisible();
});
