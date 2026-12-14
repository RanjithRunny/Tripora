# GlobeTales

**Every Destination Has a Story**

GlobeTales is a production-oriented international tourism editorial platform covering countries, cities, culture, food, climate and practical trip information.

> Phase 00 is complete when the monorepo foundation, architecture, data boundaries and quality gates are established. Application implementation starts only in a later approved phase.

## Monorepo

- `apps/web` — React, Vite and Apollo Client frontend
- `apps/api` — GraphQL Yoga API
- `packages/database` — Prisma and data access
- `packages/shared` — shared TypeScript types and Zod schemas
- `packages/config` — shared configuration
- `data/*` — curated source-controlled travel seed data
- `docs/*` — requirements, architecture and operations documentation

## Requirements

- Node.js 22+
- pnpm 10+
- Git

## Common commands

```sh
corepack enable
pnpm install
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Coverage scope

Phase 01 and later will add 11 countries and 110 city experiences. Each city will document attractions, dishes, photography, budgets, pros and cons, seasonal climate, weather information and practical guidance.

See `docs/PROGRESS.md`, `docs/REQUIREMENTS.md` and `docs/ROADMAP.md` before implementation.

## Brand

- Primary: `#164C40`
- Accent: `#D9A35F`
- Background: `#FAF9F5`
- Text: `#20332E`
- Secondary: `#A8C5B8`
- Headings: Playfair Display
- Body: Inter
