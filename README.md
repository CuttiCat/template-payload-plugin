# @cutticat/payload-my-feature

Starter template for a new [`@cutticat/*`](https://www.npmjs.com/org/cutticat) Payload CMS plugin:
a pnpm workspace with the plugin and a local admin playground (`my-feature` is a placeholder).

> **This repository is a template, not a publishable package.** Follow
> [documents/SETUP.md](./documents/SETUP.md) after copying it.

A library without an admin part starts from the
[package template](https://gitflic.ru/project/cutticat-npm/template) instead.

## What's included

- **A bare plugin**: the factory and translations, nothing to clean up
- **A playground**: Payload 3 + Next.js + SQLite
- **Tests** on the Node.js test runner, one of them boots Payload on SQLite
- **Biome**, markdownlint and git hooks
- **GitFlic CI**: lint, test, build, publish on tag ([`gitflic-ci.yaml`](./gitflic-ci.yaml))

## Packages

- [`packages/plugin`](./packages/plugin) — `@cutticat/payload-my-feature`, published to npm
- [`packages/dev`](./packages/dev) — `@cutticat/payload-my-feature-dev`, Payload 3 + Next playground
  (not published)

The workspace root is `@cutticat/payload-my-feature-root` (`private`).

## Development

```bash
pnpm install
pnpm run build
cd packages/dev
pnpm dev
```

See [CONTRIBUTING.md](./documents/CONTRIBUTING.md).

## Documentation

- [Setup checklist](./documents/SETUP.md) — **start here** for a new plugin
- [Plugin README (npm)](./packages/plugin/README.md)
- [Playground README](./packages/dev/README.md)
- [Workspace structure](./documents/STRUCTURE.md)
- [Workspace scripts](./documents/SCRIPTS.md)
- [Style guide](./documents/STYLE_GUIDE.md)
- [Contributing](./documents/CONTRIBUTING.md)

## Requirements

- Node.js >= 24.14.0
- pnpm >= 12.21.0
