---
name: Run the Client
description: Start the example client locally against an LXRaziel server, or build it.
tags:
  - agents/skill
  - area/app
related:
  - "[[app-structure]]"
updated: 2026-12-05
---

# Run the Client

## Prerequisites

- Node 20.19 or later. `.env` copied from `.env.example` with `SERVER_URL`, `ORG_SLUG`, `REPO_SLUG`, `LICENSE_KEY`.

## Steps

1. `npm install`
2. `npm run dev` for the dev server, or `npm run build` then `npm run preview`.

## Verification

- The console prints `License: ...` and the version line.
- `http://localhost:5173/` shows "This is client page." for a valid license, a 403 "License required" page otherwise.
