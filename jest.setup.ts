// The /jest-globals entry (rather than the package root) extends, at
// runtime, the `expect` exported by @jest/globals — the same object Jest
// injects as the global — which is the one this repo's tests import.
import "@testing-library/jest-dom/jest-globals"
import type { expect } from "@jest/globals"
import type { TestingLibraryMatchers } from "@testing-library/jest-dom/matchers"

// Safety net: the DB_TESTS-gated suites (__tests__/db, __tests__/api)
// connect to whatever PGDATABASE points at and mutate it, and everything
// about them assumes the disposable fp_test fixtures. Forgetting
// PGDATABASE=fp_test silently runs them against the dev database instead —
// fail fast rather than let that happen. DB_TESTS_DEV_DB_OK=1 overrides the
// guard as a deliberate opt-in; assertions that assume the fixtures won't hold.
if (
  process.env.DB_TESTS === "1" &&
  process.env.PGDATABASE !== "fp_test" &&
  process.env.DB_TESTS_DEV_DB_OK !== "1"
) {
  throw new Error(
    `DB_TESTS=1 requires PGDATABASE=fp_test (got "${process.env.PGDATABASE}"). ` +
      "Run `./dev test-db run`. " +
      "To really run against this database, add DB_TESTS_DEV_DB_OK=1 " +
      "(the suites will write to it)."
  )
}

// Type side of the same wiring. jest-dom 7.0.1's own types/jest-globals.d.ts
// augments `Matchers` with a single type parameter (`Matchers<R>`), but
// Jest 30's `expect` package declares `Matchers<R, T = unknown>` — and
// declaration merging demands identical type parameter lists, so jest-dom's
// augmentation is dropped (silently: skipLibCheck suppresses errors inside
// d.ts files) and `.toBeInTheDocument()` etc. would fail typecheck. This
// re-does the augmentation with the parameter list Jest 30 actually uses;
// `expect` is the module that declares `Matchers` (@jest/expect and
// @jest/globals re-export it), so augmenting it covers the `expect` imported
// from "@jest/globals" everywhere. This block lives here — a regular .ts
// file in the program — rather than in a .d.ts, so a future arity change
// surfaces as a typecheck error instead of being skipLibCheck'd away. Drop
// it once a jest-dom release fixes its jest-globals typing for Jest 30.
declare module "expect" {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface Matchers<
    R extends void | Promise<void>,
    T = unknown,
  > extends TestingLibraryMatchers<
    ReturnType<typeof expect.stringContaining>,
    R
  > {}
}
