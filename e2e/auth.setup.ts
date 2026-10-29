import { test as setup, expect } from "@playwright/test"
import { personas, TEST_PASSWORD } from "./helpers"

for (const persona of Object.values(personas)) {
  setup(`log in as ${persona.email}`, async ({ request }) => {
    const response = await request.post("/api/auth/login", {
      data: { email: persona.email, password: TEST_PASSWORD },
    })
    expect(response.ok()).toBe(true)
    expect(await response.json()).not.toHaveProperty("redirectTo")
    await request.storageState({ path: persona.state })
  })
}
