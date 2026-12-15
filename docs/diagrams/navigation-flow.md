# Destination navigation

```mermaid
flowchart LR
  Home --> Catalogue
  Catalogue --> Country
  Search --> Country
  Search --> City
  Country -->|City link| City
  City -->|Breadcrumb| Country
  Country -->|Related| OtherCountry[Another country]
  City -->|Related| OtherCity[Another city]
  City -->|Section links| Anchor[Focused section]
  Country --> Gallery
  City --> Gallery
  Gallery -->|Enter| Viewer[Modal photo viewer]
  Viewer -->|Arrow keys| Viewer
  Viewer -->|Escape restores focus| Gallery
  City --> Dish
  Country --> Dish
  Missing[Missing guide] --> Catalogue
```
