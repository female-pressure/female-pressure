"use client"

import type { Member } from "@/interfaces/models/members"

import { hasPublicProfile } from "@/lib/memberStatus"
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
  const isDeceased = member.member_status === "deceased_member"

  return (
    <div className={styles.accountTab}>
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
      {!isDeceased && (
        <AdminStatusForm
          memberId={memberId}
          adminStatus={member.admin_status}
          adminStatuses={adminStatuses}
        />
      )}
      <AdminMemberInfoFields member={member} />
      <AdminMemberCommentField memberId={memberId} comment={member.comment} />
      <AdminDeleteMemberForm memberId={memberId} onDeleted={onDeleted} />
    </div>
  )
}

export default AdminAccountEditForm
