# GraphQL API

## Running locally

Follow [database setup](DATABASE_DESIGN.md), then run `pnpm codegen` and `pnpm dev` at the root with Node 22 or later. Visit http://localhost:5173 and http://localhost:4000/graphql. GraphiQL is disabled in production. GET http://localhost:4000/health checks process liveness. Startup requires a readable Country table.

The API reads the root .env when present. Exported variables take precedence. See [.env.example](../.env.example) for defaults. API_URL is the HTTP bind origin, WEB_URL is the allowed browser origin, GRAPHQL_PATH is a single path segment and DATABASE_URL is a Prisma SQLite URL. Set VITE_GRAPHQL_URL to the full public endpoint at web build time. Keep credentials out of VITE variables.

## Read-only schema

The [SDL](../apps/api/src/schema.graphql) defines all fields and nullability. [Typed web operations](../apps/web/src/graphql/operations.graphql) are generated from this file. Run `pnpm codegen` after changing either input and commit the updated generated file.

| Query       | Arguments and result                                                                                                                                    |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| countries   | Filter Country rows by exact continent or a name substring with query                                                                                   |
| country     | Required slug, returns Country or null                                                                                                                  |
| cities      | Filter City rows by countrySlug and name query                                                                                                          |
| city        | Required countrySlug and citySlug, returns City or null                                                                                                 |
| dishes      | Filter Dish rows by countrySlug, citySlug and name query                                                                                                |
| dish        | Required slug, returns Dish or null                                                                                                                     |
| search      | Required query across country names, continents, cities and dishes. SearchResult gives kind, name, slug, optional countrySlug, review status and source |
| cityBudget  | Required countrySlug and citySlug, optional currencyCode. Up to 50 DailyBudget rows ordered by newest effective date first                              |
| cityClimate | Required countrySlug and citySlug. Up to 12 MonthlyClimate rows in calendar order                                                                       |

Countries, cities, dishes and search accept limit (1–50, default 20), offset (0–1000, default 0) and sort (ASC or DESC by name, default ASC). Lists return an empty array when nothing matches. Slugs use lowercase letters, digits and single hyphens. Search terms are trimmed and limited to 80 characters. SQLite substring matching is case insensitive for ASCII.

Country exposes cities, currency and optional tagline. City exposes its country, summary, coordinates, timezone, ranked CityDish links to Dish, Attraction records, DailyBudget, MonthlyClimate, TravelInsight and BestVisitMonth. Nested collections return at most 50 entries. Budgets use currency minor units and ISO timestamps. Climate uses tenths of a degree Celsius and millimetres. Country, City and Dish expose ranked MediaAsset records with attribution and licence status. Travel records carry verificationStatus (DEMONSTRATION, ESTIMATED or VERIFIED) and a nullable Source. A review state does not establish media rights. The client selects RIGHTS_CLEARED media or uses illustrative fallback imagery.

## Examples

```graphql
query Discover($slug: String!) {
  countries(continent: "Asia", limit: 5, offset: 0, sort: ASC) {
    slug
    name
    verificationStatus
  }
  country(slug: $slug) {
    name
    source {
      title
      url
    }
    cities {
      name
      dishes {
        rank
        dish {
          name
        }
      }
    }
  }
  search(query: "Kyo") {
    kind
    name
    slug
    countrySlug
  }
}
```

Use `{"slug":"japan"}` as variables with the demonstration seed.

```graphql
query Planning {
  cityBudget(countrySlug: "japan", citySlug: "kyoto", currencyCode: "JPY") {
    currencyCode
    accommodationMinMinor
    foodMaxMinor
    verificationStatus
  }
  cityClimate(countrySlug: "japan", citySlug: "kyoto") {
    month
    averageHighCelsiusTenths
    verificationStatus
  }
}
```

## Request handling

```mermaid
sequenceDiagram
 actor User
 participant UI as React
 participant Client as Apollo
 participant API as Yoga
 participant Service as Travel service
 participant DB as Prisma and SQLite
 User->>UI: Open a country
 UI->>Client: CountryDetail with slug
 Client->>API: POST /graphql on cache miss
 API->>API: Check rate, operation cost and arguments
 API->>Service: Resolve country
 Service->>DB: Find by unique slug
 DB-->>Service: Country or null
 Service-->>API: Result
 API->>DB: Batch requested relations per request
 DB-->>API: Cities, source and image rows
 API-->>Client: Typed data or safe errors
 Client-->>UI: Cached data, missing country or retry
```

```mermaid
sequenceDiagram
 participant Web
 participant Yoga
 participant Service
 Web->>Yoga: GraphQL operation
 alt Rate window exhausted
 Yoga-->>Web: HTTP 429 and Retry-After
 else Invalid input or excessive query
 Yoga-->>Web: GraphQL errors with extension codes
 else Valid operation
 Yoga->>Service: Resolve validated arguments
 Service-->>Yoga: Result or internal failure
 Yoga-->>Web: Data or masked error
 end
```

The per-process rate window defaults to 120 requests per socket address per minute (RATE_LIMIT). Health probes and preflights are exempt. Use an edge limiter behind a shared reverse proxy. Operations allow 16,000 query characters, depth 8 and 500 weighted selections. Each list multiplies child cost by four. Fragment uses count individually. DataLoaders batch relations within one request.

Inspect GraphQL errors even for HTTP 200. Argument validation returns BAD_USER_INPUT, complexity checks return QUERY_LIMIT and throttling returns RATE_LIMITED. Yoga masks unexpected resolver failures. JSON request logs contain method, status and duration without variables. SIGINT and SIGTERM stop new requests, allow ten seconds to drain and disconnect Prisma.

## Phase 05 destination operations

