import "next-auth"

declare module "next-auth" {
  interface User {
    email?: string
    memberid?: string
    role?: Role
  }
  /**
   * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
   */
  interface Session extends DefaultSession {
    user: User
  }
}

declare module "next-auth/jwt" {
  import type { Role } from "@/interfaces/User"
  interface JWT {
    role?: Role
    memberId: string
  }
}
