# Testing Strategy

## Unit and integration

Vitest covers shared schemas, utility behavior, GraphQL resolvers and Prisma-backed integration services.

## Web testing

Vitest and React testing utilities cover components. Playwright covers critical user journeys from desktop and mobile viewports.

## Data validation

Seed and imported travel content must validate with Zod and include provenance metadata.

## Quality gates

Before a phase is considered complete:

1. run formatting checks;
2. run lint;
3. run strict type checks;
4. run unit and integration tests;
5. run build;
6. run applicable end-to-end tests;
7. update `docs/PROGRESS.md` and `CHANGELOG.md` where appropriate.

A test is reported passed only after successful execution.
