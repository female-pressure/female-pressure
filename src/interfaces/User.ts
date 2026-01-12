import type { Role } from "./Role"
import type { AdminLevel } from "./AdminLevel"

interface User {
  email: string
  memberId: string | null
  emailVerified: boolean
  role: Role
  adminLevel: AdminLevel | null
  slug: string
}

export default User
