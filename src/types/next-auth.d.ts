import "next-auth"

declare module "next-auth" {
  /**
   * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
   */
  interface User {
    email: string
    role?: Role
  }
  interface Session extends DefaultSession {
    user: {
      email: string
      memberId: User["memberId"]
      role: Role
    }
  }
}

declare module "next-auth/jwt" {
  import type { Role } from "@/interfaces/User"
  interface JWT {
    role?: Role
  }
}
