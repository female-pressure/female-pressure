import type { Role } from "@/interfaces/Role"

declare module "better-auth" {
  interface User {
    slug?: string
    role?: Role
    memberId?: string
    isAdmin?: boolean
    oldLogin?: string
  }

  interface Session {
    user: {
      id: string
      email: string
      name?: string
      slug?: string
      role?: Role
      memberId?: string
      isAdmin?: boolean
    }
  }
}

declare module "better-auth/react" {
  interface Session {
    user: {
      id: string
      email: string
      name?: string
      slug?: string
      role?: Role
      memberId?: string
      isAdmin?: boolean
    }
  }
}
