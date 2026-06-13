"use client"

import type { Member } from "@/interfaces/models/members"

import { hasPublicProfile } from "@/lib/memberStatus"
import AdminMemberInfoFields from "./AdminMemberInfoFields"
import AdminDisplayNameForm from "./AdminDisplayNameForm"
import AdminSlugEditForm from "./AdminSlugEditForm"
import AdminMemberCommentField from "./AdminMemberCommentField"
import AdminDeleteMemberForm from "./AdminDeleteMemberForm"

import styles from "./AdminAccountEditForm.module.scss"

interface Props {
  memberId: string
  member: Member
  onDeleted: () => void
}

const AdminAccountEditForm = ({ memberId, member, onDeleted }: Props) => {
  const showPublicProfileFields = hasPublicProfile(member.member_status)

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
      <AdminMemberInfoFields member={member} />
      <AdminMemberCommentField memberId={memberId} comment={member.comment} />
      <AdminDeleteMemberForm memberId={memberId} onDeleted={onDeleted} />
    </div>
  )
}

export default AdminAccountEditForm
