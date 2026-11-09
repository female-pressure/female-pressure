import { describe, expect, it } from "@jest/globals"
import { render, screen } from "@testing-library/react"
import PendingAccountCards from "@/app/admin/join-requests/pending-accounts/PendingAccountCards"
import type { PendingAccount } from "@/interfaces/models/memberApplication"
import { formatDate } from "@/lib/timeFormat"

const account = (overrides: Partial<PendingAccount> = {}): PendingAccount => ({
  member_id: 1,
  created: new Date("2026-10-28T12:00:00Z"),
  account_until: new Date("2026-11-13T12:00:00Z"),
  approved: new Date("2026-10-30T12:00:00Z"),
  first_name: "Ada",
  last_name: "Example",
  artist_name: null,
  special_gender: true,
  email: "ada@example.test",
  web_link: "https://example.test/ada",
  workfields: ["dj"],
  join_motive: null,
  gender_explain: null,
  comment: null,
  approved_by: "Susanne",
  locked_by: null,
  locked_by_id: null,
  ...overrides,
})

describe("PendingAccountCards", () => {
  it("says nothing pending for an empty list", () => {
    render(<PendingAccountCards accounts={[]} />)
    expect(screen.getByText("nothing pending")).toBeInTheDocument()
  })

  it("lists the newest approval first", () => {
    render(
      <PendingAccountCards
        accounts={[
          account({ member_id: 1, artist_name: "older" }),
          account({
            member_id: 2,
            artist_name: "newer",
            approved: new Date("2026-11-02T12:00:00Z"),
          }),
        ]}
      />
    )
    expect(
      screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)
    ).toEqual(["newer", "older"])
  })

  it("shows approval and account link validity", () => {
    const a = account()
    render(<PendingAccountCards accounts={[a]} />)
    expect(
      screen.getByText(`approved ${formatDate(a.approved)} by Susanne`)
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        `account link valid until ${formatDate(a.account_until)}`
      )
    ).toBeInTheDocument()
  })

  it("shows the admin comment only when there is one", () => {
    const { rerender } = render(<PendingAccountCards accounts={[account()]} />)
    expect(screen.queryByText(/admin comment/)).not.toBeInTheDocument()

    rerender(<PendingAccountCards accounts={[account({ comment: "call" })]} />)
    expect(screen.getByText("admin comment: call")).toBeInTheDocument()
  })
})
