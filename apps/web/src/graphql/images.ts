import { getCity, getCountry, mockDishes } from '@/data/mockDestinations';
import type { CoverFragment } from './generated';

export function cover(
  item: { images: CoverFragment[]; slug: string },
  kind: 'country' | 'dish' | 'city' = 'country',
  countrySlug = '',
) {
  const media = item.images.find((image) => image.licenceStatus === 'RIGHTS_CLEARED');
  const illustration =
    kind === 'country'
      ? getCountry(item.slug)
      : kind === 'city'
        ? getCity(countrySlug, item.slug)
        : mockDishes.find((d) => d.slug === item.slug);
  return media?.url ?? illustration?.image ?? '/placeholders/destination.svg';
}
