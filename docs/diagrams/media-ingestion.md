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
  Seed --> Photos[Approved photos by destination]
  Art[AI illustrations] --> Files[Local WebP and slug manifest]
  Files --> Label[AI illustration label]
  Photos --> Guide[Place photo first, then illustration and context photos]
  Label --> Guide
  Label --> Search[Search result cards]
```
