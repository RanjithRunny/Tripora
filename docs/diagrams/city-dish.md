# City and dish relationships

```mermaid
erDiagram
  Country ||--o{ City : contains
  City ||--o{ CityDish : ranks
  Dish ||--o{ CityDish : appears_in
  Dish ||--o{ DishImage : illustrates
  MediaAsset ||--o{ DishImage : supplies
  DataSource |o--o{ MediaAsset : documents
  CityDish {
    string cityId PK,FK
    string dishId PK,FK
    int rank
    boolean isFeatured
  }
```

The city page follows CityDish in rank order. The dish page uses the reverse link through a request-scoped loader and suggests other dishes from the first associated country. Demonstration ranks do not establish popularity or local availability.
