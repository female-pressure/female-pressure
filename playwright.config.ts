import { defineConfig, devices } from "@playwright/test"

// runs against the production build, which ./dev e2e and ci start beforehand
export default defineConfig({
  testDir: "e2e",
  outputDir: "e2e/test-results",
  timeout: 30_000,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI
    ? [
        ["html", { outputFolder: "e2e/playwright-report", open: "never" }],
        ["line"],
      ]
    : "line",
  use: {
    baseURL: process.env.E2E_BASE_URL ?? "http://localhost:3001",
    // far from the server's Europe/Berlin, so dates rendered on both sides
    // differ and a mismatch shows as a hydration error
    timezoneId: "Pacific/Auckland",
    locale: "en-US",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "setup", testMatch: /auth\.setup\.ts/ },
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"] },
      dependencies: ["setup"],
      testIgnore: /mobile-admin\.spec\.ts/,
    },
    {
      name: "phone",
      use: { ...devices["Pixel 7"] },
      dependencies: ["setup"],
      testMatch: /(pages|mobile-admin)\.spec\.ts/,
    },
  ],
})
