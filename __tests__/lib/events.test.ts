import { describe, expect, it } from "@jest/globals"
import { COMING_SOON_INFO, COMING_SOON_LABEL } from "@/lib/events"

describe("events constants", () => {
  it("exposes the coming-soon info value", () => {
    expect(COMING_SOON_INFO).toBe("coming soon")
  })

  it("exposes the coming-soon label", () => {
    expect(COMING_SOON_LABEL).toBe("more info coming soon...")
  })
})
