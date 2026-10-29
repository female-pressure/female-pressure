/**
 * @jest-environment node
 */
import { describe, it, expect, beforeAll, afterAll } from "@jest/globals"
import { detectServiceFromUrl } from "@/lib/service"
import type { MediaDomain } from "@/interfaces/models/mediaDomain"
import { serviceCases } from "../lib/serviceCases"

const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

dbTests("detectServiceFromUrl and the set_web_link_sm trigger agree", () => {
  let db: typeof import("@/db/db")
  let domains: MediaDomain[]
  // what the trigger writes into linkchecks.link_sm, "web" for null
  const triggered = new Map<string, string>()
  // only links the link domain accepts can reach the trigger
  let links: string[]

  beforeAll(async () => {
    db = await import("@/db/db")
    domains = (
      await db.runQuery<{ sm_name: string; dom_part: string }>(
        `SELECT sm_name, dom_part FROM media_dom ORDER BY sm_name, dom_part`
      )
    ).map((row) => ({ smName: row.sm_name, domPart: row.dom_part }))

    const urls = serviceCases.map(([url]) => url)
    links = (
      await db.runQuery<{ url: string }>(
        `SELECT u AS url FROM unnest($1::text[]) AS u
          WHERE fp_admin.check_cast(u, 'link')`,
        [urls]
      )
    ).map((row) => row.url)

    // inserted and rolled back: the trigger runs, nothing stays
    const client = await db.pool.connect()
    try {
      await client.query("BEGIN")
      await client.query(
        `DELETE FROM linkchecks WHERE link = ANY($1::text[])`,
        [links]
      )
      const { rows } = await client.query<{ link: string; service: string }>(
        `INSERT INTO linkchecks (link) SELECT unnest($1::text[])
         RETURNING link, coalesce(link_sm, 'web') AS service`,
        [links]
      )
      for (const row of rows) {
        triggered.set(row.link, row.service)
      }
    } finally {
      await client.query("ROLLBACK")
      client.release()
    }
  })

  afterAll(async () => {
    await db?.pool?.end()
  })

  it("leaves out only the cases that are no link", () => {
    expect(
      serviceCases.map(([url]) => url).filter((url) => !links.includes(url))
    ).toEqual(["", "not a link"])
  })

  it("gives the same service for every link, with the full media_dom", () => {
    const differing = links.flatMap((link) => {
      const app = detectServiceFromUrl(link, domains)
      const trigger = triggered.get(link)
      return app === trigger ? [] : [`${link}: app ${app}, trigger ${trigger}`]
    })
    expect(differing).toEqual([])
  })

  it("gives the services written in serviceCases", () => {
    const stale = serviceCases.flatMap(([url, service]) =>
      triggered.has(url) && triggered.get(url) !== service
        ? [`${url}: expected ${service}, trigger ${triggered.get(url)}`]
        : []
    )
    expect(stale).toEqual([])
  })
})
