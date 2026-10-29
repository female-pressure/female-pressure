/**
 * @jest-environment node
 */
import { describe, expect, it, jest, beforeAll, afterAll } from "@jest/globals"
import { NextRequest } from "next/server"
import type { Role } from "@/interfaces/Role"
import type AdminLevel from "@/interfaces/AdminLevel"
import { ADMIN_SECTION_MIN_LEVEL } from "@/lib/adminAccess"
import { admin, anonymous, member } from "./personas"
import type { AuthMock } from "./personas"

const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

// requireAdminSection calls auth inside auth-server, where a mocked auth would
// not reach it; this is the same check against the mock, as in admin.test.ts
jest.mock("@/lib/auth-server", () => {
  const { NextResponse } =
    jest.requireActual<typeof import("next/server")>("next/server")
  const { hasAdminLevel, ADMIN_SECTION_MIN_LEVEL } =
    jest.requireActual<typeof import("@/lib/adminAccess")>("@/lib/adminAccess")
  const { notLoggedInProblem } =
    jest.requireActual<typeof import("@/lib/sessionEnded")>(
      "@/lib/sessionEnded"
    )
  const auth = jest.fn()
  return {
    auth,
    requireAdminSection: async (section: string) => {
      const session = (await auth()) as {
        user?: { memberId?: string; role?: Role }
      } | null
      if (!session?.user?.memberId) {
        return {
          denied: NextResponse.json(
            { error: notLoggedInProblem },
            { status: 401 }
          ),
          session: null,
        }
      }
      const minimum =
        ADMIN_SECTION_MIN_LEVEL[section as keyof typeof ADMIN_SECTION_MIN_LEVEL]
      if (!hasAdminLevel(session.user.role, minimum)) {
        return {
          denied: NextResponse.json(
            { error: "not authorized" },
            { status: 403 }
          ),
          session: null,
        }
      }
      return { denied: null, session, adminMemberId: session.user.memberId }
    },
  }
})

type Section = keyof typeof ADMIN_SECTION_MIN_LEVEL
type Method = "GET" | "POST" | "PUT" | "PATCH" | "DELETE"
type Handler = (req: NextRequest, context: never) => Promise<Response>

// every admin route and the section its guard names. ids that do not exist and
// empty bodies, so a call that passes the guard stops at validation or not found
const missing = "999999999"
const routes: [
  path: string,
  load: () => Promise<Partial<Record<Method, unknown>>>,
  section: Section,
  params?: Record<string, string>,
][] = [
  ["events", () => import("@/app/api/admin/events/route"), "edit-pages"],
  [
    "join-requests",
    () => import("@/app/api/admin/join-requests/route"),
    "join-requests",
  ],
  [
    "join-requests/[memberId]",
    () => import("@/app/api/admin/join-requests/[memberId]/route"),
    "join-requests",
    { memberId: missing },
  ],
  [
    "join-requests/[memberId]/approve",
    () => import("@/app/api/admin/join-requests/[memberId]/approve/route"),
    "join-requests",
    { memberId: missing },
  ],
  [
    "join-requests/[memberId]/decline",
    () => import("@/app/api/admin/join-requests/[memberId]/decline/route"),
    "join-requests",
    { memberId: missing },
  ],
  [
    "link-categories",
    () => import("@/app/api/admin/link-categories/route"),
    "edit-catalogs",
  ],
  ["link-check", () => import("@/app/api/admin/link-check/route"), "info-area"],
  [
    "link-check/apply-redirect",
    () => import("@/app/api/admin/link-check/apply-redirect/route"),
    "edit-pages",
  ],
  [
    "link-check/replacement",
    () => import("@/app/api/admin/link-check/replacement/route"),
    "info-area",
  ],
  ["links", () => import("@/app/api/admin/links/route"), "edit-pages"],
  [
    "mailing-list-requests/[memberId]/complete",
    () =>
      import("@/app/api/admin/mailing-list-requests/[memberId]/complete/route"),
    "member-updates",
    { memberId: missing },
  ],
  ["maximums", () => import("@/app/api/admin/maximums/route"), "edit-catalogs"],
  [
    "member-link-check/apply-redirect",
    () => import("@/app/api/admin/member-link-check/apply-redirect/route"),
    "info-area",
  ],
  [
    "member-search",
    () => import("@/app/api/admin/member-search/route"),
    "edit-pages",
  ],
  [
    "member/[memberId]",
    () => import("@/app/api/admin/member/[memberId]/route"),
    "admin-members",
    { memberId: missing },
  ],
  [
    "member/[memberId]/comment",
    () => import("@/app/api/admin/member/[memberId]/comment/route"),
    "join-requests",
    { memberId: missing },
  ],
  [
    "member/[memberId]/lock",
    () => import("@/app/api/admin/member/[memberId]/lock/route"),
    "join-requests",
    { memberId: missing },
  ],
  [
    "music-genres",
    () => import("@/app/api/admin/music-genres/route"),
    "edit-catalogs",
  ],
  ["podcast", () => import("@/app/api/admin/podcast/route"), "edit-pages"],
  [
    "podcast/[number]/[isSpecial]",
    () => import("@/app/api/admin/podcast/[number]/[isSpecial]/route"),
    "edit-pages",
    { number: missing, isSpecial: "false" },
  ],
  [
    "podcast/cover-preview",
    () => import("@/app/api/admin/podcast/cover-preview/route"),
    "edit-pages",
  ],
  [
    "podcast/fetch",
    () => import("@/app/api/admin/podcast/fetch/route"),
    "edit-pages",
  ],
  [
    "podcast/refetch",
    () => import("@/app/api/admin/podcast/refetch/route"),
    "edit-pages",
  ],
  [
    "press-review",
    () => import("@/app/api/admin/press-review/route"),
    "edit-pages",
  ],
  ["projects", () => import("@/app/api/admin/projects/route"), "edit-pages"],
  ["pronouns", () => import("@/app/api/admin/pronouns/route"), "edit-catalogs"],
  [
    "set-disclose-level",
    () => import("@/app/api/admin/set-disclose-level/route"),
    "admin-members",
  ],
  [
    "work-fields",
    () => import("@/app/api/admin/work-fields/route"),
    "edit-catalogs",
  ],
]

