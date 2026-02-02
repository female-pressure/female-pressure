import { headers } from "next/headers"
import { verifyJWT } from "better-auth/crypto"
import { getMemberById } from "@/db/models/authModel"
import { decryptString } from "@/lib/crypto"
import { SESSION_COOKIE_NAME, isAdminRole } from "@/lib/auth-plugin"
import type { Role } from "@/interfaces/Role"

export interface SessionUser {
  memberid?: string
  slug?: string
  role: Role
  isAdmin: boolean
  email?: string
  name?: string
}

export interface Session {
  user: SessionUser
  issuedAt?: string // ISO date string of when session was issued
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

// JWT payload structure (minimal)
interface SessionPayload {
  memberId: string
  expiresAt: string
  issuedAt?: string // Added for rolling expiration
}

/**
 * Get the current session on the server side.
 * Decrypts the session cookie and fetches fresh user data from the database.
 */
export async function auth(): Promise<Session | null> {
  try {
    const hdrs = await headers()
    const cookieHeader = hdrs.get("cookie")

    if (!cookieHeader) {
      return null
    }

    // Parse cookies and get the session cookie
    const cookies = parseCookies(cookieHeader)
    let encryptedSession = cookies[SESSION_COOKIE_NAME]

    if (!encryptedSession) {
      return null
    }

    // URL decode the cookie value if needed
    if (encryptedSession.includes("%")) {
      encryptedSession = decodeURIComponent(encryptedSession)
    }

    // Decrypt the session to get the signed JWT
    const sessionJwt = decryptString(encryptedSession)
    if (!sessionJwt) {
      return null
    }

    // Verify and decode the JWT
    const secret = process.env.AUTH_SECRET
    if (!secret) {
      return null
    }

    const payload = await verifyJWT<SessionPayload>(sessionJwt, secret)
    if (!payload?.memberId || !payload?.expiresAt) {
      return null
    }

    // Check if session is expired
    const expiresAt = new Date(payload.expiresAt)
    if (expiresAt < new Date()) {
      return null
    }

    // Fetch fresh user data from database
    const member = await getMemberById(payload.memberId)
    if (!member) {
      // User no longer exists or is deactivated
      return null
    }

    const role = (member.role as Role) || "member"

    return {
      user: {
        memberid: member.memberId,
        slug: member.slug,
        role: role,
        isAdmin: member.isAdmin ?? isAdminRole(role),
        email: member.email,
        name: member.email,
      },
      issuedAt: payload.issuedAt,
    }
  } catch {
    // Session fetch failed, return null
    return null
  }
}

// Re-export for compatibility
export { type Role }
