# Deployment

## Initial deployment target

A static or edge-hosted web application consumes an independently deployed Node.js API. SQLite is suitable for an initial low-throughput deployment when persistence and backup constraints are understood.

## Deployment architecture

```mermaid
flowchart LR
 CI[GitHub Actions] --> Checks[Generate, validate, test and build]
 Web[Static web hosting] --> Browser[Browser]
 Browser -->|HTTPS| Proxy[TLS reverse proxy]
 Proxy -->|HTTP GraphQL| API[Node.js and GraphQL Yoga]
 Monitor[Health probe] -->|GET /health| API
 API --> Prisma[Prisma Client]
 Prisma --> DB[(Persistent SQLite volume)]
 DB -->|Snapshot| Backup[Backup directory]
```

## GitHub Actions

CI should install pnpm, install dependencies, run format and lint checks, typecheck, test and build. Deployments require environment-specific secrets and explicit authorization.

## Migration target

Move SQLite to managed PostgreSQL for horizontal scaling or higher durability requirements before production traffic warrants it.
