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
  App[App and Error Boundary] --> Router[React Router]
  Router --> Showcase[Development Design System]
  Router --> NotFound[Not Found]
  App --> Header
  App --> Footer
  Header --> Brand
  Header --> DesktopNav[Desktop Navigation]
  Header --> MobileNav[Mobile Navigation]
  Showcase --> Foundations[Tokens and Controls]
  Showcase --> TravelCards[Travel Card Family]
  Showcase --> Feedback[Loading Empty Error]
```

## Responsive layout structure

```mermaid
flowchart LR
  A[320–390px<br/>Header Brand Menu<br/>Single column] --> B[768px<br/>Header links<br/>Two-column grids]
  B --> C[1024px<br/>Three-column grids<br/>Container gutters]
  C --> D[1440–1920px<br/>Centered 1440px content<br/>Wide editorial spacing]
```

## Navigation flow

```mermaid
flowchart LR
  Home[/] --> Showcase[/design-system]
  Header[Header] --> Countries[#countries]
  Header --> Stories[#stories]
  Header --> Planning[#planning]
  Unknown[Unknown route] --> NotFound[Not found state]
```

## Desktop wireframe

```text
+--------------------------------------------------------------------------------+
| Header: [Compass GlobeTales]        Countries  Stories  Planning  [Explore]   |
+--------------------------------------------------------------------------------+
| Breadcrumbs                                                                    |
|                                                                                |
| [Badge]                                                                        |
| GlobeTales design system                                                       |
| Supporting description                                                         |
|                                                                                |
| [Primary][Secondary][Outline][Ghost] [Badge]                                   |
|                                                                                |
| [ Search countries or cities                                                 ] |
|                                                                                |
| Country Card       City Card           Dish Card                               |
| [image]            [image]            [image]                                  |
| [name]             [name]             [name]                                   |
+--------------------------------------------------------------------------------+
| Footer                                                                         |
+--------------------------------------------------------------------------------+
```

## Mobile wireframe

```text
+------------------------------------------+
| [Compass] GlobeTales                  [=]|
+------------------------------------------+
| Breadcrumb                              / |
|                                            |
| [Badge]                                    |
| GlobeTales design system                    |
| Description wraps to the available width  |
|                                            |
| [ Primary button                ]          |
| [ Secondary button              ]          |
|                                            |
| [ Search countries or cities     ]         |
|                                            |
| +--------------------------------------+   |
| | Country Card                         |   |
| | image                                |   |
| +--------------------------------------+   |
|                                            |
| +--------------------------------------+   |
| | City Card                            |   |
| +--------------------------------------+   |
+------------------------------------------+
| Footer                                     |
+------------------------------------------+
```

## Phase 02 homepage component hierarchy

```mermaid
flowchart TD
  App[App Shell] --> Header
  App --> Home[Homepage]
  App --> Footer
  Home --> Hero[Cinematic Hero]
  Hero --> Search[Destination Search]
  Home --> Featured[Featured Destinations]
  Home --> CountryExplorer[Country Explorer]
  CountryExplorer --> Filters[Continent Filters]
  CountryExplorer --> CountryCards[Country Cards]
  Home --> CityGrid[Popular City Cards]
  Home --> Culture[People and Culture]
  Home --> Food[Local Flavours]
  Home --> Budget[Budget Introduction]
  Home --> Seasonal[Seasonal Destinations]
```

## Phase 02 homepage navigation

```mermaid
flowchart LR
  Home[/] --> Destinations[/destinations]
  Home --> Search[/search?q=]
  Destinations --> Country[/destinations/:countrySlug]
  Country --> City[/destinations/:countrySlug/:citySlug]
  Home --> Food[/food]
  Food --> Dish[/food/:dishSlug]
  Home --> Budget[/budget-planner]
  Home --> About[/about]
  Unknown[Unknown route] --> NotFound[/404]
```

## Phase 02 desktop wireframe

```text
+--------------------------------------------------------------------------------+
| GlobeTales logo       Countries   Flavours   Budget planner   [Explore]       |
+--------------------------------------------------------------------------------+
|                                                                                |
| [Cinematic destination image]                                                  |
| Every Destination Has a Story                                                  |
| The world is waiting for you.                                                  |
| [                 Destination search bar                                  ]   |
|                                                                                |
+--------------------------------------------------------------------------------+
| Featured destinations                                                           |
| [Country][Country][Country]                                                     |
| Explore all 11 | [All][Asia][Europe][North America][Oceania]                    |
| [Country cards]                                                                  |
| Popular tourist cities                                                          |
| [City][City][City][City]                                                        |
| People and culture + image                                                       |
| Local flavours                                                                   |
| Budget introduction | Season highlights                                         |
| Footer                                                                           |
+--------------------------------------------------------------------------------+
```

## Phase 02 mobile wireframe

```text
+------------------------------------------+
| [Compass] GlobeTales                 [=] |
+------------------------------------------+
| [Cinematic destination image]             |
| Every Destination Has a Story             |
| The world is waiting for you.             |
| [ Destination search bar             ]    |
+------------------------------------------+
| Featured destinations                     |
| [Country card]                             |
| [Country card]                             |
|                                            |
| Explore all 11                             |
| [All][Asia][Europe]  →                     |
| [Country card]                             |
|                                            |
| Popular cities                             |
| [City card]                                |
| Local flavours                             |
| Budget and seasonal cards                  |
| Footer                                     |
+------------------------------------------+
```

All Phase 02 destination cards and estimates use clearly labelled local mock data until backend and source verification are implemented.

All reusable UI primitives use accessible semantics and visible keyboard focus states. Touch targets are at least 44px where interactive, layouts do not rely on horizontal scrolling and reduced-motion preferences disable nonessential motion.
