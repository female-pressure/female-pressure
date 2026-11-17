import { test, expect } from "@playwright/test"
import { clearLock, closeDb, memberIdByEmail, prepareApplicant } from "./db"
import { personas } from "./helpers"

// the seed's synthetic applicant
const applicant = { email: "applicant@example.test", name: /Applicant Tester/ }

test.use({ storageState: personas.superadmin.state })
test.afterAll(() => closeDb())

test("an approved join request moves to pending accounts", async ({ page }) => {
  const memberId = await memberIdByEmail(applicant.email)
  await prepareApplicant(memberId)
  try {
    await page.goto("/admin/join-requests/pending-join-requests", {
      waitUntil: "networkidle",
    })
    const request = page.getByRole("button", { name: applicant.name })
    await request.click()
    const approve = page.getByRole("button", { name: "approve", exact: true })
    await expect(approve).toBeEnabled()
    await approve.click()
    await expect(request).toHaveCount(0)

    await page.goto("/admin/join-requests/pending-accounts", {
      waitUntil: "networkidle",
    })
    await expect(
      page.getByRole("button", { name: applicant.name })
    ).toBeVisible()
  } finally {
    await clearLock(memberId)
  }
})
