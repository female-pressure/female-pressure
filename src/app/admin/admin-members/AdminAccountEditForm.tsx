"use client"

import type { Member } from "@/interfaces/models/members"

import {
  canBeMadeAdmin,
  hasPublicProfile,
  isMemberEditable,
} from "@/lib/memberStatus"
import AdminMemberIdStatus from "./AdminMemberIdStatus"
import AdminMemberInfoFields from "./AdminMemberInfoFields"
import AdminDisplayNameForm from "./AdminDisplayNameForm"
import AdminSlugEditForm from "./AdminSlugEditForm"
import AdminStatusForm from "./AdminStatusForm"
import AdminMemberCommentField from "./AdminMemberCommentField"
import AdminDeleteMemberForm from "./AdminDeleteMemberForm"

import styles from "./AdminAccountEditForm.module.scss"

interface Props {
  memberId: string
  member: Member
  adminStatuses: string[]
  onDeleted: () => void
}

const AdminAccountEditForm = ({
  memberId,
  member,
  adminStatuses,
  onDeleted,
}: Props) => {
  const showPublicProfileFields = hasPublicProfile(member.member_status)

  return (
    <div className={styles.accountTab}>
      <AdminMemberIdStatus member={member} />
      <div className={styles.accountSections}>
        {showPublicProfileFields && (
          <>
            <AdminDisplayNameForm memberId={memberId} member={member} />
            <AdminSlugEditForm
              memberId={memberId}
              slugRaw={member.slug_raw}
              slugCount={member.slug_cnt}
            />
          </>
        )}
        {canBeMadeAdmin(member.member_status) && (
          <AdminStatusForm
            memberId={memberId}
            adminStatus={member.admin_status}
            adminStatuses={adminStatuses}
          />
        )}
        <AdminMemberInfoFields member={member} />
        <AdminMemberCommentField memberId={memberId} comment={member.comment} />
        {isMemberEditable(member.member_status) && (
          <AdminDeleteMemberForm memberId={memberId} onDeleted={onDeleted} />
        )}
      </div>
    </div>
  )
}

export default AdminAccountEditForm
