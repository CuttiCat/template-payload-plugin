import type { Plugin } from "payload"
import { myFeatureTranslations } from "./i18n/index.ts"
import { slug } from "./constants.ts"

/**
 * Payload plugin that does nothing yet except adding its translations to `i18n`. Replace with
 * what your plugin does.
 *
 * The plugin function mutates the config it gets.
 *
 * @returns A Payload plugin function.
 */
export function myFeaturePlugin(): Plugin {
  const plugin: Plugin = async config => {
    await myFeatureTranslations.apply(config)

    return config
  }

  plugin.slug = slug

  return plugin
}
