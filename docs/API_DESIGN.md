# API Design

## Protocol

The API uses GraphQL Yoga with a schema-first or code-first model approved during implementation. Apollo Client is the web GraphQL client.

## Initial query groups

- `countries`
- `countryBySlug`
- `citiesByCountry`
- `cityBySlug`
- `destinationGuide`
- `weatherForCity`

## GraphQL request sequence

```mermaid
sequenceDiagram
  actor User
  participant React
  participant Apollo
  participant Yoga
  participant Prisma
  participant SQLite

  User->>React: Open destination page
  React->>Apollo: Execute city query
  Apollo->>Yoga: POST /graphql
  Yoga->>Prisma: Resolve city and relations
  Prisma->>SQLite: Execute query
  SQLite-->>Prisma: Rows
  Prisma-->>Yoga: Domain data
  Yoga-->>Apollo: GraphQL response
  Apollo-->>React: Normalized result
  React-->>User: Render editorial page
```

## Error and provenance policy

Errors must be typed and safe. Estimated and mock values must remain explicitly labelled in the API contract.
