import { describe, expect, it } from "@jest/globals"
import { detectServiceFromUrl } from "@/lib/service"
import { domains, serviceCases } from "./serviceCases"

describe("detectServiceFromUrl", () => {
  it.each(serviceCases)("%s is %s", (url, service) => {
    expect(detectServiceFromUrl(url, domains)).toBe(service)
  })

  it("falls back to web without domain parts", () => {
    expect(detectServiceFromUrl("https://www.youtube.com/", [])).toBe("web")
  })
})
