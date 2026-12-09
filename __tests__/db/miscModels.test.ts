/**
 * @jest-environment node
 */
import { describe, it, expect, beforeAll, afterAll, jest } from "@jest/globals"
const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

dbTests(
  "misc models (memberApplication / memberComment / deletedProfile / updateSettings)",
  () => {
    let db: typeof import("@/db/db")
    let memberApplicationModel: typeof import("@/db/models/memberApplicationModel")
    let memberCommentModel: typeof import("@/db/models/memberCommentModel")
    let deletedProfileModel: typeof import("@/db/models/deletedProfileModel")
    let updateSettingsModel: typeof import("@/db/models/updateSettings")
    let memberModel: typeof import("@/db/models/memberModel")
    let authModel: typeof import("@/db/models/authModel")
    let linkToken: typeof import("@/lib/linkToken")

    beforeAll(async () => {
      db = await import("@/db/db")
      memberApplicationModel =
        await import("@/db/models/memberApplicationModel")
      memberCommentModel = await import("@/db/models/memberCommentModel")
      deletedProfileModel = await import("@/db/models/deletedProfileModel")
      updateSettingsModel = await import("@/db/models/updateSettings")
      memberModel = await import("@/db/models/memberModel")
      authModel = await import("@/db/models/authModel")
      linkToken = await import("@/lib/linkToken")
    })

    afterAll(async () => {
      await db?.pool?.end()
    })

    function uniqueSuffix() {
      return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
    }

    async function anyWorkfieldName(): Promise<string> {
      const rows = await db.runQuery<{ name: string }>(
        `SELECT name FROM fieldsgenres_v
        WHERE path[1] = 'work field' AND path[3] IS NOT NULL
     ORDER BY name LIMIT 1`,
        []
      )
      return rows[0].name
    }

    async function anyGeoId(): Promise<string> {
      const rows = await db.runQuery<{ geo_id: number }>(
        `SELECT geo_id FROM geo.geo_v ORDER BY geo_id LIMIT 1`,
        []
      )
      return String(rows[0].geo_id)
    }

    async function anyAdminId(): Promise<string> {
      const rows = await db.runQuery<{ member_id: number }>(
        `SELECT member_id FROM members WHERE admin_status IS NOT NULL ORDER BY member_id LIMIT 1`,
        []
      )
      return String(rows[0].member_id)
    }

    // Creates an applicant with a verified (real) email, still in
    // member_status = 'applicant'. deleteMemberApplication and
    // fetchJoinRequests both require a verified email.
    async function createVerifiedApplicant(): Promise<{
      memberId: string
      email: string
      verifyToken: string
    }> {
      const suffix = uniqueSuffix()
      const workfield = await anyWorkfieldName()
      const email = `applicant-${suffix}@example.test`
      const secret = linkToken.newLinkSecret()
      const created = await memberApplicationModel.createMemberApplication(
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
      if (created.isErr()) {
        throw new Error(
          `fixture: failed to create applicant: ${created.error
            .map((e) => e.message)
            .join("; ")}`
        )
      }
      const memberId = created.value
      // From this point on the applicant row exists in the DB — if the email
      // verification step throws, clean it up before propagating the error, so
      // a fixture failure doesn't strand a row for the FK-validation check.
      const verifyToken = linkToken.linkFor(secret, memberId)
      try {
        await authModel.redeemVerifyEmailHash(verifyToken)
        return { memberId: String(memberId), email, verifyToken }
      } catch (error) {
        await memberModel.deleteMember(String(memberId))
        throw error
      }
    }

    async function createApprovedApplicant(): Promise<{
      memberId: string
      email: string
      accountToken: string
    }> {
      const { memberId, email } = await createVerifiedApplicant()
      let created = false
      try {
        const { link: accountToken, hash } = linkToken.createLinkToken(memberId)
        const approved = await memberApplicationModel.approveMemberApplication(
          memberId,
          hash
        )
        if (!approved) {
          throw new Error("fixture: failed to approve applicant")
        }
        created = true
        return { memberId, email, accountToken }
      } finally {
        if (!created) {
          await memberModel.deleteMember(memberId)
        }
      }
    }

    async function createFullMember(): Promise<string> {
      const { memberId, accountToken } = await createApprovedApplicant()
      let created = false
      try {
        const geoId = await anyGeoId()
        const workfield = await anyWorkfieldName()
        const result = await memberApplicationModel.createAccount({
          token: accountToken,
          firstName: "Test",
          lastName: "Member",
          nickname: null,
          displayName: `Test Member ${uniqueSuffix()}`,
          password: "Sup3rSecret!1",
          locations: [{ geoId: geoId, name: "testcity" }],
          workfields: [workfield],
          genres: null,
          disclose: {
            email: "members",
            firstName: "members",
            lastName: "members",
            nickname: "members",
          },
        })
        if (result.isErr()) {
          throw new Error("fixture: createAccount failed")
        }
        created = true
        return memberId
      } finally {
        if (!created) {
          await memberModel.deleteMember(memberId)
        }
      }
    }

    async function cleanupMember(memberId: string) {
      if (memberId) {
        await memberModel.deleteMember(memberId)
      }
    }

    describe("memberCommentModel", () => {
      it("gets and sets a member's admin comment, then restores it", async () => {
        const rows = await db.runQuery<{
          member_id: number
          comment: string | null
        }>(
          `SELECT member_id, comment FROM members WHERE member_status >= 'member' ORDER BY member_id LIMIT 1`,
          []
        )
        const { member_id, comment: original } = rows[0]
        expect(await memberCommentModel.getComment(String(member_id))).toBe(
          original
        )
        try {
          await memberCommentModel.setComment(String(member_id), "test comment")
          expect(await memberCommentModel.getComment(String(member_id))).toBe(
            "test comment"
          )
        } finally {
          await memberCommentModel.setComment(String(member_id), original ?? "")
        }
      })

      it("getComment returns null for an unknown member", async () => {
        expect(await memberCommentModel.getComment("999999999")).toBeNull()
      })
    })

    describe("deletedProfileModel.fetchDeletedProfiles", () => {
      it("includes a freshly deleted member (member_status >= 'member')", async () => {
        const memberId = await createFullMember()
        const rows = await db.runQuery<{ email: string }>(
          `SELECT email FROM members WHERE member_id = $1`,
          [memberId]
        )
        const email = rows[0].email
        await memberModel.deleteMember(memberId)

        const deleted = await deletedProfileModel.fetchDeletedProfiles()
        const match = deleted.find((d) => d.member_id === Number(memberId))
        expect(match).toBeDefined()
        expect(match!.email_address).toBe(email)
      })

      it("logs the locking admin on an admin delete", async () => {
        const memberId = await createFullMember()
        const adminId = await anyAdminId()
        await memberModel.lockMemberRecord(memberId, adminId)
        await memberModel.deleteMember(memberId)

        const deleted = await deletedProfileModel.fetchDeletedProfiles()
        const match = deleted.find((d) => d.member_id === Number(memberId))
        expect(match!.admin_id).toBe(Number(adminId))
      })

      it("logs no admin on a self-delete, even with a stale lock", async () => {
        const memberId = await createFullMember()
        await memberModel.lockMemberRecord(memberId, await anyAdminId())
        await memberModel.deleteMember(memberId, { clearAdminId: true })

        const deleted = await deletedProfileModel.fetchDeletedProfiles()
        const match = deleted.find((d) => d.member_id === Number(memberId))
        expect(match!.admin_id).toBeNull()
        expect(match!.deleted_by_name).toBeNull()
      })
    })

    describe("updateSettings", () => {
      it("writes and clears aliases (names/alias) for a member", async () => {
        const memberId = await createFullMember()
        try {
          const errors = await updateSettingsModel.updateSettings(
            memberId,
            "names",
            "alias",
            ["Alias One", "Alias Two"]
          )
          expect(errors).toEqual([])
          const rows = await db.runQuery<{ name: string }>(
            `SELECT name FROM names WHERE member_id = $1 AND name_type = 'alias' ORDER BY rank`,
            [memberId]
          )
          expect(rows.map((r) => r.name)).toEqual(["Alias One", "Alias Two"])

          const clearErrors = await updateSettingsModel.updateSettings(
            memberId,
            "names",
            "alias",
            []
          )
          expect(clearErrors).toEqual([])
          const afterClear = await db.runQuery<{ name: string }>(
            `SELECT name FROM names WHERE member_id = $1 AND name_type = 'alias'`,
            [memberId]
          )
          expect(afterClear.length).toBe(0)
        } finally {
          await cleanupMember(memberId)
        }
      })

      it("writes geo_conn (integer[]) locations for a member", async () => {
        const memberId = await createFullMember()
        try {
          const otherGeoRows = await db.runQuery<{ geo_id: number }>(
            `SELECT geo_id FROM geo.geo_v ORDER BY geo_id DESC LIMIT 1`,
            []
          )
          const errors = await updateSettingsModel.updateSettings(
            memberId,
            "geo_conn",
            "all",
            [otherGeoRows[0].geo_id]
          )
          expect(errors).toEqual([])
          const rows = await db.runQuery<{ geo_id: number }>(
            `SELECT geo_id FROM geo_conn WHERE member_id = $1`,
            [memberId]
          )
          expect(rows.map((r) => r.geo_id)).toEqual([otherGeoRows[0].geo_id])
        } finally {
          await cleanupMember(memberId)
        }
      })

      it("returns an error array (not a throw) for an invalid call", async () => {
        // updateSettings logs the database's refusal before returning it
        const consoleError = jest
          .spyOn(console, "error")
          .mockImplementation(() => {})
        try {
          const errors = await updateSettingsModel.updateSettings(
            "999999999",
            "names",
            "alias",
            ["Alias"]
          )
          expect(errors.length).toBeGreaterThan(0)
          expect(errors[0]).toBeInstanceOf(Error)
          expect(consoleError).toHaveBeenCalled()
        } finally {
          consoleError.mockRestore()
        }
      })
    })

    describe("memberApplicationModel", () => {
      it("createMemberApplication returns null on a duplicate email", async () => {
        const { memberId, email } = await createVerifiedApplicant()
        // createMemberApplication intentionally console.error's the caught DB
        // constraint violation before returning null — expected here, so scope
        // a mock around just this call to keep test output pristine.
        const consoleError = jest
          .spyOn(console, "error")
          .mockImplementation(() => {})
        try {
          const workfield = await anyWorkfieldName()
          const duplicate =
            await memberApplicationModel.createMemberApplication(
              {
                email,
                firstName: "Dup",
                lastName: "Licate",
                artistName: "",
                website: "https://example.test/dup",
                workfields: [workfield],
                joinMotive: "",
                genderQuestion: "yes",
                genderDetail: "",
                mailingList: false,
                gdprConsent: true,
              },
              linkToken.newLinkSecret().hash
            )
          expect(duplicate.isErr()).toBe(true)
          expect(consoleError).toHaveBeenCalledTimes(1)
        } finally {
          consoleError.mockRestore()
          await memberApplicationModel.deleteMemberApplication(memberId)
        }
      })

      it("fetchJoinRequests includes a freshly verified applicant", async () => {
        const { memberId, email } = await createVerifiedApplicant()
        try {
          const requests = await memberApplicationModel.fetchJoinRequests()
          const match = requests.find((r) => r.member_id === Number(memberId))
          expect(match).toBeDefined()
          expect(match!.email).toBe(email)
        } finally {
          await memberApplicationModel.deleteMemberApplication(memberId)
        }
      })

      it("deleteMemberApplication removes a verified applicant and returns its email", async () => {
        const { memberId, email } = await createVerifiedApplicant()
        const result =
          await memberApplicationModel.deleteMemberApplication(memberId)
        expect(result?.email).toBe(email)
        const rows = await db.runQuery<{ member_id: number }>(
          `SELECT member_id FROM members WHERE member_id = $1`,
          [memberId]
        )
        expect(rows.length).toBe(0)
      })

      it("deleteMemberApplication returns null for a non-applicant member id", async () => {
        const memberId = await createFullMember()
        try {
          expect(
            await memberApplicationModel.deleteMemberApplication(memberId)
          ).toBeNull()
        } finally {
          await cleanupMember(memberId)
        }
      })

      it("approveMemberApplication moves an applicant to 'approved' and rejects a second approval", async () => {
        const { memberId, email } = await createVerifiedApplicant()
        try {
          const result = await memberApplicationModel.approveMemberApplication(
            memberId,
            linkToken.createLinkToken(memberId).hash
          )
          expect(result?.email).toBe(email)
          const status = await memberModel.getMemberStatus(memberId)
          expect(status).toBe("approved")

          const secondAttempt =
            await memberApplicationModel.approveMemberApplication(
              memberId,
              linkToken.createLinkToken(memberId).hash
            )
          expect(secondAttempt).toBeNull()
        } finally {
          await memberApplicationModel.deleteApprovedMember(memberId)
        }
      })

      it("fetchPendingAccounts includes a freshly approved (not-invited) applicant", async () => {
        const { memberId, email } = await createApprovedApplicant()
        try {
          const pending = await memberApplicationModel.fetchPendingAccounts()
          const match = pending.find((p) => p.member_id === Number(memberId))
          expect(match).toBeDefined()
          expect(match!.email).toBe(email)
        } finally {
          await memberApplicationModel.deleteApprovedMember(memberId)
        }
      })

      it("deleteApprovedMember removes an approved (pre-account) member", async () => {
        const { memberId, email } = await createApprovedApplicant()
        const result =
          await memberApplicationModel.deleteApprovedMember(memberId)
        expect(result?.email).toBe(email)
        expect(await memberModel.getMemberStatus(memberId)).toBeNull()
      })

      it("checkAccountHash previews account-creation data for a valid token, then is consumed by createAccount", async () => {
        const { memberId, accountToken } = await createApprovedApplicant()
        const preview =
          await memberApplicationModel.checkAccountHash(accountToken)
        expect(preview).not.toBeNull()
        expect(preview!.memberId).toBe(Number(memberId))
        expect(preview!.expired).toBe(false)

        const geoId = await anyGeoId()
        const workfield = await anyWorkfieldName()
        const result = await memberApplicationModel.createAccount({
          token: accountToken,
          firstName: "Test",
          lastName: "Member",
          nickname: null,
          displayName: `Test Member ${uniqueSuffix()}`,
          password: "Sup3rSecret!1",
          locations: [{ geoId: geoId, name: "testcity" }],
          workfields: [workfield],
          genres: null,
          disclose: {
            email: "members",
            firstName: "members",
            lastName: "members",
            nickname: "members",
          },
        })
        expect(result.isOk()).toBe(true)
        try {
          // the token was single-use: the account_hash is cleared on account
          // creation, so checkAccountHash no longer matches it
          expect(
            await memberApplicationModel.checkAccountHash(accountToken)
          ).toBeNull()
        } finally {
          await cleanupMember(memberId)
        }
      })

      it("createAccount errs for an unknown token", async () => {
        const geoId = await anyGeoId()
        const workfield = await anyWorkfieldName()
        const result = await memberApplicationModel.createAccount({
          token: "no-such-token",
          firstName: "Test",
          lastName: "Member",
          nickname: null,
          displayName: `Test Member ${uniqueSuffix()}`,
          password: "Sup3rSecret!1",
          locations: [{ geoId: geoId, name: "testcity" }],
          workfields: [workfield],
          genres: null,
          disclose: {
            email: "members",
            firstName: "members",
            lastName: "members",
            nickname: "members",
          },
        })
        expect(result.isErr()).toBe(true)
      })

      it("resetCreateAccountHash issues a new account hash for an approved member's email", async () => {
        const { memberId, email, accountToken } =
          await createApprovedApplicant()
        try {
          const { link: newToken, hash } = linkToken.createLinkToken(memberId)
          const reset = await memberApplicationModel.resetCreateAccountHash(
            email,
            hash
          )
          expect(reset).not.toBeNull()

          expect(
            await memberApplicationModel.checkAccountHash(accountToken)
          ).toBeNull()
          const preview =
            await memberApplicationModel.checkAccountHash(newToken)
          expect(preview?.memberId).toBe(Number(memberId))
        } finally {
          await memberApplicationModel.deleteApprovedMember(memberId)
        }
      })

      it("resetCreateAccountHash finds nothing for an email that isn't 'approved'", async () => {
        const { memberId, email } = await createVerifiedApplicant()
        try {
          // still an applicant, not approved — the function returns result[0]
          // of an empty row array here, i.e. undefined rather than null
          expect(
            await memberApplicationModel.resetCreateAccountHash(
              email,
              linkToken.createLinkToken(memberId).hash
            )
          ).toBeNull()
        } finally {
          await memberApplicationModel.deleteMemberApplication(memberId)
        }
      })

      describe("getLinkState", () => {
        it("knows nothing about an unreadable link", async () => {
          expect(
            await authModel.getLinkState("not-a-link", "account_hash")
          ).toBeNull()
        })

        it("tells a current link from a replaced one", async () => {
          const { memberId, email, accountToken } =
            await createApprovedApplicant()
          try {
            expect(
              await authModel.getLinkState(accountToken, "account_hash")
            ).toMatchObject({ found: "member", link: "current" })
            await memberApplicationModel.resetCreateAccountHash(
              email,
              linkToken.createLinkToken(memberId).hash
            )
            expect(
              await authModel.getLinkState(accountToken, "account_hash")
            ).toMatchObject({
              found: "member",
              link: "replaced",
              memberStatus: "approved",
              accountCreated: false,
            })
          } finally {
            await memberApplicationModel.deleteApprovedMember(memberId)
          }
        })

        it("calls a verified applicant's verify link used", async () => {
          const { memberId, verifyToken } = await createVerifiedApplicant()
          try {
            expect(
              await authModel.getLinkState(verifyToken, "email_verify_hash")
            ).toMatchObject({
              found: "member",
              link: "used",
              memberStatus: "applicant",
              invited: false,
            })
          } finally {
            await memberApplicationModel.deleteMemberApplication(memberId)
          }
        })

        it("reads a deletion from the log: by an admin under her lock", async () => {
          const { memberId, accountToken } = await createApprovedApplicant()
          await memberModel.lockMemberRecord(memberId, await anyAdminId())
          await memberApplicationModel.deleteApprovedMember(memberId)
          expect(
            await authModel.getLinkState(accountToken, "account_hash")
          ).toEqual({
            found: "deleted",
            memberStatus: "approved",
            invited: false,
            byAdmin: true,
            declineType: null,
          })
        })

        it("reads a deletion from the log: by maintenance, without an admin", async () => {
          const { memberId, verifyToken } = await createVerifiedApplicant()
          await memberModel.deleteMember(memberId)
          expect(
            await authModel.getLinkState(verifyToken, "email_verify_hash")
          ).toEqual({
            found: "deleted",
            memberStatus: "applicant",
            invited: false,
            byAdmin: false,
            declineType: null,
          })
        })

        it("reads the decline type of an applicant declined as a duplicate", async () => {
          const { memberId, verifyToken } = await createVerifiedApplicant()
          await memberModel.lockMemberRecord(memberId, await anyAdminId())
          await memberApplicationModel.declineMemberApplication(
            memberId,
            "duplicate"
          )
          expect(
            await authModel.getLinkState(verifyToken, "email_verify_hash")
          ).toEqual({
            found: "deleted",
            memberStatus: "applicant",
            invited: false,
            byAdmin: true,
            declineType: "duplicate",
          })
        })
      })

      describe("mailing list requests", () => {
        it("fetchPendingMailingListRequests / completeMailingListRequest / fetchCompletedMailingListRequests round-trip", async () => {
          const memberId = await createFullMember()
          try {
            await memberModel.setSubscribeToMailinglist(memberId)

            const pending =
              await memberApplicationModel.fetchPendingMailingListRequests()
            expect(pending.some((p) => p.member_id === Number(memberId))).toBe(
              true
            )

            const completed =
              await memberApplicationModel.completeMailingListRequest(memberId)
            expect(completed).toBe(true)

            const pendingAfter =
              await memberApplicationModel.fetchPendingMailingListRequests()
            expect(
              pendingAfter.some((p) => p.member_id === Number(memberId))
            ).toBe(false)

            const done =
              await memberApplicationModel.fetchCompletedMailingListRequests()
            expect(done.some((d) => d.member_id === Number(memberId))).toBe(
              true
            )
          } finally {
            await cleanupMember(memberId)
          }
        })

        it("completeMailingListRequest returns false for a member with no pending request", async () => {
          const memberId = await createFullMember()
          try {
            expect(
              await memberApplicationModel.completeMailingListRequest(memberId)
            ).toBe(false)
          } finally {
            await cleanupMember(memberId)
          }
        })
      })

      describe("admin-only invite flow", () => {
        async function createInvite(): Promise<{
          memberId: string
          token: string
        }> {
          const suffix = uniqueSuffix()
          const adminId = await anyAdminId()
          const secret = linkToken.newLinkSecret()
          const memberId = await memberApplicationModel.createAdminOnlyInvite(
            {
              email: `invite-${suffix}@example.test`,
              firstName: "Invite",
              lastName: "Admin",
              adminStatus: "approval",
            },
            adminId,
            secret.hash
          )
          if (!memberId) {
            throw new Error("fixture: failed to create invite")
          }
          const token = linkToken.linkFor(secret, memberId)
          try {
            await authModel.redeemVerifyEmailHash(token)
            return { memberId, token }
          } catch (error) {
            await memberModel.deleteMember(memberId)
            throw error
          }
        }

        it("getInviteAccountData matches the invite token and rejects a wrong one", async () => {
          const { memberId, token } = await createInvite()
          try {
            const data =
              await memberApplicationModel.getInviteAccountData(token)
            expect(String(data?.memberId)).toBe(memberId)
            expect(data?.expired).toBe(false)

            const wrong = await memberApplicationModel.getInviteAccountData(
              linkToken.createLinkToken(memberId).link
            )
            expect(wrong).toBeNull()
          } finally {
            await cleanupMember(memberId)
          }
        })

        it("stores the token's hash, not the link", async () => {
          const { memberId, token } = await createInvite()
          try {
            const [row] = await db.runQuery<{ stored: string }>(
              `SELECT email_verify_hash AS stored
                 FROM members
                WHERE member_id = $1`,
              [memberId]
            )
            expect(row.stored).toMatch(/^[0-9a-f]{8}$/)
            expect(row.stored).toBe(linkToken.readLinkToken(token)?.hash)
          } finally {
            await cleanupMember(memberId)
          }
        })

        it("a deleted admin_only no longer counts as invited", async () => {
          const { memberId, token } = await createInvite()
          const result = await memberApplicationModel.createAdminOnlyAccount(
            token,
            {
              firstName: "Invited",
              lastName: "Admin",
              displayName: `Invited Admin ${uniqueSuffix()}`,
              nickname: null,
              locations: [{ geoId: await anyGeoId(), name: "testcity" }],
              workfields: [await anyWorkfieldName()],
              website: "",
              password: "Sup3rSecret!1",
              gdprConsent: true,
            }
          )
          expect(result.isOk()).toBe(true)
          await memberModel.deleteMember(memberId)
          expect(
            await authModel.getLinkState(token, "email_verify_hash")
          ).toMatchObject({
            found: "deleted",
            memberStatus: "admin_only",
            invited: false,
          })
        })

        it("createAdminOnlyAccount advances an invitee to 'admin_only' and rejects a reused/invalid token", async () => {
          const { memberId, token } = await createInvite()
          try {
            const geoId = await anyGeoId()
            const workfield = await anyWorkfieldName()
            const result = await memberApplicationModel.createAdminOnlyAccount(
              token,
              {
                firstName: "Invited",
                lastName: "Admin",
                displayName: `Invited Admin ${uniqueSuffix()}`,
                nickname: null,
                locations: [{ geoId: geoId, name: "testcity" }],
                workfields: [workfield],
                website: "",
                password: "Sup3rSecret!1",
                gdprConsent: true,
              }
            )
            expect(result.isOk()).toBe(true)
            if (result.isOk()) {
              expect(result.value.memberStatus).toBe("admin_only")
            }

            const reuse = await memberApplicationModel.createAdminOnlyAccount(
              token,
              {
                firstName: "Invited",
                lastName: "Admin",
                displayName: `Invited Admin Again ${uniqueSuffix()}`,
                nickname: null,
                locations: [{ geoId: geoId, name: "testcity" }],
                workfields: [workfield],
                website: "",
                password: "Sup3rSecret!1",
                gdprConsent: true,
              }
            )
            expect(reuse.isErr()).toBe(true)
          } finally {
            await cleanupMember(memberId)
          }
        })
      })
    })
  }
)
