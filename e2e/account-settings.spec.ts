import { test, expect, type Page } from "@playwright/test"
import { personas } from "./helpers"

const open = (page: Page) =>
  page.goto("/member/account-settings", { waitUntil: "networkidle" })

// the label and its date share a form group
const dateFor = (page: Page, label: string) =>
  page
    .getByText(label, { exact: true })
    .locator("..")
    .getByText(/^\d{4}-\d{2}-\d{2}( \[estimate\])?$/)

test.describe("a member", () => {
  test.use({ storageState: personas.superadmin.state })

  test("sees when they became a member", async ({ page }) => {
    await open(page)
    await expect(dateFor(page, "member since")).toBeVisible()
  })
})

test.describe("an admin-only member", () => {
  test.use({ storageState: personas.secondAdmin.state })

  test("sees when they were invited", async ({ page }) => {
    await open(page)
    await expect(dateFor(page, "invited")).toBeVisible()
  })
})
