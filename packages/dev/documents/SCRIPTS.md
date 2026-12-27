# Playground scripts

> Scripts on [`packages/dev/package.json`](../package.json). Run them from `packages/dev` after
> `pnpm install` at the git root.

## Contents

- [Overview](#overview)
- [Dev server](#dev-server)
- [Payload CLI](#payload-cli)

## Overview

Build the plugin first (`cd ../../packages/plugin && pnpm run build`, or `pnpm run build` from the
git root). The playground imports `@cutticat/payload-my-feature` from `dist`.

Workspace lint/format: [root SCRIPTS](../../../documents/SCRIPTS.md).

## Dev server

### `dev`

```bash
pnpm run dev
```

**Description**: Starts Next.js on port 3000 or on `PORT`  
**Command**: `next dev`

Open [http://localhost:3000/admin](http://localhost:3000/admin). The first boot creates
`dev@local.test` / `devdevdev`. The playground registers every Payload language pack: switch the
admin language in account settings.

SQLite lives in `data/` (gitignored except `.gitkeep`). Delete that folder to reset the database
and recreate the user.

Rebuild the plugin after source changes and restart Next.

### `clean`

```bash
pnpm run clean
```

**Description**: Removes the Next cache  
**Command**: `rm -rf ./.next`

### `typecheck`

```bash
pnpm run typecheck
```

**Description**: Type-checks the Next app without emitting files  
**Command**: `tsc --noEmit`  
The playground stays on TypeScript 6: Next.js reads `tsconfig.json` through the TypeScript JS API
(`readConfigFile`, `parseJsonConfigFileContent`), which TypeScript 7.0 does not ship. Needs a
built plugin (`packages/plugin/dist`). `next-env.d.ts` is excluded so this works without `.next`.

## Payload CLI

### `generate:importmap`

```bash
pnpm run generate:importmap
```

**Description**: Regenerates `src/app/(payload)/admin/importMap.js` from the Payload config  
**Command**: `payload generate:importmap` (via `PAYLOAD_CONFIG_PATH=src/payload/config.ts`)

Run this after the plugin registers a new admin component specifier. The playground config
imports `myFeaturePlugin` from the package root, which does not load RSC, so the CLI can run in
Node.

### `generate:types`

```bash
pnpm run generate:types
```

**Description**: Writes `src/payload/types.ts` (committed)  
**Command**: `payload generate:types` (via `PAYLOAD_CONFIG_PATH=src/payload/config.ts`)

### `payload`

```bash
pnpm run payload
```

**Description**: Payload CLI against `src/payload/config.ts`  
**Command**: `PAYLOAD_CONFIG_PATH=src/payload/config.ts payload`
