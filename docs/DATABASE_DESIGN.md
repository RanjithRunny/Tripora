# Database Design

## Initial engine

SQLite will support local development and a small initial deployment. Prisma will own migrations and repository access.

## Core entities

- Country
- City
- Attraction
- Dish
- BudgetEstimate
- ClimateMonth
- WeatherSnapshot
- WeatherForecast
- PhotographyAsset
- MediaLicense
- SourceReference
- EditorialStatus

## Database ER diagram

```mermaid
erDiagram
  COUNTRY ||--o{ CITY : contains
  CITY ||--o{ ATTRACTION : recommends
  CITY ||--o{ DISH : serves
  CITY ||--o{ CLIMATE_MONTH : observes
  CITY ||--o| WEATHER_SNAPSHOT : reports
  CITY ||--o{ WEATHER_FORECAST : predicts
  CITY ||--o{ PHOTO_ASSET : illustrates
  CITY ||--o{ BUDGET_ESTIMATE : estimates
  SOURCE_REFERENCE ||--o{ PHOTO_ASSET : licenses
  SOURCE_REFERENCE ||--o{ COUNTRY : supports
  SOURCE_REFERENCE ||--o{ CITY : supports

  COUNTRY {
    string id PK
    string slug UK
    string name
  }
  CITY {
    string id PK
    string slug UK
    string countryId FK
  }
  PHOTO_ASSET {
    string id PK
    string url
    string licenceStatus
  }
```

## Migration rule

No provider-specific SQL belongs in application packages. Data access changes should occur through Prisma models and migrations.
