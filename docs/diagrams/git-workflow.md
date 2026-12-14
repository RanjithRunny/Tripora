# Git branching workflow

```mermaid
flowchart LR
  Main[main stable] --> Develop[develop integration]
  Develop --> Feature[feature/*]
  Feature -->|pull request| Develop
  Develop -->|release pull request| Main
```
