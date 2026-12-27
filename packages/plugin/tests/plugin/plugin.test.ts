import assert from "node:assert/strict"
import { test } from "node:test"
import { myFeaturePlugin } from "#/plugin/plugin.ts"

test("myFeaturePlugin names the plugin by the package", () => {
  assert.equal(myFeaturePlugin().slug, "@cutticat/payload-my-feature")
})
