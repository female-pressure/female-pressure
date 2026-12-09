import { test, expect, type Page } from "@playwright/test"
import { collectProblems, personas } from "./helpers"

// every page but the ones that need a token from a mail
const publicPages = [
  "/",
  "/home",
  "/about",
  "/code-of-conduct",
  "/event-guidelines",
  "/events",
  "/faq",
  "/feedback",
  "/imprint",
  "/interactive-globe",
  "/join",
  "/links",
  "/pictures",
  "/press-review",
  "/privacy",
  "/projects",
  "/projects/call-for-diversity",
  "/projects/die-vorspielservice",
  "/projects/dvd1",
  "/projects/facts-2013",
  "/projects/facts-2017",
  "/projects/facts-2020",
  "/projects/facts-2022",
  "/projects/facts-2024",
  "/projects/japan-tour",
  "/projects/opensounds",
  "/projects/perspectives-festival",
  "/projects/podcast",
  "/projects/pussyriot",
  "/projects/rojava",
  "/search",
  `/p/${personas.member.slug}`,
  "/member/login",
  "/member/forgot-password",
  "/member/reset-password-success",
]

const memberPages = [
  "/member/account-settings",
  "/member/profile-settings",
  "/member/saved-profiles",
  "/member/view-profile",
]

const adminPages = [
  "/admin/admin-members",
  "/admin/admin-members/invite-admin-only",
  "/admin/edit-catalogs/link-categories",
  "/admin/edit-catalogs/maximums",
  "/admin/edit-catalogs/music-genres",
  "/admin/edit-catalogs/pronouns",
  "/admin/edit-catalogs/work-fields",
  "/admin/edit-pages/events",
  "/admin/edit-pages/links",
  "/admin/edit-pages/podcast",
  "/admin/edit-pages/press-review",
  "/admin/edit-pages/projects",
  "/admin/info-area",
  "/admin/info-area/admins",
  "/admin/info-area/deceased-members",
  "/admin/info-area/link-check",
  "/admin/info-area/member-link-check",
  "/admin/info-area/member-link-repair",
  "/admin/info-area/static-links",
  "/admin/join-requests/declined-applications",
  "/admin/join-requests/incomplete-applications",
  "/admin/join-requests/pending-accounts",
  "/admin/join-requests/pending-join-requests",
  "/admin/member-updates/deleted-profiles",
  "/admin/member-updates/subscription-requests",
  `/admin/p/${personas.member.slug}`,
]

async function visit(page: Page, path: string) {
  const problems = collectProblems(page)
  const response = await page.goto(path, { waitUntil: "networkidle" })
  expect(response?.status(), path).toBeLessThan(400)
  expect(problems, path).toEqual([])
}

test.describe("anonymous", () => {
  for (const path of publicPages) {
    test(path, ({ page }) => visit(page, path))
  }
})

test.describe("member", () => {
  test.use({ storageState: personas.member.state })
  for (const path of memberPages) {
    test(path, ({ page }) => visit(page, path))
  }
})

test.describe("superadmin", () => {
  test.use({ storageState: personas.superadmin.state })
  for (const path of adminPages) {
    test(path, ({ page }) => visit(page, path))
  }
})
