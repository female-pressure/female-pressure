import { expect, type Page } from "@playwright/test"

// seeded in db/seed/03_members.sql, verified there so they can log in
export const TEST_PASSWORD = "test-password"
export const personas = {
  member: {
    email: "pronouns@example.test",
    slug: "pronouns-tester",
    state: "e2e/.auth/member.json",
  },
  superadmin: {
    email: "member1@example.test",
    state: "e2e/.auth/superadmin.json",
  },
  secondAdmin: {
    email: "admin-only@example.test",
    slug: "admin-only-tester",
    state: "e2e/.auth/second-admin.json",
  },
} as const

// a fresh session in this page's browser context, apart from the shared ones
export async function logIn(page: Page, email: string) {
  const response = await page.request.post("/api/auth/login", {
    data: { email, password: TEST_PASSWORD },
  })
  expect(response.ok()).toBe(true)
  expect(await response.json()).not.toHaveProperty("redirectTo")
}

// images come from the assets folder or server, which ci doesn't have; a
// missing one is not what these tests look for
const ignored = [/^Failed to load resource/]

// console errors (hydration included), uncaught exceptions, and the app's own
// scripts and styles answered with an error
export function collectProblems(page: Page): string[] {
  const problems: string[] = []
  page.on("response", (response) => {
    const url = response.url()
    if (url.includes("/_next/static/") && !response.ok()) {
      const type = response.headers()["content-type"] ?? "no content type"
      problems.push(`${response.status()} (${type}) ${url}`)
    }
  })
  page.on("console", (message) => {
    const text = message.text()
    if (message.type() === "error" && !ignored.some((p) => p.test(text))) {
      problems.push(text)
    }
  })
  page.on("pageerror", (error) => problems.push(error.message))
  return problems
}
