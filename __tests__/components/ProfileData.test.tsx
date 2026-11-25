import { describe, expect, it } from "@jest/globals"
import { render, screen } from "@testing-library/react"
import ProfileData from "@/components/p/ProfileData"
import type { MemberProfileData } from "@/interfaces/models/members"

function makeMember(
  overrides: Partial<MemberProfileData> = {}
): MemberProfileData {
  return {
    name: "DJ Test",
    member_id: 1,
    slug: "dj-test",
    is_bookmarked: null,
    first_name: null,
    last_name: null,
    nickname: null,
    pronouns: null,
    blurb: null,
    contact: { email: null, phone: null },
    booking: null,
    aliases: [],
    bands: [],
    location: ["Berlin"],
    workfields: [],
    genres: [],
    affiliations: [],
    links: [],
    year_deceased: null,
    ...overrides,
  }
}

describe("ProfileData", () => {
  it("renders the member's name and location", () => {
    render(<ProfileData member={makeMember({ location: ["Berlin", "DE"] })} />)
    expect(screen.getByRole("heading", { name: /DJ Test/ })).toBeInTheDocument()
    expect(screen.getByText("Berlin")).toBeInTheDocument()
    expect(screen.getByText("DE")).toBeInTheDocument()
  })

  it("links the name to the settings only when given a settings link", () => {
    const { rerender } = render(<ProfileData member={makeMember()} />)
    expect(screen.queryByRole("link", { name: "DJ Test" })).toBeNull()
    rerender(
      <ProfileData
        member={makeMember()}
        settingsHref="/admin/admin-members?member=1"
      />
    )
    expect(screen.getByRole("link", { name: "DJ Test" })).toHaveAttribute(
      "href",
      "/admin/admin-members?member=1"
    )
  })

  it("omits optional sections when the data is empty", () => {
    render(<ProfileData member={makeMember()} />)
    expect(screen.queryByText("aliases")).not.toBeInTheDocument()
    expect(screen.queryByText("in bands")).not.toBeInTheDocument()
    expect(screen.queryByText("blurb")).not.toBeInTheDocument()
    expect(screen.queryByText("nickname")).not.toBeInTheDocument()
  })

  it("shows aliases and bands when present", () => {
    render(
      <ProfileData
        member={makeMember({ aliases: ["DJ Alias"], bands: ["The Band"] })}
      />
    )
    expect(screen.getByText("aliases")).toBeInTheDocument()
    expect(screen.getByText("DJ Alias")).toBeInTheDocument()
    expect(screen.getByText("in bands")).toBeInTheDocument()
    expect(screen.getByText("The Band")).toBeInTheDocument()
  })

  it("shows a deceased notice with the year when the member has died", () => {
    render(<ProfileData member={makeMember({ year_deceased: 2020 })} />)
    expect(screen.getByText("deceased 2020")).toBeInTheDocument()
  })

  it("does not show a deceased notice for a living member", () => {
    render(<ProfileData member={makeMember({ year_deceased: null })} />)
    expect(screen.queryByText(/deceased/)).not.toBeInTheDocument()
  })

  it("shows the blurb when present", () => {
    render(<ProfileData member={makeMember({ blurb: "hello world" })} />)
    expect(screen.getByText("blurb")).toBeInTheDocument()
    expect(screen.getByText("hello world")).toBeInTheDocument()
  })

  it("shows contact info only for the fields that are disclosed", () => {
    render(
      <ProfileData
        member={makeMember({
          contact: { email: null, phone: "+49 123" },
        })}
      />
    )
    expect(screen.getByText("contact")).toBeInTheDocument()
    expect(screen.getByText("+49 123")).toBeInTheDocument()
  })

  it("does not show a bookmark icon when is_bookmarked is null (restricted/self view)", () => {
    render(<ProfileData member={makeMember({ is_bookmarked: null })} />)
    expect(screen.queryByRole("button")).not.toBeInTheDocument()
  })

  it("shows a bookmark icon when is_bookmarked has a boolean value", () => {
    render(<ProfileData member={makeMember({ is_bookmarked: false })} />)
    expect(screen.getByRole("button")).toBeInTheDocument()
  })

  it("renders links to each of the member's work fields, joined with commas", () => {
    render(
      <ProfileData
        member={makeMember({ workfields: ["DJ", "Producer", "Vocalist"] })}
      />
    )
    expect(screen.getByText("work fields")).toBeInTheDocument()
    // rendered as separate text nodes joined by ", " literal strings
    expect(screen.getByText("DJ")).toBeInTheDocument()
    expect(screen.getByText("Producer")).toBeInTheDocument()
    expect(screen.getByText("Vocalist")).toBeInTheDocument()
  })
})
