# @cutticat/payload-my-feature

What the plugin does for [Payload CMS](https://payloadcms.com/) 3, in one or two sentences.

## Contents

- [Installation](#installation)
- [Quick start](#quick-start)
- [Options](#options)
- [Translations](#translations)
- [Requirements](#requirements)

## Installation

```bash
pnpm add @cutticat/payload-my-feature
```

Peers: `payload`, `@payloadcms/translations` (Payload 3.88–3.x).

## Quick start

```typescript
import { buildConfig } from "payload"
import { myFeaturePlugin } from "@cutticat/payload-my-feature"

export default buildConfig({
  // ...
  plugins: [myFeaturePlugin()],
})
```

## Options

The plugin has no options yet.

## Translations

The plugin ships English and Russian. Override any string, or add a language, in
`i18n.translations` under `cutticat.myFeature`.

## Requirements

- Node.js >= 24.14.0
- Payload >= 3.88.0
