import records from '../../../../data/sources/photographs.json';
import type { CoverFragment } from './generated';

export const collection = records
  .filter(
    (p) =>
      p.status === 'RIGHTS_CLEARED' &&
      p.licence === 'CC0 1.0' &&
      p.source.startsWith('https://commons.wikimedia.org/') &&
      p.licenceUrl === 'https://creativecommons.org/publicdomain/zero/1.0/',
  )
  .map((p) => ({
    ...p,
    src: '/media/' + p.id + '-' + p.width + '.webp',
    srcSet:
      '/media/' +
      p.id +
      '-480.webp 480w, /media/' +
      p.id +
      '-' +
      p.width +
      '.webp ' +
      p.width +
      'w',
    credit: p.author + ' · Wikimedia Commons · ' + p.licence,
  }));
export const byUrl = new Map(collection.map((p) => [p.src, p]));
export function approved(images: CoverFragment[]) {
  return images.flatMap((item) => {
    const record = byUrl.get(item.url);
    return record && item.id === 'commons-' + record.id && item.licenceStatus === 'RIGHTS_CLEARED'
      ? [record]
      : [];
  });
}
export function cover(
  item: { images: CoverFragment[]; slug: string },
  kind: 'country' | 'dish' | 'city' = 'country',
  countrySlug = '',
) {
  const photo = approved(item.images)[0];
  if (photo) return photo.src;
  if (kind === 'dish') return '/placeholders/food.svg';
  if (countrySlug === 'japan' && item.slug === 'tokyo') return '/guides/tokyo.jpg';
  return '/placeholders/destination.svg';
}
