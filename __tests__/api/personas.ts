// Session-shaped mock builders for `@/lib/auth-server`'s `auth()`. Mirrors the
// real `Session` / `SessionUser` interfaces defined in src/lib/auth-server.ts
// (auth() returns `Session | null`; anonymous is `null`, not an object with an
// empty user). memberId/slug default to placeholder values — tests should
// override them with real seeded ids/slugs queried from fp_test at runtime,
// never hard-coded fixture ids.
//
// This file is shared, importable helper infra rather than a route test, but
// this repo's Jest config (jest.config.ts, out of this task's scope to
// change) uses Jest's default testMatch, which treats *every* .ts file under
// __tests__/ as its own suite — the same reason __tests__/lib/search.ts
// carries real tests despite its name. So this file carries a couple of
// trivial self-checks below to satisfy "a suite must contain a test",
// alongside its real job of exporting `anonymous`/`member`/`admin` for every
// other file in this directory.
import { describe, expect, it, jest } from "@jest/globals"
import type { Role } from "@/interfaces/Role"

// The anonymous contract: `auth()` resolves to `null` when there is no cookie,
// no session row, an expired session, or the member behind the session no
// longer exists — see src/lib/auth-server.ts's auth().
export const anonymous = null

// Derived from auth() itself rather than re-declared, so a change to the real
// Session shape (the `sessionToken` requirement was added by one) breaks here
// instead of in every route test that builds a session.
type Session = NonNullable<
  Awaited<ReturnType<typeof import("@/lib/auth-server").auth>>
>

interface SessionUserOverrides {
  memberId?: string
  slug?: string
  role?: Role
  isAdmin?: boolean
  email?: string
  name?: string
}

function buildSession(defaults: Required<SessionUserOverrides>) {
  return (overrides: SessionUserOverrides = {}): Session => ({
    user: { ...defaults, ...overrides },
    // auth() only ever returns a Session it built from a cookie, so the token
    // is always present. The value is never read back by the routes.
    sessionToken: "test-session-token",
  })
}

export const member = buildSession({
  memberId: "0",
  slug: "placeholder-member",
  role: "member",
  isAdmin: false,
  email: "member@example.test",
  name: "member@example.test",
})

export const admin = buildSession({
  memberId: "0",
  slug: "placeholder-admin",
  role: "admin",
  isAdmin: true,
  email: "admin@example.test",
  name: "admin@example.test",
})

// Shared type for the mocked `auth` binding every route test file pulls out
// of `jest.mock("@/lib/auth-server", () => ({ auth: jest.fn() }))`. Typing it
// as plain `jest.Mock` makes `.mockResolvedValue(...)` reject every real
// argument (its parameter type collapses to `never` without a signature), and
// destructuring the dynamically-imported module straight into a `jest.Mock`
// variable doesn't type-check either (the import's real type is the
// unmocked `() => Promise<Session | null>` function). Casting through this
// alias at the import site keeps both the assignment and the later
// `.mockResolvedValue(...)` calls type-safe.
export type AuthMock = jest.MockedFunction<
  typeof import("@/lib/auth-server").auth
>

describe("api test personas", () => {
  it("anonymous is null, matching auth()'s real anonymous contract", () => {
    expect(anonymous).toBeNull()
  })

  it("member() defaults to a non-admin session and accepts overrides", () => {
    expect(member().user.isAdmin).toBe(false)
    expect(member({ memberId: "42", slug: "member-42" }).user).toMatchObject({
      memberId: "42",
      slug: "member-42",
      isAdmin: false,
    })
  })

  it("admin() defaults to an admin session and accepts overrides", () => {
    expect(admin().user.isAdmin).toBe(true)
    expect(admin({ memberId: "7", role: "superadmin" }).user).toMatchObject({
      memberId: "7",
      role: "superadmin",
      isAdmin: true,
    })
  })
})
