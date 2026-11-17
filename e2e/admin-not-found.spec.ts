import { test, expect } from "@playwright/test"
import { personas } from "./helpers"

test.describe("superadmin", () => {
  test.use({ storageState: personas.superadmin.state })

  test("/admin leads to the info area", async ({ page }) => {
    await page.goto("/admin")
    await expect(page).toHaveURL("/admin/info-area")
  })

  test("an unknown admin url shows not found with the admin header", async ({
    page,
  }) => {
    await page.goto("/admin/xyz")
    await expect(
      page.getByText("sorry, we can't find the requested page")
    ).toBeVisible()
    await expect(
      page.getByRole("button", { name: "join requests" })
    ).toBeVisible()
  })
})

test.describe("member", () => {
  test.use({ storageState: personas.member.state })

  test("an unknown admin url is forbidden, with the public header", async ({
    page,
  }) => {
    await page.goto("/admin/xyz")
    await expect(
      page.getByRole("heading", { name: "access restricted" })
    ).toBeVisible()
    await expect(
      page.getByRole("link", { name: "globe", exact: true })
    ).toBeVisible()
    await expect(
      page.getByRole("button", { name: "join requests" })
    ).toHaveCount(0)
  })
})
