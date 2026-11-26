/**
 * @jest-environment node
 */
import {
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  jest,
} from "@jest/globals"
import { err } from "neverthrow"

class MockAccountLinkInvalidError extends Error {}
const mockCreateAccount = jest.fn<() => Promise<unknown>>()
jest.mock("@/db/models/memberApplicationModel", () => ({
  AccountLinkInvalidError: MockAccountLinkInvalidError,
  createAccount: () => mockCreateAccount(),
}))
jest.mock("@/db/models/maxCatalogModel", () => ({
  getMaxCatalog: async () => ({}),
}))
jest.mock("@/lib/validation/catalogLimits", () => ({
  checkCatalogLimits: () => ({}),
}))
// the action's own parsing is not under test here
jest.mock("@/lib/validation/schemas", () => ({
  createAccountSchema: {
    safeParse: (data: unknown) => ({ success: true, data }),
    shape: {},
  },
}))
jest.mock("@/lib/validation/databaseErrors", () => ({
  outlinedFields: () => ({}),
  refusedRows: () => undefined,
  unsavedChangesError: () => "unsaved",
}))

let createAccountAction: typeof import("@/app/create-account/actions").createAccountAction
beforeAll(async () => {
  ;({ createAccountAction } = await import("@/app/create-account/actions"))
})

beforeEach(() => {
  mockCreateAccount.mockReset()
})

const submit = () =>
  createAccountAction({ success: false, errors: {} }, {
    token: "abc",
  } as Parameters<typeof createAccountAction>[1])

describe("createAccountAction", () => {
  it("reports a link that no longer matches as lost", async () => {
    mockCreateAccount.mockResolvedValue(
      err([new MockAccountLinkInvalidError()])
    )
    const result = await submit()
    expect(result).toEqual({ success: false, errors: {}, linkLost: true })
  })

  it("puts any other error in the flash", async () => {
    mockCreateAccount.mockResolvedValue(err([new Error("expired")]))
    const result = await submit()
    expect(result.success).toBe(false)
    expect("linkLost" in result).toBe(false)
    expect(!result.success && result.errors.form).toEqual(["expired"])
  })
})
