# ADR 0002: pnpm monorepo

## Status

Accepted

## Decision

Use pnpm workspaces for a monorepo containing apps and shared packages.

## Rationale

pnpm provides a single lockfile, efficient dependency storage and package filtering. The repository benefits from clear package boundaries without distributed operational complexity.

## Consequences

All repository scripts run through pnpm. Package boundaries must use explicit workspace package names.
