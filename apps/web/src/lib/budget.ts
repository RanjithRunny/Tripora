export const styles = ['Budget', 'Comfortable', 'Luxury'] as const;
export type Style = (typeof styles)[number];
export type Rates = {
  accommodationMinMinor: number;
  accommodationMaxMinor: number;
  foodMinMinor: number;
  foodMaxMinor: number;
};
export type Trip = { travellers: number; rooms: number; days: number; nights: number };
export type Range = [number, number];
export function digits(currency: string) {
  return (
    new Intl.NumberFormat('en', { style: 'currency', currency }).resolvedOptions()
      .maximumFractionDigits ?? 2
  );
}
export function parseAmount(value: string, currency: string) {
  const places = digits(currency);
  if (!/^\d+(\.\d+)?$/.test(value))
    throw new Error('Enter a non-negative rate in ' + currency + '.');
  const [whole, fraction = ''] = value.split('.');
  if (fraction.length > places)
    throw new Error(currency + ' allows ' + places + ' decimal places.');
  const result = Number(whole + fraction.padEnd(places, '0'));
  if (!Number.isSafeInteger(result)) throw new Error('Rate too large.');
  return result;
}
export function amountInput(value: number, currency: string) {
  const n = digits(currency);
  const s = String(value).padStart(n + 1, '0');
  return n ? s.slice(0, -n) + '.' + s.slice(-n) : s;
}
function rounded(n: bigint, d: bigint) {
  const result = Number((n + d / 2n) / d);
  if (!Number.isSafeInteger(result)) throw new Error('Estimate too large.');
  return result;
}
function ratio(rate: number) {
  if (!Number.isFinite(rate) || rate <= 0) throw new Error('Exchange rate unavailable.');
  const [mantissa, exponent = '0'] = String(rate).split('e');
  const [whole, fraction = ''] = mantissa!.split('.');
  const scale = fraction.length - Number(exponent);
  return [
    BigInt(whole + fraction) * 10n ** BigInt(Math.max(0, -scale)),
    10n ** BigInt(Math.max(0, scale)),
  ] as const;
}
export function convert(
  value: number,
  local: string,
  display: string,
  quotes: Record<string, number>,
) {
  if (!Number.isSafeInteger(value) || value < 0) throw new Error('Invalid minor units.');
  if (local === display) return value;
  const [a, b] = ratio(local === 'EUR' ? 1 : (quotes[local] ?? 0));
  const [c, d] = ratio(display === 'EUR' ? 1 : (quotes[display] ?? 0));
  return rounded(
    BigInt(value) * b * c * 10n ** BigInt(digits(display)),
    a * d * 10n ** BigInt(digits(local)),
  );
}
export function scenario(r: Rates, style: Style): Rates {
  const factor = { Budget: 7n, Comfortable: 10n, Luxury: 20n }[style];
  const scale = (x: number) => rounded(BigInt(x) * factor, 10n);
  return {
    accommodationMinMinor: scale(r.accommodationMinMinor),
    accommodationMaxMinor: scale(r.accommodationMaxMinor),
    foodMinMinor: scale(r.foodMinMinor),
    foodMaxMinor: scale(r.foodMaxMinor),
  };
}
export function calculate(r: Rates, t: Trip, exchange: (minor: number) => number = (x) => x) {
  const { travellers, rooms, days, nights } = t;
  if (
    ![travellers, rooms, days, nights].every((n) => Number.isSafeInteger(n) && n >= 0) ||
    travellers < 1 ||
    days < 1 ||
    (nights > 0 && rooms < 1)
  )
    throw new Error(
      'Enter whole trip counts. Travellers and days must be positive. Overnight stays need a room.',
    );
  if (
    ![r.accommodationMinMinor, r.accommodationMaxMinor, r.foodMinMinor, r.foodMaxMinor].every(
      (n) => Number.isSafeInteger(n) && n >= 0,
    ) ||
    r.accommodationMinMinor > r.accommodationMaxMinor ||
    r.foodMinMinor > r.foodMaxMinor
  )
    throw new Error('Use non-negative rates with minimum at or below maximum.');
  function costs(room: number, food: number) {
    const lodging = BigInt(room) * BigInt(rooms) * BigInt(nights);
    const meals = BigInt(food) * BigInt(travellers) * BigInt(days);
    const a = exchange(rounded(lodging, 1n)),
      f = exchange(rounded(meals, 1n));
    const total = rounded(BigInt(a) + BigInt(f), 1n);
    return { lodging: a, food: f, total, person: rounded(BigInt(total), BigInt(travellers)) };
  }
  const low = costs(r.accommodationMinMinor, r.foodMinMinor),
    high = costs(r.accommodationMaxMinor, r.foodMaxMinor);
  const pair = (key: keyof typeof low): Range => [low[key], high[key]];
  return {
    lodging: pair('lodging'),
    food: pair('food'),
    total: pair('total'),
    person: pair('person'),
  };
}
