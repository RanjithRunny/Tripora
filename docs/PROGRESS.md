# Progress

## Phase 00 — Foundation

Status: Complete.

Phase 00 established the monorepo, documentation, Git workflow and quality gates.

## Phase 01 — Design System and Responsive Frontend Foundation

Status: Complete.

Phase 01 established the React, Tailwind, route and component foundation, brand assets and showcase.

## Phase 02 — Homepage and Country Discovery

Status: Complete; Phase 03 is not started.

### Completed

- Integrated Phase 01 into the develop integration branch.
- Created `feature/phase-02-homepage` from develop.
- Built the premium responsive homepage and all requested Phase 02 routes.
- Added clearly labelled local mock country, city and dish data for 11 countries.
- Added continent filtering and functional local search.
- Added responsive, lazy-loaded images with fallback handling.
- Added country, city, food, search, budget planner and about experiences.
- Added homepage and mock data component tests.
- Added Playwright coverage for homepage, filtering, search and responsive overflow.
- Captured mobile and desktop Phase 02 homepage screenshots.
- Updated UI wireframes and Mermaid navigation diagrams.

### Actual validation

- `pnpm lint`: passed.
- `pnpm typecheck`: passed.
- `pnpm test`: passed, including the homepage and shared design-system tests.
- `pnpm build`: passed.
- `pnpm --filter @globetales/web test:e2e`: passed 12 Chromium checks across mobile and desktop projects.
- Responsive overflow coverage passed at 320, 375, 390, 768, 1024, 1440 and 1920px.
- Mobile and desktop screenshots were captured in `docs/screenshots/phase-02/`.

### Limitations

- Travel facts, prices, live weather and recommendations use mock or illustrative content.
- Fixed Unsplash photography is used as an implementation asset, not represented as a verified licence record.
- The backend, GraphQL, Prisma and verified country/city datasets are not implemented.
- Country records intentionally contain selected mock cities for this phase rather than all planned cities.

## Phase 03 - Database

Implemented the SQLite data model and first migration on `feature/phase-03-database`. Added Prisma client generation, demonstration seeding, validation, backup commands and setup instructions. Updated the ER and roadmap diagrams.

### Validation

- Applied the migration locally, seeded 11 demonstration countries and two Japanese cities, and validated the database and its backup.
- Workspace lint, strict type checking, tests and build passed. Four database integration tests cover slug uniqueness, city and dish relationships, cascading deletion and reseeding without losing reviewed climate data.
- All 12 Playwright cases reported success across mobile and desktop Chromium.
- Workspace formatting still flags 16 unchanged frontend, UI documentation and end-to-end test files.

### Limitations

Only Kyoto and Tokyo have sample guides. No travel facts, media rights or live weather are verified. The frontend still uses Phase 02 mocks. GraphQL integration awaits Phase 04 approval.

## Phase 04 - GraphQL backend and frontend integration

Created `feature/phase-04-graphql-api` from local develop and fast-forwarded the feature branch to the pushed Phase 03 database commit. Remote develop was behind local develop at branch creation.

- Implemented nine read-only queries with GraphQL Yoga, Zod, Prisma and request-scoped DataLoaders. Added environment validation, health checks, structured logging, CORS, masked failures, rate and operation limits, and shutdown handling.
- Connected homepage, country catalogue, country details, search and food pages with Apollo and generated operations. Updated schema documentation and diagrams. CI checks generated operations for drift.
- Verified the local health endpoint and queried all 11 demonstration countries through the running API. Code generation, lint, type checking and build passed. All 17 workspace tests passed, including eight API tests against isolated SQLite and web error and recovery coverage. All 14 Playwright checks passed on mobile and desktop Chromium.

### Limitations

The seed only includes Kyoto and Tokyo, three dishes and no media records. Existing illustrative images have no verified licence claim. Detailed city guides, the budget planner and seasonal features retain mock content. Rate limiting is process-local. Vite warns that the main bundle exceeds 500 kB before compression. No Phase 05 work or deployment was performed.

