import { test, expect } from "@playwright/test"
import { personas } from "./helpers"

test.use({ storageState: personas.superadmin.state })

test("a display name opens the profile in a new tab, not the settings", async ({
  page,
  context,
}) => {
  const lockRequests: string[] = []
  page.on("request", (request) => {
    if (request.url().includes("/lock")) {
      lockRequests.push(request.url())
    }
  })

  await page.goto("/admin/admin-members", { waitUntil: "networkidle" })
  await page.getByPlaceholder(/^search members/).fill(personas.member.email)
  const link = page.getByRole("link", { name: "Pronouns Tester", exact: true })
  await expect(link).toHaveAttribute("href", `/admin/p/${personas.member.slug}`)
  await expect(link).toHaveAttribute("target", "_blank")

  const [profile] = await Promise.all([
    context.waitForEvent("page"),
    link.click(),
  ])
  await expect(profile).toHaveURL(`/admin/p/${personas.member.slug}`)
  expect(lockRequests).toEqual([])
})
