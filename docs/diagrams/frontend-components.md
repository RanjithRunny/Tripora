# Frontend component hierarchy

```mermaid
flowchart TD
  App[AppShell] --> Router[Router]
  Router --> Home[HomePage]
  Router --> Countries[CountryExplorer]
  Router --> Country[CountryDetail]
  Router --> City[CityGuide]
  City --> Overview[DestinationOverview]
  City --> Attractions[AttractionList]
  City --> Food[DishGuide]
  City --> Weather[WeatherPanel]
  City --> Budget[BudgetPanel]
```