## Phase 05 - Country and city destination pages

Created `feature/phase-05-destination-pages` from the Phase 03 tip of origin/develop and merged the existing Phase 04 GraphQL prerequisite into the feature branch.

- Added typed country and city guides, review labels, breadcrumbs, metadata, related destinations, section links, accessible lightboxes, skeletons, retry and missing states.
- Expanded the demonstration seed to 11 countries, 110 cities and 1,100 city-dish links. Run `pnpm db:seed` and `pnpm db:validate` on existing development databases.
- Documented wireframes, page hierarchy, navigation and data loading. Captured Japan and Kyoto at 390px and 1440px under `docs/screenshots/phase-05/`.

### Validation

Code generation, repeatable seeding, seed validation, lint, type checking and build passed. 21 workspace tests and 18 mobile and desktop Chromium tests passed. The destination tests exercise keyboard controls, focus restoration, section navigation, related cities, missing records, metadata and overflow.

### Limitations

The city selections, country-level sample menus rotated across cities, and editorial examples are unverified. Only Kyoto and Tokyo have sample budgets, visiting months and climate data. Other guides show gaps. Live weather remains a placeholder. Japan uses labelled AI illustrations. Other illustrative images depend on external availability and their licences are unverified. Metadata is client-rendered. Vite reports a bundle size warning. No later phase was implemented.

## Phase 06 - Cuisine, culture and photography

Created `feature/phase-06-cuisine-media` from origin/develop at Phase 04 and merged the existing Phase 05 prerequisite into the feature branch.

- Added global and country cuisine discovery, city menus, dish details, recommended cities and related dishes. Extended typed GraphQL operations and batched reverse city links.
- Reviewed nine Commons CC0 photographs and recorded creator, source revision, review date, licence, alt text and original hash. Generated 18 WebP variants and added photo credits, responsive delivery, validation and fallbacks.
- Updated [source documentation](DATA_SOURCES.md), API and UI notes, navigation, and the ingestion, delivery and city-dish diagrams.

### Validation

Frozen installation, GraphQL generation, offline media preparation, database seed and validation, lint, type checking, 37 workspace tests, 22 Chromium browser checks and the production build passed. Vite warns about the main JavaScript bundle exceeding 500 kB.

### Limitations

Fourteen illustrative dish profiles supplement the sample catalogue. Unavailable editorial fields and photographs use missing states or placeholders. No verified allergen notes or prices were supplied. Menu ranks and culinary descriptions are unverified. The reviewed images are separate from the existing labelled AI illustrations. Original JPEG files are excluded from Git. This phase uses a repository-based media workflow. No deployment or later phase was started.

## Phase 07A - Tourism content infrastructure

Added ten strict JSON collections, source and photo validation, review and publication checks, isolated transactional imports, [research guidance](CONTENT_WORKFLOW.md) and deterministic [coverage reports](CONTENT_COVERAGE.md). The feature includes Phase 06 for its reviewed photograph registry.

The initial snapshot has 341 drafts without sources and 18 verified entries covering nine photographs and their sources. Nothing is published. Completion stands at 0/11 countries, 0/110 cities and 0/1,100 recommendations. No demonstration prices, climate values or menu rotations count towards these targets.

Validation, lint, type checking, 54 workspace tests (including 17 new content tests) and 22 browser tests passed. Repeat import left all 359 entries unchanged. Report hashes matched on regeneration. Prisma detected no migration drift. The production build passed with the existing Vite bundle size warning.

The editorial database is separate from the demo. Fact checking and release approval remain manual. Published revisions and removals require a reviewed migration.

## Phase 07B - India

The [India selection](INDIA_RESEARCH.md) has ten reviewed city profiles, twenty attractions, fifty insights, ten daily estimates, 120 monthly temperature pairs and 100 recommendations using 88 dishes. Nine dish records were reused. This phase adds or updates 430 verified entries and 29 draft photograph sources. No records were published. The original Hyderabad and Charminar drafts remain outside the selection.

