import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { GuideState, Dishes, monthName } from './Guide';
import { Gallery, pictures } from './Gallery';
import { Budget } from '@/pages/CityPage';

afterEach(cleanup);
describe('destination guides', () => {
  it('matches city art by country and keeps credited photographs distinct', () => {
    expect(pictures([], 'india', 'agra')[0]).toMatchObject({
      src: '/destinations-art/india/agra.webp',
      credit: 'AI-generated illustration',
    });
    expect(pictures([], 'japan', 'agra')).toEqual([]);
    const photos = pictures(
      [
        {
          id: 'commons-noodles',
          url: '/media/noodles-1280.webp',
          altText: 'Noodles',
          licenceStatus: 'RIGHTS_CLEARED',
          attribution: 'Ermell',
          verificationStatus: 'VERIFIED',
        },
      ],
      'china',
    );
    expect(photos[0]?.src).toBe('/destinations-art/china.webp');
    expect(photos[1]?.credit).toContain('Ermell');
  });
  it('shows a loading status and retries an API failure', () => {
    const refetch = vi.fn().mockResolvedValue({});
    const { rerender } = render(<GuideState result={{ loading: true, refetch }} kind="Country" />);
    expect(screen.getByRole('status')).toHaveAccessibleName('Loading destination');
    rerender(
      <GuideState
        result={{ loading: false, refetch, error: new Error('private') }}
        kind="Country"
      />,
    );
    expect(screen.getByRole('alert')).not.toHaveTextContent('private');
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(refetch).toHaveBeenCalledOnce();
  });
  it('limits menus to ten and keeps review labels', () => {
    const items = Array.from({ length: 12 }, (_, i) => ({
      name: 'Dish ' + i,
      slug: 'dish-' + i,
      verificationStatus: 'DEMONSTRATION' as const,
    }));
    render(
      <MemoryRouter>
        <Dishes items={items} />
      </MemoryRouter>,
    );
    expect(screen.getAllByRole('link')).toHaveLength(10);
    expect(screen.getAllByText(/unverified/)).toHaveLength(10);
  });
  it('excludes unlicensed media and provides an empty state', () => {
    const photos = pictures(
      [
        {
          id: 'example',
          url: 'https://example.test/uncleared.jpg',
          altText: 'Fixture',
          licenceStatus: 'UNLICENSED',
          attribution: 'Example',
          verificationStatus: 'DEMONSTRATION',
        },
      ],
      'missing',
    );
    render(<Gallery photos={photos} />);
    expect(screen.getByText(/No photographs/)).toBeVisible();
    expect(screen.queryByRole('img')).toBeNull();
  });
  it('distinguishes minor currency units, estimates and absent budgets', () => {
    const budget = {
      id: 'b',
      verificationStatus: 'ESTIMATED' as const,
      currencyCode: 'GBP',
      accommodationMinMinor: 4825,
      accommodationMaxMinor: 6200,
      foodMinMinor: 1500,
      foodMaxMinor: 2300,
    };
    const { rerender } = render(<Budget budget={budget} />);
    expect(screen.getByText(/48.25/)).toBeVisible();
    expect(screen.getByText(/Estimate/)).toBeVisible();
    rerender(<Budget budget={{ ...budget, currencyCode: 'JPY' }} />);
    expect(screen.getByText(/4,825/)).toBeVisible();
    rerender(<Budget budget={undefined} />);
    expect(screen.getByText(/not available/)).toBeVisible();
    expect(monthName(4)).toBe('April');
    expect(monthName(0)).toBe('Unknown month');
  });
});
