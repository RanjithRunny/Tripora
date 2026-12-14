# Deployment

## Initial deployment target

A static or edge-hosted web application consumes an independently deployed Node.js API. SQLite is suitable for an initial low-throughput deployment when persistence and backup constraints are understood.

## Deployment architecture

```mermaid
flowchart LR
  CDN[CDN and Static Hosting] --> Web[GlobeTales Web]
  Web --> LB[Load Balancer]
  LB --> API[Node.js API]
  API --> SQLite[(SQLite Volume)]
  API --> Weather[Weather API]
  API --> Media[Media CDN]
  GitHub[GitHub Actions] --> CDN
  GitHub --> API
```

## GitHub Actions

CI should install pnpm, install dependencies, run format and lint checks, typecheck, test and build. Deployments require environment-specific secrets and explicit authorization.

## Migration target

Move SQLite to managed PostgreSQL for horizontal scaling or higher durability requirements before production traffic warrants it.
