# Data sources and photographic review

## Travel and cuisine

The SQLite demonstration dataset is unverified. Country, city and dish menu associations are examples for discovery and navigation. CityDish stores the display order. A dish appearing in a city menu does not establish its origin, local availability or popularity.

[Editorial profiles](../apps/api/src/cuisine.ts) contain demonstration copy for selected dishes. Profiles attach only to demonstration rows. Local names, ingredients, origin and cultural notes are illustrative and are not a basis for dietary decisions. Missing data stays unknown. No verified allergen records or local prices are supplied. Both fields require explicit verified evidence, a secure source link and a review date. Price records additionally require a city, currency code and positive integer minor units. Check the specific recipe, vendor, location and date before entering evidence. Never infer an allergen guarantee from an ingredient list.

## Photograph review

Reviewed by Codex on 2026-12-15. The provider is Wikimedia Commons. Review the [Wikimedia terms](https://foundation.wikimedia.org/wiki/Policy:Terms_of_Use), [Commons reuse guidance](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia) and the licence on each individual file page before downloading. This collection accepts uploader-declared own work under the [CC0 1.0 dedication](https://creativecommons.org/publicdomain/zero/1.0/). CC0 permits copying, modification and redistribution. It does not resolve privacy, publicity or trademark rights. Check context separately and reject uncertain material. Do not imply endorsement. The cooks are photographed from behind and are shown in a culinary context.

Each link below identifies the file description revision used for review. The [manifest](../data/sources/photographs.json) records original URLs, SHA-256 digests, photographer credits, alt text, kind, licence URL, status and reviewer. Verification relates to the file record only. The image of carbonara was made in Kesselbach and illustrates the dish, not a specific Italian restaurant.

| Asset            | Creator         | Source revision                                                                                                                                                      | Licence |
| ---------------- | --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| ramen            | Douglas Perkins | [Bowl of miso ramen.jpg](https://commons.wikimedia.org/w/index.php?title=File:Bowl_of_miso_ramen.jpg&oldid=1096038270)                                               | CC0 1.0 |
| kinkaku          | 27curlyta       | [Kinkaku-ji, Kyoto.jpg](https://commons.wikimedia.org/w/index.php?title=File:Kinkaku-ji,_Kyoto.jpg&oldid=1273579234)                                                 | CC0 1.0 |
| masala-dosa      | Pravega         | [Dosa with Chutney and Sambhar.jpg](https://commons.wikimedia.org/w/index.php?title=File:Dosa_with_Chutney_and_Sambhar.jpg&oldid=1211588022)                         | CC0 1.0 |
| carbonara        | Gerda Arendt    | [Kesselbach, Spaghetti alla carbonara.jpg](https://commons.wikimedia.org/w/index.php?title=File:Kesselbach,_Spaghetti_alla_carbonara.jpg&oldid=1285937179)           | CC0 1.0 |
| tea              | Ermell          | [Japan1170-Tea-set.jpg](https://commons.wikimedia.org/w/index.php?title=File:Japan1170-Tea-set.jpg&oldid=1236583191)                                                 | CC0 1.0 |
| noodles          | Ermell          | [Making of chinese noodles 5166105.jpg](https://commons.wikimedia.org/w/index.php?title=File:Making_of_chinese_noodles_5166105.jpg&oldid=1219727818)                 | CC0 1.0 |
| pizza-margherita | SIG SG 510      | [PizzaMargherita.jpg](https://commons.wikimedia.org/w/index.php?title=File:PizzaMargherita.jpg&oldid=956114484)                                                      | CC0 1.0 |
| sushi            | TechnoKittyCat  | [Store Bought Sushi Platter with Soy Sauce.jpg](https://commons.wikimedia.org/w/index.php?title=File:Store_Bought_Sushi_Platter_with_Soy_Sauce.jpg&oldid=1300212159) | CC0 1.0 |
| soba             | 毒島みるく      | [Kakesoba of Tachiguisoba.jpg](https://commons.wikimedia.org/w/index.php?title=File:Kakesoba_of_Tachiguisoba.jpg&oldid=1129141953)                                   | CC0 1.0 |

## Destination illustrations

The [artwork manifest](../apps/web/src/data/destinationArt.json) maps 11 country and 110 country/city keys to illustration subjects. The WebP assets under `apps/web/public/destinations-art` were generated using OpenAI image generation and prepared with Sharp. These are illustrative scenes. Architecture, geography and details may differ from reality. The UI identifies AI artwork separately from the reviewed Commons photographs. It makes no photo licence or factual verification claim for generated artwork. See [media flow](diagrams/media-ingestion.md).

## Adding or replacing media

1. Review rights and context before download. Keep source JPEGs in the ignored repository folder `.media-originals/<id>.jpg`. Record a new immutable ID for changed content. Inspect the source and compute its SHA-256 independently.
2. Update the manifest. Add the intended entity associations in [the media seed](../packages/database/src/media.ts). Food IDs match dish slugs. Review ranks for collisions. Do not override existing editorial changes.
3. Run `pnpm --filter @globetales/database media:prepare` with all originals present. This offline command checks each digest before converting the image. Sharp normalizes orientation and produces 480px and up to 1280px WebP files without EXIF. The sushi original is 712px wide. Original photographs are excluded from source control.
4. Run `pnpm db:seed` and `pnpm db:validate` for the development database. Run `pnpm test` and inspect the responsive cards, gallery and credits at `/photography`. A clean checkout uses committed derivatives and needs no originals to run.
5. To withdraw a photo, remove it from the approved manifest and public directory, retire its database links, update editorial references and purge any deployed caches.

The existing AI illustrations remain labelled separately. No licence is asserted for legacy mock URLs. Cuisine pages and destination galleries fall back to local assets when no approved photograph is available.

See [ingestion](diagrams/media-ingestion.md), [delivery](diagrams/image-delivery.md) and [city-to-dish relationships](diagrams/city-dish.md).

## Source metadata for future additions

Record publisher, URL, access date, review date, reviewer, licence, archive reference when available and one of the states DEMONSTRATION, ESTIMATED or VERIFIED. Keep rights approval separate from travel content verification. Seed directories include `data/countries`, `data/cities`, `data/dishes` and `data/sources`.

## Editorial research

Follow the [research and publication workflow](CONTENT_WORKFLOW.md). Record evidence per claim, check usage rights before acquiring media and keep unsupported material in draft. The nine existing Commons sources document image rights and attribution only.

## India

The [India research notes](INDIA_RESEARCH.md) list ten city references, the climate stations, daily estimate assumptions and local food evidence. The separate photography research queue contains metadata only. Its draft sources do not grant permission to serve images.

## Travel budget scenarios

The [India estimates](INDIA_RESEARCH.md) remain staged. UK and Japan seeds are unverified examples. The default [Frankfurter v2 reference rates](https://frankfurter.dev/) are indicative. Actual card spreads, fees and booking prices can differ. The planner shows the provider hostname, retrieval time and relevant quote dates. Only the server requests the configured quote list. No trip details are sent to the provider.

## Weather research and operation

Reviewed 15 December 2026. [Open-Meteo terms](https://open-meteo.com/en/terms) limit the free hosted API to non-commercial use below 600 calls per minute, 5,000 per hour and 10,000 per day. [Pricing and usage](https://open-meteo.com/en/pricing) require a paid licence for commercial operation and Professional or higher for historical weather. Check the current agreement before deployment. The free-service limits apply even when data licensing permits reuse.

Use [Open-Meteo forecasts](https://open-meteo.com/en/docs) and [historical ERA5 data](https://open-meteo.com/en/docs/historical-weather-api) with visible provider credit, a [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) link and notices of localisation, aggregation and rounding. Retain attribution in downstream displays. The [GeoNames extract](../data/sources/weather-locations.json) selects coordinates and IANA zones from [cities15000 and cities1000](https://download.geonames.org/export/dump/) under [GeoNames attribution terms](https://www.geonames.org/export/). Names were matched within countries, using alternate names and population to disambiguate. Interlaken and Queenstown came from cities1000. Coordinates are approximate city centres.

The [national event register](../apps/web/src/data/seasonalEvents.json) links the public source for each country. Review the holiday calendar each year and confirm exact dates locally. Crowd weighting is a planning assumption. No live attendance feed is connected.

## Phase 10 maps and dietary evidence

The approved light-use layer is [OpenStreetMap standard tiles](https://operations.osmfoundation.org/policies/tiles/). Use only the HTTPS tile.openstreetmap.org endpoint with visible [OpenStreetMap contributors attribution](https://www.openstreetmap.org/copyright), browser identification, normal referrer and cache headers. No prefetching, offline downloads, cache bypass or bulk use. Requests expose the visitor's IP, site origin and visible tile coordinates to the provider. The service has no availability guarantee. Review terms and capacity before opting in at production build time. Locations reuse the GeoNames references documented above.

`data/sources/dietary-reviews.json` starts empty. Only add a dish slug, diet (VEGAN, VEGETARIAN or HALAL), HTTPS source, ISO reviewedAt date and VERIFIED verificationStatus after editorial review. Future dates cannot match. Free text and sample ingredients never qualify. A match describes a reviewed dish, with no guarantee about individual kitchens or allergens. Demo editorial picks, menu associations and pricing scenarios remain illustrative.
