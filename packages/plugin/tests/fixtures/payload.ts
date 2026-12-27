import { mkdtemp, rm } from "node:fs/promises"
import { tmpdir } from "node:os"
import path from "node:path"
import type { TestContext } from "node:test"
import { sqliteAdapter } from "@payloadcms/db-sqlite"
import { buildConfig, type Config, getPayload, type Payload } from "payload"

/**
 * Boots Payload on a SQLite file in a temporary directory. The test stops it and removes the
 * directory when it ends.
 *
 * @param t - Test context for the cleanup.
 * @param config - Config parts under test: plugins, collections. A `users` auth collection is
 *   there already.
 * @returns The running Payload instance.
 */
export async function temporaryPayload(
  t: TestContext,
  { collections = [], ...config }: Partial<Config> = {}
): Promise<Payload> {
  const dir = await mkdtemp(path.join(tmpdir(), "payload-"))

  t.after(() => rm(dir, { recursive: true, force: true }))

  const payload = await getPayload({
    // `getPayload` caches instances by key: without one every test gets the first instance
    key: dir,
    config: buildConfig({
      secret: "test-secret",
      telemetry: false,
      typescript: { autoGenerate: false },
      graphQL: { disable: true },
      db: sqliteAdapter({
        client: { url: `file:${path.join(dir, "payload.db")}` },
        push: true,
      }),
      collections: [{ slug: "users", auth: true, fields: [] }, ...collections],
      ...config,
    }),
  })

  t.after(() => payload.destroy())

  return payload
}
