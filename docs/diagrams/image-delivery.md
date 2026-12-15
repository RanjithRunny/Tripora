# Image delivery

```mermaid
flowchart LR
  API[GraphQL image record] --> Match{Cleared ID and URL match manifest?}
  Match -->|Yes| Photo[Reviewed local photo]
  Match -->|No| Placeholder[Labelled illustration or image placeholder]
  Editorial[Editorial selection from reviewed manifest] --> Photo
  Photo --> Responsive[ResponsiveImage with srcset and sizes]
  Responsive --> Browser[Browser selects WebP width]
  Browser -->|Success| View[Card, hero or keyboard lightbox]
  Browser -->|Error| Reset[Clear srcset]
  Reset --> Placeholder
  Photo --> Credit[Photographer, original file page and CC0 links]
```
