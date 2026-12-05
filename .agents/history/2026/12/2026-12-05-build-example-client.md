---
name: 2026-12-05 Build the Example Client
description: Added the React client with license, version and source update through LXRaziel.
tags:
  - agents/history
  - area/app
date: 2026-12-05
related:
  - "[[project-status]]"
---

# 2026-12-05 Build the Example Client

## Summary

Built the React + TypeScript (Vite) example: page / with license and version status injected by a Vite plugin that runs the checks in Node, a per IP rate limit and license gate on the dev and preview servers, and npm run update for source updates.

## Changes

- `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `.env.example`, `.gitignore`: project setup.
- `src/`: the React app.
- `node/`: checks, guards, Vite plugin and source update, one responsibility per file.
- `test/`: `node:test` suites.
- `README.md`: how to run, test and update.

## Verification

- `npm run typecheck`: no errors.
- `npm test`: 6 passed, 0 failed.
- `vite build` with an unreachable server: builds and the page carries the license notice.

## Agent Docs Updated

- [[app-structure]], [[lxraziel-integration]]: new.
- [[run-the-client]], [[update-source-code]], [[run-tests]]: new skills.
- [[project-status]], [[open-work]]: updated.
