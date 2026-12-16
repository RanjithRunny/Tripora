import { weatherService } from './weather';
import { exchangeProvider } from './exchange';
import { GraphQLError } from 'graphql';
import { readFileSync } from 'node:fs';
import type { IncomingMessage } from 'node:http';
import { createSchema, createYoga } from 'graphql-yoga';
import type { PrismaClient } from '@globetales/database';
import { context, resolvers } from './resolvers';
import type { Config } from './config';
import { limits } from './limits';

export function log(event: string, details: Record<string, unknown> = {}) {
  console.log(JSON.stringify({ time: new Date().toISOString(), event, ...details }));
}
const schema = createSchema({
  typeDefs: readFileSync(new URL('./schema.graphql', import.meta.url), 'utf8'),
  resolvers,
});
export function createApi(db: PrismaClient, settings: Config) {
  const weather = weatherService(settings);
  const rates = exchangeProvider(settings);
  const clients = new Map<string, number>();
  let reset = Date.now() + 60000;
  const starts = new WeakMap<Request, number>();
  return createYoga<{ req?: IncomingMessage }>({
    schema,
    context: () => context(db, rates, weather),
    graphqlEndpoint: settings.GRAPHQL_PATH,
    healthCheckEndpoint: '/health',
    graphiql: settings.NODE_ENV !== 'production',
    logging: false,
    maskedErrors: { isDev: false, errorMessage: 'Unable to load travel data' },
    cors: { origin: [settings.WEB_URL], methods: ['GET', 'POST', 'OPTIONS'], credentials: false },
    plugins: [
      {
        onRequest({ request, serverContext, endResponse, fetchAPI }) {
          starts.set(request, Date.now());
          if (request.method === 'OPTIONS' || new URL(request.url).pathname === '/health') return;
          const origin = request.headers.get('origin');
          if (origin && origin !== settings.WEB_URL && origin !== settings.API_URL) {
            endResponse(new fetchAPI.Response('Origin denied', { status: 403 }));
            return;
          }
          if (Number(request.headers.get('content-length')) > 262144) {
            endResponse(new fetchAPI.Response('Payload too large', { status: 413 }));
            return;
          }
          const now = Date.now();
          if (now >= reset) {
            clients.clear();
            reset = now + 60000;
          }
          const ip =
            (serverContext as { req?: IncomingMessage }).req?.socket.remoteAddress ?? 'local';
          const count = (clients.get(ip) ?? 0) + 1;
          if (count > settings.RATE_LIMIT || (!clients.has(ip) && clients.size >= 10000)) {
            endResponse(
              fetchAPI.Response.json(
                {
                  errors: [{ message: 'Too many requests', extensions: { code: 'RATE_LIMITED' } }],
                },
                {
                  status: 429,
                  headers: { 'Retry-After': String(Math.ceil((reset - now) / 1000)) },
                },
              ),
            );
            return;
          }
          clients.set(ip, count);
        },
        onParams({ params }) {
          if (
            (params.query?.length ?? 0) > 16000 ||
            JSON.stringify(params.variables ?? {}).length > 200000
          )
            throw new GraphQLError('Operation too large', { extensions: { code: 'QUERY_LIMIT' } });
        },
        onValidate({ addValidationRule }: { addValidationRule: (rule: typeof limits) => void }) {
          addValidationRule(limits);
        },
        onResponse({ request, response }) {
          response.headers.set('X-Content-Type-Options', 'nosniff');
          response.headers.set('X-Frame-Options', 'DENY');
          response.headers.set('Referrer-Policy', 'no-referrer');
          response.headers.set('Cache-Control', 'no-store');
          if (settings.NODE_ENV === 'production')
            response.headers.set(
              'Content-Security-Policy',
              "default-src 'none'; frame-ancestors 'none'; base-uri 'none'",
            );
          log('request', {
            method: request.method,
            status: response.status,
            durationMs: Date.now() - (starts.get(request) ?? Date.now()),
          });
        },
      },
    ],
  });
}
