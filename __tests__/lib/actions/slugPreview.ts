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
  accountLinkInvalidError,
} from "@/lib/validation/errorMessages"

const mockAuth = jest.fn<() => Promise<unknown>>()
jest.mock("@/lib/auth-server", () => ({ auth: () => mockAuth() }))

const mockCheckAccountHash = jest.fn<(token: string) => Promise<unknown>>()
jest.mock("@/db/models/memberApplicationModel", () => ({
  checkAccountHash: (token: string) => mockCheckAccountHash(token),
}))

const mockGetSlugPreview =
  jest.fn<(memberId: string, name: string) => Promise<unknown>>()
jest.mock("@/db/models/nameModel", () => ({
  getSlugPreview: (memberId: string, name: string) =>
    mockGetSlugPreview(memberId, name),
  BlockedUntilError: class extends Error {},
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
})

describe("slugPreview", () => {
  it("refuses without a login and asks no database", async () => {
    mockAuth.mockResolvedValue(null)
    const [slug, error] = await actions.slugPreview("dj foo")
    expect(slug).toBe("")
    expect(error).toEqual({ displayName: ["not logged in"] })
    expect(mockGetSlugPreview).not.toHaveBeenCalled()
  })

  it("previews for the logged-in member", async () => {
    mockAuth.mockResolvedValue({ user: { memberId: 42 } })
    const [slug] = await actions.slugPreview("dj foo")
    expect(slug).toBe("dj-foo")
    expect(mockGetSlugPreview).toHaveBeenCalledWith("42", "dj foo")
  })
})

describe("slugPreviewForToken", () => {
  it("refuses an unknown link", async () => {
    mockCheckAccountHash.mockResolvedValue(null)
    const [, error] = await actions.slugPreviewForToken("abc", "dj foo")
    expect(error).toEqual({ displayName: [accountLinkInvalidError] })
    expect(mockGetSlugPreview).not.toHaveBeenCalled()
  })

  it("refuses an expired link", async () => {
    mockCheckAccountHash.mockResolvedValue({ memberId: 7, expired: true })
    const [, error] = await actions.slugPreviewForToken("abc", "dj foo")
    expect(error).toEqual({ displayName: [accountLinkExpiredError] })
    expect(mockGetSlugPreview).not.toHaveBeenCalled()
  })

  it("previews for the member the link belongs to", async () => {
    mockCheckAccountHash.mockResolvedValue({ memberId: 7, expired: false })
    const [slug] = await actions.slugPreviewForToken("abc", "dj foo")
    expect(slug).toBe("dj-foo")
    expect(mockCheckAccountHash).toHaveBeenCalledWith("abc")
    expect(mockGetSlugPreview).toHaveBeenCalledWith("7", "dj foo")
  })
})
