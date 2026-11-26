import { describe, expect, it } from "@jest/globals"
import { buildUrl } from "@/lib/app"
import {
  composeDeclineDuplicateEmail,
  composeDeclinePossibleDuplicateEmail,
  declineDuplicatePreview,
} from "@/email/declineEmail"

const profile = { slug: "some-artist", memberSinceYear: 2011 }

describe("decline emails", () => {
  it("links the profile and the year right under the duplicate intro", () => {
    expect(
      composeDeclineDuplicateEmail({
        intro: "intro:",
        outro: "closing",
        profile,
      })
    ).toBe(`intro:
${buildUrl("p/some-artist")}
you have been a network member since 2011.

instead of applying again, you can:
log in: ${buildUrl("member/login")}
reset your password: ${buildUrl("member/forgot-password")}

closing`)
  })

  it("shows placeholders for the login links in the preview", () => {
    const preview = declineDuplicatePreview(profile)
    expect(preview).toContain("log in: [login]")
    expect(preview).toContain("reset your password: [reset password]")
  })

  it("keeps the search link in the possible duplicate decline", () => {
    expect(
      composeDeclinePossibleDuplicateEmail({ intro: "intro", outro: "closing" })
    ).toContain(`search for your profile: ${buildUrl("search")}`)
  })
})
