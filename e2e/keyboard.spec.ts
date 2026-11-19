import { test, expect } from "@playwright/test"
import { personas } from "./helpers"

test("the login dropdown opens with Enter and closes when focus leaves", async ({
  page,
}) => {
  await page.goto("/faq", { waitUntil: "networkidle" })
  const login = page.getByRole("button", { name: "login", exact: true })
  await login.focus()
  await page.keyboard.press("Enter")
  await expect(login).toHaveAttribute("aria-expanded", "true")
  await expect(
    page.getByLabel("email / username").filter({ visible: true })
  ).toBeVisible()

  await page.keyboard.press("Shift+Tab")
  await expect(login).toHaveAttribute("aria-expanded", "false")
})

test.describe("admin header", () => {
  test.use({ storageState: personas.superadmin.state })

  test("a menu opens with Enter and its links are reached with Tab", async ({
    page,
  }) => {
    await page.goto("/admin/info-area", { waitUntil: "networkidle" })
    const menu = page.getByRole("button", { name: "join requests" })
    await menu.focus()
    await page.keyboard.press("Enter")
    await expect(menu).toHaveAttribute("aria-expanded", "true")

    await page.keyboard.press("Tab")
    await expect(page.locator(":focus")).toHaveText("pending join requests")
    await page.keyboard.press("Enter")
    await expect(page).toHaveURL("/admin/join-requests/pending-join-requests")
  })
})

test("a links category opens with Enter", async ({ page }) => {
  await page.goto("/links", { waitUntil: "networkidle" })
  const category = page.locator("[aria-controls$='-links']").first()
  await category.focus()
  await page.keyboard.press("Enter")
  await expect(category).toHaveAttribute("aria-expanded", "true")
})

test("a faq category and its questions open with Enter", async ({ page }) => {
  await page.goto("/faq", { waitUntil: "networkidle" })
  const category = page.locator("h5 button[aria-controls]").first()
  await category.focus()
  await page.keyboard.press("Enter")
  await expect(category).toHaveAttribute("aria-expanded", "true")

  // the first question is the next stop, now that its category is open
  const panelId = await category.getAttribute("aria-controls")
  const question = page.locator(`#${panelId} button[aria-expanded]`).first()
  await page.keyboard.press("Tab")
  await expect(question).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(question).toHaveAttribute("aria-expanded", "true")
})
