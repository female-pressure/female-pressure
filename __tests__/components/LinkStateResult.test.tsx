import { beforeAll, describe, expect, it, jest } from "@jest/globals"
import { render, screen } from "@testing-library/react"
import { linkStateResult } from "@/components/member/LinkStateResult"
import type { DeclineType } from "@/interfaces/models/declinedApplication"
import type MemberStatus from "@/interfaces/MemberStatus"

const declinedApplicant = (declineType: DeclineType | null) =>
  linkStateResult(
    {
      found: "deleted",
      memberStatus: "applicant",
      invited: false,
      byAdmin: true,
      declineType,
    },
    "verify"
  )

describe("linkStateResult for a declined applicant", () => {
  // jsdom has no window.scrollTo; FlowNode calls it on mount
  beforeAll(() => {
    window.scrollTo = jest.fn()
  })

  it("points a duplicate to log in, password reset and search", () => {
    render(declinedApplicant("duplicate"))
    expect(
      screen.getByText(/you seem to be a member already/)
    ).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "log in" })).toHaveAttribute(
      "href",
      "/member/login"
    )
    expect(
      screen.getByRole("link", { name: "reset your password" })
    ).toHaveAttribute("href", "/member/forgot-password")
    expect(
      screen.getByRole("link", { name: "search for your profile" })
    ).toHaveAttribute("href", "/search")
  })

  it("mentions the email after a standard decline", () => {
    render(declinedApplicant("standard"))
    expect(
      screen.getByText(
        "sorry, this link is no longer valid: your application was not accepted. we've sent you an email explaining why."
      )
    ).toBeInTheDocument()
  })

  it("keeps the not accepted text without a decline type", () => {
    render(declinedApplicant(null))
    expect(
      screen.getByText(
        "sorry, this link is no longer valid: your application was not accepted."
      )
    ).toBeInTheDocument()
  })
})

describe("linkStateResult for a deleted account", () => {
  beforeAll(() => {
    window.scrollTo = jest.fn()
  })

  const deletedAccount = (memberStatus: MemberStatus, byAdmin: boolean) =>
    linkStateResult(
      {
        found: "deleted",
        memberStatus,
        invited: false,
        byAdmin,
        declineType: null,
      },
      "reset"
    )

  it("invites a member who deleted her account to apply again", () => {
    render(deletedAccount("member", false))
    expect(screen.getByText(/you deleted your account/)).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "apply again" })).toHaveAttribute(
      "href",
      "/join"
    )
  })

  it("doesn't invite an admin_only to apply", () => {
    render(deletedAccount("admin_only", false))
    expect(
      screen.getByText(
        "sorry, this link is no longer valid: you deleted your account."
      )
    ).toBeInTheDocument()
    expect(screen.queryByRole("link")).toBeNull()
  })

  it("points to info@ after an admin's delete", () => {
    render(deletedAccount("member", true))
    expect(
      screen.getByText(/your account has been deleted/)
    ).toBeInTheDocument()
    expect(
      screen.getByRole("link", { name: "info@femalepressure.net" })
    ).toHaveAttribute("href", "mailto:info@femalepressure.net")
  })
})
