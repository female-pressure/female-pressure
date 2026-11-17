import type { Role } from "@/interfaces/Role"
import type AdminLevel from "@/interfaces/AdminLevel"
import { cache } from "react"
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
  // not optional: sessions exist only above 'approved', where update_members
  // requires the display_name that generates slug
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

// next's own errors (notFound, redirect, bailouts) carry a digest, a database
// error does not
const hasDigest = (error: unknown) =>
  typeof (error as { digest?: unknown } | null)?.digest === "string"

async function readSession(): Promise<Session | null> {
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
    // a failed read looks like "no session", so a database outage would sign
    // everyone out silently; next's own errors are not failures
    if (!hasDigest(error)) {
      logError(error)
    }
    return null
  }
}

// once per request: the admin layout, a section layout and the page all ask
export const auth = cache(readSession)

/** also returns the session, for the acting admin's id; requireSuperadmin
 *  wraps it so the two cannot drift */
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

/** for server actions: the problem, or null to proceed */
export async function requireSuperadmin() {
  const { problem } = await requireSuperadminSession()
  return problem
}

/** guard for admin api routes; shares its level map with the header menu, so
 *  an endpoint cannot disagree with the menu that offers it */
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
 * from the proxy's header, as a layout cannot read its own url; null when the
 * request missed the proxy's matcher. pair with endedSessionLoginUrl: the proxy
 * saw a cookie, so a session missing here has expired or been ended
 */
export async function requestedPath() {
  const hdrs = await headers()
  return hdrs.get(PATHNAME_HEADER)
}

/** no session goes to login, not forbidden(): the middleware only sees the
 *  cookie, which an expired session still carries */
export async function requireAdminLevel(minimum: AdminLevel): Promise<void> {
  const session = await auth()
  if (!session?.user?.memberId) {
    redirect(endedSessionLoginUrl(await requestedPath()))
  }
  if (!session.user.isAdmin || !hasAdminLevel(session.user.role, minimum)) {
    forbidden()
  }
}
