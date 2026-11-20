import {
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  jest,
} from "@jest/globals"
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { UnrecognizedActionError } from "next/dist/client/components/unrecognized-action-error"
import type { MemberApplication } from "@/lib/validation/schemas"
import type { MaxCatalogLimits } from "@/interfaces/models/maxCatalog"

const restoreKey = "join-form-restore"

const application: MemberApplication = {
  email: "ada@example.test",
  firstName: "Ada",
  lastName: "Example",
  artistName: "",
  website: "https://example.test/ada",
  workfields: ["dj"],
  joinMotive: "",
  genderQuestion: "yes",
  genderDetail: "",
  mailingList: false,
  gdprConsent: true,
}

const mockReload = jest.fn()
jest.mock("@/lib/navigate", () => ({ reload: () => mockReload() }))

const mockSubmit = jest.fn<(data: MemberApplication) => Promise<unknown>>()
jest.mock("@/app/join/actions", () => ({
  submitJoinForm: (data: MemberApplication) => mockSubmit(data),
}))

// the real step 2, plus a button that sends a complete application without
// filling in every field
jest.mock("@/app/join/Step2", () => {
  const Step2 = (
    jest.requireActual("@/app/join/Step2") as {
      default: typeof import("@/app/join/Step2").default
    }
  ).default
  return {
    __esModule: true,
    default: (props: Parameters<typeof Step2>[0]) => (
      <>
        <button type="button" onClick={() => props.onSubmit(application)}>
          send
        </button>
        <Step2 {...props} />
      </>
    ),
  }
})

// imported after the mocks: jest.mock is not hoisted above static imports here
let JoinFlow: typeof import("@/app/join/JoinFlow").default
beforeAll(async () => {
  // not implemented in jsdom
  window.scrollTo = jest.fn()
  Element.prototype.scrollIntoView = jest.fn()
  window.matchMedia = jest.fn(() => ({
    matches: false,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  })) as unknown as typeof window.matchMedia
  JoinFlow = (await import("@/app/join/JoinFlow")).default
})

const limits = {
  aliases: 5,
  bands: 5,
  affiliations: 5,
  links: 5,
  booking_contacts: 5,
  work_fields: 5,
  genres: 5,
  locations: 5,
  join_work_fields: 3,
} satisfies MaxCatalogLimits

const renderFlow = () =>
  render(
    <JoinFlow
      availableWorkFields={{ music: ["dj"] }}
      maxCatalogLimits={limits}
    />
  )

beforeEach(() => {
  mockReload.mockReset()
  mockSubmit.mockReset()
  sessionStorage.clear()
})

describe("JoinFlow after a deploy", () => {
  it("keeps the input and reloads", async () => {
    mockSubmit.mockRejectedValue(new UnrecognizedActionError("not found"))
    const user = userEvent.setup()
    renderFlow()
    await user.click(document.getElementById("faq")!)
    await user.click(document.getElementById("codeOfConduct")!)
    await user.click(screen.getByRole("button", { name: "next" }))
    await user.click(await screen.findByRole("button", { name: "send" }))

    await waitFor(() => expect(mockReload).toHaveBeenCalled())
    expect(JSON.parse(sessionStorage.getItem(restoreKey)!)).toEqual(application)
  })

  it("opens step 2 with the kept input", async () => {
    sessionStorage.setItem(restoreKey, JSON.stringify(application))
    renderFlow()

    expect(
      await screen.findByText(
        "the site was just updated while you were filling in the form. please send it again"
      )
    ).toBeInTheDocument()
    expect(screen.getByLabelText(/^email/)).toHaveValue("ada@example.test")
    expect(screen.getByLabelText(/^first name/)).toHaveValue("Ada")
    expect(sessionStorage.getItem(restoreKey)).toBeNull()
  })
})
