# Page hierarchy

```mermaid
flowchart TD
  App --> Router
  Router --> HomePage
  Router --> DestinationsPage
  Router --> CountryPage
  Router --> CityPage
  CountryPage --> Guide[Shared guide components]
  CityPage --> Guide
  Guide --> Hero[Hero, metadata, breadcrumbs and section links]
  Guide --> GuideState[Loading, error and missing states]
  Guide --> Section
  Section --> Dishes
  Section --> Gallery
  Gallery --> Dialog[Native lightbox]
  Section --> Related
  CountryPage --> Facts[Overview, sample facts, seasons and culture]
  CountryPage --> CityList[Ten city links]
  CityPage --> Highlights[Attractions and practical tips]
  CityPage --> Budget
  CityPage --> Climate
  CityPage --> Planning[Months, weather placeholder and tradeoffs]
```
