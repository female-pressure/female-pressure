import type { Role } from "@/interfaces/Role"
import type AdminLevel from "@/interfaces/AdminLevel"
import { headers } from "next/headers"
import { NextResponse } from "next/server"
import { forbidden } from "next/navigation"
import { getMemberById } from "@/db/models/authModel"
import {
  getSessionByToken,
  isSessionExpired,
  sessionNeedsRefresh,
} from "@/db/models/sessionModel"
import { SESSION_COOKIE_NAME, isAdminRole } from "@/lib/auth-plugin"
import { hasAdminLevel } from "@/lib/adminAccess"

export class AuthenticationError extends Error {}

interface SessionUser {
  memberId?: string
  slug?: string
  role: Role
  isAdmin: boolean
  email?: string
  name?: string
}

interface Session {
  user: SessionUser
  needsRefresh?: boolean // Flag to indicate if cookie should be refreshed
  sessionToken?: string // Token for refreshing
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
      sessionToken: needsRefresh ? sessionToken : undefined,
    }
  } catch {
    // Session fetch failed, return null
    return null
  }
}

export async function requireSuperadmin() {
  const session = await auth()
  if (!session?.user) {
    return "not logged in"
  }
  if (session.user.role !== "superadmin") {
    return "not authorized"
  }
  return null
}

/**
 * The same check for API routes, which answer with a response rather than a
 * result object: null when the caller may proceed, or the response to return
 * when they may not. 401 when nobody is logged in, 403 when someone is but is
 * not a superadmin.
 *
 * requireSuperadmin stays the one for server actions, which put the problem
 * into their own { success, error } result instead.
 */
export async function superadminGuard() {
  const problem = await requireSuperadmin()
  if (!problem) {
    return null
  }
  return NextResponse.json(
    { error: problem },
    { status: problem === "not logged in" ? 401 : 403 }
  )
}

/**
 * Page guard for admin sections. Throws the forbidden() interrupt (which renders
 * app/forbidden.tsx) unless the current session is an admin whose level meets
 * `minimum`. Used by the per-section admin layouts to block direct URL access,
 * mirroring the header menu's canAccess check so the two stay consistent.
 */
export async function requireAdminLevel(minimum: AdminLevel): Promise<void> {
  const session = await auth()
  if (!session?.user?.isAdmin || !hasAdminLevel(session.user.role, minimum)) {
    forbidden()
  }
}
