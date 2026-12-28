# Workspace scripts

> Scripts on the git-root [`package.json`](../package.json). Package scripts are documented next
> to each package.

## Contents

- [Overview](#overview)
- [Requirements](#requirements)
- [Linting and formatting](#linting-and-formatting)
- [Delegated scripts](#delegated-scripts)
- [Git hooks](#git-hooks)

## Overview

Run these from the repository root after `pnpm install`. Lint and format cover the whole git tree.
`build`, `clean`, `typecheck`, and `test*` run `pnpm -r --if-present` so a package without that
script is skipped. `clean` and `typecheck` also pass `--parallel`.

Package-specific commands (`dev`, `generate:importmap`, …): `cd` into the package. See

- [Plugin scripts](../packages/plugin/documents/SCRIPTS.md)
- [Playground scripts](../packages/dev/documents/SCRIPTS.md)

## Requirements

- **Node.js**: >= 24.14.0
- **pnpm**: >= 12.21.0

## Linting and formatting

Uses [Biome](https://biomejs.dev/) at the git root for style checks, formatting and import order.
The style rules it enforces are listed in [STYLE_GUIDE.md](./STYLE_GUIDE.md#checked-by-tools).
Biome's Markdown formatter is off: markdownlint (`.markdownlint.json`) owns Markdown.

### `lint`

```bash
pnpm run lint
```

**Description**: Checks code against rules and reports issues  
**Command**: `biome check .`

### `lint:md`

```bash
pnpm run lint:md
```

**Description**: Lints Markdown with markdownlint-cli2

```bash
markdownlint-cli2 "*.md" "documents/**/*.md" "packages/*/README.md" "packages/*/documents/**/*.md"
```

### `lint:fix`

```bash
pnpm run lint:fix
```

**Description**: Automatically fixes safe issues and sorts imports  
**Command**: `biome check --write .`

### `lint:fix:unsafe`

```bash
pnpm run lint:fix:unsafe
```

**Description**: Aggressive auto-fix (including potentially unsafe changes)  
**Command**: `biome check --write --unsafe .`  
**Warning**: May introduce unwanted changes

### `format`

```bash
pnpm run format
```

**Description**: Formats files according to project settings  
**Command**: `biome format --write .`

### `format:check`

```bash
pnpm run format:check
```

**Description**: Checks formatting without making changes  
**Command**: `biome format .`  
**Usage**: In CI/CD for verification without auto-fix

## Delegated scripts

Each command is `pnpm -r --if-present <name>`. `clean` and `typecheck` also use `--parallel`.

### `build`

```bash
pnpm run build
```

Runs `build` in every package that defines it (the plugin).

### `clean`

```bash
pnpm run clean
```

Runs `clean` in the playground (`.next`). The plugin has none: tsdown clears `dist/` on each
build.

### `typecheck`

```bash
pnpm run typecheck
```

Runs `typecheck` in the plugin (TypeScript 7) and the playground (TypeScript 6) in parallel. The
playground still needs a built plugin (`packages/plugin/dist`).

### `test`

```bash
pnpm run test
```

Runs `test` in every package that defines it (the plugin).

### `test:watch`

```bash
pnpm run test:watch
```

Watch mode; only the plugin has this script.

### `test:coverage`

```bash
pnpm run test:coverage
```

Coverage; only the plugin has this script.

## Git hooks

### `prepare`

```bash
pnpm run prepare
```

**Description**: Installs git hooks from `.husky/`; `pnpm install` runs it by itself. Without
`.git` (a CI artifact, a tarball) husky does nothing and exits with 0  
**Command**: `husky`

| Hook | Checks | Time |
| --- | --- | --- |
| `pre-commit` | `biome check --staged` on staged files | seconds |
| `pre-push` | `lint`, `lint:md`, `test`, `build` on each pushed branch tip | seconds |

`pre-push` runs the same scripts as [`gitflic-ci.yaml`](../gitflic-ci.yaml) except publishing.
Change both together: a library that adapts its CI adapts the hook too. The hook prints the
Node.js it runs on: a Git GUI or a non-interactive shell may pick another one from `PATH`. What
the hooks check and how to skip them: see [CONTRIBUTING.md](./CONTRIBUTING.md#git-hooks).
