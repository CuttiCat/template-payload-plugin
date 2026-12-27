import path from "node:path"
import { fileURLToPath } from "node:url"

/** Package root (`packages/dev`, next to `package.json`). */
export const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..")

/** Application `src/` directory. */
export const srcDir = path.join(projectRoot, "src")

/** SQLite file of the playground. */
export const dataDir = path.join(projectRoot, "data")

/** SQLite database path. */
export const payloadDatabaseFile = path.join(dataDir, "payload.db")

/** CMS root (`config.ts`, collections, generated types). */
export const payloadDir = path.join(srcDir, "payload")

/** Generated Payload collection types. */
export const payloadTypesFile = path.join(payloadDir, "types.ts")
