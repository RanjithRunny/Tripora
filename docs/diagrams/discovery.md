# Destination discovery

## Search

```mermaid
sequenceDiagram
  actor Visitor
  participant UI as Search box
  participant Router
  participant API as GraphQL
  participant DB as SQLite
  Visitor->>UI: Type a destination or food name
  UI->>UI: Wait 300 ms after the last change
  UI->>API: Suggest up to six matching links
  API->>DB: Match names within eligible cities
  DB-->>API: Countries, cities, dishes and attractions
  API-->>UI: Category and guide path
  alt Choose a suggestion
    Visitor->>UI: Arrow keys and Enter or tap
    UI->>Router: Open guide or attraction anchor
  else Search page or submit
    UI->>Router: Store query and reset page
    Router->>API: Discover with filters and offset
    API-->>Router: Total, page and matching destination points
  end
```

Escape closes suggestions. Browser navigation restores filters and comparisons. A saved-only link uses the recipient's own favourites. The browser stores paths locally and sends them to GraphQL only for a saved-only query. No account is needed.

## Filtering

```mermaid
flowchart TD
  Input[URL and optional saved paths] --> Validate[GraphQL types and Zod validation]
  Validate --> Geo[Continent and country]
  Geo --> City[City with selected catalogue month]
  Evidence[Verified dish reviews] --> Diet[Eligible dish slugs]
  Diet --> City
  City --> Rates[Current local room and meal estimates]
  Rates --> Style[Apply travel style and maximum in selected currency]
  Style --> Join[Match names and linked records]
  Join --> Unique[Deduplicate paths and restrict category or favourites]
  Unique --> Order[Editorial order, name or budget]
  Order --> Page[Return total and requested slice]
  Unique --> Points[All matching city and country markers]
```

The minimum daily estimate combines one room and one person's meals. Budget, Comfortable and Luxury multiply each component by 0.7, 1 and 2 respectively, rounded in minor units. Currency selection restricts results to matching estimates. A maximum or price sort defaults to JPY unless a currency is chosen. For shared records the minimum eligible city stay is shown, never a dish price or attraction fee. No live conversion is assumed. The editorial sequence is illustrative and ties use name then path.

## Comparison

```mermaid
flowchart LR
  Results[City cards] --> Select[Toggle up to three unique city paths]
  Select --> URL[Shareable compare parameter]
  URL --> Guide[CityDetail for each city]
  Guide --> Columns[Room, meals, months, dishes, attractions and trade-offs]
  Guide --> Action[Load historical averages on request]
  Action --> Archive[Phase 09 climateHistory cache]
  Archive -->|Available| Series[Monthly lows, highs and rain]
  Series --> Rank[Climate ranking if catalogue months absent]
  Archive -->|Unavailable| Missing[Keep labelled catalogue samples separate]
```

Comparisons show base ranges in local currencies. Sample planning notes are illustrative. Missing records stay unavailable. Loading climate individually avoids automatic bulk requests.

## Map integration

```mermaid
flowchart TD
  City[City and country records] --> Locate[City coordinates or GeoNames fallback]
  Locate --> World[Filtered world points]
  Locate --> Preview[Single city preview]
  World --> List[Accessible destination links]
  Preview --> List
  List --> Open{User opens map with tiles enabled?}
  Open -->|No| Links[Browse links only]
  Open -->|Yes| Leaflet[Load Leaflet and marker clusters]
  Leaflet --> OSM[Visible standard OpenStreetMap tiles]
  OSM -->|Failure| Links
  Leaflet --> Marker[Select marker or expand cluster]
  Marker --> Guide[Open guide]
```

A country marker uses its first located matching city alphabetically as a representative point. It is not a geographic centroid. Cluster expansion separates overlapping pins. Latitude and longitude use the Phase 09 location table and city data. Tile attribution stays on the map. See [source and usage terms](../DATA_SOURCES.md).
