/**
 * @jest-environment node
 */
import { describe, expect, it, beforeAll, afterAll } from "@jest/globals"

const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

dbTests("db connectivity", () => {
  it("runs a trivial query against the test database", async () => {
    const { runQuery } = await import("@/db/db")
    const rows = await runQuery<{ ok: number }>("SELECT 1 AS ok", [])
    expect(rows[0].ok).toBe(1)
    // Prove the suite is actually pointed at fp_test, not whatever
    // PGDATABASE the container happens to default to.
    const dbNameRows = await runQuery<{ db: string }>(
      "SELECT current_database() AS db",
      []
    )
    expect(dbNameRows[0].db).toBe("fp_test")
  })
})

dbTests("model queries against fp_test", () => {
  let db: typeof import("@/db/db")
  let authModel: typeof import("@/db/models/authModel")
  let memberModel: typeof import("@/db/models/memberModel")
  let searchModel: typeof import("@/db/models/searchModel")

  beforeAll(async () => {
    db = await import("@/db/db")
    authModel = await import("@/db/models/authModel")
    memberModel = await import("@/db/models/memberModel")
    searchModel = await import("@/db/models/searchModel")
  })

  afterAll(async () => {
    // Optional chaining: if beforeAll threw before `db` was assigned, don't
    // mask that failure with an unrelated "Cannot read properties of
    // undefined" TypeError from this cleanup step.
    await db?.pool?.end()
  })

  async function anySeededMemberEmail(): Promise<string> {
    const rows = await db.runQuery<{ email: string }>(
      `SELECT email FROM members
        WHERE member_status > 'approved' AND pw_hash IS NOT NULL
        ORDER BY member_id LIMIT 1`,
      []
    )
    expect(rows.length).toBe(1)
    return rows[0].email
  }

  it("logs a seeded member in with the shared test password", async () => {
    const email = await anySeededMemberEmail()
    const user = await authModel.login(email, "test-password")
    expect(user).not.toBeNull()
    expect(user?.email).toBe(email)
  })

  it("rejects a wrong password", async () => {
    const email = await anySeededMemberEmail()
    const user = await authModel.login(email, "wrong-password")
    expect(user).toBeNull()
  })

  it("reads a member profile through the model layer (fetchMemberById)", async () => {
    // fetchMemberById inner-joins geo_conn, so pick a member_id that
    // actually has one, rather than assuming a specific fixture id.
    const rows = await db.runQuery<{ member_id: number; slug: string }>(
      `SELECT m.member_id, m.slug
         FROM members m
         JOIN geo_conn g USING (member_id)
        WHERE m.slug IS NOT NULL
        ORDER BY m.member_id LIMIT 1`,
      []
    )
    expect(rows.length).toBe(1)
    const { member_id, slug } = rows[0]

    const member = await memberModel.fetchMemberById(String(member_id))
    expect(member.memberId).toBe(member_id)
    expect(member.slug).toBe(slug)
    // locations comes from the geo_conn/geo_v join fetchMemberById requires —
    // a non-empty array proves that FK join the seed must satisfy.
    expect(Array.isArray(member.locations)).toBe(true)
    expect(member.locations!.length).toBeGreaterThan(0)
  })

  it("finds seeded members through a filtered search query (getMemberCount)", async () => {
    const count = await searchModel.getMemberCount()
    // pg returns COUNT(*) as a string (bigint) at the driver level even
    // though getMemberCount's declared return type is number — coerce here
    // rather than assume the app-level type is what actually comes back.
    expect(Number(count)).toBeGreaterThan(0)
  })
})
