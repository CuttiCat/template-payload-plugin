import { createTranslations } from "@cutticat/payload-i18n"

/**
 * Admin translations under `cutticat:myFeature`, one JSON file per language in `languages/`.
 *
 * Host `i18n.translations` override any string. What a language lacks comes from the host fallback
 * language.
 */
export const myFeatureTranslations = createTranslations<typeof import("./languages/en.json")>({
  namespace: "cutticat:myFeature",
  languages: ["en", "ru"],
  load: language => import(`./languages/${language}.json`, { with: { type: "json" } }),
})
