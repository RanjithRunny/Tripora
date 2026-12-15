# Media ingestion

```mermaid
flowchart TD
  Candidate[Commons file page] --> Terms[Check provider terms, author and file licence]
  Terms --> Review{Own work, CC0 and suitable context?}
  Review -->|No or uncertain| Stop[Do not download or publish]
  Review -->|Yes| Original[Download into ignored originals directory]
  Original --> Inspect[Inspect content and record SHA-256, author, source revision and alt text]
  Inspect --> Validate{Zod and hash match?}
  Validate -->|No| Stop
  Validate -->|Yes| Sharp[Rotate, resize and encode WebP without metadata]
  Sharp --> Test[Check dimensions, format and missing EXIF]
  Test --> Public[Commit reviewed variants and manifest]
  Public --> Seed[Seed source, media and relation records]
```
