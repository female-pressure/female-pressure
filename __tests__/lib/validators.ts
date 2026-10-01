import { describe, expect, it } from "@jest/globals"
import { stringMax, untrimmedStringMax } from "@/lib/validation/validators"

const message = (result: { error?: { issues: { message: string }[] } }) =>
  result.error?.issues[0].message

describe("stringMax", () => {
  it("trims, then checks the length", () => {
    expect(stringMax(3).parse("  abc ")).toBe("abc")
  })

  it("refuses one character too many", () => {
    expect(message(stringMax(3).safeParse("abcd"))).toBe(
      "the maximum length is 3 characters"
    )
  })
})

describe("untrimmedStringMax", () => {
  it("keeps the spaces", () => {
    expect(untrimmedStringMax(5).parse(" & ")).toBe(" & ")
  })

  it("counts the spaces and gives the same message", () => {
    expect(message(untrimmedStringMax(3).safeParse(" ab "))).toBe(
      "the maximum length is 3 characters"
    )
  })
})
