import { test, expect } from "@playwright/test"
import { sessionEndedError } from "@/lib/validation/errorMessages"
import { clearLock, closeDb } from "./db"
import { logIn, personas, TEST_PASSWORD } from "./helpers"

test.afterAll(() => closeDb())

const wrongPassword =
  "username / password combo does not exist. please try again."

test("the login page logs in and leads home", async ({ page }) => {
  await page.goto("/member/login", { waitUntil: "networkidle" })
  const main = page.getByRole("main")
  await main.getByLabel("email / username").fill(personas.member.email)
  await main.getByLabel("password").fill(TEST_PASSWORD)
  await main.getByRole("button", { name: "log in" }).click()

  await expect(page).toHaveURL("/")
  await expect(page.getByRole("button", { name: "member menu" })).toBeVisible()
})

test("a wrong password shows the error and logs nobody in", async ({
  page,
}) => {
  await page.goto("/member/login", { waitUntil: "networkidle" })
  const main = page.getByRole("main")
  await main.getByLabel("email / username").fill(personas.member.email)
  await main.getByLabel("password").fill("not-the-password")
  await main.getByRole("button", { name: "log in" }).click()

  await expect(main.getByText(wrongPassword)).toBeVisible()
  await expect(page).toHaveURL("/member/login")
  await expect(page.getByRole("button", { name: "member menu" })).toHaveCount(0)
})

test("the header login stays on the page", async ({ page }) => {
  await page.goto("/faq", { waitUntil: "networkidle" })
  await page.getByRole("button", { name: "login" }).click()
  await page
    .getByLabel("email / username")
    .filter({ visible: true })
    .fill(personas.member.email)
  await page
    .getByLabel("password")
    .filter({ visible: true })
    .fill(TEST_PASSWORD)
  await page
    .getByRole("button", { name: "log in" })
    .filter({ visible: true })
    .click()

  await expect(page.getByRole("button", { name: "member menu" })).toBeVisible()
  await expect(page).toHaveURL("/faq")
})

test("logging out on a one-time link page leads home", async ({ page }) => {
  await logIn(page, personas.member.email)
  await page.goto("/member/reset-password", { waitUntil: "networkidle" })
  await page.getByRole("button", { name: "member menu" }).click()
  await page.getByRole("button", { name: "log out" }).click()

  await expect(page).toHaveURL("/")
  await expect(page.getByRole("button", { name: "login" })).toBeVisible()
})

// member 3: the persona member and member 2 are other specs' own
test("an ended session in the admin area keeps the typed text", async ({
  page,
  context,
}) => {
  await logIn(page, personas.superadmin.email)
  try {
    await page.goto("/admin/admin-members?member=3&panel=account", {
      waitUntil: "networkidle",
    })
    const comment = page.getByRole("textbox", { name: "comment" })
    await expect(comment).toBeEditable()

    await context.clearCookies()
    await comment.fill("typed after the session ended")

    await expect(page.getByText(sessionEndedError)).toBeVisible()
    await expect(comment).toHaveValue("typed after the session ended")
  } finally {
    await clearLock("3")
  }
})
