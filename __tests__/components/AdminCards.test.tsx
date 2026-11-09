import { describe, expect, it } from "@jest/globals"
import { render, screen } from "@testing-library/react"
import AdminCards from "@/app/admin/info-area/admins/AdminCards"
import type { AdminRow } from "@/db/models/adminInfoModel"

const admin = (overrides: Partial<AdminRow> = {}): AdminRow => ({
  member_id: 1,
  greeting: "Ada",
  display_name: "DJ Ada",
  profile_slug: "dj-ada",
  admin_status: "superadmin",
  member_status: "member",
  email: "ada@example.test",
  phone: "+43 1 234 56",
  locations: ["Vienna – Austria", "Berlin – Germany"],
  ...overrides,
})

describe("AdminCards", () => {
  it("shows name, status, greeting and locations", () => {
    render(<AdminCards admins={[admin()]} />)
    expect(screen.getByRole("heading", { name: "DJ Ada" })).toBeInTheDocument()
    expect(screen.getByText("superadmin")).toBeInTheDocument()
    expect(screen.getByText("Ada")).toBeInTheDocument()
    expect(
      screen.getByText("Vienna – Austria, Berlin – Germany")
    ).toBeInTheDocument()
  })

  it("falls back to the greeting name without a display name", () => {
    render(<AdminCards admins={[admin({ display_name: null })]} />)
    expect(screen.getByRole("heading", { name: "Ada" })).toBeInTheDocument()
  })

  it("links email and phone, the phone without spaces", () => {
    render(<AdminCards admins={[admin()]} />)
    expect(
      screen.getByRole("link", { name: "ada@example.test" })
    ).toHaveAttribute("href", "mailto:ada@example.test")
    expect(screen.getByRole("link", { name: "+43 1 234 56" })).toHaveAttribute(
      "href",
      "tel:+43123456"
    )
  })

  it("leaves out email, phone and locations when empty", () => {
    render(
      <AdminCards
        admins={[admin({ email: null, phone: null, locations: [] })]}
      />
    )
    expect(screen.queryByRole("link")).not.toBeInTheDocument()
    expect(screen.queryByText(/–/)).not.toBeInTheDocument()
  })

  it("has no link to the profile", () => {
    render(<AdminCards admins={[admin()]} />)
    expect(
      screen.getAllByRole("link").map((l) => l.getAttribute("href"))
    ).toEqual(["mailto:ada@example.test", "tel:+43123456"])
  })
})
