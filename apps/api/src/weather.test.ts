import { afterEach, expect, it, vi } from 'vitest';
import { forecastData, locate, weatherService } from './weather';
import { climateAverages } from './climate';
import { config } from './config';
import cities from '../../../data/content/cities.json';
const city = {
  slug: 'kyoto',
  country: { slug: 'japan' },
  latitude: null,
  longitude: null,
  timezone: null,
};
const settings = config({
  NODE_ENV: 'test',
  WEATHER_MODE: 'noncommercial',
  WEATHER_TIMEOUT_MS: '100',
});
const noon = Date.parse('2026-01-01T03:00:00Z');
function response() {
  const times = Array.from({ length: 7 }, (_, i) => noon / 1000 - 43200 + i * 86400);
  return {
    current: {
      time: noon / 1000,
      temperature_2m: 10,
      apparent_temperature: 8,
      relative_humidity_2m: 75,
      wind_speed_10m: 4,
      weather_code: 2,
    },
    daily: {
      time: times,
      sunrise: times.map((t) => t + 21600),
      sunset: times.map((t) => t + 64800),
      temperature_2m_min: times.map(() => 2),
      temperature_2m_max: times.map(() => 14),
      weather_code: times.map(() => 61),
    },
  };
}
afterEach(() => {
  vi.useRealTimers();
});
it('resolves every catalogue location and prefers supplied coordinates', () => {
  for (const c of cities)
    expect(locate({ ...city, slug: c.slug, country: { slug: c.country } })).toBeDefined();
  expect(locate({ ...city, latitude: 1, longitude: 0 })).toMatchObject({
    latitude: 1,
    longitude: 0,
    timezone: 'Asia/Tokyo',
  });
  expect(locate({ ...city, slug: 'unknown' })).toBeUndefined();
});
it('uses explicit commercial configuration and defaults to off in production', async () => {
  expect(() => config({ WEATHER_MODE: 'customer' })).toThrow();
  const get = vi.fn<typeof fetch>();
  expect(await weatherService(config({ NODE_ENV: 'production' }), get).forecast(city)).toBeNull();
  expect(get).not.toHaveBeenCalled();
});
it('formats local days, shares requests, flags stale observations and discards expired data', async () => {
  vi.useFakeTimers().setSystemTime(noon);
  const get = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(Response.json(response()))
    .mockImplementation(async () => new Response(null, { status: 429 }));
  const service = weatherService(settings, get);
  const [a, b] = await Promise.all([service.forecast(city), service.forecast(city)]);
  expect(a).toEqual(b);
  expect(a?.condition).toBe('Partly cloudy');
  expect(a?.days[0]).toEqual({
    date: '2026-01-01',
    low: 2,
    high: 14,
    sunrise: '06:00',
    sunset: '18:00',
    condition: 'Rain',
  });
  expect(a?.stale).toBe(false);
  expect(String(get.mock.calls[0]?.[0])).toContain('timezone=Asia%2FTokyo');
  await service.forecast(city);
  expect(get).toHaveBeenCalledTimes(1);
  vi.advanceTimersByTime(11 * 60000);
  expect((await service.forecast(city))?.stale).toBe(true);
  expect(get).toHaveBeenCalledTimes(2);
  vi.advanceTimersByTime(120 * 60000);
  expect(await service.forecast(city)).toBeNull();
});
it('warns when cached daily data crosses local midnight', async () => {
  const endOfDay = noon + 11 * 3600000 + 55 * 60000;
  vi.useFakeTimers().setSystemTime(endOfDay);
  const data = response();
  data.current.time = endOfDay / 1000;
  const service = weatherService(settings, async () => Response.json(data));
  expect((await service.forecast(city))?.stale).toBe(false);
  vi.advanceTimersByTime(6 * 60000);
  expect((await service.forecast(city))?.stale).toBe(true);
});
it('rejects malformed and stale provider responses', () => {
  vi.useFakeTimers().setSystemTime(noon);
  const data = response();
  data.daily.time.pop();
  expect(() => forecastData(data, 'Asia/Tokyo')).toThrow();
  vi.advanceTimersByTime(121 * 60000);
  expect(() => forecastData(response(), 'Asia/Tokyo')).toThrow();
});
it('retries transient failure once', async () => {
  vi.useFakeTimers().setSystemTime(noon);
  const get = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(new Response(null, { status: 503 }))
    .mockResolvedValueOnce(Response.json(response()));
  const result = weatherService(settings, get).forecast(city);
  await vi.advanceTimersByTimeAsync(300);
  expect((await result)?.days).toHaveLength(7);
  expect(get).toHaveBeenCalledTimes(2);
});
it('aborts stalled requests and falls back to unavailable', async () => {
  const get = vi.fn<typeof fetch>(
    (_, opts) =>
      new Promise((_, reject) =>
        opts?.signal?.addEventListener('abort', () => reject(new Error('timeout'))),
      ),
  );
  expect(await weatherService(settings, get).forecast(city)).toBeNull();
  expect(get).toHaveBeenCalledTimes(2);
});
it('aggregates leap days, averages monthly totals and rejects missing calendar days', async () => {
  const time = Array.from({ length: 3653 }, (_, i) =>
    new Date(Date.UTC(2015, 0, i + 1)).toISOString().slice(0, 10),
  );
  const daily = {
    time,
    temperature_2m_min: time.map(() => -2),
    temperature_2m_max: time.map(() => 15),
    rain_sum: time.map(() => 1),
  };
  const get = vi.fn<typeof fetch>().mockResolvedValueOnce(Response.json({ daily }));
  const service = weatherService(settings, get);
  const result = await service.history(city);
  expect(result?.months).toHaveLength(12);
  expect(result?.months[1]).toEqual({ month: 2, low: -2, high: 15, rainfall: 28.3 });
  expect(result?.months[0]?.rainfall).toBe(31);
  await service.history(city);
  expect(get).toHaveBeenCalledTimes(1);
  daily.time[0] = '2015-01-02';
  expect(() => climateAverages({ daily })).toThrow();
});

it('does not repeatedly request a quota-limited archive', async () => {
  const request = vi.fn(async () => new Response(null, { status: 429 }));
  const service = weatherService(settings, request);
  expect(await service.history(city)).toBeNull();
  expect(await service.history(city)).toBeNull();
  expect(request).toHaveBeenCalledTimes(1);
});
