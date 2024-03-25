import AdminStatus from './AdminStatus';
import MemberStatus from './MemberStatus';

interface User {
  email: string;
	admin_status: AdminStatus;
	member_status: MemberStatus;
}

interface UserSettings {
  displayName: string;
  nickname: string;
  discloseEmail: boolean;
}

interface Authentication {
  user: User;
  token: string;
  authenticated: boolean;
  adminStatus: AdminStatus;
  memberStatus: MemberStatus;
}

export type { User, UserSettings };
export default Authentication;
