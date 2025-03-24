import { describe, expect, it } from "@jest/globals"
import { range } from "../../src/lib/lists"

describe("range", () => {
  it("returns an empty list for equal values for start and end", () => {
    expect(range(0, 0)).toEqual([])
  })
  it("first element is the start value", () => {
    expect(range(1, 5)[0]).toEqual(1)
  })
  it("resulting list length to equal the difference between stop values", () => {
    const start = 1
    const end = 5
    expect(range(start, end)).toHaveLength(end - start)
  })
})
