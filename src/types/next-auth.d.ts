import "next-auth"
import { DefaultSession } from "next-auth"
import "next-auth/jwt"
import type { AdminLevel } from "@/interfaces/AdminLevel"

declare module "next-auth" {
  interface User {
    memberid?: string
    role?: "member" | "admin" | "superadmin" | null
    adminStatus?: AdminLevel | null
    slug?: string
  }
  /**
   * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
   */
  interface Session extends DefaultSession {
    user: {
      memberid?: string
      role?: "member" | "admin" | "superadmin" | null
      adminStatus?: AdminLevel | null
      slug?: string
    } & DefaultSession["user"]
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    memberId?: string
    adminStatus?: AdminLevel | null
    slug?: string
  }
}
