# AGENTS.md — GlobeTales

## Permanent rules

1. Read existing documentation before implementing changes.
2. Follow strict TypeScript.
3. Follow mobile-first responsive design.
4. Prefer reusable accessible components.
5. Avoid unnecessary abstractions and dependencies.
6. Never commit secrets or local database files.
7. Never fabricate verified travel information or image licences.
8. Clearly distinguish mock, estimated and verified content.
9. Maintain Mermaid diagrams alongside source code.
10. Update relevant diagrams whenever functionality changes.
11. Update `docs/PROGRESS.md` after every phase.
12. Update `CHANGELOG.md` for significant changes.
13. Run available lint, typecheck, tests and builds.
14. Never claim a test passed unless it was actually executed successfully.
15. Use conventional commits.
16. Use dedicated feature branches.
17. Never force-push.
18. Never push feature changes directly to main.
19. Push only to an authorised remote.
20. Do not implement the next phase without approval.
21. Report blockers, assumptions and known limitations.

## Engineering conventions

- Keep packages small and dependency boundaries explicit.
- Validate external input at API boundaries with Zod.
- Keep travel facts, prices, weather, forecasts and image usage marked with provenance and review status.
- Do not add real production credentials to source control.
- Use `pnpm` for workspace commands.
