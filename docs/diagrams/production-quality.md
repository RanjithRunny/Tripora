# Production quality and security

## Delivery and discovery

```mermaid
flowchart TD
  Catalog[Destination illustration keys] --> Metadata[Shared route metadata]
  Metadata --> Build[Vite production build]
  Build --> SEO[Static summaries, canonicals, Open Graph and JSON-LD]
  Build --> Index[Sitemap and robots.txt]
  Build --> Headers[Static host header policy]
  Visitor --> Host[Serve static route before SPA fallback]
  SEO --> Host
  Headers --> Host
  Host --> React[React replaces summary with interactive guide]
  React --> Lazy[Lazy route and map chunks]
  React --> Nav[Update metadata and focus on navigation]
  Metadata --> Nav
  Lazy --> Apollo[Apollo catalogue cache]
  Lazy --> Uncached[Search, favourites queries, weather and FX without persistence]
```

## API boundaries

```mermaid
flowchart LR
  Browser --> Edge[Deployment edge TLS and streaming limits required]
  Edge --> Origin[Origin and declared body size checks]
  Origin --> Limit[Per address request budget]
  Limit --> Parse[GraphQL document and variables limits]
  Parse --> Validate[Depth, root fields, expanded fragment cost]
  Validate --> Zod[Resolver input validation]
  Zod --> DB[Prisma and SQLite]
  Zod --> Providers[Weather and exchange provider caches]
  DB --> Output[Masked errors and response headers]
  Providers --> Output
```

## Verification

```mermaid
flowchart LR
  Source --> Checks[Formatting, ESLint and strict TypeScript]
  Source --> Test[Vitest, React, migrated SQLite and GraphQL]
  Source --> Audit[Dependency audit and source review]
  Seed[Separate demo seed] --> Browser[Playwright viewport matrix and axe samples]
  Editorial[Editorial files] --> Coverage[Validate and count evidence gaps]
  Source --> Build[Vite build and local preview measurements]
  Checks & Test & Audit & Browser & Coverage & Build --> Report[QUALITY_REPORT.md]
```
