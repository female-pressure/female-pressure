"use client"

import type { Role } from "@/interfaces/Role"
import { createAuthClient } from "better-auth/react"

interface CustomUser {
  id: string
  email: string
  name?: string
  slug?: string
  role?: Role
  isAdmin?: boolean
  memberId?: string
}

// no plugins: sign-in uses custom endpoints
const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000",
})

const { useSession: useBetterAuthSession } = authClient

// our logout endpoint (avoids database session deletion)
// redirectTo false: log out and stay on the page
export async function signOut(options?: { redirectTo?: string | false }) {
  try {
    await fetch("/api/auth/logout", {
      method: "POST",
      credentials: "include",
    })

    if (options?.redirectTo === false) {
      return
    }
    if (options?.redirectTo) {
      window.location.href = options.redirectTo
    } else {
      window.location.href = "/"
    }
  } catch {
    if (options?.redirectTo !== false) {
      window.location.href = options?.redirectTo || "/"
    }
  }
}

// one shared session hook: survives the undefined session during ssr and puts
// the member fields on the user. the { data, status } shape is historical.
export function useSession() {
  const session = useBetterAuthSession()

  // one shared session store, so a refetch anywhere updates every consumer;
  // wrapped so both returns below have the same shape
  const refetch = () => {
    session?.refetch()
  }

  // undefined during ssr
  if (!session) {
    return {
      data: null,
      status: "loading" as const,
      refetch,
    }
  }

  return {
    data: session.data?.user
      ? {
          user: {
            ...session.data.user,
            memberId: (session.data.user as CustomUser).memberId,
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
    refetch,
  }
}
