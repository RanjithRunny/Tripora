# ADR 0005: PostgreSQL migration

## Status

Accepted

## Decision

Use Prisma as the database abstraction and migrate providers through Prisma migrations and environment configuration.

## Rationale

Prisma centralizes schema and migration intent while allowing the provider to change. Application code should avoid SQLite-specific SQL.

## Consequences

The migration includes provider configuration, data export/import validation, migration review, backup rehearsal and production cutover. GraphQL contracts remain unchanged unless intentionally versioned.
