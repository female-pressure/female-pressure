import { afterEach, describe, expect, it, jest } from "@jest/globals"
import { deleteJson } from "@/lib/http"

describe("deleteJson", () => {
  const originalFetch = global.fetch

  afterEach(() => {
    global.fetch = originalFetch
  })

  it("fires a DELETE request with no body or content-type header when no body is given", () => {
    const fetchMock = jest
      .fn<(...args: unknown[]) => Promise<unknown>>()
      .mockResolvedValue({})
    global.fetch = fetchMock as unknown as typeof fetch

    deleteJson("/api/thing/1")

    expect(fetchMock).toHaveBeenCalledWith("/api/thing/1", {
      method: "DELETE",
      headers: undefined,
      body: undefined,
    })
  })

  it("JSON-encodes the body and sets the content-type header when a body is given", () => {
    const fetchMock = jest
      .fn<(...args: unknown[]) => Promise<unknown>>()
      .mockResolvedValue({})
    global.fetch = fetchMock as unknown as typeof fetch

    deleteJson("/api/thing", { ids: [1, 2, 3] })

    expect(fetchMock).toHaveBeenCalledWith("/api/thing", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids: [1, 2, 3] }),
    })
  })

  it("treats an explicit empty-object body as a body (still JSON-encodes it)", () => {
    const fetchMock = jest
      .fn<(...args: unknown[]) => Promise<unknown>>()
      .mockResolvedValue({})
    global.fetch = fetchMock as unknown as typeof fetch

    deleteJson("/api/thing", {})

    expect(fetchMock).toHaveBeenCalledWith("/api/thing", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: "{}",
    })
  })
})
