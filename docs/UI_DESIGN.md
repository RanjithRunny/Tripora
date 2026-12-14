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

All reusable UI primitives use accessible semantics and visible keyboard focus states. Touch targets are at least 44px where interactive, layouts do not rely on horizontal scrolling and reduced-motion preferences disable nonessential motion.
