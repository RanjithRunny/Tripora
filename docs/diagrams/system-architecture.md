# System architecture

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
