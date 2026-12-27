# Playground structure

> File and directory organization of `@cutticat/payload-my-feature-dev` (`packages/dev`).

## Contents

- [Overview](#overview)
- [Package directory](#package-directory)
- [Configuration](#configuration)

## Overview

Private Next.js + Payload 3 app. Layout matches other CuttiCat Payload sites (`src/app`,
`src/payload`, `src/lib`) without their product code.

## Package directory

- `packages/dev/`
  - `src/`
    - `app/(payload)/` — admin UI and REST (`/api/[...slug]`)
      - `admin/importMap.js` — Payload import map (generated, committed)
      - `admin/[[...segments]]/` — admin catch-all
    - `app/(frontend)/` — redirects `/` to `/admin`
    - `payload/`
      - `config.ts` — SQLite, collections, the plugin, all Payload admin languages, a seeded user
      - `collections/` — `Users` (auth)
      - `plugins/` — the plugin with playground options
      - `types.ts` — generated Payload types (committed)
    - `lib/paths.ts` — `src/`, `data/`
  - `data/` — SQLite (gitignored except `.gitkeep`)
  - `next.config.ts` — `withPayload`
  - `tsconfig.json` — `@/*` → `./src/*`, `@payload-config` → `src/payload/config.ts`
  - `documents/` — this file and SCRIPTS
  - `README.md`
  - `package.json`

## Configuration

- **package.json** — `dependenciesMeta` injects `@cutticat/payload-my-feature`: with a plain
  workspace link the plugin and the playground resolve different copies of the peers (the plugin
  builds with TypeScript 7, the playground stays on TypeScript 6). Admin components of the plugin
  then find the Payload UI context empty. `syncInjectedDepsAfterScripts` in the root `pnpm-workspace.yaml`
  refreshes the copy after `build`
