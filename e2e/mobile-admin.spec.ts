import { test, expect, type Page } from "@playwright/test"
import { closeDb, createApplicant, deleteMember } from "./db"
import { personas } from "./helpers"

test.use({ storageState: personas.superadmin.state })
test.afterAll(() => closeDb())

test("the member menu leads to the info area", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" })
  await page.getByRole("button", { name: "member menu" }).click()
  await page.getByRole("link", { name: "admin area" }).click()
  await expect(
    page.getByRole("heading", { name: "admin info area" })
  ).toBeVisible()
})

// a tile link is named "<title>: <value>"
const tileLink = (page: Page, title: string) =>
  page.getByRole("link", { name: new RegExp(`^${title}:`) })

test("the info area shows tiles without statistics", async ({ page }) => {
  await page.goto("/admin/info-area", { waitUntil: "networkidle" })

  await expect(tileLink(page, "pending join requests")).toBeVisible()
  await expect(page.getByText("top 3 work fields")).toBeHidden()
  await expect(
    page.getByText("new profiles vs deleted profiles over time")
  ).toBeHidden()

  // their pages aren't made for phones
  for (const title of [
    "mailing list requests",
    "members",
    "deceased members",
  ]) {
    await expect(
      page
        .locator("article")
        .getByText(title, { exact: true })
        .filter({ visible: true })
    ).toBeVisible()
    await expect(tileLink(page, title)).toHaveCount(0)
  }
})

test.describe("pending join requests", () => {
  let memberId: string

  test.beforeAll(async () => {
    memberId = await createApplicant(
      `e2e-mobile-${Date.now()}@example.test`,
      "Mobile"
    )
  })
  test.afterAll(() => deleteMember(memberId))

  test("show as cards that lock nothing", async ({ page }) => {
    const lockRequests: string[] = []
    page.on("request", (request) => {
      if (request.url().includes("/lock")) {
        lockRequests.push(request.url())
      }
    })

    await page.goto("/admin/join-requests/pending-join-requests", {
      waitUntil: "networkidle",
    })

    const card = page
      .getByRole("listitem")
      .filter({ has: page.getByRole("heading", { name: "E2e Mobile" }) })
    await expect(card).toBeVisible()
    await expect(page.getByRole("button", { name: /E2e Mobile/ })).toBeHidden()

    await card.getByRole("heading").click()
    await card.getByText("join motive · gender details").click()
    await expect(card.getByText("join motive", { exact: true })).toBeVisible()

    expect(lockRequests).toEqual([])
  })
})
