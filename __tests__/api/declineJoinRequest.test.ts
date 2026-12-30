/**
 * @jest-environment node
 */
import { describe, expect, it, jest, beforeAll, afterAll } from "@jest/globals"
import { linkFor, newLinkSecret } from "@/lib/linkToken"
import { NextRequest } from "next/server"
import { admin } from "./personas"
import type { AuthMock } from "./personas"
import type { Role } from "@/interfaces/Role"

const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

// same gate as in admin.test.ts: requireAdminSection reads the session through
// its own module, so the mock rebuilds it on top of the mocked auth
jest.mock("@/lib/auth-server", () => {
  const { NextResponse } =
    jest.requireActual<typeof import("next/server")>("next/server")
  const auth = jest.fn()
  return {
    auth,
    requireAdminSection: async () => {
      const session = (await auth()) as {
        user?: { memberId?: string; role?: Role }
      } | null
      if (!session?.user?.memberId) {
        return {
          denied: NextResponse.json(
            { error: "not logged in" },
            { status: 401 }
          ),
          session: null,
        }
      }
      return { denied: null, session, adminMemberId: session.user.memberId }
    },
  }
})

jest.mock("@/lib/email", () => ({ sendMail: jest.fn() }))

dbTests("decline or approve a join request", () => {
  let db: typeof import("@/db/db")
  let applications: typeof import("@/db/models/memberApplicationModel")
  let authModel: typeof import("@/db/models/authModel")
  let memberModel: typeof import("@/db/models/memberModel")
  let declinePOST: typeof import("@/app/api/admin/join-requests/[memberId]/decline/route").POST
  let approvePOST: typeof import("@/app/api/admin/join-requests/[memberId]/approve/route").POST
  let buildUrl: typeof import("@/lib/app").buildUrl
  let auth: AuthMock
  let sendMail: jest.MockedFunction<typeof import("@/lib/email").sendMail>
  let adminId: string
  let existing: { member_id: number; slug: string; year: number }
  const created: string[] = []

  beforeAll(async () => {
    db = await import("@/db/db")
    applications = await import("@/db/models/memberApplicationModel")
    authModel = await import("@/db/models/authModel")
    memberModel = await import("@/db/models/memberModel")
    ;({ POST: declinePOST } =
      await import("@/app/api/admin/join-requests/[memberId]/decline/route"))
    ;({ POST: approvePOST } =
      await import("@/app/api/admin/join-requests/[memberId]/approve/route"))
    ;({ buildUrl } = await import("@/lib/app"))
    ;({ auth } = (await import("@/lib/auth-server")) as unknown as {
      auth: AuthMock
    })
    ;({ sendMail } = (await import("@/lib/email")) as unknown as {
      sendMail: typeof sendMail
    })
    const [adminRow] = await db.runQuery<{ member_id: number }>(
      `SELECT member_id FROM members
        WHERE admin_status IS NOT NULL ORDER BY member_id LIMIT 1`,
      []
    )
    adminId = String(adminRow.member_id)
    ;[existing] = await db.runQuery<typeof existing>(
      `SELECT member_id, slug, EXTRACT(YEAR FROM member_since)::int AS year
         FROM members
        WHERE member_status = 'member'
          AND slug IS NOT NULL
          AND member_since IS NOT NULL
     ORDER BY member_id LIMIT 1`,
      []
    )
  })

  afterAll(async () => {
    for (const memberId of created) {
      await memberModel.deleteMember(memberId)
    }
    await db?.pool?.end()
  })

  // a verified applicant, locked by the admin as the panel would
  async function lockedApplicant(): Promise<{
    memberId: string
    email: string
  }> {
    const suffix = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
    const [{ name: workfield }] = await db.runQuery<{ name: string }>(
      `SELECT name FROM fieldsgenres_v
        WHERE path[1] = 'work field' AND path[3] IS NOT NULL
     ORDER BY name LIMIT 1`,
      []
    )
    const email = `decline-${suffix}@example.test`
    const secret = newLinkSecret()
    const application = await applications.createMemberApplication(
      {
        email,
        firstName: "Test",
        lastName: "Applicant",
        artistName: "",
        website: `https://example.test/${suffix}`,
        workfields: [workfield],
        joinMotive: "",
        genderQuestion: "yes",
        genderDetail: "",
        mailingList: false,
        gdprConsent: true,
      },
      secret.hash
    )
    if (application.isErr()) {
      throw new Error("fixture: failed to create applicant")
    }
    const memberId = String(application.value)
    created.push(memberId)
    await authModel.redeemVerifyEmailHash(linkFor(secret, memberId))
    await memberModel.lockMemberRecord(memberId, adminId)
    return { memberId, email }
  }

  async function decline(memberId: string, payload: unknown) {
    auth.mockResolvedValue(admin({ memberId: adminId }))
    sendMail.mockClear()
    return declinePOST(
      new NextRequest(
        `http://test.local/api/admin/join-requests/${memberId}/decline`,
        { method: "POST", body: JSON.stringify(payload) }
      ),
      { params: Promise.resolve({ memberId }) }
    )
  }

  async function stillApplying(memberId: string): Promise<boolean> {
    const rows = await db.runQuery(`SELECT FROM members WHERE member_id = $1`, [
      memberId,
    ])
    return rows.length > 0
  }

  async function declineType(memberId: string): Promise<string | null> {
    const [row] = await db.runQuery<{ decline_type: string | null }>(
      `SELECT decline_type FROM log
        WHERE member_id = $1 AND action = 'delete row'`,
      [memberId]
    )
    return row.decline_type
  }

  it("sends the duplicate decline with the profile link and the year", async () => {
    const { memberId, email } = await lockedApplicant()
    const response = await decline(memberId, {
      intro: "intro:",
      outro: "closing",
      duplicateOf: existing.member_id,
    })
    expect(response.status).toBe(200)
    expect(sendMail).toHaveBeenCalledTimes(1)
    const [to, { body }] = sendMail.mock.calls[0] as [string, { body: string }]
    expect(to).toBe(email)
    expect(body).toContain(`intro:\n${buildUrl(`p/${existing.slug}`)}`)
    expect(body).toContain(`since ${existing.year}.`)
    expect(await stillApplying(memberId)).toBe(false)
    expect(await declineType(memberId)).toBe("duplicate")
  })

  it("declines although the mail fails, and hands the mail back", async () => {
    const { memberId, email } = await lockedApplicant()
    const errorSpy = jest.spyOn(console, "error").mockImplementation(() => {})
    sendMail.mockRejectedValueOnce(new Error("mail server down"))
    const response = await decline(memberId, { message: "standard text" })
    errorSpy.mockRestore()
    expect(response.status).toBe(200)
    expect(await response.json()).toMatchObject({
      success: true,
      unsentMail: { to: email, body: "standard text" },
    })
    expect(await stillApplying(memberId)).toBe(false)
  })

  it("approves although the mail fails, and says so without the link", async () => {
    const { memberId } = await lockedApplicant()
    auth.mockResolvedValue(admin({ memberId: adminId }))
    const errorSpy = jest.spyOn(console, "error").mockImplementation(() => {})
    sendMail.mockRejectedValueOnce(new Error("mail server down"))
    const response = await approvePOST(
      new NextRequest(
        `http://test.local/api/admin/join-requests/${memberId}/approve`,
        {
          method: "POST",
          body: JSON.stringify({ intro: "intro", outro: "closing" }),
        }
      ),
      { params: Promise.resolve({ memberId }) }
    )
    errorSpy.mockRestore()
    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({ success: true, emailFailed: true })
    expect(await memberModel.getMemberStatus(memberId)).toBe("approved")
  })

  it("refuses a member who no longer qualifies, and keeps the application", async () => {
    const { memberId } = await lockedApplicant()
    // an applicant is not a listed member
    const response = await decline(memberId, {
      intro: "intro:",
      outro: "closing",
      duplicateOf: Number(memberId),
    })
    expect(response.status).toBe(409)
    expect(sendMail).not.toHaveBeenCalled()
    expect(await stillApplying(memberId)).toBe(true)
  })

  it("still sends the possible duplicate and the standard decline", async () => {
    const possible = await lockedApplicant()
    expect(
      (await decline(possible.memberId, { intro: "intro", outro: "closing" }))
        .status
    ).toBe(200)
    const [, { body: possibleBody }] = sendMail.mock.calls[0] as [
      string,
      { body: string },
    ]
    expect(possibleBody).toContain(
      `search for your profile: ${buildUrl("search")}`
    )
    expect(await declineType(possible.memberId)).toBe("possible_duplicate")

    const standard = await lockedApplicant()
    expect(
      (await decline(standard.memberId, { message: "standard text" })).status
    ).toBe(200)
    const [, { body: standardBody }] = sendMail.mock.calls[0] as [
      string,
      { body: string },
    ]
    expect(standardBody).toBe("standard text")
    expect(await declineType(standard.memberId)).toBe("standard")

    const { fetchDeclinedApplications } =
      await import("@/db/models/declinedApplicationModel")
    const listed = await fetchDeclinedApplications()
    expect(
      listed.find((a) => a.member_id === Number(standard.memberId))
    ).toMatchObject({ decline_type: "standard", admin_id: Number(adminId) })
  })
})
