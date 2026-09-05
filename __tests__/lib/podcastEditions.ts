import { describe, expect, it } from "@jest/globals"
import {
  buildEditionRanges,
  editionRangeFor,
} from "@/lib/podcastEditions"

describe("buildEditionRanges", () => {
  it("returns nothing without episodes", () => {
    expect(buildEditionRanges([])).toEqual([])
  })
  it("puts the newest range first", () => {
    expect(buildEditionRanges([1, 60, 120]).map((r) => r.label)).toEqual([
      "101–150",
      "51–100",
      "1–50",
    ])
  })
  it("omits ranges that hold no episode", () => {
    expect(buildEditionRanges([1, 120]).map((r) => r.label)).toEqual([
      "101–150",
      "1–50",
    ])
  })
  it("bounds a range inclusively", () => {
    expect(buildEditionRanges([50])[0]).toEqual({
      label: "1–50",
      min: 1,
      max: 50,
    })
  })
})

describe("editionRangeFor", () => {
  it("gives the range an episode belongs to", () => {
    expect(editionRangeFor(175)).toEqual({
      label: "151–200",
      min: 151,
      max: 200,
    })
  })
  it("keeps a boundary episode in its own range", () => {
    expect(editionRangeFor(100).label).toEqual("51–100")
    expect(editionRangeFor(101).label).toEqual("101–150")
  })
})
