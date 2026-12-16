# Weather, climate and visit timing

## Integration

```mermaid
flowchart LR
  Guide[City guide] --> Weather[Current and seven days]
  Guide --> History[Historical charts on demand]
  Weather --> Yoga[GraphQL Yoga]
  History --> Yoga
  Yoga --> DB[(City coordinates and timezone)]
  DB --> Location[Resolve coordinates and IANA zone]
  GeoNames[GeoNames lookup table] --> Location
  Location --> Forecast[Forecast cache]
  Location --> Archive[Climate cache]
  Forecast --> Live[Open-Meteo forecast]
  Archive --> ERA5[ERA5 historical weather]
  ERA5 --> Monthly[Monthly high, low and rain]
  Monthly --> Calendar[Seasonal suggestions]
  Events[National holidays and crowd preference] --> Calendar
```

## Request sequence

```mermaid
sequenceDiagram
  actor Visitor
  participant Web
  participant API
  participant DB
  participant Provider
  Visitor->>Web: Open a city
  Web->>API: CityDetail
  API->>DB: Load guide and catalogue observations
  API-->>Web: Guide
  Web->>API: cityWeather with country and city slugs
  API->>DB: Validate location and resolve timezone
  opt Cache miss and enabled
    API->>Provider: Forecast for seven local days
    Provider-->>API: Unix times and metric readings
  end
  API-->>Web: Conditions, dates and freshness or null
  Visitor->>Web: Load historical climate
  Web->>API: climateHistory for this destination
  opt Archive cache miss and enabled
    API->>Provider: Request 2015–2024 daily ERA5 records
    Provider-->>API: Local dates, low, high and rain
    API->>API: Check consecutive days and aggregate by month
  end
  API-->>Web: Monthly figures, reference period and source or null
  Visitor->>Web: Select holiday preference and units
  Web->>Web: Rank months and format displays locally
```

## Caching and failure recovery

```mermaid
flowchart TD
  Request[Query] --> Valid{Enabled and located?}
  Valid -->|No| Empty[Unavailable]
  Valid -->|Yes| Hit{Fresh location cache?}
  Hit -->|Yes| Return[Serve dated response]
  Hit -->|No| Join[Share any pending request]
  Join --> Budget{Provider quota available?}
  Budget -->|No| Failed
  Budget -->|Yes| Fetch[Fetch with timeout]
  Fetch -->|First transient failure| Retry[Wait 250 ms and retry once]
  Retry --> Budget
  Fetch -->|Success| Parse{Response valid?}
  Parse -->|Yes| Save[Cache forecast 10 min or history 30 days]
  Save --> Return
  Parse -->|No| Failed[Pause retries for one minute]
  Fetch -->|Client error or exhausted| Failed
  Failed --> Last{Usable previous result?}
  Last -->|No| Empty
  Last -->|Forecast| Warn[Mark as stale up to two hours]
  Last -->|Fixed archive| Old[Return dated series up to 90 days]
```

The server rejects observations older than two hours. It flags data over 30 minutes old and any fallback after refresh failure. The browser also checks the model time and fetch time while open. The current reading is a model estimate. The historical reference period is fixed. Archive values are never used to fill gaps in the current card.

## Visit calendar

Months with lower scores are preferred. Each degree above a mean daily high of 27 °C or below a mean low of 10 °C adds one point. Rain adds one point per 40 mm and two extra points if wetter than that city's typical month. A listed national holiday adds eight points for visitors who prefer quieter dates and subtracts eight for those seeking events. Ties follow calendar order. The three best months are suggestions. National events indicate possible demand, without measuring crowds at any specific attraction.

Historical charts use arithmetic means of daily maxima and minima per calendar month. Rainfall is the total of daily rain in the month across all years divided by ten. The ten-year series includes three leap days and requires 3,653 complete daily records. Temperatures are in °C at the API and converted for display. Rain remains in mm and wind in km/h.
