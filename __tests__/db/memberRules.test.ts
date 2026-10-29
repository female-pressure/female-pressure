/**
 * @jest-environment node
 */
import { describe, it, expect, beforeAll, afterAll } from "@jest/globals"
import type { PoolClient } from "pg"

const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

// the rules the max_watch and update_members triggers enforce. every test
// works inside a transaction that is rolled back
dbTests("database rules on members and their names", () => {
  let db: typeof import("@/db/db")
  // a member with links, locations and work fields, and gdpr consent
  let memberId: number

  beforeAll(async () => {
    db = await import("@/db/db")
    ;[{ member_id: memberId }] = await db.runQuery<{ member_id: number }>(
      `SELECT m.member_id FROM members m
        WHERE m.member_status = 'member' AND m.gdpr_consent
          AND EXISTS (SELECT FROM names n
                       WHERE n.member_id = m.member_id AND n.name_type = 'link')
          AND EXISTS (SELECT FROM geo_conn g WHERE g.member_id = m.member_id)
          AND EXISTS (SELECT FROM fieldsgenres_conn c
                        JOIN fieldsgenres_v f USING (name)
                       WHERE c.member_id = m.member_id
                         AND f.path[1] = 'work field')
        ORDER BY m.member_id LIMIT 1`
    )
  })

  afterAll(async () => {
    await db?.pool?.end()
  })

  async function rolledBack(work: (client: PoolClient) => Promise<void>) {
    const client = await db.pool.connect()
    try {
      await client.query("BEGIN")
      await work(client)
    } finally {
      await client.query("ROLLBACK")
      client.release()
    }
  }

  // the statement must fail with a message matching the pattern; the
  // transaction goes on after it
  async function refused(
    client: PoolClient,
    sql: string,
    values: unknown[],
    pattern: RegExp
  ) {
    await client.query("SAVEPOINT attempt")
    try {
      await client.query(sql, values)
    } catch (error) {
      await client.query("ROLLBACK TO SAVEPOINT attempt")
      expect((error as Error).message).toMatch(pattern)
      return
    }
    throw new Error(`not refused: ${sql}`)
  }

  const one = async <T>(client: PoolClient, sql: string, values: unknown[]) =>
    (await client.query<T & Record<string, unknown>>(sql, values)).rows[0]

  describe("caps (max_watch)", () => {
    const addLinks = (client: PoolClient, id: number, count: number) =>
      client.query(
        `INSERT INTO names (member_id, name_type, rank, web_link)
         SELECT $1, 'link', (SELECT max(rank) FROM names
                              WHERE member_id = $1 AND name_type = 'link') + g,
                'https://example.test/cap-' || $1 || '-' || g
           FROM generate_series(1, $2::int) g`,
        [id, count]
      )
    const linkCount = async (client: PoolClient) =>
      Number(
        (
          await one<{ n: string }>(
            client,
            `SELECT count(*) AS n FROM names
              WHERE member_id = $1 AND name_type = 'link'`,
            [memberId]
          )
        ).n
      )

    it("refuses a link beyond the cap", async () => {
      await rolledBack(async (client) => {
        const { maximum } = await one<{ maximum: number }>(
          client,
          `SELECT maximum FROM max_catalog
            WHERE table_name = 'names' AND type = 'link'`,
          []
        )
        await addLinks(client, memberId, maximum - (await linkCount(client)))
        expect(await linkCount(client)).toBe(maximum)
        await refused(
          client,
          `INSERT INTO names (member_id, name_type, rank, web_link)
           VALUES ($1, 'link', 999, 'https://example.test/one-too-many')`,
          [memberId],
          new RegExp(`maximum of ${maximum} for link exceeded`)
        )
      })
    })

    it("takes the cap from max_catalog", async () => {
      await rolledBack(async (client) => {
        const current = await linkCount(client)
        await client.query(
          `UPDATE max_catalog SET maximum = $1
            WHERE table_name = 'names' AND type = 'link'`,
          [current]
        )
        await refused(
          client,
          `INSERT INTO names (member_id, name_type, rank, web_link)
           VALUES ($1, 'link', 999, 'https://example.test/over-the-new-cap')`,
          [memberId],
          new RegExp(`maximum of ${current} for link exceeded`)
        )
      })
    })

    it("refuses a location beyond the cap", async () => {
      await rolledBack(async (client) => {
        const { maximum } = await one<{ maximum: number }>(
          client,
          `SELECT maximum FROM max_catalog
            WHERE table_name = 'geo_conn' AND type = 'all'`,
          []
        )
        const free = (
          await client.query<{ geo_id: number }>(
            `SELECT geo_id FROM geo.geo
              WHERE geo_id NOT IN (SELECT geo_id FROM geo_conn
                                    WHERE member_id = $1)
              ORDER BY geo_id LIMIT $2`,
            [memberId, maximum + 1]
          )
        ).rows.map((row) => row.geo_id)
        const { n } = await one<{ n: string }>(
          client,
          `SELECT count(*) AS n FROM geo_conn WHERE member_id = $1`,
          [memberId]
        )
        for (const [i, geoId] of free.slice(0, maximum - Number(n)).entries()) {
          await client.query(
            `INSERT INTO geo_conn (member_id, geo_id, rank) VALUES ($1, $2, $3)`,
            [memberId, geoId, 100 + i]
          )
        }
        await refused(
          client,
          `INSERT INTO geo_conn (member_id, geo_id, rank) VALUES ($1, $2, 999)`,
          [memberId, free[free.length - 1]],
          new RegExp(`maximum of ${maximum} places exceeded`)
        )
      })
    })

    it("refuses a work field beyond the cap", async () => {
      await rolledBack(async (client) => {
        const { maximum } = await one<{ maximum: number }>(
          client,
          `SELECT maximum FROM max_catalog
            WHERE table_name = 'fieldsgenres_conn' AND type = 'work field'`,
          []
        )
        const free = (
          await client.query<{ name: string }>(
            `SELECT name FROM fieldsgenres_v
              WHERE path[1] = 'work field' AND cardinality(path) > 1
                AND name NOT IN (SELECT name FROM fieldsgenres_conn
                                  WHERE member_id = $1)
              ORDER BY name LIMIT $2`,
            [memberId, maximum + 1]
          )
        ).rows.map((row) => row.name)
        const { n } = await one<{ n: string }>(
          client,
          `SELECT count(*) AS n FROM fieldsgenres_conn c
             JOIN fieldsgenres_v f USING (name)
            WHERE c.member_id = $1 AND f.path[1] = 'work field'`,
          [memberId]
        )
        for (const [i, name] of free.slice(0, maximum - Number(n)).entries()) {
          await client.query(
            `INSERT INTO fieldsgenres_conn (member_id, name, rank)
             VALUES ($1, $2, $3)`,
            [memberId, name, 100 + i]
          )
        }
        await refused(
          client,
          `INSERT INTO fieldsgenres_conn (member_id, name, rank)
           VALUES ($1, $2, 999)`,
          [memberId, free[free.length - 1]],
          new RegExp(`maximum of ${maximum} for work field exceeded`)
        )
      })
    })
  })

  describe("the last one stays (max_watch)", () => {
    it("keeps a member's last link", async () => {
      await rolledBack(async (client) => {
        await client.query(
          `DELETE FROM names
            WHERE member_id = $1 AND name_type = 'link'
              AND rank > (SELECT min(rank) FROM names
                           WHERE member_id = $1 AND name_type = 'link')`,
          [memberId]
        )
        await refused(
          client,
          `DELETE FROM names WHERE member_id = $1 AND name_type = 'link'`,
          [memberId],
          /the last link cannot be deleted/
        )
      })
    })

    it("lets an admin_only member delete her last link", async () => {
      await rolledBack(async (client) => {
        const { member_id: adminOnly } = await one<{ member_id: number }>(
          client,
          `SELECT member_id FROM members WHERE member_status = 'admin_only'
            ORDER BY member_id LIMIT 1`,
          []
        )
        await client.query(
          `INSERT INTO names (member_id, name_type, rank, web_link)
           VALUES ($1, 'link', 99, 'https://example.test/admin-only')`,
          [adminOnly]
        )
        const { rowCount } = await client.query(
          `DELETE FROM names WHERE member_id = $1 AND name_type = 'link'`,
          [adminOnly]
        )
        expect(rowCount).toBeGreaterThan(0)
      })
    })

    it("keeps a member's last work field", async () => {
      await rolledBack(async (client) => {
        await client.query(
          `DELETE FROM fieldsgenres_conn c USING fieldsgenres_v f
            WHERE f.name = c.name AND f.path[1] = 'work field'
              AND c.member_id = $1
              AND c.rank > (SELECT min(c2.rank) FROM fieldsgenres_conn c2
                              JOIN fieldsgenres_v f2 USING (name)
                             WHERE c2.member_id = $1
                               AND f2.path[1] = 'work field')`,
          [memberId]
        )
        await refused(
          client,
          `DELETE FROM fieldsgenres_conn c USING fieldsgenres_v f
            WHERE f.name = c.name AND f.path[1] = 'work field'
              AND c.member_id = $1`,
          [memberId],
          /cannot delete last work field/
        )
      })
    })

    it("keeps a member's last location", async () => {
      await rolledBack(async (client) => {
        await client.query(
          `DELETE FROM geo_conn
            WHERE member_id = $1
              AND rank > (SELECT min(rank) FROM geo_conn WHERE member_id = $1)`,
          [memberId]
        )
        await refused(
          client,
          `DELETE FROM geo_conn WHERE member_id = $1`,
          [memberId],
          /cannot delete last location/
        )
      })
    })

    it("keeps the display name", async () => {
      await rolledBack(async (client) => {
        await refused(
          client,
          `DELETE FROM names WHERE member_id = $1 AND name_type = 'display_name'`,
          [memberId],
          /the display_name cannot be deleted/
        )
      })
    })

    it("adds a display name only up to member_status approved", async () => {
      await rolledBack(async (client) => {
        // a member without a display name exists only through legacy data:
        // remove it with the triggers off, then try the insert with them on
        await client.query("SET LOCAL session_replication_role = replica")
        await client.query(
          `DELETE FROM names WHERE member_id = $1 AND name_type = 'display_name'`,
          [memberId]
        )
        await client.query("SET LOCAL session_replication_role = origin")
        await refused(
          client,
          `INSERT INTO names (member_id, name_type, rank, name)
           VALUES ($1, 'display_name', 1, 'Too Late Name')`,
          [memberId],
          /insert of display_name only for member_status/
        )

        const { member_id: approved } = await one<{ member_id: number }>(
          client,
          `SELECT member_id FROM members WHERE member_status = 'approved'
            ORDER BY member_id LIMIT 1`,
          []
        )
        await client.query(
          `INSERT INTO names (member_id, name_type, rank, name)
           VALUES ($1, 'display_name', 1, 'Approved Artist Name')`,
          [approved]
        )
      })
    })
  })

  describe("protection (update_members)", () => {
    it("refuses changes without gdpr consent, except the lock", async () => {
      await rolledBack(async (client) => {
        const { member_id: legacy } = await one<{ member_id: number }>(
          client,
          `SELECT member_id FROM members
            WHERE NOT gdpr_consent AND invited IS NULL
              AND old_login IS NOT NULL AND member_status = 'member'
            ORDER BY member_id LIMIT 1`,
          []
        )
        await refused(
          client,
          `UPDATE members SET first_name = 'Changed' WHERE member_id = $1`,
          [legacy],
          /possible without gdpr_consent/
        )
        const { member_id: adminId } = await one<{ member_id: number }>(
          client,
          `SELECT member_id FROM members WHERE admin_status IS NOT NULL
            ORDER BY member_id LIMIT 1`,
          []
        )
        const { rowCount } = await client.query(
          `UPDATE members SET admin_id = $2 WHERE member_id = $1`,
          [legacy, adminId]
        )
        expect(rowCount).toBe(1)
      })
    })

    it.each([
      ["member_id", "member_id = member_id + 100000"],
      ["created", "created = created - interval '1 day'"],
      ["email", "email = 'changed@example.test'"],
      ["locked_until", "locked_until = now() + interval '1 day'"],
      ["last_updated", "last_updated = now() - interval '1 day'"],
    ])("refuses a direct update of %s", async (_field, assignment) => {
      await rolledBack(async (client) => {
        await refused(
          client,
          `UPDATE members SET ${assignment} WHERE member_id = $1`,
          [memberId],
          /cannot be updated/
        )
      })
    })

    it.each([["pw_hash"], ["old_login"]])(
      "keeps %s from being set to null",
      async (field) => {
        await rolledBack(async (client) => {
          await refused(
            client,
            `UPDATE members SET ${field} = NULL
              WHERE member_id = $1 AND ${field} IS NOT NULL`,
            [memberId],
            /set null reserved for trigger/
          )
        })
      }
    )

    it("locks only with an admin's id", async () => {
      await rolledBack(async (client) => {
        const { member_id: nonAdmin } = await one<{ member_id: number }>(
          client,
          `SELECT member_id FROM members
            WHERE admin_status IS NULL AND member_id <> $1
            ORDER BY member_id LIMIT 1`,
          [memberId]
        )
        await refused(
          client,
          `UPDATE members SET admin_id = $2 WHERE member_id = $1`,
          [memberId, nonAdmin],
          /wrong admin_id/
        )
      })
    })
  })

  describe("member status (update_members)", () => {
    const syntheticId = async (client: PoolClient, email: string) =>
      (
        await one<{ member_id: number }>(
          client,
          `SELECT member_id FROM members WHERE email = $1`,
          [email]
        )
      ).member_id

    const statusOf = async (client: PoolClient, id: number) =>
      (
        await one<{ member_status: string }>(
          client,
          `SELECT member_status FROM members WHERE member_id = $1`,
          [id]
        )
      ).member_status

    const setStatus = `UPDATE members SET member_status = $2 WHERE member_id = $1`

    it("approves an applicant only with a link and an account hash", async () => {
      await rolledBack(async (client) => {
        const id = await syntheticId(client, "applicant@example.test")
        const approve = `UPDATE members
                            SET member_status = 'approved', account_hash = 'test-hash'
                          WHERE member_id = $1`
        await refused(
          client,
          approve,
          [id],
          /without web_link cannot be approved/
        )

        await client.query(
          `INSERT INTO names (member_id, name_type, rank, web_link)
           VALUES ($1, 'link', 1, 'https://example.test/applicant')`,
          [id]
        )
        await refused(
          client,
          setStatus,
          [id, "approved"],
          /account_hash must be set/
        )

        await client.query(approve, [id])
        const row = await one<{ approved: Date; account_until: Date }>(
          client,
          `SELECT approved, account_until FROM members WHERE member_id = $1`,
          [id]
        )
        expect(row.approved).not.toBeNull()
        expect(row.account_until).not.toBeNull()
      })
    })

    it("creates the account only with password, display name, location and work field", async () => {
      await rolledBack(async (client) => {
        const id = await syntheticId(client, "applicant@example.test")
        await client.query(
          `INSERT INTO names (member_id, name_type, rank, web_link)
           VALUES ($1, 'link', 1, 'https://example.test/applicant')`,
          [id]
        )
        await client.query(
          `UPDATE members
              SET member_status = 'approved', account_hash = 'test-hash'
            WHERE member_id = $1`,
          [id]
        )
        // approved and member_since both take current_timestamp, the start of
        // this one transaction, but members_ts_check wants
        // created < approved < member_since: move approved between the two
        await client.query("SET LOCAL session_replication_role = replica")
        await client.query(
          `UPDATE members SET approved = created + (approved - created) / 2
            WHERE member_id = $1`,
          [id]
        )
        await client.query("SET LOCAL session_replication_role = origin")
        const createAccount = `UPDATE members
                                  SET member_status = 'member', pw_hash = 'test'
                                WHERE member_id = $1`

        await refused(client, setStatus, [id, "member"], /password must be set/)
        await refused(client, createAccount, [id], /display_name must exist/)
        await client.query(
          `INSERT INTO names (member_id, name_type, rank, name)
           VALUES ($1, 'display_name', 1, 'Applicant Artist')`,
          [id]
        )
        await refused(client, createAccount, [id], /location must exist/)
        await client.query(
          `INSERT INTO geo_conn (member_id, geo_id, rank)
           SELECT $1, min(geo_id), 1 FROM geo.geo`,
          [id]
        )
        await refused(client, createAccount, [id], /work field must exist/)
        await client.query(
          `INSERT INTO fieldsgenres_conn (member_id, name, rank)
           SELECT $1, min(name), 1 FROM fieldsgenres_v
            WHERE path[1] = 'work field' AND cardinality(path) > 1`,
          [id]
        )

        await client.query(createAccount, [id])
        const row = await one<{
          member_status: string
          account_hash: string | null
          member_since: Date | null
        }>(
          client,
          `SELECT member_status, account_hash, member_since
             FROM members WHERE member_id = $1`,
          [id]
        )
        expect(row.member_status).toBe("member")
        expect(row.account_hash).toBeNull()
        expect(row.member_since).not.toBeNull()
      })
    })

    it("moves one step: no jump from applicant to member", async () => {
      await rolledBack(async (client) => {
        const id = await syntheticId(client, "applicant@example.test")
        await refused(
          client,
          setStatus,
          [id, "member"],
          /can only be updated to the next status approved/
        )
      })
    })

    it("skips admin_only for an approved member who was not invited", async () => {
      await rolledBack(async (client) => {
        const id = await syntheticId(client, "approved@example.test")
        await refused(
          client,
          setStatus,
          [id, "admin_only"],
          /can only be updated to the next status member/
        )
      })
    })

    it("moves an invited approved member to admin_only, not member", async () => {
      await rolledBack(async (client) => {
        const id = await syntheticId(client, "approved@example.test")
        // no invited member is seeded: set the flag with the triggers off
        await client.query("SET LOCAL session_replication_role = replica")
        await client.query(
          `UPDATE members SET invited = 'admin' WHERE member_id = $1`,
          [id]
        )
        await client.query("SET LOCAL session_replication_role = origin")
        await refused(
          client,
          setStatus,
          [id, "member"],
          /can only be updated to the next status admin_only/
        )
      })
    })

    it("never moves a member back", async () => {
      await rolledBack(async (client) => {
        await refused(
          client,
          setStatus,
          [memberId, "approved"],
          /can only be updated to the next status/
        )
      })
    })

    it("sets deceased_member only through year_deceased, and back", async () => {
      await rolledBack(async (client) => {
        await refused(
          client,
          setStatus,
          [memberId, "deceased_member"],
          /can only be set by setting a member's year_deceased/
        )
        await client.query(
          `UPDATE members SET year_deceased = 2020 WHERE member_id = $1`,
          [memberId]
        )
        expect(await statusOf(client, memberId)).toBe("deceased_member")
        const { admin_status } = await one<{ admin_status: string | null }>(
          client,
          `SELECT admin_status FROM members WHERE member_id = $1`,
          [memberId]
        )
        expect(admin_status).toBeNull()

        await client.query(
          `UPDATE members SET year_deceased = NULL WHERE member_id = $1`,
          [memberId]
        )
        expect(await statusOf(client, memberId)).toBe("member")
      })
    })

    it("sets year_deceased only for a member", async () => {
      await rolledBack(async (client) => {
        const id = await syntheticId(client, "approved@example.test")
        await refused(
          client,
          `UPDATE members SET year_deceased = 2020 WHERE member_id = $1`,
          [id],
          /year_deceased can only be set if the member_status is member/
        )
      })
    })

    it("keeps admin_only as it is", async () => {
      await rolledBack(async (client) => {
        const { member_id: adminOnly } = await one<{ member_id: number }>(
          client,
          `SELECT member_id FROM members WHERE member_status = 'admin_only'
            ORDER BY member_id LIMIT 1`,
          []
        )
        await refused(
          client,
          setStatus,
          [adminOnly, "member"],
          /admin_only cannot be updated/
        )
      })
    })
  })
})
