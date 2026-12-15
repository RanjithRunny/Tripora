import { it, expect } from 'vitest';
import { dishProfile, profileSchema } from './cuisine';
it('keeps demo copy away from verified dishes', () => {
  expect(dishProfile({ slug: 'ramen', verificationStatus: 'VERIFIED' })).toBeNull();
  expect(dishProfile({ slug: 'ramen', verificationStatus: 'DEMONSTRATION' })?.localName).toBe(
    'ラーメン',
  );
});
it('rejects unsupported price and allergen entries', () => {
  const demo = { verificationStatus: 'DEMONSTRATION' };
  expect(
    profileSchema.safeParse({ ...demo, price: { currencyCode: 'JPY', amountMinor: 900 } }).success,
  ).toBe(false);
  expect(profileSchema.safeParse({ ...demo, allergens: { text: 'unknown' } }).success).toBe(false);
});
