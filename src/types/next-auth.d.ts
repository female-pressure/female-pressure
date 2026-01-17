import type { Role } from "@/interfaces/Role"

import "next-auth"
import { DefaultSession } from "next-auth"
import "next-auth/jwt"

declare module "next-auth" {
  interface User {
    memberid?: string
    role?: Role | null
    isAdmin?: boolean
    slug?: string
  }
  /**
   * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
   */
  interface Session extends DefaultSession {
    user: {
      memberid?: string
      role?: Role
      slug?: string
    } & DefaultSession["user"]
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    memberId?: string
    role?: Role | null
    slug?: string
  }
}
