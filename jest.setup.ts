// The /jest-globals entry (rather than the package root) extends, at
// runtime, the `expect` exported by @jest/globals — the same object Jest
// injects as the global — which is the one this repo's tests import.
import "@testing-library/jest-dom/jest-globals"

// link tokens need a key; the one Andreas's fp_admin.get_etoken examples used
process.env.LINK_TOKEN_KEY ??= "00112233445566778899aabbccddeeff"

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
