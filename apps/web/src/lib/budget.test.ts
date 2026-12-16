import { expect, it } from 'vitest';
import { amountInput, calculate, convert, parseAmount, scenario } from './budget';
const rates = {
  accommodationMinMinor: 10000,
  accommodationMaxMinor: 15000,
  foodMinMinor: 1000,
  foodMaxMinor: 3000,
};
const trip = { days: 4, nights: 3, rooms: 2, travellers: 5 };
it('applies room nights and traveller days independently', () => {
  expect(calculate(rates, trip)).toEqual({
    lodging: [60000, 90000],
    food: [20000, 60000],
    total: [80000, 150000],
    person: [16000, 30000],
  });
});
it('supports a day trip without a room', () => {
  expect(calculate(rates, { ...trip, days: 1, nights: 0, rooms: 0 }).total).toEqual([5000, 15000]);
});
it('rounds half up per person and at component conversion', () => {
  const odd = { ...rates, accommodationMinMinor: 1, foodMinMinor: 0 };
  expect(calculate(odd, { ...trip, rooms: 1, nights: 1, travellers: 2 }).person[0]).toBe(1);
  expect(convert(1, 'EUR', 'GBP', { GBP: 0.5 })).toBe(1);
  expect(convert(100, 'JPY', 'KWD', { JPY: 200, KWD: 0.33 })).toBe(165);
  expect(convert(105, 'GBP', 'JPY', { GBP: 1, JPY: 100 })).toBe(105);
  expect(() => convert(1, 'USD', 'GBP', {})).toThrow();
});
it('respects currency precision without binary money arithmetic', () => {
  expect(parseAmount('1.005', 'KWD')).toBe(1005);
  expect(parseAmount('0.29', 'GBP')).toBe(29);
  expect(amountInput(1, 'KWD')).toBe('0.001');
  expect(parseAmount('85', 'JPY')).toBe(85);
  expect(() => parseAmount('1.0', 'JPY')).toThrow();
  expect(() => parseAmount('0.001', 'USD')).toThrow();
  expect(() => parseAmount('-3', 'USD')).toThrow();
});
it('scales each editable scenario using integer rates', () => {
  expect(scenario(rates, 'Comfortable')).toEqual(rates);
  expect(scenario(rates, 'Budget').foodMinMinor).toBe(700);
  expect(scenario(rates, 'Luxury').accommodationMaxMinor).toBe(30000);
});
it.each([
  { days: 0 },
  { nights: -1 },
  { rooms: 0 },
  { travellers: 0 },
  { days: NaN },
  { rooms: 1.2 },
  { rooms: Number.MAX_SAFE_INTEGER },
])('rejects invalid counts %j', (bad) => {
  expect(() => calculate(rates, { ...trip, ...bad })).toThrow();
});
it.each([
  { foodMinMinor: 5000 },
  { accommodationMaxMinor: 1 },
  { accommodationMinMinor: -1 },
  { foodMinMinor: 1.2 },
])('rejects invalid amounts %j', (bad) => {
  expect(() => calculate({ ...rates, ...bad }, trip)).toThrow();
});

it('refuses a trip total beyond safe minor-unit precision', () => {
  const max = Number.MAX_SAFE_INTEGER;
  expect(() =>
    calculate(
      { accommodationMinMinor: max, accommodationMaxMinor: max, foodMinMinor: 1, foodMaxMinor: 1 },
      { travellers: 1, days: 1, nights: 1, rooms: 1 },
    ),
  ).toThrow('too large');
});
