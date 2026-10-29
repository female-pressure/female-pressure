import { describe, expect, it } from "@jest/globals"
import { canBeMadeAdmin, isMemberEditable } from "@/lib/memberStatus"

const allStatuses = [
  "admin_only",
  "member",
  "deceased_member",
  "applicant",
  "approved",
]

describe("isMemberEditable", () => {
  it.each([
    ["admin_only", true],
    ["member", true],
    ["deceased_member", true],
    ["applicant", false],
    ["approved", false],
  ])("status %s -> %s", (status, expected) => {
    expect(isMemberEditable(status)).toBe(expected)
  })

  it("returns false for an unknown status", () => {
    expect(isMemberEditable("unknown_status")).toBe(false)
  })

  it("covers every known status", () => {
    expect(allStatuses.map(isMemberEditable)).toEqual([
      true,
      true,
      true,
      false,
      false,
    ])
  })
})

describe("canBeMadeAdmin", () => {
  it.each([
    ["admin_only", true],
    ["member", true],
    ["deceased_member", false],
    ["applicant", false],
    ["approved", false],
  ])("status %s -> %s", (status, expected) => {
    expect(canBeMadeAdmin(status)).toBe(expected)
  })

  it("returns false for an unknown status", () => {
    expect(canBeMadeAdmin("unknown_status")).toBe(false)
  })

  it("covers every known status", () => {
    expect(allStatuses.map(canBeMadeAdmin)).toEqual([
      true,
      true,
      false,
      false,
      false,
    ])
  })
})
