import { describe, expect, it } from "@jest/globals"
import { render, screen } from "@testing-library/react"
import PendingAccountCards from "@/app/admin/join-requests/pending-accounts/PendingAccountCards"
import type { PendingAccount } from "@/interfaces/models/memberApplication"

// LocalDateTime writes the viewer's local time
const pad = (n: number) => String(n).padStart(2, "0")
const localDate = (d: Date) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

// the text of one card line, across its elements
const line = (text: string) =>
  screen.getByText((_, el) => el?.tagName === "P" && el.textContent === text)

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

  it("shows approval and account link validity in local time", () => {
    const a = account({ account_until: new Date(Date.now() + 86400000) })
    render(<PendingAccountCards accounts={[a]} />)
    expect(
      line(`approved ${localDate(a.approved)} by Susanne`)
    ).toBeInTheDocument()
    expect(
      line(`account link valid until ${localDate(a.account_until)}`)
    ).toBeInTheDocument()
  })

  it("marks an expired account link", () => {
    const a = account()
    render(<PendingAccountCards accounts={[a]} />)
    expect(
      line(`account link expired ${localDate(a.account_until)}`)
    ).toBeInTheDocument()
  })

  it("shows the admin comment only when there is one", () => {
    const { rerender } = render(<PendingAccountCards accounts={[account()]} />)
    expect(screen.queryByText(/admin comment/)).not.toBeInTheDocument()

    rerender(<PendingAccountCards accounts={[account({ comment: "call" })]} />)
    expect(screen.getByText("admin comment: call")).toBeInTheDocument()
  })
})
