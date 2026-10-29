import { describe, expect, it } from "@jest/globals"
import { mapRange } from "@/lib/math"

describe("mapRange", () => {
  it("maps a value from the middle of the input range to the middle of the output range", () => {
    expect(mapRange(0, 10, 0, 100, 5)).toBe(50)
  })

  it("maps the input min to the output min", () => {
    expect(mapRange(0, 10, 0, 100, 0)).toBe(0)
  })

  it("maps the input max to the output max", () => {
    expect(mapRange(0, 10, 0, 100, 10)).toBe(100)
  })

  it("extrapolates values outside of the input range", () => {
    expect(mapRange(0, 10, 0, 100, 20)).toBe(200)
  })

  it("supports inverted output ranges", () => {
    expect(mapRange(0, 10, 100, 0, 5)).toBe(50)
  })
})
