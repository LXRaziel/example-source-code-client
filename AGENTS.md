---
name: Agent Entry File
description: Entry point for AI agents working in example-source-code-client. Summarizes the repository and links to detailed docs, skills, current state, and history.
tags:
  - agents/entry
updated: 2026-12-04
---

# Agent Entry File

> [!info] Audience
> This file and everything under `.agents/` are written for AI agents working in this repository. Human-facing documentation lives in `README.md`.

Example React client written in TypeScript that shows how a program sold on LXRaziel verifies its license, checks for a new version and updates its own source code through the LXRaziel developer API. Page `/` says "This is client page."

## Tech Stack

- React 19 and TypeScript 5.9, built with Vite 8 (`package.json`).
- Node 20.19 or later for the Vite plugin and `npm run update` (run with `tsx`).
- Tests: `node:test` through `tsx --test`.

## Repository Map

| Path | Purpose |
|------|---------|
| `src/` | The React app (browser code). |
| `node/` | License and version checks, guards, Vite plugin, source update (Node code). |
| `test/` | Test suites. |
| `.github/workflows/` | Checks and release sync CI. |
| `vite.config.ts` | Vite config with the LXRaziel plugin. |
| `.env.example` | Environment variables the app reads. |
| `wiki/logs/` | Changelog per release (`wiki/logs/{major}/{minor}/{patch}/CHANGELOG.md`). |
| `README.md` | Human-facing overview. |

## Key Boundaries

- This repository is an example consumer of the LXRaziel developer API. It integrates with LXRaziel only through the HTTP endpoints under `{SERVER_URL}/api`.

## Documentation

- [Application Structure](.agents/app/app-structure.md): files, where checks run and invariants.
- [LXRaziel Integration](.agents/app/lxraziel-integration.md): endpoints called and fields used.
- [Release Sync Pipeline](.agents/ci/release-sync.md): workflows, secrets and the sync call.

## Skills

- [Run the Client](.agents/skills/app/run-the-client.md): dev server, build and preview.
- [Update Source Code](.agents/skills/app/update-source-code.md): `npm run update`.
- [Run Tests](.agents/skills/app/run-tests.md): type check and tests.
- [Set Up Release Sync](.agents/skills/ci/set-up-release-sync.md): secrets, variables and a first run.
- [Maintain Agent Docs](.agents/skills/agent-docs/maintain-agent-docs.md): how to keep `AGENTS.md` and `.agents/` current after any change.

## State and History

- [Project Status](.agents/state/project-status.md): current state of the repository
- [Open Work](.agents/state/open-work.md): in-progress and planned work
- [Known Issues](.agents/state/known-issues.md): known bugs and limitations
- [History Index](.agents/history/history-index.md): chronological record of changes
- [Decisions Index](.agents/decisions/decisions-index.md): significant technical decisions

## Working Rules

- Before starting a task, read Project Status and Open Work.
- After changing the repository, update the affected `.agents/` files and add a history entry, as described in [Maintain Agent Docs](.agents/skills/agent-docs/maintain-agent-docs.md).
