import { it, expect } from 'vitest';
import { rankMonths, temperature } from './WeatherGuide';
it('converts both negative and positive temperatures', () => {
  expect(temperature(-40, true)).toBe('-40°F');
  expect(temperature(25, true)).toBe('77°F');
  expect(temperature(18, false)).toBe('18°C');
});
it('balances rain, heat and holiday preferences independently', () => {
  const rows = [1, 2, 3, 4].map((month) => ({
    month,
    high: month === 3 ? 39 : 24,
    low: 12,
    rainfall: month === 4 ? 260 : 10,
  }));
  expect(rankMonths(rows, [1], false)[0]?.month).toBe(2);
  expect(rankMonths(rows, [1], true)[0]?.month).toBe(1);
  expect(rankMonths(rows, [4], true)[0]?.month).toBe(1);
});
