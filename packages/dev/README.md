# @cutticat/payload-my-feature-dev

Private Payload 3 + Next.js playground for [`@cutticat/payload-my-feature`](../plugin). Not
published.

## Run

From the git root:

```bash
pnpm install
pnpm run build
cd packages/dev
pnpm dev
```

Open [http://localhost:3000/admin](http://localhost:3000/admin) and sign in as
`dev@local.test` / `devdevdev`.

The app loads the plugin from `packages/plugin/dist` as an injected copy. Rebuild the plugin after
you change `lib/`, then restart Next.

## Documentation

- [Structure](./documents/STRUCTURE.md)
- [Scripts](./documents/SCRIPTS.md)
- [Workspace contributing](../../documents/CONTRIBUTING.md)
- [Style guide](../../documents/STYLE_GUIDE.md)
