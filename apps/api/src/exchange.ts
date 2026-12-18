import { z } from 'zod';
import type { Config } from './config';

const rows = z
  .array(
    z.object({
      base: z.literal('EUR'),
      quote: z.string().regex(/^[A-Z]{3}$/),
      date: z.iso.date(),
      rate: z.number().positive().min(0.00000001).max(1e8),
    }),
  )
  .min(1)
  .max(500);
type Snapshot = {
  provider: string;
  fetchedAt: string;
  stale: boolean;
  rates: z.infer<typeof rows>;
};
const day = 86400000;
export function exchangeProvider(settings: Config, request: typeof fetch = fetch) {
  let cache: Snapshot | null = null;
  let pending: Promise<Snapshot | null> | undefined;
  let refreshAt = 0;
  function fallback() {
    if (!cache || Date.now() - Date.parse(cache.fetchedAt) > day) return null;
    return cache;
  }
  async function refresh() {
    try {
      const res = await request(settings.FX_URL, {
        signal: AbortSignal.timeout(settings.FX_TIMEOUT_MS),
        redirect: 'error',
      });
      if (!res.ok) throw new Error('Rate service unavailable');
      const rates = rows
        .parse(await res.json())
        .filter(
          (r) =>
            r.quote !== 'EUR' &&
            Date.parse(r.date) <= Date.now() &&
            Date.now() - Date.parse(r.date) < 7 * day,
        );
      if (!rates.length || new Set(rates.map((r) => r.quote)).size !== rates.length)
        throw new Error('Invalid rates');
      cache = {
        provider: new URL(settings.FX_URL).hostname,
        fetchedAt: new Date().toISOString(),
        stale: false,
        rates,
      };
      refreshAt = Date.now() + settings.FX_TTL_SECONDS * 1000;
      return cache;
    } catch {
      refreshAt = Date.now() + 30000;
      if (cache) cache = { ...cache, stale: true };
      return fallback();
    }
  }
  return () => {
    if (Date.now() < refreshAt) return Promise.resolve(fallback());
    pending ??= refresh().finally(() => {
      pending = undefined;
    });
    return pending;
  };
}
