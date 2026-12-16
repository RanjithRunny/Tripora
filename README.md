# GlobeTales

**Every Destination Has a Story**

GlobeTales is a production-oriented international tourism editorial platform covering countries, cities, culture, food, climate and practical trip information.

## Monorepo

- `apps/web` — React, Vite, Tailwind and Apollo Client frontend
- `apps/api` — GraphQL Yoga API
- `packages/database` — Prisma and data access
- `packages/shared` — shared TypeScript types and Zod schemas
- `packages/config` — shared configuration
- `data/*` — curated source-controlled travel seed data
- `docs/*` — requirements, architecture and operations documentation

## Phase 01 frontend foundation

The web package provides the GlobeTales brand system, reusable accessible UI components, responsive layouts and a development-only component showcase at `/design-system`.

No production homepage or backend implementation is included in this phase.

## Phase 02 frontend discovery

The homepage and discovery experience are implemented with clearly labelled local mock data:

- `/` — premium homepage
- `/destinations` — 11-country catalogue with continent filters
- `/destinations/:countrySlug` — mock country overview
- `/destinations/:countrySlug/:citySlug` — mock city guide
- `/food` and `/food/:dishSlug` — local flavour catalogue
- `/budget-planner` — accommodation-and-food mock estimator
- `/search` — country, continent and city search
- `/about` — editorial approach

The complete backend, verified travel content and production photography programme start in later approved phases.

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
pnpm --filter @globetales/web dev
pnpm --filter @globetales/web test:e2e
```

## Brand

- Primary: `#164C40`
- Accent: `#D9A35F`
- Background: `#FAF9F5`
- Text: `#20332E`
- Secondary: `#A8C5B8`
- Headings: Playfair Display
- Body: Inter

See `docs/PROGRESS.md`, `docs/REQUIREMENTS.md`, `docs/UI_DESIGN.md` and `docs/ROADMAP.md` before implementation.

## Phase 03 database

Follow the [SQLite setup and validation guide](docs/DATABASE_DESIGN.md) before running database commands. All seeded travel content is for demonstration.

## Phase 04 GraphQL

After [database setup](docs/DATABASE_DESIGN.md), run `pnpm codegen` and `pnpm dev`. The [GraphQL guide](docs/API_DESIGN.md) covers endpoints, environment variables, queries and limits.

## Phase 06 cuisine and photography

Run `pnpm db:seed` and `pnpm dev`, then visit [Flavours](http://localhost:5173/food) and [Photography credits](http://localhost:5173/photography). Read the [review and ingestion guide](docs/DATA_SOURCES.md) before adding media.

## Editorial content

Run `pnpm content:validate` and `pnpm content:coverage` to inspect research gaps. Use `pnpm content:import` for the isolated editorial database. See the [workflow](docs/CONTENT_WORKFLOW.md).

## Budget planner

Run `pnpm db:generate`, apply local migrations with `pnpm --filter @globetales/database migrate:deploy` using your configured demo DATABASE_URL, then run `pnpm db:seed` and `pnpm dev`. Open [Budget planner](http://localhost:5173/budget-planner). [Provider settings](docs/API_DESIGN.md) are optional. City comparisons use demonstration rates in development. For other destinations enter your own room and food ranges.

## Weather configuration

Open a city guide and select Weather. Development defaults to WEATHER_MODE=noncommercial. Production and tests default to off. Use WEATHER_MODE=customer and a server-only OPEN_METEO_API_KEY for commercial use. The archive requires a Professional or higher subscription. WEATHER_TIMEOUT_MS defaults to 7500 per attempt. Keep secrets out of Vite variables and version control. A single-process quota guard counts one unit per forecast and 262 per archive attempt. For multiple workers coordinate quotas externally. See [terms and attribution](docs/DATA_SOURCES.md) and [cache behaviour](docs/diagrams/weather.md).
