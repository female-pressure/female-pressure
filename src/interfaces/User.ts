import type { Role } from "./Role"

interface User {
  email: string
  emailVerified: boolean
  isAdmin: boolean
  memberId: string | null
  role: Role | null
  slug: string
}

export default User
