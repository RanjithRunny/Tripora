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

## Phase 05 country and city guides

Country routes use `/destinations/:countrySlug`. City routes append `/:citySlug`. Both use a single heading, descriptive title, canonical link, Open Graph metadata and an accessible breadcrumb trail. Unavailable records offer a path back to the catalogue.

### Country wireframe

```text
[Site navigation]
[Full-width hero ? breadcrumb ? country ? introduction ? image credit]
[Overview | Cities | Cuisine | Seasons | Culture | Gallery | Explore]
[Capital             Language                    Currency]
[Two featured city images and links                       ]
[Remaining city links in two columns                      ]
[Six cuisine highlights linking to dish profiles          ]
[Seasons                     | Culture and people         ]
[Gallery with keyboard viewer                             ]
[Related countries                                        ]
```

### City wireframe

```text
[Site navigation]
[City hero ? country breadcrumb ? source status]
[Sticky links to each section                 ]
[Overview                     | Time zone     ]
[Attractions and descriptions                 ]
[Ten sample dishes in two columns             ]
[People and culture gallery                   ]
[Accommodation                | Food          ]
[Visiting months              | Weather gap   ]
[Climate table with units and review status   ]
[Advantages                   | Disadvantages ]
[Tips and related city links                  ]
```

Small screens stack cards and keep scrolling within the section bar and climate table. Section targets accept focus and clear both sticky bars. Gallery controls open a native modal. Left and right arrows cycle through images. Escape and Close restore focus to the originating thumbnail. Reduced motion follows global preferences.

The [page hierarchy](diagrams/frontend-components.md), [navigation flow](diagrams/navigation-flow.md) and [GraphQL sequence](diagrams/destination-loading.md) cover the shared components. See [mobile and desktop captures](screenshots/phase-05/).

## Phase 06 cuisine discovery

The global `/food` catalogue combines a featured dish, country links, a keyboard-accessible gallery, search and pagination. Country guides at `/food/country/:countrySlug` link to the city menus at `/food/country/:countrySlug/:citySlug`. Numbered food cards preserve menu order. Each dish links to `/food/:dishSlug` with an origin and culture panel, dietary information, recommended destinations and related dishes.

Food cards use one to four columns. Mobile hero panels stack and content wraps. The shared native lightbox supports arrow keys, Escape and focus restoration. Credits are linked in the viewer and the `/photography` index. Approved assets use responsive WebP variants. See [image delivery](diagrams/image-delivery.md).

## Travel budget planner

City cards link to /budget-planner?city=country-slug/city-slug. On mobile the destination, style, party sizes, currencies and editable rates precede a live total and comparison cards. Larger screens keep the summary alongside inputs. Text totals accompany the two-colour breakdown. A manual trip remains available offline. Comparison ranges span only the displayed city presets for each country and exclude custom edits. [Calculation and fallback rules](diagrams/budget-planner.md).

## Weather and visit timing

The city navigation includes Weather, Climate and Seasons. The condition card and seven forecast days use city-local time. A single Celsius/Fahrenheit control updates all three sections. The historical charts expose low, high and rainfall as text alongside bars. Requesting the archive also activates the [visit calendar](diagrams/weather.md). Outdated readings have an alert, network failures have retry controls, and provider errors leave the city guide usable.

## Phase 10 search and maps

[Discovery flows](diagrams/discovery.md) cover the keyboard combobox, shareable search state, three-city comparison, on-demand maps and equivalent destination links.
