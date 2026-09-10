import classnames from "classnames"

import type { Member } from "@/interfaces/Member"

import formStyles from "@/components/form/Form.module.scss"
import styles from "./AdminMembers.module.scss"

interface Props {
  member: Member
}

const AdminMemberIdStatus = ({ member }: Props) => (
  <div className={classnames(formStyles.formGroup, styles.idStatusRow)}>
    <div className={styles.idField}>
      <label className={formStyles.label}>member id</label>
      <div className={styles.memberIdValue}>{member.memberId}</div>
    </div>
    <div className={styles.statusField}>
      <label className={formStyles.label}>member status</label>
      <div className={styles.memberStatusValue}>
        {member.memberStatus.replace(/_/g, " ")}
        {member.invited && (
          <span className={styles.invitedNote}> · invited</span>
        )}
      </div>
    </div>
  </div>
)

export default AdminMemberIdStatus
