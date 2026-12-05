# example-source-code-client

An example React client written in TypeScript and built with Vite. It shows how
software sold on LXRaziel checks its license, checks for a new version and updates its
own source code.

Page `/` says "This is client page." with the license and version status.

## Run

```bash
cp .env.example .env   # then fill in SERVER_URL, ORG_SLUG, REPO_SLUG and LICENSE_KEY
npm install
npm run dev            # http://localhost:5173
npm run build          # static files in dist/
```

| Variable | Meaning |
|---|---|
| `SERVER_URL` | The LXRaziel server's domain, for example `https://server.example.com`. |
| `ORG_SLUG`, `REPO_SLUG` | This repository on LXRaziel: `/org/{ORG_SLUG}/repo/{REPO_SLUG}`. |
| `LICENSE_KEY` | The buyer's license token (`lic-test` in the example env). |
| `PORT` | Port of the dev and preview servers (5173). |
| `RATE_LIMIT_PER_MINUTE` | Requests per minute each IP may make to the dev and preview servers (60). |

## What it does

- **License and version:** the browser cannot call the LXRaziel API from another site,
  so a Vite plugin calls `POST /api/verify` and `POST /api/version` in Node when the dev
  server or a build starts, and hands the result to the page. Without a valid license
  the page shows "License required" and the dev and preview servers answer 403.
- **Rate limit:** the dev and preview servers limit each IP.
- **Update:** `npm run update` sends the Git blob hash of every file to
  `POST /api/update/source_code` and writes only the files that changed.
- **Release sync:** when a release is published, `.github/workflows/release-sync.yml`
  calls `POST /api/sync` with the `SERVER_URL` and `ORG_TOKEN` repository secrets
  (variables `ORG_SLUG` and `REPO_SLUG` default to the GitHub names).

## Test

```bash
npm run typecheck
npm test
```
