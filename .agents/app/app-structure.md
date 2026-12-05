---
name: Application Structure
description: How the example client is laid out, one responsibility per file, and where the license and version checks run.
tags:
  - agents/domain
  - area/app
related:
  - "[[lxraziel-integration]]"
source-paths:
  - src/
  - node/
  - test/
  - vite.config.ts
updated: 2026-12-05
---

# Application Structure

A React 19 + TypeScript app built with Vite 8. Browser code is in `src/`; Node code (checks, guards, update) is in `node/`. Every file holds one responsibility.

## Structure

| Path | Role |
|------|------|
| `vite.config.ts` | React plugin plus `lxrazielPlugin`. Reads `.env` through `loadEnv`. |
| `node/vite/lxrazielPlugin.ts` | When dev, build or preview starts: runs the license and version checks, injects the result as `__APP_STATUS__`, sets the port, and adds the per IP limit and license gate to the dev and preview servers. |
| `node/config/env.ts` | Reads `SERVER_URL`, `ORG_SLUG`, `REPO_SLUG`, `LICENSE_KEY`, `PORT`, `RATE_LIMIT_PER_MINUTE`. |
| `node/cache/timedCache.ts`, `node/status.ts` | Ten minute caches for both checks. |
| `node/license/verify.ts`, `node/version/{current,check}.ts` | One `POST /api/verify` and one `POST /api/version` call; the running version from `package.json`. |
| `node/lxraziel/client.ts` | The only HTTP client; throws `LxrazielError` on non 2xx. |
| `node/http/rateLimit.ts` | Per IP fixed one minute window, 429 `RATE_LIMITED` with `Retry-After`. |
| `node/http/requireLicense.ts` | 403 page while the license is not valid. |
| `node/update/` | Source update: `blobSha.ts`, `localFiles.ts`, `writeFiles.ts`, `sourceUpdate.ts`, `cli.ts`. |
| `src/status/types.ts` | Type of `__APP_STATUS__` and `pageStatus`. |
| `src/App.tsx` | `HomePage` with a valid license, `LicenseRequired` without. |
| `src/views/HomePage.tsx` | Page `/`: "This is client page." plus version and status lines. |
| `src/main.tsx`, `index.html` | Mount point. |
| `test/` | `node:test` suites run through `tsx --test`. |

## Rules and Invariants

- The browser never calls LXRaziel. Checks run in Node and reach the page only through `__APP_STATUS__`.
- A static build carries the status from build time. Rebuild to refresh it; the dev and preview servers also gate each request live.
- `clientIp` takes the last `X-Forwarded-For` hop, which assumes one reverse proxy in front.
- The update never writes outside the repository root nor into `.git`, `node_modules`, `dist` or `.env` (`safeTarget`).
