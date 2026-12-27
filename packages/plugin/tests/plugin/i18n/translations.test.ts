import { test } from "node:test"
import { assertCompleteTranslations } from "@cutticat/payload-i18n"
import { myFeatureTranslations } from "#/plugin/i18n/translations.ts"

test("myFeatureTranslations have the same keys in every language", async () => {
  await assertCompleteTranslations(myFeatureTranslations)
})
