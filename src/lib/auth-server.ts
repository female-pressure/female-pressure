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
  // not optional: a session only exists for member_status > 'approved', and slug
  // is null only below admin_only. the database enforces the halves do not meet,
  // since update_members refuses admin_only and member without a display_name,
  // and display_name is what generates slug_raw and so slug
  slug: string
  role: Role
  isAdmin: boolean
  email?: string
  name?: string
}

interface Session {
  user: SessionUser
  needsRefresh?: boolean // Flag to indicate if cookie should be refreshed
  // Raw token from the session cookie. Always set: auth() returns null when
  // there is no cookie, so a Session always carries the token it was built from.
  sessionToken: string
}

// Helper to parse cookies from header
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

// next's own errors - notFound(), redirect(), the dynamic-rendering bailouts -
// travel as thrown errors carrying a digest. a database error carries none.
const hasDigest = (error: unknown) =>
  typeof (error as { digest?: unknown } | null)?.digest === "string"

/**
 * Get the current session on the server side.
 * Looks up session in database and fetches fresh user data.
 */
export async function auth(): Promise<Session | null> {
  try {
    const hdrs = await headers()
    const cookieHeader = hdrs.get("cookie")

    if (!cookieHeader) {
      return null
    }

    // Parse cookies and get the session token
    const cookies = parseCookies(cookieHeader)
    const sessionToken = cookies[SESSION_COOKIE_NAME]

    if (!sessionToken) {
      return null
    }

    // Look up session in database
    const dbSession = await getSessionByToken(sessionToken)

    if (!dbSession) {
      // Session not found in database
      return null
    }

    // Check if session is expired
    if (isSessionExpired(dbSession)) {
      return null
    }

    // Fetch fresh user data from database
    const member = await getMemberById(dbSession.member_id.toString())
    if (!member) {
      // User no longer exists or is deactivated
      return null
    }

    const role = (member.role as Role) || "member"

    // Check if session needs refresh (rolling expiration)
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
    // Session fetch failed, return null.
    //
    // Logged because the answer is indistinguishable from "no session", the
    // same as in api/auth/get-session: this is the session read behind every
    // guarded route, action and page, so a database outage signs everyone out
    // at once and without this line nothing says so.
    //
    // Only errors of our own: next's control-flow and bailout errors travel
    // through here carrying a digest, and are not failures.
    if (!hasDigest(error)) {
      logError(error)
    }
    return null
  }
}

/**
 * The superadmin rule, with the session for callers that need the acting
 * admin's own id afterwards. One implementation, so requireSuperadmin below and
 * anything that needs the session cannot drift apart.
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
 * The same rule for the server actions, which put the message into their own
 * { success, error } result: the problem, or null when the caller may proceed.
 */
export async function requireSuperadmin() {
  const { problem } = await requireSuperadminSession()
  return problem
}

/**
 * Section guard for admin API routes. Returns the response to return when the
 * caller may not proceed: 401 when nobody is logged in, 403 when someone is but
 * their admin level is below the section's minimum.
 *
 * The level comes from ADMIN_SECTION_MIN_LEVEL, the same map the header menu
 * and the section layouts read, so an endpoint can never disagree with the menu
 * that offers it or the page that hosts it. Hardcoding a role here is what would
 * let them drift.
 *
 * requireSuperadmin stays for the server actions, which want the role itself
 * rather than a section, and shape their own { success, error } result.
 */
export async function requireAdminSection(
  section: keyof typeof ADMIN_SECTION_MIN_LEVEL
) {
  const session = await auth()
  // memberId rather than user, matching what the routes checked before this was
  // shared, and what a route needing the admin's own id goes on to use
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
 * The path the browser asked for, as the proxy recorded it in its header. A
 * layout or a page cannot read the url it is rendering, so a guard that needs it
 * (to send a ?next= along to the login page) takes it from here. Null when the
 * request did not go through the proxy's matcher.
 *
 * Pair it with endedSessionLoginUrl: reaching a guard at all means the proxy saw
 * a session cookie, so a session that is gone by now expired or was ended, which
 * is what session=ended tells the login page.
 */
export async function requestedPath() {
  const hdrs = await headers()
  return hdrs.get(PATHNAME_HEADER)
}

/**
 * Page guard for admin sections. Used by the per-section admin layouts to block
 * direct URL access, mirroring the header menu's canAccess check so the two stay
 * consistent.
 *
 * Two different refusals, the same split the admin layout makes: nobody logged
 * in goes to the login page, because that is a missing session and not a denied
 * one, while an admin whose level is below `minimum` gets the forbidden()
 * interrupt (which renders app/forbidden.tsx).
 *
 * The middleware cannot make the first call: it only sees whether a session
 * cookie exists. An expired or revoked session still carries one, so it arrives
 * here, and without the redirect it would be told it is not authorized when what
 * it needs is to log in again.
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
