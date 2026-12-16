# Tourism research and publication

Use the ten JSON arrays in `data/content/` as a complete snapshot. The initial names come from the demonstration catalogue and remain research leads. The existing Wikimedia Commons reviews cover the photographs alone. Sample menus, budgets and weather values are excluded.

## Research a record

1. Find a primary source for the specific claim. Prefer official tourism authorities, venue operators, statistical agencies or meteorological services. Check location, date, usage rights, units and scope. Record a stable public HTTPS page, publisher, title, access date and unique slug in `sources.json`. Avoid credentials and tracking parameters. Do not use a photo credit to support an unrelated travel claim.
2. Add a `DRAFT` with a stable lowercase hyphenated slug where required. Link `source` to the source slug. Drafts may lack a source. All supplied links must resolve. Use original prose. If a single citation cannot substantiate the record, narrow the claim or leave it in draft.
3. Check the source directly, including any applicable licence and provider restrictions. Record the actual reviewer and UTC calendar date in `reviewer` and `reviewed` (YYYY-MM-DD). Mark the source and then supported records `VERIFIED`. Review the diff with a maintainer. Validation checks metadata and relationships offline. Human review establishes accuracy, permission and relevance.
4. For approved releases set `state` to `PUBLISHED` and supply `published` on each approved record and its dependencies. Never backdate reviews or releases. A photo can have verified rights while its destination is still a draft. Publication requires published targets.

## File reference

The [strict schemas](../packages/database/src/content/schema.ts) and [synthetic test fixture](../packages/database/src/content/content.test.ts) show accepted fields. Use an empty array where no records exist. City references use `country-slug/city-slug`.

| File                 | Editorial requirements                                                                                                                                                                                                                                              |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| sources.json         | Check access and review dates. Reuse a source by slug instead of repeating a URL.                                                                                                                                                                                   |
| countries.json       | Name, continent, three-letter currency code and optional tagline.                                                                                                                                                                                                   |
| cities.json          | Country slug, local slug, name and reviewed summary. Coordinates must come as a pair.                                                                                                                                                                               |
| dishes.json          | Slug, name and reviewed description. Avoid unsupported dietary claims.                                                                                                                                                                                              |
| recommendations.json | City, dish slug and unique rank 1–10. Cite local relevance and evidence for the ranking.                                                                                                                                                                            |
| attractions.json     | City, rank, name and reviewed description.                                                                                                                                                                                                                          |
| media.json           | Use a reviewed photo manifest ID as slug, matching source URL, rank and targets such as `city:japan/kyoto`. Check author, alt text, pinned licence evidence, original checksum and variants using the [media workflow](DATA_SOURCES.md). Food photos target dishes. |
| budgets.json         | City, currency, effective date and daily accommodation and food ranges in minor units. Check comparable dates, occupancy, taxes and meal assumptions. Published figures remain estimates.                                                                           |
| climate.json         | City and month 1–12. Use a consistent historical reference period and station. Supply average low and high in tenths of °C and optional rainfall in mm.                                                                                                             |
| insights.json        | City, category, rank, title, body and advantage flag. Use category `tip` for practical advice.                                                                                                                                                                      |

## Run from the repository root

```sh
pnpm db:generate
pnpm content:validate
pnpm content:coverage
pnpm content:import
```

Review [coverage](CONTENT_COVERAGE.md) and commit both generated reports with the snapshot. An optional repository-relative directory argument selects another complete input snapshot. Coverage then prints JSON. Import always targets the same local `data/editorial.db`, independent of the demo URL. Use validation and coverage for experiments.

Import validates before deploying migrations. One transaction stages the snapshot and writes only explicitly published changes to relational tables. Stable keys and SHA-256 digests skip unchanged entries. Edit unpublished values by key. Renames, removals and corrections to published records require a separately reviewed migration. Back up the editorial database before those changes. A conflict rolls back all record changes. Import does not switch the running application or deploy a release.

## Completion rules

Verified and published entries count. Each of the 11 target countries contributes up to ten complete cities. Each country contributes its ten highest recommendation counts, capped at ten unique dishes per city. The recommendation target is 1,100. A complete city requires a reviewed overview, attraction, destination and culture or people photos, ten photographed dish recommendations, a budget, twelve climate months, an advantage, a disadvantage and a tip. A complete country requires review, a destination photo and ten complete cities. Missing source counts refer to records without a citation. Empty slots and missing months are listed separately in the JSON report.

## Ingestion

```mermaid
flowchart LR
  Files[Ten JSON arrays] --> Parse[Read full snapshot]
  Manifest[Reviewed photo manifest] --> Validate
  Parse --> Validate[Validate records and graph]
  Validate --> Report[Markdown and JSON coverage]
  Validate --> Import[Editorial SQLite import]
```

## Validation

```mermaid
flowchart TD
  Shape{Strict schema valid?} -->|Yes| Keys{Unique keys and ranks?}
  Keys -->|Yes| Links{References, sources and photos valid?}
  Links -->|Yes| States{Dates and states consistent?}
  States -->|Yes| Accept[Accept snapshot]
  Shape -->|No| Reject[Report errors before import]
  Keys -->|No| Reject
  Links -->|No| Reject
  States -->|No| Reject
```

## Verification

```mermaid
stateDiagram-v2
  [*] --> DRAFT
  DRAFT --> VERIFIED: Check evidence and record review
  VERIFIED --> DRAFT: Reopen research
  VERIFIED --> PUBLISHED: Approve and date release with dependencies
```

## Publication

```mermaid
flowchart TD
  Snapshot[Validated snapshot] --> Compare[Compare keys and digests in transaction]
  Compare -->|Unchanged| Skip[Skip writes]
  Compare -->|New or editable| Stage[Write ContentEntry]
  Stage -->|Published| Project[Insert sources then related rows]
  Stage -->|Draft or verified| Commit[Commit together]
  Project --> Commit
  Compare -->|Removal or published edit| Rollback[Roll back transaction]
  Project -->|Conflict| Rollback
```

## Budget review

Set lodgingBasis to ROOM or PERSON_SHARING_DOUBLE and include methodology, effectiveFrom and validUntil. The latter is the inclusive editorial review deadline in UTC. Include currency, occupancy and daily meal scope in the evidence. Check validity before publication. The India snapshot uses a 90-day editorial review window starting on the observation date. This is a reminder to revisit evidence and carries no price guarantee. Published accommodation rates use a whole room per night.