CountryDetail requests a country with its cities, media, visiting months, cuisine and related catalogue entries. CityDetail retrieves its parent, sibling cities, attractions, ranked dishes, images, monthly climate, visiting recommendations, budgets and insights. The [loading diagram](diagrams/destination-loading.md) shows cache and recovery paths. No schema migration is needed.

Capital, languages, country seasons and culture are local, unreviewed editorial examples for demonstration records. Japan illustrations are generated and labelled. Other sample images use the existing illustrative catalogue with unverified licences. API media needs RIGHTS_CLEARED before display.

## Phase 06 cuisine

Dish.cities resolves recommended destinations from ranked CityDish records in a request-scoped batch. Dish.profile is nullable. Selected demonstration dishes include localName, significance, origin, ingredients and dietary context. Only separately reviewed price and allergen fields can include evidence. The demo has no such evidence. A missing allergen field does not imply absence of allergens.

```graphql
query CuisineExample {
  dish(slug: "ramen") {
    name
    verificationStatus
    profile {
      localName
      origin
      significance
      ingredients
      dietary
      allergens {
        text
        sourceUrl
        reviewedAt
      }
      price {
        citySlug
        currencyCode
        amountMinor
        reviewedAt
        sourceUrl
      }
    }
    cities {
      name
      slug
      country {
        slug
      }
    }
    images {
      url
      thumbnailUrl
      altText
      licenceName
      licenceUrl
      photographer
      source {
        url
      }
    }
  }
}
```

The global catalogue loads twelve results with one record of lookahead. Country filters use countrySlug. City menus follow the ordered CityDish relation. Related dishes share the first recommended country. See [city to dish](diagrams/city-dish.md).

## Phase 08 planning

The planner loads budgetCities separately from exchangeRates so a provider failure leaves local calculations available. budgetCities returns up to 150 cities with budget records, ordered by name then ID. The client uses the newest current local estimate per city. The existing cityBudget and City.budgets queries also expose the new fields. Demo rows have no verified dates. All dates use UTC. The exchangeRates response is nullable.

```graphql
query Planning {
  budgetCities {
    name
    country {
      name
      currencyCode
    }
    budgets {
      currencyCode
      accommodationMinMinor
      accommodationMaxMinor
      foodMinMinor
      foodMaxMinor
      verificationStatus
      methodology
      effectiveFrom
      verifiedAt
      validUntil
      source {
        title
        url
      }
    }
  }
  exchangeRates {
    provider
    fetchedAt
    stale
    rates {
      quote
      rate
      date
    }
  }
}
```

Set FX_URL to a trusted HTTPS endpoint returning a JSON array of Frankfurter v2 rows with base EUR, three-letter quote, positive numeric rate and ISO date. Use a filtered list of fiat currencies as in .env.example. The default timeout is 7000 ms (FX_TIMEOUT_MS) and cache lifetime is 3600 seconds (FX_TTL_SECONDS). At retrieval the service excludes future quotes and quotes at least seven days old. See [conversion and caching](diagrams/budget-planner.md).

## Phase 09 weather queries

Both queries accept existing country and city slugs. Each returns null for an unknown city, missing location, disabled provider or unavailable response. Malformed slugs produce BAD_USER_INPUT. observedAt is the model timestamp and fetchedAt records retrieval. Both use UTC. Forecast dates, sunrise and sunset use the returned IANA timezone. Temperatures are Celsius, wind speed is km/h, humidity is a percentage and monthly rain uses mm.

```graphql
query WeatherExample {
  cityWeather(countrySlug: "japan", citySlug: "kyoto") {
    timezone
    temperature
    feelsLike
    humidity
    windSpeed
    condition
    stale
    observedAt
    fetchedAt
    source
    days {
      date
      low
      high
      condition
      sunrise
      sunset
    }
  }
  climateHistory(countrySlug: "japan", citySlug: "kyoto") {
    source
    period
    fetchedAt
    months {
      month
      low
      high
      rainfall
    }
  }
}
```

The UI requests history on demand. Keep cityClimate for separately sourced catalogue readings. [Weather flow](diagrams/weather.md) covers the caches and stale policy.

## Phase 10 discovery

`discovery(input: DiscoveryInput!)` returns total, items and destination points across all matching pages. Default page size is 12 with limit 1-50 and offset 0-10000. Invalid input returns BAD_USER_INPUT. Use kind, query, continent, country slug, month number, style, currency, maximum, diet, saved paths and sort. Maximum and BUDGET sorting require one ISO currency code. NAME and EDITORIAL are also supported. The older search operation includes ATTRACTION with its parent city slug. Use discovery paths for direct attraction anchors.

```graphql
query Example {
  discovery(
    input: { country: "japan", kind: CITY, month: 4, currency: "JPY", sort: BUDGET, limit: 12 }
  ) {
    total
    items {
      kind
      name
      path
      daily
      currency
      verificationStatus
    }
    points {
      name
      latitude
      longitude
      country
      path
    }
  }
}
```

See [request and filtering diagrams](diagrams/discovery.md).

## Production controls

Use the exact HTTPS WEB_URL outside loopback. Serve the internal API behind TLS. Production disables the GraphiQL console and blocks embedded content on API responses. Requests with a supplied origin outside WEB_URL and API_URL receive 403. CORS only advertises WEB_URL. Requests without an origin remain subject to the same IP rate and operation limits. These are public read endpoints.

The default budget is 120 requests per socket address per minute per process. Limits include 256 KiB declared body length, 16,000 query characters, 200,000 serialized variable characters, 16 root fields, depth 8 and cost 500. List children multiply cost by four. Enforce actual bytes, including streamed requests, at the edge. Configure distributed rate limiting there for proxies and multiple instances. See [boundary diagram](diagrams/production-quality.md).
