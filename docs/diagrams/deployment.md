# Deployment architecture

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
