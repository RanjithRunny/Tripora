# Architecture

## Intent

GlobeTales uses a modular monolith: independent TypeScript packages and clear domain boundaries deployed initially as one web application and one API process.

## System architecture

```mermaid
flowchart TB
 Browser[React and Vite] --> Apollo[Apollo Client and normalized cache]
 SDL[GraphQL schema and web operations] --> Codegen[GraphQL Code Generator]
 Codegen --> Apollo
 Apollo -->|HTTP GraphQL| Yoga[GraphQL Yoga]
 Yoga --> Limits[CORS, rate and query limits]
 Limits --> Resolvers[Resolvers and Zod input validation]
 Resolvers --> Services[Travel service]
 Resolvers --> Batch[Request scoped DataLoaders]
 Batch --> Prisma[Database package]
 Services --> Prisma
 Prisma --> SQLite[(SQLite)]
```

## Package boundaries

- `apps/web`: routing, presentation and client state.
- `apps/api`: GraphQL schema, resolvers and external provider adapters.
- `packages/database`: Prisma schema and repositories.
- `packages/shared`: Zod schemas and cross-boundary types.
- `packages/config`: environment and shared tooling configuration.

## Future migration

SQLite is an initial operational choice. PostgreSQL migration will use Prisma migrations and environment-based provider configuration without changing GraphQL response contracts.

Diagrams are maintained in `docs/diagrams/`.

## Weather and climate

GraphQL Yoga resolves the city through the validated travel service. Each API instance owns independent forecast and historical caches, coalesces concurrent requests and enforces a local free-tier request budget. The web client never receives a provider key. [Integration, sequence and caching diagrams](diagrams/weather.md) describe the provider boundary and month ranking.
