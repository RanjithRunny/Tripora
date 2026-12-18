import { test, expect } from './fixtures';
test('suggests attractions with the keyboard and opens a city map preview', async ({ page }) => {
  await page.route('https://tile.openstreetmap.org/**', (r) => r.abort());
  await page.goto('/search');
  const input = page.getByRole('combobox', { name: 'Search destinations' });
  await input.fill('Taj Mahal');
  await expect(page.getByRole('option', { name: /Taj Mahal/ })).toBeVisible();
  await input.press('ArrowDown');
  await input.press('Enter');
  await expect(page).toHaveURL(/india\/agra#place-/);
  await expect(page.getByRole('heading', { name: /Taj Mahal/ }).first()).toBeVisible();
  await page.getByRole('button', { name: 'Show city map' }).click();
  await expect(page.locator('.leaflet-marker-icon').first()).toBeVisible();
  await expect(page.getByText(/Some map tiles/)).toBeVisible();
});
test('clusters the world and filters shared results with local favourites', async ({ page }) => {
  await page.route('https://tile.openstreetmap.org/**', (r) => r.abort());
  await page.goto('/search');
  await page.getByRole('button', { name: 'Show world map' }).click();
  await expect(page.locator('.marker-cluster').first()).toBeVisible();
  await expect(page.locator('.leaflet-control-attribution')).toContainText('OpenStreetMap');
  await page.getByText(/Map destinations/).click();
  await expect(page.getByRole('link', { name: 'Japan (country)' })).toBeVisible();
  await page.getByRole('button', { name: 'Next', exact: true }).click();
  await expect(page).toHaveURL(/page=2/);
  await page.getByLabel('Category').selectOption('CITY');
  await page.getByRole('combobox', { name: 'Country', exact: true }).selectOption('japan');
  await page.getByLabel('Best visiting month').selectOption('4');
  await expect(page.getByText('2 results', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Favourite Kyoto' }).click();
  await page.reload();
  await page.getByRole('button', { name: 'Favourites (1)' }).click();
  await expect(page.getByText('1 result', { exact: true })).toBeVisible();
  await page.getByLabel('Verified dietary preference').selectOption('VEGAN');
  await expect(page.getByText(/No verified dietary matches/)).toBeVisible();
});
test('compares three cities and limits selection', async ({ page }) => {
  await page.goto('/search?kind=CITY');
  for (const city of ['Kyoto', 'Tokyo', 'London'])
    await page.getByRole('button', { name: 'Compare ' + city }).click();
  await expect(page.getByRole('button', { name: 'Compare Edinburgh' })).toBeDisabled();
  await expect(page.getByText('Historical climate', { exact: true })).toHaveCount(3);
  await expect(page.getByText('Food per person per day')).toHaveCount(3);
  await page.getByRole('button', { name: 'Remove London' }).click();
  await expect(page.getByRole('button', { name: 'Compare Edinburgh' })).toBeEnabled();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
