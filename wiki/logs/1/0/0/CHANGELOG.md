# 1.0.0

First release of the example React client for the LXRaziel developer API.

## Added

- Page `/` says "This is client page." with the version and the license and version
  check results.
- License check: a Vite plugin calls `POST {SERVER_URL}/api/verify` with `LICENSE_KEY`
  (default `lic-test`) in Node when the dev server or a build starts, because the
  browser cannot call the API from another site. Without a valid license the page shows
  "License required" and the dev and preview servers answer 403.
- Per IP rate limit on the dev and preview servers (`RATE_LIMIT_PER_MINUTE`, default
  60), answering 429.
- Version check against `POST {SERVER_URL}/api/version` with the `package.json` version.
- Source update: `npm run update` calls `POST {SERVER_URL}/api/update/source_code` with
  the Git blob hashes of local files and writes the changed files it returns.
- CI: `checks.yml` type checks and tests on every push and pull request.
  `release-sync.yml` syncs releases to LXRaziel with the `ORG_TOKEN` secret and
  `SERVER_URL`.
