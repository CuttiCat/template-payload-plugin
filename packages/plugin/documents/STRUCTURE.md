# @cutticat/payload-my-feature plugin structure

> File and directory organization of the published `@cutticat/payload-my-feature` package
> (`packages/plugin`).

## Contents

- [Overview](#overview)
- [Package directory](#package-directory)
- [Library](#library)
- [Configuration](#configuration)

## Overview

ESM TypeScript library built with [tsdown](https://tsdown.dev/). One entry, `.`: `myFeaturePlugin` and
its translations. The config and the Payload CLI load it in plain Node.

## Package directory

- `packages/plugin/`
  - `lib/` — library source
    - `index.ts` — entry `.`, re-exports `plugin/`
    - `plugin/` — the Payload plugin
      - `plugin.ts` — `myFeaturePlugin`
      - `constants.ts` — slug; not exported
      - `i18n/` — `myFeatureTranslations` and one JSON file per language
  - `tests/` — Node.js test runner, native type stripping; mirrors `lib/`
    - `integration/` — boots Payload with the plugin
    - `fixtures/payload.ts` — `temporaryPayload`: Payload on a temporary SQLite file
  - `dist/` — build artifacts (generated, not committed)
  - `documents/` — package STRUCTURE and SCRIPTS (not published)
  - `README.md` — npm package readme
  - `.gitignore` — ignores the packed `LICENSE.txt`
  - `LICENSE.txt` — copied from the git root at `prepack` (gitignored)
  - `package.json`
  - `tsconfig.json`
  - `tsconfig.build.json`
  - `tsdown.config.ts`

## Library

- **i18n.** Strings live under `cutticat:myFeature`; the host overrides them in `i18n.translations`

## Configuration

- **tsdown.config.ts** — unbundled build, so `dist/` mirrors `lib/`. `dynamicImportVarsPlugin` and
  `importGlobPlugin` turn the language `import()` into one import per file
- **tsconfig.json** — TypeScript 7, `module: nodenext`, React JSX, strict options, type stripping
  (`erasableSyntaxOnly`, `allowImportingTsExtensions`)
- **tsconfig.build.json** — `lib/` and the language JSON files only
- **package.json** — `devDependencies` pin the lowest Payload the peers allow, so the tests cover it
