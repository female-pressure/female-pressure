import { test, expect, type Page } from "@playwright/test"
import {
  firstNameRequiredError,
  profileLockedMessage,
} from "@/lib/validation/errorMessages"
import {
  addAliases,
  clearLock,
  closeDb,
  getMaximum,
  memberIdByEmail,
  removeAliases,
  setMaximum,
} from "./db"
import { logIn, personas } from "./helpers"

let memberId: string

// one member, so one test at a time
test.describe.configure({ mode: "serial" })
test.use({ storageState: personas.member.state })
test.beforeAll(async () => {
  memberId = await memberIdByEmail(personas.member.email)
})
test.afterAll(() => closeDb())

const open = (page: Page) =>
  page.goto("/member/profile-settings", { waitUntil: "networkidle" })
const nickname = (page: Page) => page.getByRole("textbox", { name: "nickname" })
const save = (page: Page) => page.getByRole("button", { name: "save changes" })
const toBottom = (page: Page) =>
  page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
const saved = "profile updated successfully"

test("saves a change and keeps it after a reload", async ({ page }) => {
  await open(page)
  const before = await nickname(page).inputValue()
  const changed = `e2e ${Date.now().toString(36)}`

  await nickname(page).fill(changed)
  await save(page).click()
  await expect(page.getByText(saved)).toBeVisible()
  await page.reload({ waitUntil: "networkidle" })
  await expect(nickname(page)).toHaveValue(changed)

  await nickname(page).fill(before)
  await save(page).click()
  await expect(page.getByText(saved)).toBeVisible()
})

test("an empty first name blocks the save and leads to the field", async ({
  page,
}) => {
  await open(page)
  const firstName = page.locator("#firstName")
  await firstName.fill("")
  await firstName.blur()

  await expect(page.getByText(firstNameRequiredError)).toBeVisible()
  await expect(save(page)).toBeDisabled()

  await toBottom(page)
  await expect(firstName).not.toBeInViewport()
  await page
    .locator("p", { hasText: "before saving" })
    .getByRole("button", { name: "first name" })
    .click()
  await expect(firstName).toBeInViewport()
})

test("a profile over a lowered maximum says so at the field", async ({
  page,
}) => {
  const aliases = ["e2e alias one", "e2e alias two"]
  const maximum = await getMaximum("alias")
  await addAliases(memberId, aliases)
  await setMaximum("alias", 1)
  try {
    await open(page)
    await nickname(page).fill(`e2e ${Date.now().toString(36)}`)
    await toBottom(page)
    await save(page).click()

    await expect(
      page.getByText("you can have a maximum of 1 alias.")
    ).toBeVisible()
    await expect(page.locator('[data-field="aliases"]')).toBeInViewport()
  } finally {
    await setMaximum("alias", maximum)
    await removeAliases(memberId, aliases)
  }
})

test("at the work field maximum the picker refuses more", async ({ page }) => {
  // the seeded member has one work field, 3d modeling
  const maximum = await getMaximum("work field", "fieldsgenres_conn")
  await setMaximum("work field", 1, "fieldsgenres_conn")
  try {
    await open(page)
    await page
      .getByRole("button", { name: "maximum number of work fields reached" })
      .click()

    const hint = page.getByText("remove a work field to add another one")
    const search = page.getByPlaceholder("search for a work field")
    await expect(hint).toBeVisible()
    await expect(search).toHaveCount(0)

    // its group opens by itself, and the other boxes in it are unavailable
    const selected = page.getByRole("checkbox", { name: "3d modeling" })
    const other = selected
      .locator("xpath=../..")
      .getByRole("checkbox", { checked: false })
      .first()
    await expect(other).toHaveAttribute("aria-disabled", "true")
    await other.click({ force: true })
    await expect(other).toHaveAttribute("aria-checked", "false")

    await selected.click()
    await expect(search).toBeVisible()
    await expect(hint).toHaveCount(0)
    await expect(other).not.toHaveAttribute("aria-disabled", "true")
  } finally {
    await setMaximum("work field", maximum, "fieldsgenres_conn")
  }
})

test("an admin editing the profile locks the form", async ({
  page,
  browser,
}) => {
  const { baseURL } = test.info().project.use
  const admin = await browser.newContext({ baseURL })
  try {
    const adminPage = await admin.newPage()
    await logIn(adminPage, personas.superadmin.email)
    const locked = await adminPage.request.post(
      `/api/admin/member/${memberId}/lock`
    )
    expect(locked.ok()).toBe(true)

    await open(page)
    await expect(page.getByText(profileLockedMessage)).toBeVisible()
    await expect(nickname(page)).toBeDisabled()
  } finally {
    await admin.close()
    await clearLock(memberId)
  }
})
