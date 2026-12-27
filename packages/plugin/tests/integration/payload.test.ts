import assert from "node:assert/strict"
import { test } from "node:test"
import { myFeaturePlugin } from "#/index.ts"
import { temporaryPayload } from "#tests/fixtures/payload.ts"

test("Payload boots with the plugin and has its translations", async t => {
  const { config } = await temporaryPayload(t, { plugins: [myFeaturePlugin()] })

  assert.partialDeepStrictEqual(config.i18n.translations, {
    en: { cutticat: { myFeature: { label: "My feature" } } },
  })
})