The snapshot contains 448 verified entries and 342 drafts. Reviewed imagery is outstanding for all ten cities and the country. Strict completion remains 0/11 countries and 0/110 cities with 100/1,100 recommendations. The first import inserted 431 and updated 28. The second left all 790 unchanged.

Content validation, lint, type checking, 65 workspace tests (11 India checks) and production build passed. Vite still warns about the main bundle size.

## Phase 08 - Travel budget and currency calculator

Replaced the placeholder with an interactive planner for accommodation and meals. Added group and individual ranges, city and country comparisons, currency conversion, source and review dates, expiry and budget methodology. [Planner diagrams](diagrams/budget-planner.md) document calculations, caching and recovery.

Demo comparisons use Kyoto, Tokyo, Edinburgh and London. The editorial import updated the ten Indian budget entries without publishing them. Travel styles are illustrative multipliers. A network-enabled GraphQL smoke test returned 13 quotes and reused the cache. A restricted API process falls back to local amounts.

Formatting, lint, type checking, 87 workspace tests, 26 Chromium checks, content and database validation, schema drift checks and the production build passed. Vite reports a 588 kB main bundle.

## Phase 09 - Weather, climate and best time to visit

Implemented city-local current conditions, seven daily forecasts, Celsius and Fahrenheit displays, an on-demand ten-year ERA5 series and seasonal recommendations. The [integration diagrams](diagrams/weather.md) explain provider requests, cache lifetimes and the holiday and climate scoring assumptions. The location table covers 110 demo cities and the additional Bengaluru editorial record. No editorial records were published.

On 16 December 2026, the weather service received HTTP 200 from both live Open-Meteo endpoints for Kyoto. It returned seven forecast days and validated 3,653 daily ERA5 records for 2015–2024 to produce 12 monthly averages. The free service is limited to non-commercial use. Production defaults to off and commercial history requires an eligible plan. National holidays are crowd indicators. No live crowd counts are available.

Validation passed for 98 workspace tests and 30 desktop and mobile browser checks. Type checking, lint and production build passed. Vite continues to warn about the main JavaScript bundle exceeding 500 kB.

## Phase 10 - Destination discovery and interactive maps

Branched from origin/develop at 194767a, including Phase 09. Added four-category search, debounced suggestions, keyboard selection, URL filters and pagination, three-city comparison, local favourites and on-demand Leaflet maps. [Discovery diagrams](diagrams/discovery.md) cover filtering, ranking, comparison and tile access.

Applied all four migrations to a separate SQLite database and seeded and validated demo content. The workspace suite passed 99 tests, with 24 API tests also passing on rerun. All 36 mobile and desktop Chromium checks passed with tile requests intercepted. Lint, type checking and the production build passed. Vite reports a 617.55 kB main bundle. The map loads separately.

Standard OpenStreetMap tiles require production opt-in. Country pins use representative cities. Only four cities have demo rates and only Kyoto and Tokyo have catalogue visit months. No verified dietary records were supplied. The month filter does not fetch live archives. SQLite substring search and in-memory ranking are intended for the current catalogue size.

## Phase 11 - Production quality and security

Created feature/phase-11-production-quality from origin/develop at 194767a and merged the Phase 10 and illustration prerequisites. Added API bounds and response policies, updated audited packages, improved navigation and contrast, split routes, and generated static destination introductions, canonical metadata, sitemap and robots rules.

The local workspace passed 107 Vitest and 47 Playwright tests, lint, type checking and the production build. The preview verified 127 static routes. The audit reported no known vulnerabilities after dependency updates. Demo coverage reached 11 countries, 110 cities and 1,100 menu links, while editorial coverage remains at 100 reviewed recommendations and no published records. See the [quality report](QUALITY_REPORT.md) for measurements, screenshots and release blockers and the [production diagrams](diagrams/production-quality.md) for the delivery flow.
