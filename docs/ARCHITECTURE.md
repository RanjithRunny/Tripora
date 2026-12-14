# Architecture

## Intent

GlobeTales uses a modular monolith: independent TypeScript packages and clear domain boundaries deployed initially as one web application and one API process.

## System architecture

```mermaid
flowchart TB
  Browser[Web Browser] --> Web[React Vite Web<br/>Apollo Client]
  Web -->|GraphQL| API[Node.js GraphQL Yoga]
  API --> DB[Prisma Data Layer]
  DB --> SQLite[(SQLite Initial)]
  API --> Weather[Weather Provider]
  API --> Media[Licensed Media Sources]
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
