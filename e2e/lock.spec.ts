import {
  test,
  expect,
  type Browser,
  type BrowserContext,
  type Page,
} from "@playwright/test"
import {
  lockInOtherTabNote,
  lockTakenError,
  lockTakenNote,
  recordLockedError,
} from "@/lib/validation/errorMessages"
import { clearLock, closeDb, expireLock } from "./db"
import { logIn, personas } from "./helpers"

// not the persona member: auth.spec leaves a lock on that one
const memberId = "2"
const panelPath = `/admin/admin-members?member=${memberId}&panel=account`

// one member, so one test at a time
test.describe.configure({ mode: "serial" })

const contexts: BrowserContext[] = []

test.afterEach(async () => {
  await Promise.all(contexts.splice(0).map((context) => context.close()))
  await clearLock(memberId)
})

test.afterAll(() => closeDb())

// a browser of its own per admin, with the project's settings
async function adminContext(browser: Browser, email: string) {
  const { baseURL, timezoneId, locale } = test.info().project.use
  const context = await browser.newContext({ baseURL, timezoneId, locale })
  contexts.push(context)
  await logIn(await context.newPage(), email)
  return context
}

async function openPanel(context: BrowserContext) {
  const page = await context.newPage()
  await page.goto(panelPath, { waitUntil: "networkidle" })
  return page
}

const comment = (page: Page) => page.getByRole("textbox", { name: "comment" })

test("a member another admin has open is refused", async ({ browser }) => {
  const a = await openPanel(
    await adminContext(browser, personas.superadmin.email)
  )
  await expect(comment(a)).toBeEditable()

  const b = await openPanel(
    await adminContext(browser, personas.secondAdmin.email)
  )
  await expect(b.getByText(recordLockedError)).toBeVisible()
  await expect(comment(b)).toHaveCount(0)
})

test("closing the panel releases the lock", async ({ browser }) => {
  const a = await openPanel(
    await adminContext(browser, personas.superadmin.email)
  )
  await expect(comment(a)).toBeEditable()
  const released = a.waitForResponse(
    (response) =>
      response.url().includes(`/api/admin/member/${memberId}/lock`) &&
      response.request().method() === "DELETE"
  )
  await a.getByRole("button", { name: "back to admin members table" }).click()
  await released

  const b = await openPanel(
    await adminContext(browser, personas.secondAdmin.email)
  )
  await expect(comment(b)).toBeEditable()
})

test("a second window of the same admin takes over, and hands back", async ({
  browser,
}) => {
  const context = await adminContext(browser, personas.superadmin.email)
  const first = await openPanel(context)
  await expect(comment(first)).toBeEditable()

  const second = await openPanel(context)
  await expect(comment(second)).toBeEditable()
  await expect(first.getByText(lockInOtherTabNote)).toBeVisible()
  await expect(comment(first)).not.toBeEditable()

  await first.getByRole("button", { name: "edit here" }).click()
  await expect(comment(first)).toBeEditable()
  await expect(second.getByRole("button", { name: "edit here" })).toBeVisible()
  await expect(comment(second)).not.toBeEditable()
})

test("a lock taken meanwhile turns the panel read-only", async ({
  browser,
}) => {
  const a = await openPanel(
    await adminContext(browser, personas.superadmin.email)
  )
  await expect(comment(a)).toBeEditable()

  await expireLock(memberId)
  const b = await openPanel(
    await adminContext(browser, personas.secondAdmin.email)
  )
  await expect(comment(b)).toBeEditable()

  await comment(a).fill("typed after the lock was taken")
  await expect(a.getByText(lockTakenError)).toBeVisible()
  await expect(a.getByText(lockTakenNote, { exact: true })).toBeVisible()
  await expect(comment(a)).not.toBeEditable()
})
