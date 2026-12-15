# India research notes

Reviewed 15 December 2026. [India country data](https://www.worlddata.info/asia/india/index.php) supports the currency and region. The [source register](../data/content/sources.json) contains the URLs, publishers, access dates and review details. The ten cities below are the editorial selection. Hyderabad and Charminar remain existing draft leads outside this selection. Stable imported keys are retained.

| City      | City reference and weather station                                  | Spending reference                                              | Lodging INR |  Food INR | Local food reference                                                                                                                       |
| --------- | ------------------------------------------------------------------- | --------------------------------------------------------------- | ----------: | --------: | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Delhi     | [Safdarjung](https://en.wikipedia.org/wiki/Delhi)                   | [Budget](https://www.budgetyourtrip.com/india/delhi)            |    762–1985 |  677–1714 | [Menu](https://www.holidify.com/pages/delhi-street-food-guide-1490.html)                                                                   |
| Mumbai    | [Colaba](https://en.wikipedia.org/wiki/Mumbai)                      | [Budget](https://www.budgetyourtrip.com/india/mumbai)           |   1100–2810 | 1187–3637 | [Menu](https://www.holidify.com/pages/mumbai-street-food-1633.html)                                                                        |
| Jaipur    | [Jaipur Airport](https://en.wikipedia.org/wiki/Jaipur)              | [Budget](https://www.budgetyourtrip.com/india/jaipur)           |     440–990 |   303–727 | [Menu](https://www.holidify.com/pages/street-food-in-jaipur-1483.html)                                                                     |
| Agra      | [Agra](https://en.wikipedia.org/wiki/Agra)                          | [Budget](https://www.budgetyourtrip.com/india/agra)             |    507–1305 |  918–2259 | [Menu](https://www.holidify.com/pages/street-food-in-agra-343.html)                                                                        |
| Varanasi  | [Varanasi](https://en.wikipedia.org/wiki/Varanasi)                  | [Budget](https://www.budgetyourtrip.com/india/varanasi)         |    558–1364 |  401–1032 | [Menu](https://www.holidify.com/pages/street-food-in-varanasi-458.html)                                                                    |
| Udaipur   | [Udaipur Airport](https://en.wikipedia.org/wiki/Udaipur)            | [Budget](https://www.budgetyourtrip.com/india/udaipur/)         |    534–1312 |  639–1607 | [Menu](https://www.holidify.com/pages/street-food-in-udaipur-347.html)                                                                     |
| Bengaluru | [Bengaluru](https://en.wikipedia.org/wiki/Bangalore)                | [Budget](https://www.budgetyourtrip.com/india/bangalore)        |    657–1668 |  720–1824 | [Menu](https://www.holidify.com/pages/street-food-in-bangalore-1632.html)                                                                  |
| Kochi     | [Cochin International Airport](https://en.wikipedia.org/wiki/Kochi) | [Budget](https://www.budgetyourtrip.com/india/cochin)           |    520–1243 |  721–1774 | [Menu](https://timesofindia.indiatimes.com/life-style/food-news/12-traditional-dishes-that-are-must-try-in-kochi/photostory/126787130.cms) |
| Chennai   | [Nungambakkam](https://en.wikipedia.org/wiki/Chennai)               | [Budget](https://www.budgetyourtrip.com/india/chennai)          |    521–1291 |   397–926 | [Menu](https://www.holidify.com/pages/street-food-in-chennai-150.html)                                                                     |
| Kolkata   | [Alipore](https://en.wikipedia.org/wiki/Kolkata)                    | [Budget](https://www.budgetyourtrip.com/india/kolkata-calcutta) |    609–1393 |  885–2054 | [Menu](https://www.holidify.com/pages/street-food-in-kolkata-1481.html)                                                                    |

## How to read these records

- Coordinates are approximate city reference points. City articles provide geographic, historic and cultural context. Check venue access and festival dates separately before travelling.
- Temperature values use monthly means of daily minima and maxima for 1991–2020, in tenths of a degree Celsius. The linked city articles reproduce India Meteorological Department tables. Airport observations can differ from the city centre. Rainfall is omitted. Season insights are editorial suggestions based on climate and sightseeing preferences. No live forecast is implied.
- Budget Your Trip reports traveller spending. Each range runs from the budget category to the mid-range category for one person sharing a double room for one night and eating for one day. The JSON stores paise. The effective date is the observation date. The figures are estimates with variable taxes, seasonality and sampling. Transport, admission and alcohol are outside the calculation.
- The city food guides document local availability and dining traditions. Editors choose the order to balance snacks, meals and sweets. The links support inclusion, without establishing a popularity ranking, origin or current vendor availability. A shared dish description can illustrate a different city's preparation. Verify recipes directly for dietary needs.
- Verification records a check against the listed reference. Editorial observations and planning tips reflect judgement. Publication requires maintainer review.

## Photography queue

[Thirty candidate associations](../data/sources/india-photography.json) link to 29 draft Wikimedia Commons source records. Lassi shares a candidate across two menus. The register records the file page, author and a declared licence for research. Food candidates illustrate dishes and may come from other locations. Appam is a component illustration. Check the subject, date, attribution, original resolution, consent and rights before use. In particular, check the Udaipur temple location and pin its revision. Retain the original names when crediting creators.

No images were downloaded or redistributed. Twelve unique candidates list CC0. The others require replacement under the current [CC0-only delivery policy](DATA_SOURCES.md). A candidate cannot count towards [completed coverage](CONTENT_COVERAGE.md) until the media workflow supplies a trusted original digest, reviewed alt text, responsive variants and target links. A country hero and photographs for remaining dishes still need research.

```mermaid
flowchart TD
  India[India] --> Cities[10 selected cities]
  Cities --> Visits[20 attractions and 50 insights]
  Cities --> Climate[120 monthly normals]
  Cities --> Costs[10 daily estimates]
  Cities --> Menu[100 editorial rankings]
  Menu --> Dishes[88 distinct dishes]
  Sources[31 reviewed references] --> Snapshot[Validated snapshot]
  Cities --> Snapshot
  Photos[29 draft photo sources] --> Queue[30 candidate associations]
  Queue --> Review{Rights and variants ready?}
  Review -->|Pending| Gap[Photography gaps remain]
  Review -->|Approved| Media[Reviewed media manifest]
  Media --> Snapshot
  Snapshot --> Staging[Editorial SQLite]
```
