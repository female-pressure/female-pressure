/**
 * @jest-environment node
 */
// NextRequest needs node's Request, which the default jsdom environment lacks
import { beforeAll, describe, expect, it, jest } from "@jest/globals"
import { NextRequest } from "next/server"

// the real module pulls in the whole auth setup
jest.mock("@/lib/auth-plugin", () => ({ SESSION_COOKIE_NAME: "fp-session" }))

let proxy: typeof import("@/proxy").proxy
beforeAll(async () => {
  proxy = (await import("@/proxy")).proxy
})

const request = (path: string, { cookie = false, action = false } = {}) => {
  const headers = new Headers()
  if (cookie) {
    headers.set("cookie", "fp-session=abc")
  }
  if (action) {
    headers.set("next-action", "1")
  }
  return new NextRequest(`http://localhost:3000${path}`, {
    method: action ? "POST" : "GET",
    headers,
  })
}

const loginRedirect = (path: string, options?: object) =>
  proxy(request(path, options)).headers.get("location")

describe("proxy", () => {
  it("sends a page without the cookie to the login page", () => {
    expect(loginRedirect("/admin/admin-members")).toBe(
      "http://localhost:3000/member/login?next=%2Fadmin%2Fadmin-members"
    )
    expect(loginRedirect("/member/account-settings")).toBe(
      "http://localhost:3000/member/login?next=%2Fmember%2Faccount-settings"
    )
  })

  it("lets a server action through without the cookie", () => {
    expect(loginRedirect("/admin/admin-members", { action: true })).toBeNull()
    expect(
      loginRedirect("/member/account-settings", { action: true })
    ).toBeNull()
  })

  it("lets a page through with the cookie", () => {
    expect(loginRedirect("/admin/admin-members", { cookie: true })).toBeNull()
  })

  it("leaves public pages and the login page alone", () => {
    expect(loginRedirect("/events")).toBeNull()
    expect(loginRedirect("/member/login")).toBeNull()
    expect(loginRedirect("/member/legacy-reset/abc")).toBeNull()
  })
})
