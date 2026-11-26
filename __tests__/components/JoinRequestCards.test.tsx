import { describe, expect, it } from "@jest/globals"
import { render, screen, within } from "@testing-library/react"
import JoinRequestCards from "@/app/admin/join-requests/pending-join-requests/JoinRequestCards"
import type { JoinRequest } from "@/interfaces/models/memberApplication"

const request = (overrides: Partial<JoinRequest> = {}): JoinRequest => ({
  member_id: 1,
  created: new Date("2026-11-01T12:00:00Z"),
  first_name: "Ada",
  last_name: "Example",
  artist_name: null,
  email: "ada@example.test",
  email_tobe: null,
  email_verified: "2026-11-01T12:00:00Z",
  locked_by: null,
  locked_by_id: null,
  special_gender: true,
  gender_explain: null,
  join_motive: null,
  web_link: "https://example.test/ada",
  workfields: ["dj"],
  comment: null,
  possible_duplicates: [],
  ...overrides,
})

const titles = () =>
  screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)

describe("JoinRequestCards", () => {
  it("says nothing pending for an empty list", () => {
    render(<JoinRequestCards requests={[]} />)
    expect(screen.getByText("nothing pending")).toBeInTheDocument()
  })

  it("titles a card with the artist name, the real name below", () => {
    render(<JoinRequestCards requests={[request({ artist_name: "DJ Ada" })]} />)
    expect(titles()).toEqual(["DJ Ada"])
    expect(screen.getByText("Ada Example")).toBeInTheDocument()
  })

  it("titles a card with the real name when there is no artist name", () => {
    render(<JoinRequestCards requests={[request()]} />)
    expect(titles()).toEqual(["Ada Example"])
  })

  it("lists the newest request first", () => {
    render(
      <JoinRequestCards
        requests={[
          request({ member_id: 1, artist_name: "older" }),
          request({
            member_id: 2,
            artist_name: "newer",
            created: new Date("2026-11-05T12:00:00Z"),
          }),
        ]}
      />
    )
    expect(titles()).toEqual(["newer", "older"])
  })

  it("flags a possible existing member only when there is a duplicate", () => {
    const { rerender } = render(<JoinRequestCards requests={[request()]} />)
    expect(screen.queryByText("existing member?")).not.toBeInTheDocument()

    rerender(
      <JoinRequestCards
        requests={[
          request({
            possible_duplicates: [
              {
                member_id: 9,
                slug: null,
                display_name: null,
                matched_on: ["name"],
                is_legacy: false,
                member_since_year: 2011,
              },
            ],
          }),
        ]}
      />
    )
    expect(screen.getByText("existing member?")).toBeInTheDocument()
  })

  it("marks a missing gender checkbox red", () => {
    render(
      <JoinRequestCards
        requests={[
          request({ member_id: 1, special_gender: true }),
          request({ member_id: 2, special_gender: false }),
        ]}
      />
    )
    expect(screen.getByText("yes")).not.toHaveClass("genderNo")
    expect(screen.getByText("no")).toHaveClass("genderNo")
  })

  it("links the web link in a new tab", () => {
    render(<JoinRequestCards requests={[request()]} />)
    const link = screen.getByRole("link", { name: "https://example.test/ada" })
    expect(link).toHaveAttribute("href", "https://example.test/ada")
    expect(link).toHaveAttribute("target", "_blank")
  })

  it("keeps join motive and gender details in the fold-out", () => {
    const { container } = render(
      <JoinRequestCards
        requests={[
          request({
            join_motive: "to connect",
            gender_explain: "some details",
          }),
        ]}
      />
    )
    const details = container.querySelector("details")
    expect(details).not.toBeNull()
    expect(details).not.toHaveAttribute("open")
    expect(within(details!).getByText("to connect")).toBeInTheDocument()
    expect(within(details!).getByText("some details")).toBeInTheDocument()
  })
})
