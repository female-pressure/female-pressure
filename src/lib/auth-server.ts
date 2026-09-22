import type { Role } from "@/interfaces/Role"
import type AdminLevel from "@/interfaces/AdminLevel"
import { headers } from "next/headers"
import { NextResponse } from "next/server"
import { forbidden, redirect } from "next/navigation"
import { getMemberById } from "@/db/models/authModel"
import {
  getSessionByToken,
  isSessionExpired,
  sessionNeedsRefresh,
} from "@/db/models/sessionModel"
import { SESSION_COOKIE_NAME, isAdminRole } from "@/lib/auth-plugin"
import { ADMIN_SECTION_MIN_LEVEL, hasAdminLevel } from "@/lib/adminAccess"
import { logError } from "@/lib/log"
import { endedSessionLoginUrl, PATHNAME_HEADER } from "@/lib/returnPath"
import { notLoggedInProblem } from "@/lib/sessionEnded"

export class AuthenticationError extends Error {}

interface SessionUser {
  memberId?: string
  // not optional: a session exists only above 'approved' and slug is null only
  // below admin_only, and update_members refuses those without a display_name,
  // which is what generates slug
  slug: string
  role: Role
  isAdmin: boolean
  email?: string
  name?: string
}

interface Session {
  user: SessionUser
  needsRefresh?: boolean
  // always set: auth() returns null when there is no cookie
  sessionToken: string
}

function parseCookies(cookieHeader: string): Record<string, string> {
  const cookies: Record<string, string> = {}
  cookieHeader.split(";").forEach((cookie) => {
    const [name, ...valueParts] = cookie.trim().split("=")
    if (name) {
      cookies[name] = valueParts.join("=")
    }
  })
  return cookies
}

// next's own errors [notFound, redirect, bailouts] carry a digest, a database
// error does not
const hasDigest = (error: unknown) =>
  typeof (error as { digest?: unknown } | null)?.digest === "string"

/**
 * The current session: looked up in the database, with fresh user data.
 */
export async function auth(): Promise<Session | null> {
  try {
    const hdrs = await headers()
    const cookieHeader = hdrs.get("cookie")

    if (!cookieHeader) {
      return null
    }

    const cookies = parseCookies(cookieHeader)
    const sessionToken = cookies[SESSION_COOKIE_NAME]

    if (!sessionToken) {
      return null
    }

    const dbSession = await getSessionByToken(sessionToken)

    if (!dbSession) {
      return null
    }

    if (isSessionExpired(dbSession)) {
      return null
    }

    // fresh user data: the member may be gone or deactivated by now
    const member = await getMemberById(dbSession.member_id.toString())
    if (!member) {
      return null
    }

    const role = (member.role as Role) || "member"

    // rolling expiration
    const needsRefresh = sessionNeedsRefresh(dbSession)

    return {
      user: {
        memberId: member.memberId,
        slug: member.slug,
        role: role,
        isAdmin: member.isAdmin ?? isAdminRole(role),
        email: member.email,
        name: member.email,
      },
      needsRefresh,
      sessionToken,
    }
  } catch (error) {
    // a failed read is indistinguishable from "no session", and this read sits
    // behind every guarded route, so a database outage signs everyone out at
    // once — logged, or nothing would say so. next's own errors are not
    // failures.
    if (!hasDigest(error)) {
      logError(error)
    }
    return null
  }
}

/**
 * The superadmin rule, with the session for callers that need the acting
 * admin's id. One implementation, so it cannot drift from requireSuperadmin.
 */
export async function requireSuperadminSession() {
  const session = await auth()
  if (!session?.user) {
    return { problem: notLoggedInProblem, session: null }
  }
  if (session.user.role !== "superadmin") {
    return { problem: "not authorized" as const, session: null }
  }
  return { problem: null, session }
}

/**
 * The same rule for server actions: the problem, or null to proceed.
 */
export async function requireSuperadmin() {
  const { problem } = await requireSuperadminSession()
  return problem
}

/**
 * Section guard for admin API routes: 401 when nobody is logged in, 403 when
 * the admin level is below the section's minimum.
 *
 * The level comes from ADMIN_SECTION_MIN_LEVEL, the map the header menu and the
 * section layouts read too, so an endpoint cannot disagree with the menu that
 * offers it. Server actions use requireSuperadmin instead.
 */
export async function requireAdminSection(
  section: keyof typeof ADMIN_SECTION_MIN_LEVEL
) {
  const session = await auth()
  // memberId rather than user: it is what a route needing the admin's id uses
  if (!session?.user?.memberId) {
    return {
      denied: NextResponse.json({ error: notLoggedInProblem }, { status: 401 }),
      session: null,
    }
  }
  if (!hasAdminLevel(session.user.role, ADMIN_SECTION_MIN_LEVEL[section])) {
    return {
      denied: NextResponse.json({ error: "not authorized" }, { status: 403 }),
      session: null,
    }
  }
  return { denied: null, session, adminMemberId: session.user.memberId }
}

/**
 * The path the browser asked for, from the proxy's header: a layout or page
 * cannot read its own url, so a guard needing it for ?next= takes it from here.
 * Null when the request missed the proxy's matcher.
 *
 * Pair it with endedSessionLoginUrl: reaching a guard means the proxy saw a
 * cookie, so a session gone by now expired or was ended — what session=ended
 * tells the login page.
 */
export async function requestedPath() {
  const hdrs = await headers()
  return hdrs.get(PATHNAME_HEADER)
}

/**
 * Page guard for the admin section layouts, mirroring the header menu's
 * canAccess check. Two refusals: nobody logged in goes to the login page, a
 * missing session not a denied one; too low a level gets forbidden().
 *
 * The middleware cannot make that first call — it only sees whether a cookie
 * exists, and an expired session still carries one, so it arrives here and
 * would be told it is not authorized when it needs to log in again.
 */
export async function requireAdminLevel(minimum: AdminLevel): Promise<void> {
  const session = await auth()
  if (!session?.user?.memberId) {
    redirect(endedSessionLoginUrl(await requestedPath()))
  }
  if (!session.user.isAdmin || !hasAdminLevel(session.user.role, minimum)) {
    forbidden()
  }
}
