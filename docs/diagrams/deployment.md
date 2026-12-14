# Deployment architecture

```mermaid
flowchart LR
  GitHub[GitHub Actions] --> CDN[Static web CDN]
  GitHub --> API[API deployment]
  CDN --> Browser[Browser]
  Browser --> LB[API load balancer]
  LB --> API
  API --> SQLite[(SQLite volume)]
  API --> Providers[External providers]
```
