import { headers } from "next/headers"
import { verifyJWT } from "better-auth/crypto"
import { isAdminRole } from "@/lib/better-auth"
import { decryptString } from "@/lib/crypto"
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

// Session data structure from JWT
interface SessionData {
  session: {
    id: string
    token: string
    userId: string
    memberid: string
    slug: string
    role: Role
    isAdmin: boolean
    expiresAt: string
  }
  user: {
    id: string
    email: string
    name: string
    emailVerified: boolean
  }
  updatedAt: number
}

/**
 * Get the current session on the server side.
 * This function is compatible with the previous NextAuth auth() function.
 */
export async function auth(): Promise<Session | null> {
  try {
    const hdrs = await headers()
    const cookieHeader = hdrs.get("cookie")

    if (!cookieHeader) {
      return null
    }

    // Parse cookies and get the encrypted session_data
    const cookies = parseCookies(cookieHeader)
    let encryptedSessionData = cookies["better-auth.session_data"]

    if (!encryptedSessionData) {
      return null
    }

    // URL decode the cookie value if needed
    if (encryptedSessionData.includes("%")) {
      encryptedSessionData = decodeURIComponent(encryptedSessionData)
    }

    // Decrypt the session data to get the signed JWT
    const sessionDataJwt = decryptString(encryptedSessionData)

    if (!sessionDataJwt) {
      return null
    }

    // Verify and decode the JWT
    const secret = process.env.AUTH_SECRET
    if (!secret) {
      return null
    }

    const payload = await verifyJWT<SessionData>(sessionDataJwt, secret)

    if (!payload || !payload.session || !payload.user) {
      return null
    }

    // Check if session is expired
    const expiresAt = new Date(payload.session.expiresAt)
    if (expiresAt < new Date()) {
      return null
    }

    const { session, user } = payload
    const role = (session.role as Role) || "member"

    return {
      user: {
        memberid: session.memberid || session.userId,
        slug: session.slug || "",
        role: role,
        isAdmin: session.isAdmin ?? isAdminRole(role),
        email: user.email,
        name: user.name,
      },
    }
  } catch {
    // Session fetch failed, return null
    return null
  }
}

// Re-export for compatibility
export { type Role }
