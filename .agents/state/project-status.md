---
name: Project Status
description: Current state of the repository, including implemented capabilities, build and test health, and maturity, as last verified.
tags:
  - agents/state
updated: 2026-12-04
---

# Project Status

> [!abstract] Snapshot
> Working React example with checks and release sync CI. The 1.0.0 release is in [[open-work]].

## Implemented Capabilities

- License check in Node with a ten minute cache, notice page and 403 gate: complete, see [[app-structure]]
- Per IP rate limit on the dev and preview servers: complete
- Version check shown on `/`: complete
- Source update with `npm run update`: complete, see [[update-source-code]]
- Checks and release sync workflows: complete, see [[release-sync]]

## Build and Test Health

| Check | Command | Last Result | Verified |
|-------|---------|-------------|----------|
| Types | `npm run typecheck` | pass | 2026-12-05 |
| Tests | `npm test` | pass (6) | 2026-12-05 |
| Build | `npm run build` | pass | 2026-12-05 |

## Versions and Environment

- Node 20.19 or later (`engines` in `package.json`); CI uses Node 22.
- React 19, Vite 8, tsx 4, TypeScript 5.9 (`package.json`).

## Last Change

- [[2026-12-05-add-release-sync-ci|Add Release Sync CI]]
