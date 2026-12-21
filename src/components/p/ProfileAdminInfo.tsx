import type { AdminMemberDetail } from "@/interfaces/AdminMemberDetail"

import AdminMemberIdStatus from "@/app/admin/admin-members/AdminMemberIdStatus"
import AdminMemberInfoFields from "@/app/admin/admin-members/AdminMemberInfoFields"

import formStyles from "@/components/form/Form.module.scss"
import styles from "./ProfileAdminInfo.module.scss"

type Props = {
  member: AdminMemberDetail
}

const ProfileAdminInfo = ({ member }: Props) => (
  <section className={styles.adminInfo}>
    <h2 className={styles.heading}>admin info</h2>
    <AdminMemberIdStatus member={member} />
    <AdminMemberInfoFields
      member={{
        created: member.created,
        approved: member.approved,
        memberSince: member.memberSince,
        lastUpdated: member.lastUpdated,
        invited: member.invited,
        memberStatus: member.memberStatus,
        specialGender: member.specialGender,
        genderExplain: member.genderExplain,
        joinMotive: member.joinMotive,
      }}
    />
    <div className={styles.comment}>
      <span className={formStyles.label}>comment</span>
      <div className={styles.commentValue}>{member.comment || "\u2014"}</div>
    </div>
  </section>
)

export default ProfileAdminInfo
