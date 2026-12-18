# Database design

Phase 03 uses SQLite with Prisma 6. The [schema](../packages/database/prisma/schema.prisma) and [relationship diagram](diagrams/database-er.md) describe the initial migration.

Country and dish slugs are globally unique. City slugs are unique within each country. CityDish stores a unique rank per city. Removing a country cascades through its cities and their dependent rows. Shared dishes and media remain.

Daily budgets use currency minor units. Temperatures use tenths of a degree Celsius. Each city can have one current weather snapshot and multiple forecast issues for the same valid time. Weather rows require a source. Forecast responses are cached in memory. The WeatherSnapshot and WeatherForecast tables remain reserved for persisted readings.

VerificationStatus defaults to DEMONSTRATION. ESTIMATED and VERIFIED are separate editorial states. MediaAsset tracks licence details independently and defaults to UNKNOWN. Most source links are optional, so publishing requires a separate review of provenance and rights.

## Local setup

From the workspace root in PowerShell after installing dependencies, run the following commands. Use pnpm.cmd if PowerShell blocks pnpm.ps1.

```powershell
$env:DATABASE_URL = 'file:../../../data/globetales.db'
if (!(Test-Path data/globetales.db)) { New-Item data/globetales.db -ItemType File }
pnpm.cmd db:generate
pnpm.cmd --filter @globetales/database migrate:deploy
pnpm.cmd db:seed
pnpm.cmd db:validate
```

The URL resolves relative to packages/database/prisma. Use a dedicated development database. The transactional seed inserts missing records and leaves existing rows unchanged. Validation expects exactly 11 demonstration countries with ten cities and ten dish links per city, plus representative data for Kyoto and Tokyo. Re-run `pnpm db:seed` on a Phase 04 development database before testing the guides. The menus rotate sample country dishes and do not establish local availability or popularity. The discovery pages read these demonstration rows through GraphQL.

Run `pnpm db:test` for isolated migration and integration tests. Use `pnpm db:studio` to inspect local data and `pnpm db:migrate` to develop migrations. Keep provider-specific SQL out of application packages.

Run `pnpm db:backup` to create a SQLite snapshot under data/backups. To check a snapshot, set DATABASE_URL to its absolute file URL and run the validator. Stop writers before restoring and retain the original file until the replacement has been checked.

## Phase 06 media

Run `pnpm db:seed` after updating an existing development checkout. The seed imports the reviewed photo records as DataSource and MediaAsset rows and links CountryImage, CityImage or DishImage records without changing the schema. The [media review guide](DATA_SOURCES.md) covers regeneration and rights. Editorial dish examples are maintained in the API separately from SQLite.

## Editorial storage

The editorial_records migration adds ContentEntry with a stable collection and natural key, JSON payload, editorial state, SHA-256 digest and update time. The validated snapshot enforces references inside JSON. The separate data/editorial.db receives staged records and normalized published rows in one transaction with database foreign keys. Recommendation citations remain in ContentEntry because CityDish stores only the ranking relationship. Keep demo seeding separate. See [publication and recovery constraints](CONTENT_WORKFLOW.md).

## Daily budget provenance

DailyBudget stores per-room nightly lodging and per-person daily food in integer minor units. The budget_provenance migration adds nullable methodology, verifiedAt and validUntil alongside effectiveFrom, sourceId and verificationStatus. Unknown dates stay null on demonstration data. The editorial snapshot retains original lodging units. Publication doubles a PERSON_SHARING_DOUBLE amount exactly once and leaves ROOM unchanged. Rates, style selections and trip inputs stay out of the database. See [calculation flow](diagrams/budget-planner.md).

## Phase 09 weather locations

City latitude, longitude and timezone take priority over the country/city slug lookup in data/sources/weather-locations.json. GeoNames IDs identify each fallback location. The historical module calculates a distinct ERA5 series. Existing MonthlyClimate data retains its original verification status and remains separate. No schema migration is needed.

## Phase 10 SQLite search

Migration 20261216120000_discovery_indexes adds month/city and currency/city/effective date indexes plus name/id ordering indexes for cities, dishes and attractions. Prisma applies relational eligibility and substring predicates. The API merges matching entities, deduplicates, ranks and slices in memory to keep map points independent of pagination. Ordinary indexes do not accelerate arbitrary infix matches. With 110 demo cities and no requirement for stemming or relevance scoring, SQLite FTS would add index synchronisation and different token semantics. Reassess using query plans and latency as coverage grows. See [filtering](diagrams/discovery.md).
