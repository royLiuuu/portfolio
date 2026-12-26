import { randomUUID } from "node:crypto"
import { createClient, type Client } from "@libsql/client"
import { z } from "zod"

const contactMessage = z.object({
  name: z.string().trim().min(1),
  email: z.string().trim().email(),
  subject: z.string().trim().min(1),
  message: z.string().trim().min(1),
})

let database: Client | undefined

function getDatabase() {
  const url = process.env.TURSO_DATABASE_URL
  const authToken = process.env.TURSO_AUTH_TOKEN

  if (!url || (!url.startsWith("file:") && !authToken)) {
    throw new Error("Contact database is not configured")
  }

  database ??= createClient({ url, authToken })
  return database
}

export async function POST(request: Request) {
  const data = contactMessage.safeParse(await request.json().catch(() => null))
  if (!data.success) {
    return Response.json({ error: "Enter your name, a valid email, a subject and a message." }, { status: 400 })
  }

  const { name, email, subject, message } = data.data
  try {
    await getDatabase().execute({
      sql: `INSERT INTO contact_message (id, name, email, subject, message, source)
            VALUES (?, ?, ?, ?, ?, ?)`,
      args: [randomUUID(), name, email, subject, message, "portfolio"],
    })
    return Response.json({ success: true }, { status: 201 })
  } catch (error) {
    console.error("Could not save contact message", error instanceof Error ? error.name : "Unknown error")
    return Response.json({ error: "Failed to send message. Please try again later." }, { status: 503 })
  }
}
