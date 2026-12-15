import { it, expect, vi, afterEach } from 'vitest';
import { config } from './config';
import { exchangeProvider } from './exchange';
const settings = config({ FX_TTL_SECONDS: '60', FX_TIMEOUT_MS: '100' });
afterEach(() => {
  vi.useRealTimers();
});
it('shares concurrent requests, caches a timestamp and limits stale fallback', async () => {
  vi.useFakeTimers();
  const quote = {
    base: 'EUR',
    quote: 'JPY',
    rate: 165,
    date: new Date().toISOString().slice(0, 10),
  };
  const get = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(Response.json([quote]))
    .mockRejectedValue(new Error('offline'));
  const rates = exchangeProvider(settings, get);
  const [one, two] = await Promise.all([rates(), rates()]);
  expect(one).toEqual(two);
  expect(one).toMatchObject({ rates: [quote], stale: false, fetchedAt: new Date().toISOString() });
  await rates();
  expect(get).toHaveBeenCalledTimes(1);
  vi.advanceTimersByTime(61000);
  expect((await rates())?.stale).toBe(true);
  vi.advanceTimersByTime(86400000);
  expect(await rates()).toBeNull();
});
it('rejects malformed rates and configuration', async () => {
  expect(() => config({ FX_URL: 'file:///tmp' })).toThrow();
  expect(await exchangeProvider(settings, async () => Response.json([{ rate: -1 }]))()).toBeNull();
});
it('aborts a stalled provider and returns local-only mode', async () => {
  const get: typeof fetch = (_, opts) =>
    new Promise((_, reject) =>
      opts?.signal?.addEventListener('abort', () => reject(new Error('timeout'))),
    );
  expect(await exchangeProvider(settings, get)()).toBeNull();
});
