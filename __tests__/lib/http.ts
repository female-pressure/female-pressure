import { describe, expect, it } from "@jest/globals"
import { responseError } from "@/lib/http"
import { sessionEndedError } from "@/lib/validation/errorMessages"

const response = (status: number) => ({ status }) as Response

describe("responseError", () => {
  it("says the session has ended on a 401, whatever the route sent", () => {
    expect(responseError(response(401), { error: "x" }, "failed")).toBe(
      sessionEndedError
    )
    expect(responseError(response(401), {}, "failed")).toBe(sessionEndedError)
  })

  it("passes the route's error on otherwise", () => {
    expect(responseError(response(400), { error: "too long" }, "failed")).toBe(
      "too long"
    )
  })

  it("falls back when the route sent none", () => {
    expect(responseError(response(500), {}, "failed")).toBe("failed")
  })
})
