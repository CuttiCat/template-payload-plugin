import { sqliteAdapter } from "@payloadcms/db-sqlite"
import { translations as supportedLanguages } from "@payloadcms/translations/all"
import { buildConfig } from "payload"
import { payloadDatabaseFile, payloadTypesFile, srcDir } from "@/lib/paths"
import { Users } from "./collections/index"
import { myFeature } from "./plugins/index"

// Constants

/** Seeded on boot. */
const devUser = { email: "dev@local.test", password: "devdevdev" }

const secret = "payload-my-feature-dev-secret-value"

// Config

export default buildConfig({
  secret,
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: srcDir,
    },
  },
  i18n: {
    supportedLanguages,
  },
  typescript: {
    outputFile: payloadTypesFile,
  },
  graphQL: {
    disable: true,
  },
  db: sqliteAdapter({
    client: { url: `file:${payloadDatabaseFile}` },
    push: true,
  }),
  collections: [Users],
  plugins: [myFeature],
  onInit: async payload => {
    const { totalDocs } = await payload.count({ collection: "users" })
    if (totalDocs === 0) await payload.create({ collection: "users", data: devUser })
  },
})
