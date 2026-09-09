import { describe, expect, it } from "@jest/globals"
import { logoutTarget, onProtectedPage } from "@/lib/app"

describe("onProtectedPage", () => {
  it("covers the member and admin areas", () => {
    expect(onProtectedPage("/member/profile-settings")).toBe(true)
    expect(onProtectedPage("/admin/info-area")).toBe(true)
  })

  it("leaves public pages alone", () => {
    expect(onProtectedPage("/")).toBe(false)
    expect(onProtectedPage("/p/electric-indigo")).toBe(false)
    expect(onProtectedPage("/create-account")).toBe(false)
  })
})

describe("logoutTarget", () => {
  it("sends a protected page to the login page", () => {
    expect(logoutTarget("/member/account-settings")).toBe("/member/login")
    expect(logoutTarget("/admin/admin-members")).toBe("/member/login")
  })

  it("keeps a public page where it is", () => {
    expect(logoutTarget("/p/electric-indigo")).toBe("/p/electric-indigo")
    expect(logoutTarget("/about")).toBe("/about")
    expect(logoutTarget("/")).toBe("/")
  })
})
