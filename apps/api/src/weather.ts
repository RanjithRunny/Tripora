import { z } from 'zod';
import locations from '../../../data/sources/weather-locations.json';
import { climateAverages, start, end } from './climate';
import type { Config } from './config';

const point = z.object({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  timezone: z.string().refine((t) => {
    try {
      new Intl.DateTimeFormat('en', { timeZone: t });
      return true;
    } catch {
      return false;
    }
  }),
});
const catalogue = z.record(z.string(), point).parse(locations);
type Place = {
  slug: string;
  country: { slug: string };
  latitude: number | null;
  longitude: number | null;
  timezone: string | null;
};
export function locate(city: Place) {
  const fallback = catalogue[city.country.slug + '/' + city.slug];
  return point.safeParse({
    latitude: city.latitude ?? fallback?.latitude,
    longitude: city.longitude ?? fallback?.longitude,
    timezone: city.timezone ?? fallback?.timezone,
  }).data;
}
const temp = z.number().min(-120).max(100);
const stamp = z.int().positive();
const code = z.int().min(0).max(99);
const week = z.array(stamp).length(7);
const schema = z.object({
  current: z.object({
    time: stamp,
    temperature_2m: temp,
    apparent_temperature: temp,
    relative_humidity_2m: z.int().min(0).max(100),
    wind_speed_10m: z.number().min(0).max(600),
    weather_code: code,
  }),
  daily: z.object({
    time: week,
    sunrise: week,
    sunset: week,
    weather_code: z.array(code).length(7),
    temperature_2m_min: z.array(temp).length(7),
    temperature_2m_max: z.array(temp).length(7),
  }),
});
function condition(n: number) {
  const groups: [number[], string][] = [
    [[0], 'Clear'],
    [[1], 'Mainly clear'],
    [[2], 'Partly cloudy'],
    [[3], 'Overcast'],
    [[45, 48], 'Fog'],
    [[51, 53, 55], 'Drizzle'],
    [[56, 57], 'Freezing drizzle'],
    [[61, 63, 65], 'Rain'],
    [[66, 67], 'Freezing rain'],
    [[71, 73, 75, 77], 'Snow'],
    [[80, 81, 82], 'Rain showers'],
    [[85, 86], 'Snow showers'],
    [[95], 'Thunderstorm'],
    [[96, 99], 'Thunderstorm with hail'],
  ];
  return groups.find(([codes]) => codes.includes(n))?.[1] ?? 'Condition unavailable';
}
const minute = 60000;
export function forecastData(input: unknown, timezone: string) {
  const { current: c, daily: d } = schema.parse(input);
  const time = new Intl.DateTimeFormat('en-GB', {
    timeZone: timezone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  });
  const date = new Intl.DateTimeFormat('sv-SE', {
    timeZone: timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  const now = Date.now(),
    observed = c.time * 1000;
  if (observed > now + 5 * minute || now - observed > 120 * minute)
    throw new Error('Expired observation');
  const today = date.format(now);
  const days = d.time.map((ts, i) => {
    const high = d.temperature_2m_max[i]!,
      low = d.temperature_2m_min[i]!;
    // Local daily timestamps can use a single UTC offset across a DST change.
    const localDay = date.format((ts + 43200) * 1000);
    if (
      high < low ||
      localDay !== new Date(Date.parse(today) + i * 86400000).toISOString().slice(0, 10)
    )
      throw new Error('Invalid daily range');
    return {
      date: localDay,
      high,
      low,
      condition: condition(d.weather_code[i]!),
      sunrise: time.format(d.sunrise[i]! * 1000),
      sunset: time.format(d.sunset[i]! * 1000),
    };
  });
  return {
    timezone,
    temperature: c.temperature_2m,
    feelsLike: c.apparent_temperature,
    humidity: c.relative_humidity_2m,
    windSpeed: c.wind_speed_10m,
    condition: condition(c.weather_code),
    observedAt: new Date(observed).toISOString(),
    fetchedAt: new Date(now).toISOString(),
    source: 'https://open-meteo.com/',
    days,
  };
}

function cache<T>(ttl: number, maxAge: number) {
  const entries = new Map<
    string,
    { value: T | null; at: number; retry: number; failed: boolean }
  >();
  const pending = new Map<string, Promise<{ value: T; failed: boolean } | null>>();
  return async (key: string, load: () => Promise<T>) => {
    const hit = entries.get(key);
    const existing = pending.get(key);
    if (existing) return existing;
    if (hit && hit.retry > Date.now())
      return hit.value && Date.now() - hit.at < maxAge
        ? { value: hit.value, failed: hit.failed }
        : null;
    const work = load()
      .then((value) => {
        entries.set(key, { value, at: Date.now(), retry: Date.now() + ttl, failed: false });
        return { value, failed: false };
      })
      .catch(() => {
        const value = hit && Date.now() - hit.at < maxAge ? hit.value : null;
        entries.set(key, { value, at: hit?.at ?? 0, retry: Date.now() + minute, failed: true });
        return value ? { value, failed: true } : null;
      })
      .finally(() => pending.delete(key));
    pending.set(key, work);
    return work;
  };
}

export function weatherService(config: Config, request: typeof fetch = fetch) {
  const forecasts = cache<ReturnType<typeof forecastData>>(10 * minute, 120 * minute);
  const history = cache<ReturnType<typeof climateAverages>>(30 * 86400000, 90 * 86400000);
  const usage: { at: number; cost: number }[] = [];
  function reserve(cost: number) {
    if (config.WEATHER_MODE !== 'noncommercial') return;
    const at = Date.now();
    while (usage.length && usage[0]!.at <= at - 86400000) usage.shift();
    for (const [window, limit] of [
      [minute, 600],
      [60 * minute, 5000],
      [1440 * minute, 10000],
    ] as const) {
      if (usage.reduce((n, x) => n + (x.at > at - window ? x.cost : 0), cost) >= limit)
        throw new Error('Provider request budget reached');
    }
    usage.push({ at, cost });
  }
  async function fetchData(p: z.infer<typeof point>, historic: boolean) {
    const host = historic ? 'archive-api' : 'api';
    const paid = config.WEATHER_MODE === 'customer';
    const url = new URL(
      'https://' +
        (paid ? 'customer-' : '') +
        host +
        '.open-meteo.com/v1/' +
        (historic ? 'archive' : 'forecast'),
    );
    const params = new URLSearchParams({
      latitude: String(p.latitude),
      longitude: String(p.longitude),
      timezone: p.timezone,
    });
    if (paid) params.set('apikey', config.OPEN_METEO_API_KEY!);
    if (historic) {
      params.set('start_date', start);
      params.set('end_date', end);
      params.set('models', 'era5');
      params.set('daily', 'temperature_2m_max,temperature_2m_min,rain_sum');
    } else {
      params.set(
        'current',
        'temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m',
      );
      params.set('daily', 'temperature_2m_max,temperature_2m_min,sunrise,sunset,weather_code');
      params.set('timeformat', 'unixtime');
      params.set('forecast_days', '7');
    }
    url.search = params.toString();
    for (let attempt = 0; attempt < 2; attempt++) {
      reserve(historic ? 262 : 1);
      try {
        const response = await request(url, {
          signal: AbortSignal.timeout(config.WEATHER_TIMEOUT_MS),
          redirect: 'error',
        });
        if (response.ok) return (await response.json()) as unknown;
        if (response.status < 500) break;
      } catch {
        if (attempt) break;
      }
      if (!attempt) await new Promise((resolve) => setTimeout(resolve, 250));
    }
    throw new Error('Weather unavailable');
  }
  return {
    async forecast(city: Place | null) {
      const p = city && locate(city);
      if (!p || config.WEATHER_MODE === 'off') return null;
      const result = await forecasts(JSON.stringify(p), async () =>
        forecastData(await fetchData(p, false), p.timezone),
      );
      if (!result) return null;
      const age = Date.now() - Date.parse(result.value.observedAt);
      if (age > 120 * minute) return null;
      const today = new Intl.DateTimeFormat('sv-SE', { timeZone: p.timezone }).format(Date.now());
      return {
        ...result.value,
        stale: result.failed || age > 30 * minute || result.value.days[0]?.date !== today,
      };
    },
    async history(city: Place | null) {
      const p = city && locate(city);
      if (!p || config.WEATHER_MODE === 'off') return null;
      return (
        (await history(JSON.stringify(p), async () => climateAverages(await fetchData(p, true))))
          ?.value ?? null
      );
    },
  };
}
