"use client"

import { createAuthClient } from "better-auth/react"
import { credentialsClient } from "better-auth-credentials-plugin/client"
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

// Create the auth client with credentials plugin
export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000",
  plugins: [credentialsClient()],
})

// Export individual functions for easier imports
export const {
  signIn,
  useSession: useBetterAuthSession,
  getSession,
} = authClient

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
    data: session.data
      ? {
          user: {
            ...session.data.user,
            memberid:
              (session.data.user as CustomUser).memberid ||
              session.data.user.id,
            slug: (session.data.user as CustomUser).slug,
            role: (session.data.user as CustomUser).role || "member",
            isAdmin: (session.data.user as CustomUser).isAdmin || false,
          },
        }
      : null,
    status: session.isPending
      ? ("loading" as const)
      : session.data
        ? ("authenticated" as const)
        : ("unauthenticated" as const),
  }
}

// Sign in with credentials (email/password or legacy username)
export async function signInWithCredentials(
  email: string,
  password: string
): Promise<{ success: boolean; error?: string; redirectTo?: string }> {
  try {
    const result = await authClient.signIn.credentials({
      email,
      password,
    })

    if (result.error) {
      // Check if it's a verification redirect
      if (result.error.message?.startsWith("VERIFY_EMAIL:")) {
        const redirectTo = result.error.message.replace("VERIFY_EMAIL:", "")
        return { success: false, redirectTo }
      }
      return { success: false, error: result.error.message }
    }

    return { success: true }
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Authentication failed"

    // Check if it's a verification redirect
    if (errorMessage.startsWith("VERIFY_EMAIL:")) {
      const redirectTo = errorMessage.replace("VERIFY_EMAIL:", "")
      return { success: false, redirectTo }
    }

    return { success: false, error: errorMessage }
  }
}
