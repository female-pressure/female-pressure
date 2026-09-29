/**
 * @jest-environment node
 */
// pg needs node's TextEncoder, which the default jsdom environment lacks
import { afterAll, beforeAll, describe, expect, it, jest } from "@jest/globals"

import { emailTakenError } from "@/lib/validation/errorMessages"

// the write that update_members() and the unique index guard
const mockCreateVerifyEmailHash = jest.fn<() => Promise<number | null>>()
jest.mock("@/db/models/authModel", () => ({
  createVerifyEmailHash: () => mockCreateVerifyEmailHash(),
}))
// the token needs APP_SECRET_KEY, which the tests do not set
jest.mock("@/lib/verifyToken", () => ({ encodeToken: () => "token" }))

// imported after the mocks: jest.mock is not hoisted above static imports here
let emailVerification: typeof import("@/lib/emailVerification")
beforeAll(async () => {
  emailVerification = await import("@/lib/emailVerification")
})

describe("generateToken when the database refuses the address", () => {
  // unsavedChangesError logs through console.error
  const errorLog = jest.spyOn(console, "error").mockImplementation(() => {})
  afterAll(() => {
    errorLog.mockRestore()
  })

  const refused = (fields: object) => {
    mockCreateVerifyEmailHash.mockRejectedValueOnce(
      Object.assign(new Error("raw"), fields)
    )
    return emailVerification.generateToken("1", "taken@example.com")
  }

  it("says the address is taken for the update_members() hint", async () => {
    const result = await refused({ hint: "email_tobe taken" })
    expect(result.isErr() && result.error).toBeInstanceOf(
      emailVerification.EmailTakenError
    )
    expect(result.isErr() && result.error.message).toBe(emailTakenError)
  })

  it("says the address is taken for the unique index", async () => {
    const result = await refused({ constraint: "members_email_tobe_key" })
    expect(result.isErr() && result.error).toBeInstanceOf(
      emailVerification.EmailTakenError
    )
  })

  it("gives anything else a reference", async () => {
    const result = await refused({ hint: "gdpr_consent missing" })
    expect(result.isErr() && result.error).not.toBeInstanceOf(
      emailVerification.EmailTakenError
    )
    expect(result.isErr() && result.error.message).toMatch(
      /^your changes could not be saved because of an unexpected error \[code /
    )
  })
})
