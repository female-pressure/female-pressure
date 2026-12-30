"use client"

import type { AdminMemberDetail } from "@/interfaces/AdminMemberDetail"

import { useState } from "react"
import classnames from "classnames"
import { canBeMadeAdmin, isMemberEditable } from "@/lib/memberStatus"
import AdminMemberIdStatus from "./AdminMemberIdStatus"
import AdminMemberInfoFields from "./AdminMemberInfoFields"
import AdminDisplayNameForm from "./AdminDisplayNameForm"
import AdminSlugEditForm from "./AdminSlugEditForm"
import AdminStatusForm from "./AdminStatusForm"
import CommentField, {
  type CommentSaveResult,
} from "@/components/admin/CommentField"
import { updateMemberCommentAsAdmin } from "./adminAccountActions"
import type UnsentMail from "@/interfaces/UnsentMail"
import { unstable_isUnrecognizedActionError } from "next/navigation"
import { staleDeploymentError } from "@/lib/validation/errorMessages"
import AdminForceLogoutForm from "./AdminForceLogoutForm"
import AdminDeleteMemberForm from "./AdminDeleteMemberForm"
import AdminRevokeInviteForm from "./AdminRevokeInviteForm"
import AdminResendInviteForm from "./AdminResendInviteForm"
import AdminInfoBubble from "./AdminInfoBubble"

import formStyles from "@/components/form/Form.module.scss"
import styles from "./AdminAccountEditForm.module.scss"
import adminStyles from "./AdminMembers.module.scss"

interface Props {
  memberId: string
  member: AdminMemberDetail
  adminStatuses: string[]
  slugChangeInterval: string
  inviteValidity: string
  onSaved: (member: AdminMemberDetail) => void
  onCommentSaved: (comment: string) => void
  onDeleted: () => void
  onRevoked: (unsentMail?: UnsentMail) => void
  // the edit lock ran out: nothing can be changed until "lock again" works
  lockLost?: boolean
  // an unexpected error, shown in the page's flash
  onError: (message: string) => void
}

const AdminAccountEditForm = ({
  memberId,
  member,
  adminStatuses,
  slugChangeInterval,
  inviteValidity,
  onSaved,
  onCommentSaved,
  onDeleted,
  onRevoked,
  lockLost = false,
  onError,
}: Props) => {
  const showEditableProfileFields = isMemberEditable(member.memberStatus)
  const [deleteConfirming, setDeleteConfirming] = useState(false)

  // the action also bypasses the legacy gdpr consent
  async function saveComment(comment: string): Promise<CommentSaveResult> {
    let result
    try {
      result = await updateMemberCommentAsAdmin(memberId, comment)
    } catch (error) {
      return {
        ok: false,
        error: unstable_isUnrecognizedActionError(error)
          ? staleDeploymentError
          : "comment could not be saved",
      }
    }
    if (result.success) {
      return { ok: true }
    }
    return {
      ok: false,
      error: result.error || "comment could not be saved",
      lockLost: result.lockLost,
    }
  }

  return (
    <div className={styles.accountTab}>
      <AdminMemberIdStatus member={member} />
      {/* a fieldset, so a lost edit lock disables every form in it at once */}
      <fieldset
        disabled={lockLost}
        className={classnames(
          styles.accountSections,
          adminStyles.editFieldset,
          lockLost && adminStyles.lockLostFieldset
        )}
      >
        {showEditableProfileFields && (
          <>
            <AdminDisplayNameForm
              memberId={memberId}
              member={member}
              slugChangeInterval={slugChangeInterval}
              onSaved={onSaved}
            />
            <AdminSlugEditForm
              memberId={memberId}
              slugRaw={member.slugRaw}
              slugCount={member.slugCnt}
              slugChangeInterval={slugChangeInterval}
              onSaved={onSaved}
            />
          </>
        )}
        {canBeMadeAdmin(member.memberStatus) ? (
          <AdminStatusForm
            memberId={memberId}
            adminStatus={member.adminStatus}
            adminStatuses={adminStatuses}
            onSaved={onSaved}
            disabled={lockLost}
          />
        ) : member.invited &&
          (member.memberStatus === "applicant" ||
            member.memberStatus === "approved") ? (
          <>
            <div className={`${styles.field} ${adminStyles.readOnlyFieldset}`}>
              <div className={styles.control}>
                <label className={formStyles.label}>admin status</label>
                <div className={formStyles.input}>
                  {member.invited.replace(/_/g, " ")}
                </div>
              </div>
            </div>
            {/* resend only while unclicked: once verified, the blocker is
                account_until, not the link */}
            {member.memberStatus === "applicant" && (
              <AdminResendInviteForm
                memberId={memberId}
                inviteValidity={inviteValidity}
              />
            )}
            <AdminRevokeInviteForm memberId={memberId} onRevoked={onRevoked} />
          </>
        ) : null}
        <AdminMemberInfoFields member={member} />
        <div className={styles.field}>
          <div className={styles.control}>
            <label htmlFor="admin_member_comment" className={formStyles.label}>
              comment
            </label>
            <CommentField
              id="admin_member_comment"
              className={styles.commentTextarea}
              comment={member.comment ?? ""}
              save={saveComment}
              onSaved={onCommentSaved}
              onError={onError}
            />
          </div>
          {deleteConfirming && (
            <div className={classnames(styles.info, styles.infoError)}>
              <AdminInfoBubble />
              <div>please add the delete reason here</div>
            </div>
          )}
        </div>
        {isMemberEditable(member.memberStatus) && (
          <>
            <AdminForceLogoutForm
              memberId={memberId}
              email={member.email}
              emailTobe={member.emailTobe}
            />
            <AdminDeleteMemberForm
              memberId={memberId}
              onDeleted={onDeleted}
              onConfirmingChange={setDeleteConfirming}
            />
          </>
        )}
      </fieldset>
    </div>
  )
}

export default AdminAccountEditForm
