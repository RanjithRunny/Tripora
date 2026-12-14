# ADR 0004: SQLite initially

## Status

Accepted

## Decision

Use SQLite as the initial local and initial-release database through Prisma.

## Rationale

SQLite has low operational overhead and is suitable for content-led early deployment with limited write concurrency. It supports fast local setup and reproducible development.

## Consequences

Deployment backups and write concurrency must be monitored. Migration to PostgreSQL should occur before SQLite limits become a production risk.
