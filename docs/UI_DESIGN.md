# UI and Experience Design

## Visual direction

GlobeTales uses a premium travel-editorial style with generous whitespace, expressive destination photography, editorial typography and restrained interaction.

## Brand tokens

- Primary `#164C40`
- Accent `#D9A35F`
- Background `#FAF9F5`
- Text `#20332E`
- Secondary `#A8C5B8`
- Heading `Playfair Display`
- Body `Inter`

## Responsive behavior

Mobile-first breakpoints, one-column reading layouts and no horizontal overflow. Complex city information uses progressive disclosure and accessible tabs or accordions.

## Component hierarchy

```mermaid
flowchart TD
  App[AppShell] --> Router[React Router]
  Router --> Home[HomePage]
  Router --> Countries[CountryExplorer]
  Router --> Country[CountryDetail]
  Router --> City[CityGuide]

  Home --> Hero[Hero]
  Home --> Featured[FeaturedDestinations]
  Country --> CityGrid[CityGrid]
  City --> Overview[Overview]
  City --> Attractions[Attractions]
  City --> Food[FoodGuide]
  City --> Weather[WeatherPanel]
  City --> Budget[BudgetPanel]
```

All reusable UI primitives should use accessible semantics and visible keyboard focus states.
