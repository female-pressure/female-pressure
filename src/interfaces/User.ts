import AdminStatus from './AdminStatus';
import MemberStatus from './MemberStatus';

interface User {
  email: string;
	adminStatus: AdminStatus;
	memberStatus: MemberStatus;
}

interface UserSettings {
  displayName: string;
  nickname: string;
  discloseEmail: boolean;
}

interface Authentication {
  user: User ;
  authenticated: boolean;
}

export type { User, UserSettings };
export default Authentication;
