# Database ER diagram

```mermaid
erDiagram
  COUNTRY ||--o{ CITY : contains
  CITY ||--o{ ATTRACTION : recommends
  CITY ||--o{ DISH : serves
  CITY ||--o{ CLIMATE_MONTH : observes
  CITY ||--o{ PHOTO_ASSET : illustrates
  CITY ||--o{ BUDGET_ESTIMATE : estimates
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
```
