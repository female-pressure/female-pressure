/**
 * @jest-environment node
 */
import { describe, it, expect, beforeAll, afterAll } from "@jest/globals"
import { execFileSync } from "node:child_process"

const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

// the link check runner's db.ts, run as on the server: node strips its types
// (the root tsconfig leaves deployment out). sets and maps come back as
// arrays and objects
function runner<T = unknown>(fn: string, ...args: unknown[]): T {
  const code = `import("./deployment/scripts/linkcheck/db.ts").then((db) => {
    const value = db[${JSON.stringify(fn)}](...${JSON.stringify(args)})
    process.stdout.write(JSON.stringify(value ?? null, (_, v) =>
      v instanceof Set ? [...v] : v instanceof Map ? Object.fromEntries(v) : v))
  })`
  return JSON.parse(
    execFileSync("node", ["-e", code], {
      encoding: "utf8",
      env: { ...process.env, PGDATABASE: "fp_test" },
      stdio: ["ignore", "pipe", "pipe"],
    })
  ) as T
}

interface LinkRow {
  link: string
  host: string
  hostVerdict: string
  hostTarget: string
  resultFrom: string
}

dbTests("link check: the database side", () => {
  let db: typeof import("@/db/db")
  const suffix = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`

  beforeAll(async () => {
    db = await import("@/db/db")
    runner("refreshSources")
  })

  afterAll(async () => {
    await db?.pool?.end()
  })

  const count = async (query: string, values: (string | number)[] = []) =>
    Number(
      (await db.runQuery<{ n: string }>(query, values))[0]?.n ?? Number.NaN
    )

  describe("refreshSources", () => {
    it("takes every source in, and every distinct link into linkchecks", async () => {
      const sources = await db.runQuery<{ source: string }>(
        `SELECT DISTINCT table_name || '.' || fld_name AS source
           FROM sourcelinks ORDER BY 1`
      )
      expect(sources.map((s) => s.source)).toEqual(
        expect.arrayContaining([
          "links.link",
          "names.web_link",
          "podcasts.podcast_link",
          "projects.link",
          "staticlinks.link",
        ])
      )
      expect(
        await count(
          `SELECT count(*) AS n FROM sourcelinks s
            WHERE NOT EXISTS (SELECT FROM linkchecks l WHERE l.link = s.link)`
        )
      ).toBe(0)
      expect(
        await count(
          `SELECT count(*) AS n FROM linkchecks l
            WHERE NOT EXISTS (SELECT FROM sourcelinks s WHERE s.link = l.link)`
        )
      ).toBe(0)
    })

    it("leaves out what excl_regex excludes: the internal project paths", async () => {
      expect(
        await count(
          `SELECT count(*) AS n FROM projects WHERE link ~ '^/project'`
        )
      ).toBeGreaterThan(0)
      expect(
        await count(`SELECT count(*) AS n FROM sourcelinks WHERE link ~ '^/'`)
      ).toBe(0)
    })

    it("keeps one linkchecks row for a link in two sources", async () => {
      const [{ link }] = await db.runQuery<{ link: string }>(
        `SELECT podcast_link AS link FROM podcasts
          WHERE podcast_link IS NOT NULL ORDER BY number LIMIT 1`
      )
      const [{ category }] = await db.runQuery<{ category: string }>(
        `SELECT category FROM links LIMIT 1`
      )
      const name = `linkcheck test ${suffix}`
      await db.runQuery(
        `INSERT INTO links (category, link_name, link) VALUES ($1, $2, $3)`,
        [category, name, link]
      )
      try {
        runner("refreshSources")
        const sources = await db.runQuery<{ source: string }>(
          `SELECT table_name || '.' || fld_name AS source FROM sourcelinks
            WHERE link = $1 ORDER BY 1`,
          [link]
        )
        expect(sources.map((s) => s.source)).toEqual([
          "links.link",
          "podcasts.podcast_link",
        ])
        expect(
          await count(`SELECT count(*) AS n FROM linkchecks WHERE link = $1`, [
            link,
          ])
        ).toBe(1)
      } finally {
        await db.runQuery(`DELETE FROM links WHERE link_name = $1`, [name])
        runner("refreshSources")
      }
    })

    it("adds a new link to linkchecks and removes it once its source is gone", async () => {
      const link = `https://example.test/linkcheck-${suffix}`
      const [{ category }] = await db.runQuery<{ category: string }>(
        `SELECT category FROM links LIMIT 1`
      )
      const name = `linkcheck test ${suffix}`
      const inLinkchecks = () =>
        count(`SELECT count(*) AS n FROM linkchecks WHERE link = $1`, [link])

      await db.runQuery(
        `INSERT INTO links (category, link_name, link) VALUES ($1, $2, $3)`,
        [category, name, link]
      )
      try {
        runner("refreshSources")
        expect(await inLinkchecks()).toBe(1)
      } finally {
        await db.runQuery(`DELETE FROM links WHERE link_name = $1`, [name])
      }
      runner("refreshSources")
      expect(await inLinkchecks()).toBe(0)
    })

    it("deletes a host without links", async () => {
      const host = `gone-${suffix}.example.test`
      await db.runQuery(
        `INSERT INTO linkcheck_hosts (host, verdict, checked_from, checked_on)
         VALUES ($1, 'strict', 'local', current_date)`,
        [host]
      )
      try {
        runner("refreshSources")
        expect(
          await count(
            `SELECT count(*) AS n FROM linkcheck_hosts WHERE host = $1`,
            [host]
          )
        ).toBe(0)
      } finally {
        await db.runQuery(`DELETE FROM linkcheck_hosts WHERE host = $1`, [host])
      }
    })

    it("refreshes nothing when a source loses more than half its links", async () => {
      const saved = await db.runQuery<{
        number: number
        is_special: boolean
        link: string
      }>(
        `SELECT number, is_special, podcast_link AS link FROM podcasts
          WHERE podcast_link IS NOT NULL`
      )
      expect(saved.length).toBeGreaterThan(1)
      const podcastSourcelinks = () =>
        count(
          `SELECT count(*) AS n FROM sourcelinks WHERE table_name = 'podcasts'`
        )
      const before = await podcastSourcelinks()

      await db.runQuery(`UPDATE podcasts SET podcast_link = NULL`)
      try {
        expect(() => runner("refreshSources")).toThrow(/sources dropped/)
        expect(await podcastSourcelinks()).toBe(before)
      } finally {
        for (const row of saved) {
          await db.runQuery(
            `UPDATE podcasts SET podcast_link = $1
              WHERE number = $2 AND is_special = $3`,
            [row.link, row.number, row.is_special]
          )
        }
        runner("refreshSources")
      }
    })
  })

  describe("readLinks", () => {
    const testLinks = [
      `https://Soft404.Example.Test:443/read-${suffix}`,
      `https://redirect.example.test/read-${suffix}`,
      `https://unknown-host.test/read-${suffix}`,
      `https://example.test/fresh-${suffix}`,
      `https://example.test/stale-${suffix}`,
    ]

    beforeAll(async () => {
      await db.runQuery(
        `INSERT INTO linkchecks (link) SELECT unnest($1::text[])`,
        [testLinks.slice(0, 3)]
      )
      await db.runQuery(
        `INSERT INTO linkchecks (link, result, check_ts, check_from, since)
         VALUES ($1, 'ok', now() - interval '1 day', 'server', current_date),
                ($2, 'ok', now() - interval '60 days', 'server', current_date)`,
        [testLinks[3], testLinks[4]]
      )
    })

    afterAll(async () => {
      await db.runQuery(`DELETE FROM linkchecks WHERE link = ANY($1::text[])`, [
        testLinks,
      ])
    })

    const read = () => {
      const rows = runner<LinkRow[]>("readLinks")
      return (link: string) => rows.find((row) => row.link === link)
    }

    it("joins the host's verdict, normalising case and default port", () => {
      const row = read()
      expect(row(testLinks[0])).toMatchObject({
        host: "soft404.example.test",
        hostVerdict: "soft404",
      })
      expect(row(testLinks[1])).toMatchObject({
        hostVerdict: "redirect",
        hostTarget: "https://redirect.example.test/",
      })
      expect(row(testLinks[2])).toMatchObject({
        hostVerdict: "no host verdict",
      })
    })

    it("counts a result as fresh only within max_catalog's interval", () => {
      const row = read()
      expect(row(testLinks[3])?.resultFrom).toBe("server")
      expect(row(testLinks[4])?.resultFrom).toBe("")
    })
  })

  describe("writeResults", () => {
    const link = `https://example.test/results-${suffix}`
    // any existing rule: linkchecks.rule references linkcheck_rules
    let rule = ""
    const outcome = (fields: Record<string, unknown>) => ({
      link,
      result: "ok",
      rule,
      evidence: "200",
      status: 200,
      error: null,
      redir: null,
      location: null,
      keep: false,
      ...fields,
    })
    const state = async () =>
      (
        await db.runQuery<{ since: string; location: string | null }>(
          `SELECT since::text, location FROM linkchecks WHERE link = $1`,
          [link]
        )
      )[0]
    const changes = () =>
      count(`SELECT count(*) AS n FROM linkcheck_changes WHERE link = $1`, [
        link,
      ])

    beforeAll(async () => {
      ;[{ rule }] = await db.runQuery<{ rule: string }>(
        `SELECT rule FROM linkcheck_rules ORDER BY rule LIMIT 1`
      )
      await db.runQuery(`INSERT INTO linkchecks (link) VALUES ($1)`, [link])
    })

    afterAll(async () => {
      await db.runQuery(`DELETE FROM linkcheck_changes WHERE link = $1`, [link])
      await db.runQuery(`DELETE FROM linkchecks WHERE link = $1`, [link])
    })

    it("records the first result as a change", async () => {
      runner(
        "writeResults",
        [outcome({ checkTs: "2026-10-01 10:00" })],
        "local"
      )
      expect(await changes()).toBe(1)
      expect((await state()).since).toBe("2026-10-01")
    })

    it("records no change for the same result, and keeps since", async () => {
      runner(
        "writeResults",
        [outcome({ checkTs: "2026-10-02 10:00" })],
        "local"
      )
      expect(await changes()).toBe(1)
      expect((await state()).since).toBe("2026-10-01")
    })

    it("treats a status change to or from a refusal as no change", async () => {
      runner(
        "writeResults",
        [
          outcome({
            status: 403,
            evidence: "403",
            checkTs: "2026-10-03 10:00",
          }),
        ],
        "local"
      )
      runner(
        "writeResults",
        [outcome({ checkTs: "2026-10-04 10:00" })],
        "local"
      )
      expect(await changes()).toBe(1)
    })

    it("records a changed result and moves since", async () => {
      runner(
        "writeResults",
        [
          outcome({
            result: "broken",
            status: 404,
            evidence: "404",
            checkTs: "2026-10-05 10:00",
          }),
        ],
        "local"
      )
      expect(await changes()).toBe(2)
      expect((await state()).since).toBe("2026-10-05")
    })

    it("keeps a valid location and drops an invalid one", async () => {
      runner(
        "writeResults",
        [
          outcome({
            result: "broken",
            status: 301,
            location: "https://example.test/moved",
            checkTs: "2026-10-06 10:00",
          }),
        ],
        "local"
      )
      expect((await state()).location).toBe("https://example.test/moved")
      runner(
        "writeResults",
        [
          outcome({
            result: "broken",
            status: 301,
            location: "not a link",
            checkTs: "2026-10-07 10:00",
          }),
        ],
        "local"
      )
      expect((await state()).location).toBeNull()
    })

    it("deletes changes older than max_catalog's retention", async () => {
      const added = await db.runQuery(
        `INSERT INTO max_catalog (table_name, type, interval)
         VALUES ('linkcheck_changes', 'retention', '1 year')
         ON CONFLICT DO NOTHING RETURNING 1`
      )
      try {
        await db.runQuery(
          `INSERT INTO linkcheck_changes (link, ts, result, status, rule, check_from)
           SELECT $1, now() - m.interval - interval '1 day', 'ok', 200, $2, 'local'
             FROM max_catalog m
            WHERE m.table_name = 'linkcheck_changes' AND m.type = 'retention'`,
          [link, rule]
        )
        const before = await changes()
        runner(
          "writeResults",
          [
            outcome({
              result: "broken",
              status: 301,
              location: null,
              checkTs: "2026-10-08 10:00",
            }),
          ],
          "local"
        )
        expect(await changes()).toBe(before - 1)
      } finally {
        if (added.length) {
          await db.runQuery(
            `DELETE FROM max_catalog
              WHERE table_name = 'linkcheck_changes' AND type = 'retention'`
          )
        }
      }
    })
  })

  describe("writeHosts", () => {
    const host = `hosts-${suffix}.example.test`
    const probe = (fields: Record<string, unknown>) => ({
      host,
      link: `https://${host}/`,
      invented: `https://${host}/no-such-page`,
      live: { status: 200, location: null },
      twin: { status: 404, location: null },
      finalLive: 200,
      finalTwin: 404,
      root: null,
      finalRoot: 200,
      rootUrl: `https://${host}/`,
      verdict: "strict",
      ...fields,
    })
    const verdict = async () =>
      (
        await db.runQuery<{ verdict: string }>(
          `SELECT verdict FROM linkcheck_hosts WHERE host = $1`,
          [host]
        )
      )[0]?.verdict ?? null

    afterAll(async () => {
      await db.runQuery(`DELETE FROM linkcheck_hosts WHERE host = $1`, [host])
    })

    it("keeps a soft404 unless told to overwrite", async () => {
      runner(
        "writeHosts",
        [probe({ verdict: "soft404", twin: { status: 200, location: null } })],
        "local",
        false
      )
      expect(await verdict()).toBe("soft404")

      const lines = runner<string[]>("writeHosts", [probe({})], "local", false)
      expect(lines).toContain("soft404 kept\t1")
      expect(await verdict()).toBe("soft404")

      runner("writeHosts", [probe({})], "local", true)
      expect(await verdict()).toBe("strict")
    })

    it("deletes a host without a verdict on overwrite", async () => {
      runner("writeHosts", [probe({ verdict: null })], "local", true)
      expect(await verdict()).toBeNull()
    })

    it("counts a redirect to an invalid target as no verdict", async () => {
      const lines = runner<string[]>(
        "writeHosts",
        [
          probe({
            verdict: "redirect",
            twin: { status: 301, location: "not a link" },
          }),
        ],
        "local",
        true
      )
      expect(lines).toContain("no verdict\t1")
      expect(await verdict()).toBeNull()
    })
  })

  describe("rules", () => {
    const rule = `linkcheck-test-${suffix.replace(/[^a-z0-9]/g, "")}`
    let existing: { rule: string; active: boolean }[]

    beforeAll(async () => {
      existing = await db.runQuery<{ rule: string; active: boolean }>(
        `SELECT rule, active FROM linkcheck_rules ORDER BY rule`
      )
    })

    afterAll(async () => {
      await db.runQuery(`DELETE FROM linkcheck_rules WHERE rule = $1`, [rule])
      await db.runQuery(
        `INSERT INTO linkcheck_rules (rule, active) VALUES ($1, $2)
         ON CONFLICT (rule) DO UPDATE SET active = EXCLUDED.active`,
        [existing[0].rule, existing[0].active]
      )
      await db.runQuery(
        `UPDATE linkcheck_rules SET active = $1 WHERE rule = $2`,
        [existing[1].active, existing[1].rule]
      )
    })

    it("registers a new rule, reports switched-off ones and deletes those without a file", async () => {
      await db.runQuery(
        `UPDATE linkcheck_rules SET active = false WHERE rule = $1`,
        [existing[1].rule]
      )
      const { inactive, deleted } = runner<{
        inactive: string[]
        deleted: string[]
      }>("register", [...existing.slice(1).map((r) => r.rule), rule])

      const rows = (name: string) =>
        count(`SELECT count(*) AS n FROM linkcheck_rules WHERE rule = $1`, [
          name,
        ])
      expect(await rows(rule)).toBe(1)
      expect(inactive).toContain(existing[1].rule)
      expect(deleted).toEqual([existing[0].rule])
      expect(await rows(existing[0].rule)).toBe(0)
    })

    it("sets checked_on for the rules that passed", async () => {
      runner("passed", [rule])
      expect(
        await count(
          `SELECT count(*) AS n FROM linkcheck_rules
            WHERE rule = $1 AND checked_on = current_date`,
          [rule]
        )
      ).toBe(1)
    })
  })
})
