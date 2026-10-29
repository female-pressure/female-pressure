import { test, expect, type Page } from "@playwright/test"
import { personas } from "./helpers"

const persona = /Pronouns Tester/
const workField = "3d modeling"
const filtered = /workfields=3d(\+|%20)modeling/

const open = (page: Page) => page.goto("/search", { waitUntil: "networkidle" })
const filterButton = (page: Page) =>
  page.getByRole("button", { name: /^work field/ })
const checkbox = (page: Page) =>
  page.getByRole("checkbox", { name: workField, exact: true })
const filterSearch = (page: Page) =>
  page.getByPlaceholder("search for a work field")

test("a search term finds a member and leads to the profile", async ({
  page,
}) => {
  await open(page)
  await page
    .getByPlaceholder("search for name, location, work field, or music genre")
    .fill("Pronouns Tester")
  await page.getByRole("link", { name: persona }).click()
  await expect(page).toHaveURL(`/p/${personas.member.slug}`)
})

test("a work field filter lists the members with it", async ({ page }) => {
  await open(page)
  await filterButton(page).click()
  await filterSearch(page).fill("3d")
  await checkbox(page).click()
  // "show n results" is the phone sheet's; on a desktop the button closes it
  await filterButton(page).click()
  await expect(filterButton(page)).toHaveAttribute("aria-expanded", "false")

  await expect(page).toHaveURL(filtered)
  await expect(page.getByText(/^\d+ results? for$/)).toBeVisible()
  await expect(page.getByRole("link", { name: persona })).toBeVisible()
})

test("the filter works by keyboard: Space ticks, Enter keeps, Escape undoes", async ({
  page,
}) => {
  await open(page)
  await filterButton(page).focus()
  await page.keyboard.press("Enter")
  await expect(filterButton(page)).toHaveAttribute("aria-expanded", "true")
  await page.keyboard.type("3d")
  await checkbox(page).focus()
  await page.keyboard.press("Space")
  await expect(checkbox(page)).toHaveAttribute("aria-checked", "true")
  await page.keyboard.press("Enter")
  await expect(filterButton(page)).toHaveAttribute("aria-expanded", "false")
  await expect(page).toHaveURL(filtered)

  // the filter's own search starts empty again
  await filterButton(page).focus()
  await page.keyboard.press("Enter")
  await page.keyboard.type("3d")
  await checkbox(page).focus()
  await page.keyboard.press("Space")
  await expect(checkbox(page)).toHaveAttribute("aria-checked", "false")
  await page.keyboard.press("Escape")
  await expect(filterButton(page)).toHaveAttribute("aria-expanded", "false")
  await expect(page).toHaveURL(filtered)
})
