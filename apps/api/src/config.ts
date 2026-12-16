import { z } from 'zod';
const origin = z
  .url({ protocol: /^https?$/ })
  .refine((value) => URL.canParse(value) && new URL(value).origin === value);
const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  API_URL: origin.refine((value) => value.startsWith('http://')).default('http://localhost:4000'),
  WEB_URL: origin.default('http://localhost:5173'),
  GRAPHQL_PATH: z
    .string()
    .regex(/^\/[a-zA-Z0-9_-]+$/)
    .refine((path) => path !== '/health')
    .default('/graphql'),
  DATABASE_URL: z
    .string()
    .regex(/^file:.+$/)
    .default('file:../../../data/globetales.db'),
  WEATHER_MODE: z.enum(['off', 'noncommercial', 'customer']).optional(),
  OPEN_METEO_API_KEY: z.string().trim().min(1).optional(),
  WEATHER_TIMEOUT_MS: z.coerce.number().int().min(100).max(30000).default(7500),
  FX_URL: z
    .url({ protocol: /^https$/ })
    .default(
      'https://api.frankfurter.dev/v2/rates?base=EUR&quotes=USD,GBP,JPY,INR,AED,AUD,CAD,CHF,CNY,KWD,MYR,NZD,SGD',
    ),
  FX_TIMEOUT_MS: z.coerce.number().int().min(100).max(15000).default(7000),
  FX_TTL_SECONDS: z.coerce.number().int().min(60).max(86400).default(3600),
  RATE_LIMIT: z.coerce.number().int().positive().max(10000).default(120),
});
export function config(env: NodeJS.ProcessEnv) {
  const result = schema.safeParse(env);
  if (!result.success)
    throw new Error(
      'Invalid configuration for ' + result.error.issues.map((i) => i.path.join('.')).join(', '),
    );
  if (
    result.data.NODE_ENV === 'production' &&
    result.data.WEB_URL.startsWith('http:') &&
    !['localhost', '127.0.0.1'].includes(new URL(result.data.WEB_URL).hostname)
  )
    throw new Error('Production WEB_URL must use HTTPS');
  const mode =
    result.data.WEATHER_MODE ?? (result.data.NODE_ENV === 'development' ? 'noncommercial' : 'off');
  if (mode === 'customer' && !result.data.OPEN_METEO_API_KEY)
    throw new Error('Missing OPEN_METEO_API_KEY');
  return { ...result.data, WEATHER_MODE: mode };
}
export type Config = ReturnType<typeof config>;
