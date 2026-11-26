/**
 * @jest-environment node
 */
// pg needs node's TextEncoder, which the default jsdom environment lacks
import {
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  jest,
} from "@jest/globals"

import {
  accountLinkExpiredError,
  displayNameIsAliasError,
} from "@/lib/validation/errorMessages"

const mockAuth = jest.fn<() => Promise<unknown>>()
jest.mock("@/lib/auth-server", () => ({ auth: () => mockAuth() }))

const mockCheckAccountHash = jest.fn<(token: string) => Promise<unknown>>()
jest.mock("@/db/models/memberApplicationModel", () => ({
  checkAccountHash: (token: string) => mockCheckAccountHash(token),
}))

const mockGetSlugPreview =
  jest.fn<(memberId: string, name: string) => Promise<unknown>>()
const mockIsMemberAlias =
  jest.fn<(memberId: string, name: string) => Promise<boolean>>()
jest.mock("@/db/models/nameModel", () => ({
  getSlugPreview: (memberId: string, name: string) =>
    mockGetSlugPreview(memberId, name),
  isMemberAlias: (memberId: string, name: string) =>
    mockIsMemberAlias(memberId, name),
  BlockedUntilError: class extends Error {},
  AliasNameError: class extends Error {
    constructor() {
      super(displayNameIsAliasError)
    }
  },
}))

let actions: typeof import("@/lib/actions/slugPreview")
beforeAll(async () => {
  actions = await import("@/lib/actions/slugPreview")
})

beforeEach(() => {
  mockAuth.mockReset()
  mockCheckAccountHash.mockReset()
  mockGetSlugPreview.mockReset()
  mockGetSlugPreview.mockResolvedValue(["dj-foo", null, null])
  mockIsMemberAlias.mockReset()
  mockIsMemberAlias.mockResolvedValue(false)
})

describe("slugPreview", () => {
  it("refuses without a login and asks no database", async () => {
    mockAuth.mockResolvedValue(null)
    const { slug, error } = await actions.slugPreview("dj foo")
    expect(slug).toBe("")
    expect(error).toBe("not logged in")
    expect(mockGetSlugPreview).not.toHaveBeenCalled()
  })

  it("previews for the logged-in member", async () => {
    mockAuth.mockResolvedValue({ user: { memberId: 42 } })
    const { slug } = await actions.slugPreview("dj foo")
    expect(slug).toBe("dj-foo")
    expect(mockGetSlugPreview).toHaveBeenCalledWith("42", "dj foo")
  })

  it("refuses one of the member's aliases under the field", async () => {
    mockAuth.mockResolvedValue({ user: { memberId: 42 } })
    mockIsMemberAlias.mockResolvedValue(true)
    const { slug, error, displayNameError } =
      await actions.slugPreview("dj foo")
    expect(slug).toBe("")
    expect(error).toBeNull()
    expect(displayNameError).toBe(displayNameIsAliasError)
    expect(mockGetSlugPreview).not.toHaveBeenCalled()
  })
})

describe("slugPreviewForToken", () => {
  it("reports an unknown link as lost", async () => {
    mockCheckAccountHash.mockResolvedValue(null)
    const { error, linkLost } = await actions.slugPreviewForToken(
      "abc",
      "dj foo"
    )
    expect(linkLost).toBe(true)
    expect(error).toBeNull()
    expect(mockGetSlugPreview).not.toHaveBeenCalled()
  })

  it("refuses an expired link", async () => {
    mockCheckAccountHash.mockResolvedValue({ memberId: 7, expired: true })
    const { error } = await actions.slugPreviewForToken("abc", "dj foo")
    expect(error).toBe(accountLinkExpiredError)
    expect(mockGetSlugPreview).not.toHaveBeenCalled()
  })

  it("previews for the member the link belongs to", async () => {
    mockCheckAccountHash.mockResolvedValue({ memberId: 7, expired: false })
    const { slug } = await actions.slugPreviewForToken("abc", "dj foo")
    expect(slug).toBe("dj-foo")
    expect(mockCheckAccountHash).toHaveBeenCalledWith("abc")
    expect(mockGetSlugPreview).toHaveBeenCalledWith("7", "dj foo")
  })
})
