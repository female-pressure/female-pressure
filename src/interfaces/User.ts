import AdminStatus from "./AdminStatus"
import MemberStatus from "./MemberStatus"

interface User {
  email: string
  memberId: string | null
  adminStatus: AdminStatus
  memberStatus: MemberStatus
  emailVerified: boolean
}

interface UserSettings {
  displayName: string
  nickname: string
  discloseEmail: boolean
}

export type { UserSettings }
export default User
