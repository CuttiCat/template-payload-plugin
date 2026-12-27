# Plugin scripts

> Scripts on [`packages/plugin/package.json`](../package.json). Run them from `packages/plugin`
> after `pnpm install` at the git root.

## Contents

- [Overview](#overview)
- [Build](#build)
- [Testing](#testing)

## Overview

Workspace-wide lint and format live at the [git root](../../../documents/SCRIPTS.md). Root
`pnpm run build` / `test` / `typecheck` delegate here via `pnpm -r --if-present`.

## Build

### `build`

```bash
pnpm run build
```

**Description**: Type-checks TypeScript and builds the library via tsdown  
**Command**: `tsc -p ./tsconfig.build.json && tsdown`  
**Output**: Unbundled ESM in `dist/`, laid out as `lib/`: the `.` entry is `dist/index.mjs`, the
components entry `dist/components/server/index.mjs`, and both import one copy of the plugin code.
tsdown clears the output before each build, so there is no separate `clean` script. After the
build pnpm refreshes the injected copy in the playground (`syncInjectedDepsAfterScripts`).

### `prepack`

```bash
pnpm pack
```

**Description**: npm/pnpm lifecycle hook. Copies the git-root `LICENSE.txt` into this package so the
tarball includes it, and rewrites relative README links with `md-url-map pack`  
**Command**: `cp ../../LICENSE.txt LICENSE.txt && md-url-map pack`

`postpack` (`md-url-map restore`) puts the original README back. `pnpm pack --dry-run` runs
`prepack` but not `postpack`: run `pnpm exec md-url-map restore` afterwards.

### `typecheck`

```bash
pnpm run typecheck
```

**Description**: Type-checks `lib/` and `tests/`  
**Command**: `tsc`

## Testing

Tests run on Node.js directly: native type stripping executes `.ts` files without a loader. Tests
import the code under test through `#/*`. The components in `lib/components/` have no tests: type
stripping does not handle JSX, and `@payloadcms/ui` loads SCSS. Check them in the playground.

### `test`

```bash
pnpm run test
```

**Description**: Type-checks `lib/` and `tests/` (`tsc`), then runs the tests

```bash
tsc && node --test --test-concurrency=1 --test-force-exit "./tests/**/*.test.ts"
```

### `test:watch`

```bash
pnpm run test:watch
```

**Description**: Runs tests in watch mode

### `test:coverage`

```bash
pnpm run test:coverage
```

**Description**: Runs tests with a coverage report
