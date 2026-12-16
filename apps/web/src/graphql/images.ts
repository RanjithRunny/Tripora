import artwork from '../data/destinationArt.json';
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
const illustrations = new Map(Object.entries(artwork));
export function illustration(key: string) {
  const subject = illustrations.get(key);
  if (!subject) return undefined;
  return {
    src: '/destinations-art/' + key + '.webp',
    alt: 'Illustration of ' + subject,
    credit: 'AI-generated illustration',
  };
}
export function destinationPictures(images: CoverFragment[], key: string) {
  const photos = approved(images);
  const art = illustration(key);
  const places = photos.filter((p) => p.kind === 'destination');
  const context = photos.filter((p) => p.kind !== 'destination');
  return [...places, ...(art ? [art] : []), ...context];
}
export function cover(
  item: { images: CoverFragment[]; slug: string },
  kind: 'country' | 'dish' | 'city' = 'country',
  countrySlug = '',
) {
  if (kind === 'dish') return approved(item.images)[0]?.src ?? '/placeholders/food.svg';
  return (
    destinationPictures(item.images, kind === 'city' ? countrySlug + '/' + item.slug : item.slug)[0]
      ?.src ?? '/placeholders/destination.svg'
  );
}
