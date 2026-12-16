# GlobeTales production quality review

16 December 2026 | Phase 11 | Windows, Node 22.21.0, pnpm 11.16.0

**Release assessment.** Suitable for further demonstration and staging. Editorial coverage, production origin, proxy policy and deployment verification remain release work. This review makes no compliance or penetration-test claim.

## Scope

The integration base was `origin/develop` at `194767a` (Phase 09). The feature branch includes Phase 10 discovery and the separate destination illustration commit. Review covered the workspace inventory, CI, dependency graph, React routes, GraphQL boundaries and providers, Prisma schema, migrations and imports, media manifests, test suites and build outputs. Review combined repository searches, focused manual inspection and automated checks. It was not a line-by-line audit of generated files or dependencies.

## Results

| Check           | Evidence                                                                                                                                                                                                                                                                                                   |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Browser tests   | All 47 Playwright tests passed in 3.2 minutes. This includes the 36 mobile and desktop regression checks, seven custom viewport cases and four axe samples. Local seeded API on port 4111 and Vite on 5211, two workers.                                                                                   |
| Static analysis | Workspace ESLint and TypeScript passed. Node emitted a module-type warning for the ESLint config. Code generation produced no tracked output changes.                                                                                                                                                      |
| Vitest          | 107 passed. Shared 1, web 35, database 44, API 27. Includes isolated migrations, transaction rollback, menu relationships, SEO, budget rounding and overflow, React pending and retry states, provider timeout and 429 handling, filters, CORS, query limits and masked errors.                            |
| Database        | Applied four migrations to a separate SQLite file. Seed and validation passed. Ten cities per country and ten menu links per city were enforced.                                                                                                                                                           |
| Content         | `pnpm content:validate` and coverage generation completed. See counts below.                                                                                                                                                                                                                               |
| Responsive      | Seven viewport checks passed with reduced motion. Menu keyboard dismissal and focus return, search cards and filters, gallery Escape and focus restoration, 24 chart rows, budget inputs and JPY 11,000 calculation. No document-level horizontal overflow detected on the sampled screens.                |
| Accessibility   | Four desktop Chromium axe samples with WCAG 2 A/AA and 2.1 A/AA tags. Initial contrast failures on home and Kyoto were corrected. Final samples reported zero violations on home, search, Kyoto and budget. Automated scans miss some image-background contrast, assistive technology and keyboard issues. |
| Dependencies    | Initial registry audit reported 2 critical, 7 high and 5 moderate findings. Final full audit reported no known findings after Vitest and Sharp upgrades and transitive constraints. Production-only audit also reported no known findings. Audit results describe the registry snapshot only.              |

## Browser evidence

The viewport checks ran at 320, 375, 390, 768, 1024, 1440 and 1920 CSS pixels, each 900 pixels high. Images below are actual browser captures, not verified tourism data. Chart inputs were simulated and the currency provider was unavailable by design. Playwright intercepts tile requests and weather services.

| Width | Search                                         | Climate fixture                                | Budget                                          |
| ----- | ---------------------------------------------- | ---------------------------------------------- | ----------------------------------------------- |
| 320   | [Search](screenshots/phase-11/search-320.jpg)  | [Chart](screenshots/phase-11/climate-320.jpg)  | [Planner](screenshots/phase-11/budget-320.jpg)  |
| 768   | [Search](screenshots/phase-11/search-768.jpg)  | [Chart](screenshots/phase-11/climate-768.jpg)  | [Planner](screenshots/phase-11/budget-768.jpg)  |
| 1440  | [Search](screenshots/phase-11/search-1440.jpg) | [Chart](screenshots/phase-11/climate-1440.jpg) | [Planner](screenshots/phase-11/budget-1440.jpg) |

![Desktop chart using synthetic monthly data](screenshots/phase-11/climate-1440.jpg)

## Content and rights

| Measure                     |                    Demo SQLite | Editorial evidence                                 |
| --------------------------- | -----------------------------: | -------------------------------------------------- |
| Countries                   |               11 demonstration | 1 verified record, 10 drafts, 0 of 11 complete     |
| Cities                      |              110 demonstration | 10 verified records, 101 drafts, 0 of 110 complete |
| Menu recommendations        | 1,100 links to 110 demo dishes | 100 reviewed of 1,100 required, 1,000 missing      |
| Published editorial records |               Separate dataset | 0 across all collections                           |

The validated editorial files contain 342 draft and 448 verified records. Verification of a row does not establish a complete guide. The editorial set includes Bengaluru in addition to the demo selection. Repeated menu links are illustrative. No dietary reviews were supplied. Only four demo cities have rates and two have catalogue months. See [coverage](CONTENT_COVERAGE.md) and [India research](INDIA_RESEARCH.md).

