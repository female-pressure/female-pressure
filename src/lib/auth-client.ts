"use client"

import { createAuthClient } from "better-auth/react"
import type { Role } from "@/interfaces/Role"

// Extended user type with our custom fields
interface CustomUser {
  id: string
  email: string
  name?: string
  slug?: string
  role?: Role
  isAdmin?: boolean
  memberid?: string
}

// Create the auth client (no plugins needed - we use custom endpoints)
export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000",
})

// Export the session hook from Better Auth
const { useSession: useBetterAuthSession } = authClient

// Custom signOut that uses our logout endpoint (avoids database session deletion)
export async function signOut(options?: { redirectTo?: string }) {
  try {
    await fetch("/api/auth/logout", {
      method: "POST",
      credentials: "include",
    })

    // Redirect after sign out
    if (options?.redirectTo) {
      window.location.href = options.redirectTo
    } else {
      window.location.href = "/"
    }
  } catch {
    // Still redirect even if there's an error
    window.location.href = options?.redirectTo || "/"
  }
}

// Custom useSession hook that matches NextAuth's interface
export function useSession() {
  const session = useBetterAuthSession()

  // Handle case where session might be undefined during SSR
  if (!session) {
    return {
      data: null,
      status: "loading" as const,
    }
  }

  // Transform to match NextAuth's useSession return type
  return {
    data: session.data?.user
      ? {
          user: {
            ...session.data.user,
            memberid: (session.data.user as CustomUser).memberid,
            slug: (session.data.user as CustomUser).slug,
            role: (session.data.user as CustomUser).role,
            isAdmin: (session.data.user as CustomUser).isAdmin ?? false,
          },
        }
      : null,
    status: session.isPending
      ? ("loading" as const)
      : session.data?.user
        ? ("authenticated" as const)
        : ("unauthenticated" as const),
  }
}
