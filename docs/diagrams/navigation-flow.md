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
  Home --> Cuisine[Global cuisine]
  Cuisine --> CountryCuisine[Country cuisine]
  Country --> CountryCuisine
  CountryCuisine --> Menu[Top ten city menu]
  City --> Menu
  Menu --> Dish
  Dish --> City
  Dish --> Related[Related dishes]
  Cuisine --> Gallery
  Credits[Photo credits] --> Gallery
  City --> Dish
  Country --> Dish
  Missing[Missing guide] --> Catalogue
```