const methods: Method[] = ["GET", "POST", "PUT", "PATCH", "DELETE"]
const tiers: AdminLevel[] = ["approval", "admin", "superadmin"]

// one suite per file: the pool can only end once
dbTests("admin routes", () => {
  let db: typeof import("@/db/db")
  let auth: AuthMock
  let adminId: string

  beforeAll(async () => {
    db = await import("@/db/db")
    ;({ auth } = (await import("@/lib/auth-server")) as unknown as {
      auth: AuthMock
    })
    ;[{ member_id: adminId }] = await db.runQuery<{ member_id: string }>(
      `SELECT member_id::text FROM members WHERE admin_status = 'superadmin'
        ORDER BY member_id LIMIT 1`
    )
  })

  afterAll(async () => {
    await db?.pool?.end()
  })

  describe("who gets past the guard", () => {
    const handlers: [string, Method, Section, Handler, object][] = []

    beforeAll(async () => {
      for (const [path, load, section, params] of routes) {
        const routeModule = await load()
        for (const method of methods) {
          const handler = routeModule[method]
          if (typeof handler === "function") {
            handlers.push([
              path,
              method,
              section,
              handler as Handler,
              { params: Promise.resolve(params ?? {}) },
            ])
          }
        }
      }
    })

    const call = (
      path: string,
      method: Method,
      handler: Handler,
      context: object
    ) =>
      handler(
        new NextRequest(`http://test.local/api/admin/${path}`, {
          method,
          // projects reads a form on POST and PUT
          body:
            method === "GET"
              ? undefined
              : path === "projects" && method !== "DELETE"
                ? new FormData()
                : "{}",
        }),
        context as never
      )

    it("finds every handler of the 28 routes", () => {
      expect(routes).toHaveLength(28)
      expect(handlers).toHaveLength(49)
    })

    it("answers 401 to anyone not logged in", async () => {
      auth.mockResolvedValue(anonymous)
      const wrong: string[] = []
      for (const [path, method, , handler, context] of handlers) {
        const { status } = await call(path, method, handler, context)
        if (status !== 401) {
          wrong.push(`${method} ${path}: ${status}`)
        }
      }
      expect(wrong).toEqual([])
    })

    it("answers 403 to a member", async () => {
      auth.mockResolvedValue(member({ memberId: adminId }))
      const wrong: string[] = []
      for (const [path, method, , handler, context] of handlers) {
        const { status } = await call(path, method, handler, context)
        if (status !== 403) {
          wrong.push(`${method} ${path}: ${status}`)
        }
      }
      expect(wrong).toEqual([])
    })

    it("answers 403 to the admin tier just below the section's", async () => {
      const wrong: string[] = []
      for (const [path, method, section, handler, context] of handlers) {
        const required = tiers.indexOf(ADMIN_SECTION_MIN_LEVEL[section])
        if (required === 0) {
          continue
        }
        auth.mockResolvedValue(
          admin({ memberId: adminId, role: tiers[required - 1] })
        )
        const { status } = await call(path, method, handler, context)
        if (status !== 403) {
          wrong.push(`${method} ${path}: ${status}`)
        }
      }
      expect(wrong).toEqual([])
    })

    it("lets the section's own tier past the guard", async () => {
      const wrong: string[] = []
      for (const [path, method, section, handler, context] of handlers) {
        auth.mockResolvedValue(
          admin({ memberId: adminId, role: ADMIN_SECTION_MIN_LEVEL[section] })
        )
        const { status } = await call(path, method, handler, context)
        if (status === 401 || status === 403) {
          wrong.push(`${method} ${path}: ${status}`)
        }
      }
      expect(wrong).toEqual([])
    })
  })

  // the two apply-redirect routes let lower tiers in and check for superadmin
  // inside: only hers touches member profiles
  describe("apply-redirect below superadmin leaves member profiles alone", () => {
    let profileMember: string
    const suffix = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
    const link = `https://example.test/gated-old-${suffix}`
    const target = `https://example.test/gated-new-${suffix}`
    const name = `gating test ${suffix}`

    beforeAll(async () => {
      ;[{ member_id: profileMember }] = await db.runQuery<{
        member_id: string
      }>(
        `SELECT member_id::text FROM members WHERE email = 'pronouns@example.test'`
      )
      // the link on a member profile and in the catalog, redirecting elsewhere
      await db.runQuery(
        `INSERT INTO names (member_id, name_type, rank, web_link)
       SELECT $1, 'link', max(rank) + 1, $2 FROM names
        WHERE member_id = $1 AND name_type = 'link'`,
        [profileMember, link]
      )
      await db.runQuery(
        `INSERT INTO links (category, link_name, link)
       SELECT category, $2, $1 FROM categories ORDER BY category LIMIT 1`,
        [link, name]
      )
      await db.runQuery(
        `INSERT INTO linkchecks (link, status, location, check_ts, check_from, since)
       VALUES ($1, 301, $2, now() - interval '1 hour', 'server', current_date)`,
        [link, target]
      )
    })

    afterAll(async () => {
      await db.runQuery(
        `DELETE FROM names WHERE member_id = $1 AND web_link = ANY($2::text[])`,
        [profileMember, [link, target]]
      )
      await db.runQuery(`DELETE FROM links WHERE link_name = $1`, [name])
      await db.runQuery(
        `DELETE FROM linkcheck_changes WHERE link = ANY($1::text[])`,
        [[link, target]]
      )
      await db.runQuery(`DELETE FROM linkchecks WHERE link = ANY($1::text[])`, [
        [link, target],
      ])
    })

    const onProfile = async (value: string) =>
      (
        await db.runQuery<{ n: string }>(
          `SELECT count(*)::text AS n FROM names
          WHERE member_id = $1 AND web_link = $2`,
          [profileMember, value]
        )
      )[0].n === "1"

    const post = (body: object) =>
      new NextRequest("http://test.local/api/admin/apply-redirect", {
        method: "POST",
        body: JSON.stringify(body),
      })

    it("refuses an approval admin a redirect that is not cosmetic", async () => {
      const { POST } =
        await import("@/app/api/admin/member-link-check/apply-redirect/route")
      auth.mockResolvedValue(admin({ memberId: adminId, role: "approval" }))
      const response = await POST(post({ link }))
      expect(response.status).toBe(403)
      expect(await onProfile(link)).toBe(true)
    })

    it("lets an admin rewrite the content only", async () => {
      const { POST } =
        await import("@/app/api/admin/link-check/apply-redirect/route")
      auth.mockResolvedValue(admin({ memberId: adminId, role: "admin" }))
      const response = await POST(post({ link }))
      expect(response.status).toBe(200)

      const [{ link: catalogLink }] = await db.runQuery<{ link: string }>(
        `SELECT link FROM links WHERE link_name = $1`,
        [name]
      )
      expect(catalogLink).toBe(target)
      expect(await onProfile(link)).toBe(true)
      expect(await onProfile(target)).toBe(false)
    })
  })
})
