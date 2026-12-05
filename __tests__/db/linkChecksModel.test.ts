/**
 * @jest-environment node
 */
import { describe, it, expect, beforeAll, afterAll } from "@jest/globals"

const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

// the admin side of the link check: the queues, verdicts, suggestions and the
// redirect that rewrites the content. the test links sit in all five content
// sources, a member profile and the code, and are removed afterwards
dbTests("linkChecksModel", () => {
  let db: typeof import("@/db/db")
  let model: typeof import("@/db/models/linkChecksModel")
  const suffix = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  const link = `https://example.test/admin-${suffix}`
  const target = `https://example.test/moved-${suffix}`
  const memberLink = `https://example.test/member-only-${suffix}`
  const staticLink = `https://example.test/static-${suffix}`
  const name = `admin test ${suffix}`
  let adminId: string
  let adminName: string
  let podcast: {
    number: number
    is_special: boolean
    description: string
    tracklist: string[]
  }

  const sources: [table: string, field: string, value: string][] = [
    ["links", "link", link],
    ["press", "art_link", link],
    ["events", "info_link", link],
    ["projects", "link", link],
    ["podcast_embed", "desc_link", link],
    ["podcast_embed", "track_link", link],
    ["names", "web_link", memberLink],
    ["staticlinks", "link", staticLink],
  ]

  beforeAll(async () => {
    db = await import("@/db/db")
    model = await import("@/db/models/linkChecksModel")
    ;[{ member_id: adminId, name: adminName }] = await db.runQuery<{
      member_id: string
      name: string
    }>(
      `SELECT m.member_id::text, d.name FROM members m
         JOIN names d ON d.member_id = m.member_id
                     AND d.name_type = 'display_name'
        WHERE m.admin_status IS NOT NULL ORDER BY m.member_id LIMIT 1`
    )
    ;[podcast] = await db.runQuery<typeof podcast>(
      `SELECT number, is_special, description, tracklist
         FROM podcasts ORDER BY number, is_special LIMIT 1`
    )

    await db.runQuery(
      `INSERT INTO links (category, link_name, link)
       SELECT category, $2, $1 FROM categories ORDER BY category LIMIT 1`,
      [link, name]
    )
    await db.runQuery(
      `INSERT INTO press (date, journal, article, art_link)
       VALUES ('2026-01-01', 'Admin Test', $2, $1)`,
      [link, name]
    )
    await db.runQuery(
      `INSERT INTO events (date, event, location, info_link)
       VALUES ('2026-01-01', $2, 'Somewhere', $1)`,
      [link, name]
    )
    await db.runQuery(
      `INSERT INTO projects (year_from, project, img, link, description)
       VALUES (2026, $2, 'test.png', $1, 'test')`,
      [link, name]
    )
    // podcast_embed's trigger takes the link from the description and tracklist
    const anchor = `<a href="${link}">${name}</a>`
    await db.runQuery(
      `UPDATE podcasts
          SET description = description || ' ' || $3,
              tracklist = array_append(tracklist, $3)
        WHERE number = $1 AND is_special = $2`,
      [podcast.number, podcast.is_special, anchor]
    )
    await db.runQuery(
      `INSERT INTO staticlinks (link, file, cnt)
       VALUES ($1, 'src/app/test/page.tsx', 2)`,
      [staticLink]
    )
    // the runner's refresh, for these links only
    for (const [table, field, value] of sources) {
      await db.runQuery(
        `INSERT INTO sourcelinks (link, table_name, fld_name, cnt)
         VALUES ($1, $2, $3, $4)`,
        [value, table, field, table === "staticlinks" ? 2 : 1]
      )
    }
    // checked an hour ago: the link redirects, the other two are broken
    await db.runQuery(
      `INSERT INTO linkchecks (link, result, status, location, check_ts,
                               check_from, since)
       VALUES ($1, NULL, 301, $2, now() - interval '1 hour', 'server', current_date),
              ($3, 'broken', 404, NULL, now() - interval '1 hour', 'server', current_date),
              ($4, 'broken', 404, NULL, now() - interval '1 hour', 'server', current_date)`,
      [link, target, memberLink, staticLink]
    )
  })

  afterAll(async () => {
    const all = [link, target, memberLink, staticLink]
    await db.runQuery(
      `DELETE FROM linkcheck_changes WHERE link = ANY($1::text[])`,
      [all]
    )
    await db.runQuery(`DELETE FROM linkchecks WHERE link = ANY($1::text[])`, [
      all,
    ])
    await db.runQuery(`DELETE FROM sourcelinks WHERE link = ANY($1::text[])`, [
      all,
    ])
    await db.runQuery(`DELETE FROM staticlinks WHERE link = $1`, [staticLink])
    await db.runQuery(`DELETE FROM links WHERE link_name = $1`, [name])
    await db.runQuery(`DELETE FROM press WHERE article = $1`, [name])
    await db.runQuery(`DELETE FROM events WHERE event = $1`, [name])
    await db.runQuery(`DELETE FROM projects WHERE project = $1`, [name])
    await db.runQuery(
      `UPDATE podcasts SET description = $3, tracklist = $4
        WHERE number = $1 AND is_special = $2`,
      [
        podcast.number,
        podcast.is_special,
        podcast.description,
        podcast.tracklist,
      ]
    )
    await db?.pool?.end()
  })

  const row = async (value = link) =>
    (await model.linkCheckRows()).find((r) => r.link === value)

  describe("the content queue", () => {
    it("lists the link with every place that carries it", async () => {
      const found = await row()
      expect(found).toMatchObject({
        state: "redirected",
        location: target,
        in_source: true,
        redirect_applied: false,
        to_homepage: false,
        places: 6,
        sources: [
          "events.info_link",
          "links.link",
          "podcast_embed.desc_link",
          "podcast_embed.track_link",
          "press.art_link",
          "projects.link",
        ],
      })
      expect(found?.catalog).toHaveLength(1)
      expect(found?.press).toHaveLength(1)
      expect(found?.events).toEqual([
        expect.objectContaining({ event: name, field: "info" }),
      ])
      expect(found?.projects).toHaveLength(1)
      expect(found?.podcasts).toEqual([
        expect.objectContaining({
          number: podcast.number,
          field: "description",
        }),
        expect.objectContaining({
          number: podcast.number,
          field: "tracklist",
        }),
      ])
    })

    it("leaves out a link only member profiles carry", async () => {
      expect(await row(memberLink)).toBeUndefined()
    })
  })

  describe("verdicts", () => {
    const changes = () =>
      db.runQuery<{ verdict: string; admin: number }>(
        `SELECT verdict, admin FROM linkcheck_changes
          WHERE link = $1 AND verdict IS NOT NULL`,
        [link]
      )

    it("keeps an ok verdict listed until the next run, with its history", async () => {
      const before = await model.linkCheckSummary()
      expect(await model.setVerdict(link, "ok", adminId)).toBe(true)

      expect((await row())?.verdict).toBe("ok")
      expect(await changes()).toEqual([
        { verdict: "ok", admin: Number(adminId) },
      ])
      expect((await model.linkCheckSummary()).toCheck).toBe(before.toCheck - 1)
    })

    it("takes a verdict back, history included", async () => {
      expect(await model.setVerdict(link, null, adminId)).toBe(true)
      expect((await row())?.verdict).toBeNull()
      expect(await changes()).toEqual([])
    })

    it("drops a verdict once a later check changed the link", async () => {
      await model.setVerdict(link, "broken", adminId)
      expect((await row())?.verdict).toBe("broken")
      await db.runQuery(
        `INSERT INTO linkcheck_changes (link, ts, result, status, check_from)
         VALUES ($1, LOCALTIMESTAMP(0) + interval '1 minute', 'ok', 200, 'server')`,
        [link]
      )
      expect((await row())?.verdict).toBeNull()
      await db.runQuery(
        `DELETE FROM linkcheck_changes WHERE link = $1 AND check_from IS NOT NULL`,
        [link]
      )
      await model.setVerdict(link, null, adminId)
    })

    it("drops a verdict after max_catalog's interval", async () => {
      await model.setVerdict(link, "broken", adminId)
      await db.runQuery(
        `UPDATE linkchecks
            SET v_ts = v_ts - (SELECT "interval" FROM max_catalog
                                WHERE table_name = 'linkchecks'
                                  AND type = 'verdict') - interval '1 day'
          WHERE link = $1`,
        [link]
      )
      expect((await row())?.verdict).toBeNull()
      await model.setVerdict(link, null, adminId)
      await db.runQuery(`DELETE FROM linkcheck_changes WHERE link = $1`, [link])
    })

    it("drops an ok verdict from the list after the next run, checked or not", async () => {
      await model.setVerdict(link, "ok", adminId)
      // given before the last run: the link was checked an hour ago
      await db.runQuery(
        `UPDATE linkchecks SET v_ts = v_ts - interval '2 hours' WHERE link = $1`,
        [link]
      )
      expect(await row()).toBeUndefined()
      await model.setVerdict(link, null, adminId)
      await db.runQuery(`DELETE FROM linkcheck_changes WHERE link = $1`, [link])
    })
  })

  describe("replacements", () => {
    it("suggests a replacement, and withdraws it", async () => {
      expect(
        await model.suggestReplacement(link, `${target}-suggested`, adminId)
      ).toBe(true)
      expect(await row()).toMatchObject({
        replacement: `${target}-suggested`,
        r_admin_name: adminName,
      })
      expect((await row())?.r_date).not.toBeNull()

      await model.suggestReplacement(link, null, adminId)
      expect(await row()).toMatchObject({
        replacement: null,
        r_admin_name: null,
        r_date: null,
      })
    })

    it("never applies a redirect to a bare homepage", async () => {
      await db.runQuery(
        `UPDATE linkchecks SET location = 'https://example.test/' WHERE link = $1`,
        [link]
      )
      try {
        expect((await row())?.to_homepage).toBe(true)
        expect(await model.applyRedirect(link, adminId)).toBeNull()
        expect((await row())?.places).toBe(6)
      } finally {
        await db.runQuery(
          `UPDATE linkchecks SET location = $2 WHERE link = $1`,
          [link, target]
        )
      }
    })

    it("applies a redirect to every content source, not to member profiles", async () => {
      const applied = await model.applyRedirect(link, adminId)
      expect(applied).toEqual({
        press: 1,
        catalog: 1,
        podcastLinks: 0,
        embedded: 2,
        events: 1,
        projects: 1,
      })

      // podcast_embed's trigger writes it into the description and tracklist
      const embedded = await db.runQuery<{ field: string }>(
        `SELECT field FROM podcast_embed
          WHERE number = $1 AND is_special = $2 AND link = $3
          ORDER BY field`,
        [podcast.number, podcast.is_special, target]
      )
      expect(embedded).toEqual([
        { field: "desc_link" },
        { field: "track_link" },
      ])
      const [texts] = await db.runQuery<{
        description: string
        tracklist: string
      }>(
        `SELECT description, array_to_string(tracklist, ' ') AS tracklist
           FROM podcasts WHERE number = $1 AND is_special = $2`,
        [podcast.number, podcast.is_special]
      )
      for (const text of [texts.description, texts.tracklist]) {
        expect(text).toContain(`href="${target}"`)
        expect(text).not.toContain(`href="${link}"`)
      }

      const found = await row()
      expect(found).toMatchObject({
        replacement: target,
        redirect_applied: true,
        lookup_link: target,
        in_source: false,
      })
      expect(found?.catalog).toHaveLength(1)
    })
  })

  describe("the code queue", () => {
    it("lists a static link with the files that carry it", async () => {
      const found = (await model.staticLinkRows()).find(
        (r) => r.link === staticLink
      )
      expect(found).toMatchObject({
        state: "broken",
        places: ["src/app/test/page.tsx [2x]"],
        other_sources: [],
        db_places: 0,
        in_db: false,
      })
      expect(await model.staticLinksLoaded()).not.toBeNull()
      expect((await model.staticLinkSummary()).toCheck).toBeGreaterThan(0)
    })
  })
})
