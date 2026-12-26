import { readFile } from "node:fs/promises"
import { createClient } from "@libsql/client"

const fields = ["id", "created_at", "name", "email", "subject", "message", "source"]
const pageSize = 500
const schemaOnly = process.argv.includes("--schema-only")

async function migrate() {
  const url = process.env.TURSO_DATABASE_URL
  const authToken = process.env.TURSO_AUTH_TOKEN
  if (!url || (!url.startsWith("file:") && !authToken)) {
    throw new Error("Set TURSO_DATABASE_URL and, for Turso Cloud, TURSO_AUTH_TOKEN.")
  }

  const sourceUrl = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL
  const sourceToken = process.env.SUPABASE_SERVICE_ROLE_KEY
  const source = sourceUrl && new URL("/rest/v1/contact_message", sourceUrl)
  if (!schemaOnly && (!source || source.protocol !== "https:" || !sourceToken)) {
    throw new Error("Set the HTTPS SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY or use --schema-only.")
  }

  const database = createClient({ url, authToken })
  try {
    await database.execute(await readFile(new URL("../db/contact.sql", import.meta.url), "utf8"))
    if (schemaOnly) {
      console.log("Contact table is ready.")
      return
    }

    source.searchParams.set("select", fields.join(","))
    source.searchParams.set("order", "id.asc")
    source.searchParams.set("limit", String(pageSize))
    let read = 0
    let inserted = 0

    for (;;) {
      const response = await fetch(source, {
        headers: { apikey: sourceToken, Authorization: `Bearer ${sourceToken}` },
        redirect: "error",
        signal: AbortSignal.timeout(20_000),
      })
      if (!response.ok) {
        throw new Error(`Supabase returned HTTP ${response.status}. Check the source configuration and project status.`)
      }

      const rows = await response.json()
      if (rows.length === 0) break
      const results = await database.batch(
        rows.map((row) => ({
          sql: `INSERT INTO contact_message (${fields.join(", ")})
                VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT(id) DO NOTHING`,
          args: fields.map((field) => row[field]),
        })),
        "write",
      )
      read += rows.length
      inserted += results.reduce((total, result) => total + result.rowsAffected, 0)
      source.searchParams.set("id", `gt.${rows.at(-1).id}`)
    }

    console.log(`Read ${read} contact messages. Inserted ${inserted}. Already present: ${read - inserted}.`)
  } finally {
    database.close()
  }
}

migrate().catch((error) => {
  console.error(error.message)
  process.exitCode = 1
})
