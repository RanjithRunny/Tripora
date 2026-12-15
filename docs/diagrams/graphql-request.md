# GraphQL request

```mermaid
sequenceDiagram
 actor User
 participant UI as React
 participant Client as Apollo
 participant API as Yoga
 participant Service as Travel service
 participant DB as Prisma and SQLite
 User->>UI: Open a country
 UI->>Client: CountryDetail with slug
 Client->>API: POST /graphql on cache miss
 API->>API: Check rate, operation cost and arguments
 API->>Service: Resolve country
 Service->>DB: Find by unique slug
 DB-->>Service: Country or null
 Service-->>API: Result
 API->>DB: Batch requested relations per request
 DB-->>API: Cities, source and image rows
 API-->>Client: Typed data or safe errors
 Client-->>UI: Cached data, missing country or retry
```
