import { describe, expect, it } from "@jest/globals"
import {
  ASSETS_BASE_URL,
  buildAssetUrl,
  logoutTarget,
  onProtectedPage,
  ownAssetSrc,
} from "@/lib/app"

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

describe("ownAssetSrc", () => {
  it("builds an assets url from a path", () => {
    expect(ownAssetSrc("images/podcast/183-cover.png")).toBe(
      buildAssetUrl("images/podcast/183-cover.png")
    )
  })

  it("keeps an https url that is already on the assets host", () => {
    const src = `${ASSETS_BASE_URL}/images/project-logos/2018-podcast.svg`
    expect(ownAssetSrc(src)).toBe(src)
  })

  it("drops a provider thumbnail", () => {
    expect(
      ownAssetSrc("https://i1.sndcdn.com/artworks-abc-t500x500.jpg")
    ).toBeNull()
    expect(ownAssetSrc("https://i.ytimg.com/vi/abc/hqdefault.jpg")).toBeNull()
    expect(ownAssetSrc("//i1.sndcdn.com/artworks-abc.jpg")).toBeNull()
  })

  it("drops empty values", () => {
    expect(ownAssetSrc(null)).toBeNull()
    expect(ownAssetSrc("")).toBeNull()
    expect(ownAssetSrc("   ")).toBeNull()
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
