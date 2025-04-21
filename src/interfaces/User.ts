import AdminStatus from "./AdminStatus"
import MemberStatus from "./MemberStatus"

type Role = Pick<AdminStatus & MemberStatus, "member" | "admin" | "superadmin">

interface User {
  email: string
  memberId: string | null
  emailVerified: boolean
  role: Role
  slug: string
}

interface UserSettings {
  displayName: string
  nickname: string
  discloseEmail: boolean
}

export type { UserSettings, Role }
export default User
