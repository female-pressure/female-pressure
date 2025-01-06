import "next-auth"

declare module "next-auth" {
  import type User from "@/interfaces/User"
  /**
   * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
   */
  interface Session {
    user: {
      email: string
      memberId: User["memberId"]
      adminStatus: User["AdminStatus"]
      memberStatus: User["MemberStatus"]
    }
  }
  type User = User
}
