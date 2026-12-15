import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it } from 'vitest';
import { DishNotes, FoodCards } from './Cuisine';
import { approved } from '@/graphql/images';
import { ResponsiveImage } from '@/components/travel/ResponsiveImage';

afterEach(cleanup);
it('keeps unknown prices and allergens explicit', () => {
  render(<DishNotes profile={null} />);
  expect(screen.getByText(/No verified allergen/)).toBeVisible();
  expect(screen.getByText(/No verified local price/)).toBeVisible();
  expect(screen.getByText(/cross-contact/)).toBeVisible();
});
it('links ranked menu items and shows their provenance', () => {
  render(
    <MemoryRouter>
      <FoodCards
        ranked
        items={[
          {
            id: 'demo',
            slug: 'ramen',
            name: 'Ramen',
            description: 'Sample',
            verificationStatus: 'DEMONSTRATION',
            images: [],
          },
        ]}
      />
    </MemoryRouter>,
  );
  expect(screen.getByRole('link', { name: /Ramen/ })).toHaveAttribute('href', '/food/ramen');
  expect(screen.getByText('#1')).toBeVisible();
  expect(screen.getByText(/unverified/)).toBeVisible();
});
it('blocks unreviewed URLs and clears broken responsive sources', () => {
  expect(
    approved([
      {
        url: 'https://example.org/missing',
        attribution: 'Example',
        id: 'commons-ramen',
        licenceStatus: 'RIGHTS_CLEARED',
      },
    ]),
  ).toEqual([]);
  render(
    <ResponsiveImage src="/media/ramen-1280.webp" fallback="/placeholders/food.svg" alt="Ramen" />,
  );
  const image = screen.getByRole('img');
  expect(image.getAttribute('srcset')).toContain('480w');
  fireEvent.error(image);
  expect(image).not.toHaveAttribute('srcset');
  expect(image).toHaveAttribute('src', '/placeholders/food.svg');
});
it('displays the empty catalogue state', () => {
  render(<FoodCards items={[]} />);
  expect(screen.getByRole('status')).toHaveTextContent('No dishes');
});
