# Budget planner

## Estimate calculation

Budget, Comfortable and Luxury use editable scenario multipliers of 0.7, 1 and 2. These are planning assumptions, independent of hotel classifications. A manual rate replaces its suggested value. Days and nights are independent. A day trip may use zero rooms. The planner excludes every cost except accommodation and food.

```mermaid
flowchart TD
  Rates[Current room and daily food ranges] --> Style[Apply scenario and round each rate]
  Style --> Input[Apply manual edits in local currency]
  Input --> Check{Valid ranges and trip counts?}
  Check -->|No| Message[Show validation message]
  Check -->|Yes| Room[Room rate x rooms x nights]
  Check -->|Yes| Food[Food rate x travellers x days]
  Room --> FX[Convert each component]
  Food --> FX
  FX --> Total[Add components at each bound]
  Total --> Group[Group range]
  Total --> Person[Divide by travellers and round]
```

## Currency conversion

The rate table expresses quote units per euro. The client parses decimal amounts to integer minor units. To convert, multiply by the destination rate and its minor unit scale, then divide by the source rate and its scale. BigInt fractions avoid binary arithmetic on amounts. Round half up once per component. The displayed total always adds up. Splitting evenly can leave a rounding difference of a few minor units across the party.

```mermaid
flowchart LR
  Amount[Local minor units] --> Same{Same currency?}
  Same -->|Yes| Local[Keep local amount]
  Same -->|No| Available{Both rates available?}
  Available -->|No| Warning[Label local fallback]
  Warning --> Local
  Available -->|Yes| Cross[Apply EUR cross rate and precision scales]
  Cross --> Round[Round to display minor units]
```

## Provider caching

```mermaid
sequenceDiagram
  participant Web
  participant Yoga
  participant Cache
  participant Provider
  Web->>Yoga: exchangeRates
  Yoga->>Cache: Check process-local snapshot
  alt Fresh or retry backoff
    Cache-->>Yoga: Snapshot or null
  else Expired or missing
    Yoga->>Provider: Shared HTTPS request with timeout
    alt Valid dated EUR quotes
      Provider-->>Yoga: Quote rows
      Yoga->>Cache: Store retrieval time and rates
    else Timeout or invalid response
      Yoga->>Cache: Mark stale and pause retries for 30 seconds
      Cache-->>Yoga: Last success up to 24 hours old or null
    end
  end
  Yoga-->>Web: Rates with dates and stale flag or local fallback
```
