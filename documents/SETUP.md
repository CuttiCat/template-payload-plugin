# New plugin setup

> Checklist after copying the CuttiCat Payload plugin template. Delete this file when done.

## Contents

- [Get the template](#get-the-template)
- [Rename](#rename)
- [Write the plugin](#write-the-plugin)
- [Optional parts](#optional-parts)
- [Documentation](#documentation)
- [Verify](#verify)
- [Publish](#publish)

## Get the template

**Do not fork** the repository: start from a copy. In an empty directory:

```bash
git clone --depth 1 git@gitflic.ru:cutticat-npm/template-payload-plugin.git . && rm -rf .git
git init -b main
```

## Rename

The placeholder is `my-feature` in four spellings. Set yours and run from the repository root:

```bash
export KEBAB=email-log CAMEL=emailLog PASCAL=EmailLog TITLE="Email log"

grep -rlE "my-feature|myFeature|MyFeature|My feature" . \
  --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=dist --exclude-dir=.next \
  --exclude=SETUP.md --exclude=pnpm-lock.yaml |
  xargs perl -pi -e 's/my-feature/$ENV{KEBAB}/g; s/myFeature/$ENV{CAMEL}/g;
    s/MyFeature/$ENV{PASCAL}/g; s/My feature/$ENV{TITLE}/g'
mv packages/dev/src/payload/plugins/my-feature.ts "packages/dev/src/payload/plugins/$KEBAB.ts"
pnpm install
pnpm run lint:fix
```

Only the factory carries the plugin name (`emailLogPlugin`). Other exports, such as `View`, `NavLink`
and `PluginOptions`, go without it.

Then edit by hand:

- `packages/plugin/package.json` — `description`, `keywords` (remove `template`), `version`
  (`1.0.0` for the first release); **remove** `private`
- `packages/plugin/lib/index.ts` — the tagline
- `packages/plugin/lib/plugin/i18n/languages/ru.json` — the Russian label

Start `description` with what the plugin does. Use the same text for the project on GitFlic.

## Write the plugin

The template has only `plugin/` with the factory and translations. Add the rest when you need it:

| Path in `lib/` | What goes there |
| --- | --- |
| `plugin/options.ts` | Options with a schema or functions of their own |
| `plugin/access.ts` | Who may use the plugin: the rule type and its check |
| `plugin/handler.ts` | REST endpoint handlers |
| `core/` | Logic that needs neither the config nor the admin panel, tested in plain Node |
| `components/server/` | Server components for the import map: `View`, `NavLink`, `Widget` |
| `components/client/` | Client components that the server ones render |
| `internal/` | Helpers shared by the modules, not exported |

While `PluginOptions` is just a type, keep it in `plugin.ts`, right above the factory.

A module that outgrows one file becomes a folder with the same name. `tests/` mirrors `lib/`.

After you change playground collections, run `pnpm run generate:types` in `packages/dev`.

## Optional parts

### Server components

1. Create `lib/components/server/index.ts` and components next to it. For a page and a nav link with
   an access check, start from `View.tsx` and `NavLink.tsx` of
   [`payload-monitor`](https://gitflic.ru/project/cutticat-npm/payload-monitor): they already handle
   the sign-in redirect and the request that Payload does not pass to nav components
2. Refer to them in `plugin.ts` by specifier, with options in `serverProps`:
   `{ path: "@cutticat/payload-my-feature/components/server#View", serverProps: { access } }`.
   `lib/index.ts` must not import `components/`: the Payload CLI loads it in plain Node, which cannot
   run them
3. Make `entry` in `tsdown.config.ts` an array and add `./lib/components/server/index.ts`
4. Add `./components/server` to `exports`, like `.` but with `dist/components/server/`
5. Add what the components import to `peerDependencies` and `devDependencies`: `@payloadcms/next`,
   `@payloadcms/ui`, `next`, `react`, `react-dom`, and `@types/react` to dev only. Take the versions
   from `packages/dev/package.json`
6. Build, then run `pnpm run generate:importmap` in `packages/dev`

### Languages

Add `languages/<code>.json` and the code to `languages` in `translations.ts`. The test fails when a
file lacks a key. Published plugins ship every Payload language: copy the list from
[`payload-guide`](https://gitflic.ru/project/cutticat-npm/payload-guide).

### Client components

1. Create `lib/components/client/<Name>.tsx` that starts with `"use client"`
2. Add `moduleLevelDirective: false` to `checks` in `tsdown.config.ts`: the bundler warns about the
   directive, though the unbundled build keeps it
3. Import the component in a server one by path. A separate entry in `exports` is needed only for a
   component that apps or the import map load directly

Translate with `useTranslation(myFeatureTranslations)` from `@cutticat/payload-i18n/client`.

### CSS

1. `pnpm add -D @tsdown/css@<tsdown version>` in `packages/plugin`
2. `css: { inject: true, target: false }` in `tsdown.config.ts`
3. `"sideEffects": ["**/*.css"]` in `package.json`
4. `lib/components/css.d.ts` with `declare module "*.css"`

Import `./index.css` in the component. Put rules in `@layer payload-default`, prefix classes with
`cutticat-my-feature` and use Payload CSS variables.

### A field instead of a plugin

For a package that exports a field, take the layout from
[`payload-field-timezone`](https://gitflic.ru/project/cutticat-npm/payload-field-timezone).

## Documentation

- `README.md` — drop the template parts, keep packages and development
- `packages/plugin/README.md` — the npm page: what it does, installation, options
- `STRUCTURE.md` and `SCRIPTS.md` in `documents/`, `packages/plugin/documents/` and
  `packages/dev/documents/` — match them to your code

`STYLE_GUIDE.md` and `CONTRIBUTING.md` are shared across all `@cutticat/*` packages: no edits needed.

## Verify

```bash
pnpm run lint && pnpm run lint:md && pnpm run test
pnpm run build && pnpm run typecheck
```

Then `cd packages/dev && pnpm dev` and check the plugin in the admin panel (see the
[playground README](../packages/dev/README.md)).

## Publish

1. Create an empty project `cutticat-npm/payload-<name>` on
   [GitFlic](https://gitflic.ru/team/cutticat-npm), add it as `origin` and push `main`
2. Nothing to set for the npm token: the team runner mounts it into every job
3. Release: bump `version` in `packages/plugin/package.json`, commit, tag (`1.0.0`, no `v`), push
   the tag, then start a pipeline on the tag. GitFlic does not start one on a tag push
