import { describe, expect, it } from "@jest/globals"
import { deleteKey } from "../../src/lib/object"

describe("deleteKey", () => {
  it("returns a copy of the object", () => {
    const test = { x: "x" }
    // @ts-expect-error runtime test
    expect(deleteKey(test, "")).not.toBe(test)
  })
  it("returns an exact copy when called with an empty key", () => {
    const test = { x: "x" }
    // @ts-expect-error runtime test
    expect(deleteKey(test, "")).toEqual(test)
  })
  it("returns a copy with the key removed", () => {
    const test = { x: "x" }
    expect(deleteKey(test, "x")).toEqual({})
  })
  it("returns a copy other keys in place", () => {
    const test = { x: "x", y: "y" }
    expect(deleteKey(test, "x")).toEqual({ y: "y" })
  })
})
