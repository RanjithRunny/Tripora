# GraphQL request sequence

```mermaid
sequenceDiagram
  actor User
  participant React
  participant Apollo
  participant Yoga
  participant Prisma
  participant SQLite
  User->>React: Open city guide
  React->>Apollo: Execute query
  Apollo->>Yoga: POST /graphql
  Yoga->>Prisma: Resolve fields
  Prisma->>SQLite: Read records
  SQLite-->>Prisma: Return rows
  Prisma-->>Yoga: Domain entities
  Yoga-->>Apollo: GraphQL response
  Apollo-->>React: Cache result
```
