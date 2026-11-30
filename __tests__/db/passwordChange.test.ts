/**
 * @jest-environment node
 */
import { afterAll, beforeAll, describe, expect, it } from "@jest/globals"

const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

dbTests("updateCurrentPassword", () => {
  let db: typeof import("@/db/db")
  let authModel: typeof import("@/db/models/authModel")
  let memberModel: typeof import("@/db/models/memberModel")
  const created: string[] = []
  const suffix = Math.random().toString(36).slice(2, 9)
  let counter = 0

  beforeAll(async () => {
    db = await import("@/db/db")
    authModel = await import("@/db/models/authModel")
    memberModel = await import("@/db/models/memberModel")
  })

  afterAll(async () => {
    for (const id of created) {
      await memberModel.deleteMember(id)
    }
    await db?.pool?.end()
  })

  // a member with a reset link in the given state; the deadline belongs to the
  // trigger, so it's off for this one
  async function memberWithReset(reset: "none" | "open" | "expired") {
    const address = `pw-change-${suffix}-${++counter}@example.test`
    const until = {
      none: null,
      open: "current_timestamp + interval '1 hour'",
      expired: "current_timestamp - interval '1 minute'",
    }[reset]
    const client = await db.pool.connect()
    let memberId: string
    try {
      await client.query("BEGIN")
      await client.query("SET LOCAL session_replication_role = replica")
      const { rows } = await client.query<{ member_id: string }>(
        `INSERT INTO members
                (email, pw_hash, pw_reset_hash, pw_reset_until, first_name,
                 member_status, special_gender, gdpr_consent)
         VALUES ($1, crypt('old-password', gen_salt('bf')), $2,
                 ${until ?? "null"}, 'Changing', 'member', true, true)
         RETURNING member_id::text`,
        [address, until ? `reset-${suffix}-${counter}` : null]
      )
      await client.query("COMMIT")
      memberId = rows[0].member_id
    } catch (error) {
      await client.query("ROLLBACK")
      throw error
    } finally {
      client.release()
    }
    created.push(memberId)
    return memberId
  }

  const rowOf = async (memberId: string) =>
    (
      await db.runQuery<{
        new_password: boolean
        pw_reset_hash: string | null
        pw_reset_until: Date | null
      }>(
        `SELECT pw_hash = crypt('new-password', pw_hash) AS new_password
              , pw_reset_hash, pw_reset_until
           FROM members WHERE member_id = $1`,
        [memberId]
      )
    )[0]

  it.each(["none", "open", "expired"] as const)(
    "changes the password and ends a reset link (%s)",
    async (reset) => {
      const memberId = await memberWithReset(reset)
      expect(
        await authModel.updateCurrentPassword(
          memberId,
          "old-password",
          "new-password"
        )
      ).toBe(1)
      expect(await rowOf(memberId)).toEqual({
        new_password: true,
        pw_reset_hash: null,
        pw_reset_until: null,
      })
    }
  )

  it("changes nothing with a wrong current password", async () => {
    const memberId = await memberWithReset("expired")
    expect(
      await authModel.updateCurrentPassword(memberId, "wrong", "new-password")
    ).toBe(0)
    const row = await rowOf(memberId)
    expect(row.new_password).toBe(false)
    expect(row.pw_reset_hash).not.toBeNull()
  })

  it("salts each new password afresh", async () => {
    const memberId = await memberWithReset("none")
    const salt = async () =>
      (
        await db.runQuery<{ salt: string }>(
          `SELECT substr(pw_hash, 1, 29) AS salt FROM members
            WHERE member_id = $1`,
          [memberId]
        )
      )[0].salt
    const before = await salt()
    await authModel.updateCurrentPassword(
      memberId,
      "old-password",
      "new-password"
    )
    expect(await salt()).not.toBe(before)
  })
})