For all nine [Commons records](DATA_SOURCES.md), the pinned revision returned HTTP 200 and contained the credited author, own-work text and CC0 1.0 link. All nine local original hashes matched the manifest. All 18 WebP derivatives matched the expected width and format and lacked EXIF. Attribution links remain in the gallery and credits page. These checks do not establish authorship independently or resolve personality and trademark rights. Keep the 121 generated destination illustrations labelled separately. Review [CC0 limitations](https://creativecommons.org/publicdomain/zero/1.0/) before commercial reuse.

## Security and operations

- GraphQL retains Zod argument validation, a public read-only schema, production error masking, disabled production GraphiQL and exact browser origin handling. New checks cap root fields, declared POST length and serialized variables. Integration tests exercise allowed and refused traffic. See [API limits](API_DESIGN.md) and [control flow](diagrams/production-quality.md).
- Production API headers deny framing and active content. Preview serves a frontend CSP, nosniff, framing, referrer and permissions policies. The generated `_headers` requires host support. Inline styles remain necessary for chart widths and map layout. Keep tile referrers enabled. Never expose weather credentials in Vite variables.
- Enforce streamed body size, TLS, HSTS after domain verification, distributed throttling and upstream timeouts at the deployment edge. The process-local socket address limiter may group users behind one proxy. Declared length checks alone cannot bound chunked traffic. The operation cost model is approximate. Monitor slow requests and memory at realistic concurrency. No load test was performed.
- Revisit the pnpm overrides when upstream dependencies update. Validate the frozen install in clean CI. Guidance reviewed includes the OWASP [GraphQL](https://cheatsheetseries.owasp.org/cheatsheets/GraphQL_Cheat_Sheet.html) and [HTTP header](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html) checklists.

## Performance and discoverability

The production build passed. Vite transformed 2,304 modules in a 54.67 s web build. The main JavaScript chunk fell from the pre-Phase 11 artwork build's 623.87 kB (185.83 kB gzip) to 545.61 kB (162.37 kB gzip), a 12.5% reduction before compression. The 500 kB warning remains. The map is a separate 185.52 kB chunk (52.84 kB gzip). Route splitting defers guides, cuisine, search, planner and the component showcase.

Run `pnpm --filter @globetales/web measure` after the default build with a seeded API as described in the [README](../README.md). The measurement script checked 127 generated HTML files against the sitemap, canonical and Open Graph URLs, unique titles and JSON-LD URLs. These include six general routes and 121 destination introductions. The robots file names the sitemap. Search and the component showcase are excluded. Dynamic dish detail metadata is client-rendered.

| Route | First contentful paint, ms | DOMContentLoaded end, ms | Encoded JS resource bodies per visit |
| ----- | -------------------------- | ------------------------ | -----------------------------------: |
| Home  | 768, 120, 120              | 1184, 259, 296           |                        162,368 bytes |
| Kyoto | 116, 244, 112              | 256, 338, 244            |                        174,653 bytes |

Three new Chromium contexts per route at 1440 by 900 on the same machine, Vite preview on 4173 proxying local API 4111. No network or CPU throttling. External HTTPS requests were blocked. Results include cold-start variation. Paint may represent the static introduction before interactive content. These are not field metrics, Core Web Vitals or production latency estimates.

[Architecture](ARCHITECTURE.md) explains why static summaries were chosen over full SSR. The static output is replaced by React. Search results, anonymous favourites and changing prices or conditions stay out of generated HTML. Approved photos have responsive WebP variants, prominent guide imagery loads eagerly and cards load lazily. Small generated artwork can soften on wide displays.

Apollo keeps ordinary catalogue data in memory. Filtered search, suggestion variants, weather and currency requests bypass client caching. SQLite uses existing eligibility indexes and Prisma batches nested lookups. Discovery now selects fewer related fields and limits unrelated menu or attraction results. It still computes rankings and map points in memory. Reassess using realistic load, query plans and a larger catalogue before adding full-text infrastructure.

## Release recommendations

1. Configure the actual HTTPS origin and GraphQL proxy. The tested preview uses localhost and must be rebuilt for deployment. Verify host routing, CSP, headers and real 404 status handling on staging.
2. Publish only reviewed content, add missing evidence and review the commercial weather and tile plans. Do not treat a demo row count as factual coverage.
3. Test with screen readers, touch hardware, Firefox and WebKit. Check live provider failures under production configuration. The CI browser step was added but hosted CI has not been observed.
4. Profile the remaining initial JavaScript, measure real-user rendering and repeat the dependency audit on release. See the [quality and delivery diagrams](diagrams/production-quality.md).
