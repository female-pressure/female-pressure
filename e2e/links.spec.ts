import { test, expect } from "@playwright/test"

test("a url fragment opens that links category", async ({ page }) => {
  await page.goto("/links", { waitUntil: "networkidle" })
  const panelId = await page
    .locator("[aria-controls$='-links']")
    .first()
    .getAttribute("aria-controls")
  expect(panelId).not.toBeNull()
  const key = String(panelId).replace(/-links$/, "")

  // a fresh load, not a fragment change on the open page
  await page.goto("about:blank")
  await page.goto(`/links#${key}`, { waitUntil: "networkidle" })
  await expect(page.locator(`[aria-controls='${panelId}']`)).toHaveAttribute(
    "aria-expanded",
    "true"
  )
})
