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
