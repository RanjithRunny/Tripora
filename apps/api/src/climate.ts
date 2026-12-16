import { z } from 'zod';
export const start = '2015-01-01';
export const end = '2024-12-31';
const day = 86400000;
const size = (Date.parse(end) - Date.parse(start)) / day + 1;
const values = z.array(z.number().min(-100).max(75)).length(size);
const archive = z.object({
  daily: z.object({
    time: z.array(z.iso.date()).length(size),
    temperature_2m_min: values,
    temperature_2m_max: values,
    rain_sum: z.array(z.number().min(0).max(3000)).length(size),
  }),
});
export function climateAverages(input: unknown) {
  const { daily } = archive.parse(input);
  const months = Array.from({ length: 12 }, (_, i) => ({
    month: i + 1,
    high: 0,
    low: 0,
    rainfall: 0,
    count: 0,
  }));
  const first = Date.parse(start);
  for (const [i, date] of daily.time.entries()) {
    const dayDate = new Date(first + i * day);
    const high = daily.temperature_2m_max[i]!,
      low = daily.temperature_2m_min[i]!;
    if (dayDate.toISOString().slice(0, 10) !== date || low > high)
      throw new Error('Invalid climate series');
    const m = months[dayDate.getUTCMonth()]!;
    m.high += high;
    m.low += low;
    m.rainfall += daily.rain_sum[i]!;
    m.count++;
  }
  const round = (n: number) => Math.round(n * 10) / 10;
  return {
    source: 'https://open-meteo.com/en/docs/historical-weather-api',
    period: '2015–2024',
    fetchedAt: new Date().toISOString(),
    months: months.map((m) => ({
      month: m.month,
      high: round(m.high / m.count),
      low: round(m.low / m.count),
      rainfall: round(m.rainfall / 10),
    })),
  };
}
