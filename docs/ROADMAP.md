# Development Roadmap

```mermaid
flowchart LR
  P00[Phase 00 Foundation] --> P01[Phase 01 Design System]
  P01 --> P02[Phase 02 Homepage]
  P02 --> P03[Phase 03 Data Model]
  P03 --> P04[Phase 04 GraphQL API]
  P04 --> P05[Phase 05 Country and City Pages]
  P05 --> P06[Phase 06 Cuisine, Culture and Photography]
  P06 --> P07A[Phase 07A Tourism Content Infrastructure]
  P07A --> P07B[Phase 07B India]
  P07B --> P08[Phase 08 Travel Budget and Currency Calculator]
  P08 --> P09[Phase 09 Weather, Climate and Best Time to Visit]
  P09 --> P10[Phase 10 Destination Discovery and Interactive Maps]
  P10 --> P11[Phase 11 Production Quality and Security]
```

## Phase 00 — Foundation

Completed.

## Phase 01 — Design System

Completed.

## Phase 02 — Homepage and Country Discovery

Completed. Uses explicitly labelled local mock data and original/local fallback imagery.

## Phase 03 - Database

Prisma migrations, SQLite demonstration data and integration tests. See [database design](DATABASE_DESIGN.md).

## Phase 04 - GraphQL backend and frontend integration

Implemented the [read-only API](API_DESIGN.md) and typed Apollo discovery pages.

## Phase 05 - Country and city pages

Implemented [destination guides](UI_DESIGN.md) using existing GraphQL queries.

## Phase 06 - Cuisine, culture and photography

Implemented food discovery and the [reviewed media collection](DATA_SOURCES.md).

## Later phases

Each later phase requires explicit approval.

## Phase 07A - Tourism content infrastructure

Validate, review and import editorial snapshots. Track evidence gaps in the [coverage report](CONTENT_COVERAGE.md).

## Phase 07B - India

Research ten destinations and their menus using the editorial pipeline. See [India research notes](INDIA_RESEARCH.md).

## Phase 08 - Travel budget and currency calculator

Plan accommodation and meals with [currency conversion and comparisons](diagrams/budget-planner.md).

## Phase 09 - Weather, climate and best time to visit

See the [weather integration and cache diagrams](diagrams/weather.md).

## Phase 10 - Destination discovery and interactive maps

[Search, filtering, comparison and maps](diagrams/discovery.md) with account-free favourites.

## Phase 11 - Production quality and security

See the [quality report](QUALITY_REPORT.md) for evidence, remaining risks and deployment work.
