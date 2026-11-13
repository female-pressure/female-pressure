/**
 * @jest-environment node
 */
import {
  describe,
  it,
  expect,
  beforeAll,
  afterAll,
  afterEach,
} from "@jest/globals"

const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

// the member side of the link check and the replacement in every place. each
// test has its own link on two members' profiles, one of them a legacy member
// without consent: links live in names, which the consent check doesn't guard
dbTests("member link check", () => {
  let db: typeof import("@/db/db")
  let model: typeof import("@/db/models/memberLinkCheckModel")
  let replacement: typeof import("@/db/models/linkReplacementModel")
  const suffix = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  const base = `https://example.test/mlc-${suffix}`
  const ours = `%example.test/mlc-${suffix}/%`
  let adminId: string
  let otherAdmin: string
  let regular: { member_id: number; name: string }
  let legacy: { member_id: number; name: string }
  let both: number[]

  // room for the test link and a target on the profile
  const pick = (consent: boolean) =>
    db.runQuery<{ member_id: number; name: string }>(
      `SELECT m.member_id, d.name FROM members m
         JOIN names d ON d.member_id = m.member_id
                     AND d.name_type = 'display_name'
        WHERE m.member_status = 'member' AND m.admin_status IS NULL
          AND m.admin_id IS NULL AND m.gdpr_consent = $1
          AND ($1 OR m.old_login IS NOT NULL)
          AND (SELECT count(*) FROM names n
                WHERE n.member_id = m.member_id AND n.name_type = 'link') + 2
              <= (SELECT maximum FROM max_catalog
                   WHERE table_name = 'names' AND type = 'link')
        ORDER BY m.member_id LIMIT 1`,
      [consent]
    )

  beforeAll(async () => {
    db = await import("@/db/db")
    model = await import("@/db/models/memberLinkCheckModel")
    replacement = await import("@/db/models/linkReplacementModel")
    ;[{ member_id: adminId }, { member_id: otherAdmin }] = await db.runQuery<{
      member_id: string
    }>(
      `SELECT member_id::text FROM members WHERE admin_status IS NOT NULL
        ORDER BY admin_status = 'superadmin' DESC, member_id LIMIT 2`
    )
    ;[regular] = await pick(true)
    ;[legacy] = await pick(false)
    both = [regular.member_id, legacy.member_id].sort((a, b) => a - b)
  })

  // off the profiles after each test, or they run into the links maximum
  afterEach(async () => {
    await db.runQuery(`DELETE FROM names WHERE web_link::text LIKE $1`, [ours])
  })

  afterAll(async () => {
    await db.runQuery(
      `UPDATE members SET admin_id = NULL WHERE member_id = ANY($1::int[])`,
      [both]
    )
    await db.runQuery(`DELETE FROM names WHERE web_link::text LIKE $1`, [ours])
    await db.runQuery(`DELETE FROM links WHERE link LIKE $1`, [ours])
    for (const table of ["linkcheck_changes", "linkchecks", "sourcelinks"]) {
      await db.runQuery(`DELETE FROM ${table} WHERE link::text LIKE $1`, [ours])
    }
    await db?.pool?.end()
  })

  // the link on the profiles (and in the links catalog), checked an hour ago
  const place = async (
    name: string,
    {
      members = both,
      content = false,
      location = null,
      result = null,
    }: {
      members?: number[]
      content?: boolean
      location?: string | null
      result?: "broken" | null
    }
  ) => {
    const link = `${base}/${name}`
    for (const memberId of members) {
      await db.runQuery(
        `INSERT INTO names (member_id, name_type, rank, web_link)
         SELECT $1, 'link', max(rank) + 1, $2 FROM names
          WHERE member_id = $1 AND name_type = 'link'`,
        [memberId, link]
      )
    }
    if (members.length > 0) {
      await db.runQuery(
        `INSERT INTO sourcelinks (link, table_name, fld_name, cnt)
         VALUES ($1, 'names', 'web_link', $2)`,
        [link, members.length]
      )
    }
    if (content) {
      await db.runQuery(
        `INSERT INTO links (category, link_name, link)
         SELECT category, $2, $1 FROM categories ORDER BY category LIMIT 1`,
        [link, `mlc ${suffix} ${name}`]
      )
      await db.runQuery(
        `INSERT INTO sourcelinks (link, table_name, fld_name, cnt)
         VALUES ($1, 'links', 'link', 1)`,
        [link]
      )
    }
    await db.runQuery(
      `INSERT INTO linkchecks (link, result, status, location, check_ts,
                               check_from, since)
       VALUES ($1, $2, $3, $4, now() - interval '1 hour', 'server', current_date)`,
      [link, result, location ? 301 : 404, location]
    )
    return link
  }

  const onProfiles = async (value: string) =>
    (
      await db.runQuery<{ member_id: number }>(
        `SELECT member_id FROM names
          WHERE web_link = $1 AND member_id = ANY($2::int[])
          ORDER BY member_id`,
        [value, both]
      )
    ).map((row) => row.member_id)

  const inCatalog = async (value: string) =>
    (
      await db.runQuery<{ link: string }>(
        `SELECT link FROM links WHERE link_name = $1`,
        [`mlc ${suffix} ${value}`]
      )
    )[0]?.link

  const checked = async (link: string) =>
    (
      await db.runQuery<{ replacement: string | null; r_admin: number | null }>(
        `SELECT replacement::text, r_admin FROM linkchecks WHERE link = $1`,
        [link]
      )
    )[0]

  const lock = (memberId: number, admin: string) =>
    db.runQuery(`UPDATE members SET admin_id = $2 WHERE member_id = $1`, [
      memberId,
      admin,
    ])

  const unlock = (memberId: number) =>
    db.runQuery(`UPDATE members SET admin_id = NULL WHERE member_id = $1`, [
      memberId,
    ])

  const row = async (link: string) =>
    (await model.memberLinkCheckRows()).find((r) => r.link === link)

  describe("the queues", () => {
    it("lists a link with every member who carries it", async () => {
      const link = await place("listed", { result: "broken" })
      const found = await row(link)
      expect(found).toMatchObject({
        state: "broken",
        in_source: true,
        sources: ["names.web_link"],
        places: 2,
      })
      expect(
        found?.members.map((m) => m.member_id).sort((a, b) => a - b)
      ).toEqual(both)
    })

    it("leaves out a link only an approved member carries", async () => {
      const [approved] = await db.runQuery<{ member_id: number }>(
        `SELECT member_id FROM members WHERE member_status = 'approved' LIMIT 1`
      )
      expect(approved).toBeDefined()
      const link = `${base}/approved`
      await db.runQuery(
        `INSERT INTO names (member_id, name_type, rank, web_link)
         SELECT $1, 'link', COALESCE(max(rank), 0) + 1, $2 FROM names
          WHERE member_id = $1 AND name_type = 'link'`,
        [approved.member_id, link]
      )
      await db.runQuery(
        `INSERT INTO sourcelinks (link, table_name, fld_name, cnt)
         VALUES ($1, 'names', 'web_link', 1)`,
        [link]
      )
      await db.runQuery(
        `INSERT INTO linkchecks (link, result, status, check_ts, check_from, since)
         VALUES ($1, 'broken', 404, now() - interval '1 hour', 'server', current_date)`,
        [link]
      )
      expect(await row(link)).toBeUndefined()
    })

    it("lists a member whose links are all broken as unreachable", async () => {
      const link = await place("unreachable", {
        members: [regular.member_id],
        result: "broken",
      })
      // her own links broken too, put back afterwards: the runner's refresh
      // listed them unchecked, which counts as working
      const own = await db.runQuery<{
        link: string
        result: string | null
        status: number | null
        check_ts: string | null
        check_from: string | null
        since: string | null
      }>(
        `SELECT l.link::text, l.result, l.status, l.check_ts::text,
                l.check_from, l.since::text
           FROM linkchecks l
           JOIN names n ON n.web_link = l.link
          WHERE n.member_id = $1 AND n.name_type = 'link' AND l.link <> $2`,
        [regular.member_id, link]
      )
      await db.runQuery(
        `UPDATE linkchecks
            SET result = 'broken', status = 404,
                check_ts = now() - interval '1 hour', check_from = 'server',
                since = current_date
          WHERE link = ANY($1::text[])`,
        [own.map((r) => r.link)]
      )
      try {
        const repair = (await model.memberLinkRepairRows()).find(
          (r) => r.member_id === regular.member_id
        )
        const links = repair?.links.filter((l) => l.name_type === "link")
        expect(links?.map((l) => l.web_link)).toContain(link)
        expect(links?.filter((l) => l.working)).toEqual([])
        expect((await row(link))?.no_working_link).toBe(true)
      } finally {
        for (const r of own) {
          await db.runQuery(
            `UPDATE linkchecks
                SET result = $2, status = $3, check_ts = $4::timestamp,
                    check_from = $5, since = $6::date
              WHERE link = $1`,
            [r.link, r.result, r.status, r.check_ts, r.check_from, r.since]
          )
        }
      }
    })
  })

  describe("apply redirect below superadmin", () => {
    it("writes a cosmetic redirect to every profile, not to the content", async () => {
      const target = `https://www.example.test/mlc-${suffix}/cosmetic/`
      const link = await place("cosmetic", { content: true, location: target })

      expect(await model.applyMemberRedirect(link, adminId, false)).toEqual({
        ok: true,
        profiles: 2,
      })
      expect(await onProfiles(target)).toEqual(both)
      expect(await onProfiles(link)).toEqual([])
      expect(await inCatalog("cosmetic")).toBe(link)
      expect(await checked(link)).toEqual({
        replacement: target,
        r_admin: Number(adminId),
      })

      const [{ consent }] = await db.runQuery<{ consent: boolean }>(
        `SELECT gdpr_consent AS consent FROM members WHERE member_id = $1`,
        [legacy.member_id]
      )
      expect(consent).toBe(false)

      const found = await row(link)
      expect(found).toMatchObject({ in_source: false, redirect_applied: true })
      expect(found?.members).toHaveLength(2)
    })

    it("applies an https to http change below superadmin", async () => {
      const target = `${base.replace("https:", "http:")}/tls`
      const link = await place("tls", { location: target })
      expect(await model.applyMemberRedirect(link, adminId, false)).toEqual({
        ok: true,
        profiles: 2,
      })
      expect(await onProfiles(target)).toEqual(both)
    })

    it("leaves any other redirect to a superadmin", async () => {
      const link = await place("moved", { location: `${base}/elsewhere` })
      expect(await model.applyMemberRedirect(link, adminId, false)).toEqual({
        ok: false,
        reason: "not-cosmetic",
      })
      expect(await onProfiles(link)).toEqual(both)
    })

    it("never applies a redirect to a bare homepage", async () => {
      const link = await place("homepage", {
        location: "https://example.test/",
      })
      expect(await model.applyMemberRedirect(link, adminId, true)).toEqual({
        ok: false,
        reason: "not-applicable",
      })
      expect(await onProfiles(link)).toEqual(both)
    })

    it("answers gone once no profile carries the link", async () => {
      const link = await place("gone", {
        members: [],
        location: `${base}/gone/`,
      })
      expect(await model.applyMemberRedirect(link, adminId, false)).toEqual({
        ok: false,
        reason: "gone",
      })
      expect((await checked(link)).replacement).toBeNull()
    })
  })

  describe("all or nothing", () => {
    it("refuses while another admin has a profile open, and changes none", async () => {
      const link = await place("locked", { location: `${base}/locked/` })
      await lock(regular.member_id, otherAdmin)
      try {
        expect(await model.applyMemberRedirect(link, adminId, false)).toEqual({
          ok: false,
          reason: "locked",
          names: [regular.name],
        })
        expect(await onProfiles(link)).toEqual(both)
      } finally {
        await unlock(regular.member_id)
      }
    })

    it("goes through the admin's own lock", async () => {
      const link = await place("own-lock", { location: `${base}/own-lock/` })
      await lock(regular.member_id, adminId)
      try {
        expect(await model.applyMemberRedirect(link, adminId, false)).toEqual({
          ok: true,
          profiles: 2,
        })
      } finally {
        await unlock(regular.member_id)
      }
    })

    it("refuses when a profile already has the new link, and changes none", async () => {
      const target = `${base}/duplicate/`
      const link = await place("duplicate", { location: target })
      await db.runQuery(
        `INSERT INTO names (member_id, name_type, rank, web_link)
         SELECT $1, 'link', max(rank) + 1, $2 FROM names
          WHERE member_id = $1 AND name_type = 'link'`,
        [legacy.member_id, target]
      )
      expect(await model.applyMemberRedirect(link, adminId, false)).toEqual({
        ok: false,
        reason: "duplicate",
        names: [legacy.name],
      })
      expect(await onProfiles(link)).toEqual(both)
    })
  })

  describe("replace everywhere", () => {
    it("replaces a link on every profile and in the content", async () => {
      const link = await place("replace", { content: true, result: "broken" })
      const target = `${base}/replace-found`
      expect(
        await replacement.replaceEverywhere(link, target, adminId)
      ).toEqual({
        ok: true,
        applied: {
          press: 0,
          catalog: 1,
          podcastLinks: 0,
          embedded: 0,
          events: 0,
          projects: 0,
          profiles: 2,
        },
      })
      expect(await onProfiles(target)).toEqual(both)
      expect(await inCatalog("replace")).toBe(target)
      expect((await checked(link)).replacement).toBe(target)
    })

    it("refuses the same link and one never checked", async () => {
      const link = await place("same", { result: "broken" })
      expect(await replacement.replaceEverywhere(link, link, adminId)).toEqual({
        ok: false,
        reason: "same",
      })
      expect(
        await replacement.replaceEverywhere(
          `${base}/never-checked`,
          `${base}/found`,
          adminId
        )
      ).toEqual({ ok: false, reason: "unknown" })
    })

    it("leaves the content alone when a profile is locked", async () => {
      const link = await place("replace-locked", {
        content: true,
        result: "broken",
      })
      await lock(regular.member_id, otherAdmin)
      try {
        expect(
          await replacement.replaceEverywhere(link, `${base}/found`, adminId)
        ).toMatchObject({ ok: false, reason: "locked" })
        expect(await onProfiles(link)).toEqual(both)
        expect(await inCatalog("replace-locked")).toBe(link)
        expect((await checked(link)).replacement).toBeNull()
      } finally {
        await unlock(regular.member_id)
      }
    })

    it("applies any redirect everywhere for a superadmin", async () => {
      const target = `${base}/everywhere-moved`
      const link = await place("everywhere", {
        content: true,
        location: target,
      })
      expect(
        await replacement.applyRedirectEverywhere(link, adminId)
      ).toMatchObject({ ok: true, applied: { catalog: 1, profiles: 2 } })
      expect(await onProfiles(target)).toEqual(both)
      expect(await inCatalog("everywhere")).toBe(target)
    })
  })
})
