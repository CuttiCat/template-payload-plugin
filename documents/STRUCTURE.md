# @cutticat/payload-my-feature structure

> File and directory organization of the `payload-my-feature` git repository.

## Contents

- [Overview](#overview)
- [Root directory](#root-directory)
- [Configuration](#configuration)

## Overview

pnpm workspace. The git root is `@cutticat/payload-my-feature-root` (`private`). Packages:

- [`packages/plugin`](../packages/plugin) — `@cutticat/payload-my-feature`, published to npm
- [`packages/dev`](../packages/dev) — `@cutticat/payload-my-feature-dev`, Payload admin playground
  (not published)

Package layout lives next to the code:

- [Plugin structure](../packages/plugin/documents/STRUCTURE.md)
- [Playground structure](../packages/dev/documents/STRUCTURE.md)

## Root directory

- `payload-my-feature/`
  - `packages/`
    - `plugin/` — published library (see its STRUCTURE)
    - `dev/` — playground (see its STRUCTURE)
  - `documents/` — workspace docs (SETUP, STYLE_GUIDE, CONTRIBUTING, this file,
    root scripts)
  - `package.json` — `@cutticat/payload-my-feature-root`
  - `pnpm-workspace.yaml`
  - `pnpm-lock.yaml`
  - `biome.json`
  - `gitflic-ci.yaml`
  - `.markdownlint.json`
  - `.editorconfig`
  - `.gitignore`
  - `.gitattributes`
  - `.husky/` — git hooks (`pre-commit`, `pre-push`), installed by `pnpm install`
  - `.vscode/`
    - `settings.json`
    - `extensions.json`
  - `LICENSE.txt`
  - `README.md` — workspace readme

## Configuration

- **biome.json** — lint, format and import order at the git root; the rules it enforces are
  listed in [STYLE_GUIDE.md](STYLE_GUIDE.md#checked-by-tools). Ignores generated `importMap.js`,
  `next-env.d.ts`, and Payload `types.ts` files. `packages/dev` is a Next.js app: it has its own
  import groups for `@/` and `@payload-config` and may omit file extensions. Markdown formatter
  off, markdownlint owns `.md`
- **.markdownlint.json** — Markdown line length **100** (MD013); see
  [STYLE_GUIDE.md](STYLE_GUIDE.md#markdown)
- **gitflic-ci.yaml** — lint → test/build → publish `@cutticat/payload-my-feature` on git tag
- **pnpm-workspace.yaml** — `packages/*` and dependency permissions: the install scripts of
  `esbuild` and `sharp` and the tsdown agent skills are denied. esbuild comes in through Payload
  (`tsx`), tsdown and drizzle-kit, sharp through Next.js; both ship prebuilt binaries as optional
  dependencies, and their scripts only check or rebuild those; `syncInjectedDepsAfterScripts`
  refreshes the injected plugin copy in the playground after `build` (see
  [playground structure](../packages/dev/documents/STRUCTURE.md#configuration)); `@cutticat/*`
  skips the one-day `minimumReleaseAge` delay, since our own CI publishes it
