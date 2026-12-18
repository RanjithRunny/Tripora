# Database ER diagram

```mermaid
erDiagram
  ContentEntry {
    String key PK
    String kind
    EditorialState state
    Json payload
    String digest
    DateTime updatedAt
  }
  Country ||--o{ City : contains
  City ||--o{ CityDish : ranks
  Dish ||--o{ CityDish : appears_in
  City ||--o{ Attraction : recommends
  DailyBudget {
    String currencyCode
    Int accommodationMinMinor
    Int accommodationMaxMinor
    Int foodMinMinor
    Int foodMaxMinor
    String methodology
    DateTime effectiveFrom
    DateTime verifiedAt
    DateTime validUntil
  }
  City ||--o{ DailyBudget : estimates
  City ||--o{ MonthlyClimate : records
  City ||--o{ BestVisitMonth : ranks
  City ||--o{ TravelInsight : offers
  City ||--o| WeatherSnapshot : reports
  City ||--o{ WeatherForecast : predicts
  Country ||--o{ CountryImage : displays
  City ||--o{ CityImage : displays
  Dish ||--o{ DishImage : displays
  MediaAsset ||--o{ CountryImage : supplies
  MediaAsset ||--o{ CityImage : supplies
  MediaAsset ||--o{ DishImage : supplies
  DataSource |o--o{ MediaAsset : documents
  DataSource |o--o{ Country : supports
  DataSource |o--o{ City : supports
  DataSource |o--o{ Dish : supports
  DataSource |o--o{ Attraction : supports
  DataSource |o--o{ DailyBudget : supports
  DataSource |o--o{ MonthlyClimate : supports
  DataSource |o--o{ BestVisitMonth : supports
  DataSource |o--o{ TravelInsight : supports
  DataSource ||--o{ WeatherSnapshot : supplies
  DataSource ||--o{ WeatherForecast : supplies
```
