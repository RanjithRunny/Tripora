# ADR 0006: Modular monolith

## Status

Accepted

## Decision

Implement GlobeTales as a modular monolith rather than early microservices.

## Rationale

A modular monolith reduces deployment, observability and distributed-failure overhead while clear package boundaries preserve future extraction options.

## Consequences

Domain boundaries must remain explicit, and provider or infrastructure concerns must not leak into presentation code. Future services require demonstrated independent scaling or operational boundaries.
