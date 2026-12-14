# System architecture

```mermaid
flowchart TB
  Browser[Browser] --> Web[React Vite Web]
  Web -->|Apollo GraphQL| API[GraphQL Yoga]
  API --> Prisma[Prisma]
  Prisma --> DB[(SQLite initially)]
  API --> Weather[Weather provider]
  API --> Media[Licensed media providers]
```
