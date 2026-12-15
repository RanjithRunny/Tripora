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
  RATE_LIMIT: z.coerce.number().int().positive().max(10000).default(120),
});
export function config(env: NodeJS.ProcessEnv) {
  const result = schema.safeParse(env);
  if (!result.success)
    throw new Error(
      'Invalid configuration for ' + result.error.issues.map((i) => i.path.join('.')).join(', '),
    );
  return result.data;
}
export type Config = ReturnType<typeof config>;
