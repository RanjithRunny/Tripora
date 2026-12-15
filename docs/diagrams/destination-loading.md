# Destination GraphQL data loading

```mermaid
sequenceDiagram
  participant Page as CountryPage or CityPage
  participant Apollo
  participant Yoga
  participant DB as Prisma and SQLite
  Page->>Apollo: CountryDetail or CityDetail with route slugs
  alt Cache miss
    Page->>Page: Present loading skeleton
    Apollo->>Yoga: Typed GraphQL operation
    Yoga->>DB: Validate arguments and fetch root
    Yoga->>DB: Batch selected relations by parent ID
    DB-->>Yoga: Entities with review status
    Yoga-->>Apollo: Data or masked errors
  end
  Apollo-->>Page: Query state
  alt Error
    Page->>Apollo: Retry on user request
  else Missing record
    Page->>Page: Noindex and return link
  else Data
    Page->>Page: Render metadata, sections and explicit gaps
  end
```
