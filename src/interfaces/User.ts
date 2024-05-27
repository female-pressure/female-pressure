import AdminStatus from "./AdminStatus"
import MemberStatus from "./MemberStatus"

interface User {
  email: string
  adminStatus: AdminStatus
  memberStatus: MemberStatus
}

interface UserSettings {
  displayName: string
  nickname: string
  discloseEmail: boolean
}

export type { UserSettings }
export default User
