---
name: Project Status
description: Current state of the repository, including implemented capabilities, build and test health, and maturity, as last verified.
tags:
  - agents/state
updated: 2026-12-04
---

# Project Status

> [!abstract] Snapshot
> Working React example: license and version checks in a Vite plugin, guarded dev and preview servers, source update. Release sync CI and the 1.0.0 release are in [[open-work]].

## Implemented Capabilities

- License check in Node with a ten minute cache, notice page and 403 gate: complete, see [[app-structure]]
- Per IP rate limit on the dev and preview servers: complete
- Version check shown on `/`: complete
- Source update with `npm run update`: complete, see [[update-source-code]]

## Build and Test Health

| Check | Command | Last Result | Verified |
|-------|---------|-------------|----------|
| Types | `npm run typecheck` | pass | 2026-12-05 |
| Tests | `npm test` | pass (6) | 2026-12-05 |
| Build | `npm run build` | pass | 2026-12-05 |

## Versions and Environment

- Node 20.19 or later (`engines` in `package.json`).
- React 19, Vite 8, tsx 4, TypeScript 5.9 (`package.json`).

## Last Change

- [[2026-12-05-build-example-client|Build the Example Client]]
