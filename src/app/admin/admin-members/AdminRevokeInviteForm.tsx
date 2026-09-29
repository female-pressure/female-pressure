"use client"

import { useState } from "react"
import classnames from "classnames"

import ConfirmModal from "@/components/shared/ConfirmModal"
import { revokeInvite } from "./adminAccountActions"
import { redirectIfSessionEnded } from "@/lib/sessionEnded"
import { useLockRefusal } from "@/hooks/useLockRefusal"

import formStyles from "@/components/form/Form.module.scss"
import adminStyles from "../admin.module.scss"
import layout from "./AdminAccountEditForm.module.scss"

interface Props {
  memberId: string
  onRevoked: () => void
}

const AdminRevokeInviteForm = ({ memberId, onRevoked }: Props) => {
  const [confirming, setConfirming] = useState(false)
  const [revoking, setRevoking] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const refuseLock = useLockRefusal()

  async function handleRevoke() {
    setRevoking(true)
    setError(null)
    const result = await revokeInvite(memberId)
    if (result.success) {
      onRevoked()
    } else if (result.lockLost && result.error) {
      // the dialog cannot lock again: close it, so the panel offers it
      setConfirming(false)
      setRevoking(false)
      refuseLock(result.error)
    } else if (!redirectIfSessionEnded(result.error)) {
      setError(result.error ?? "the invite could not be revoked")
      setRevoking(false)
    }
  }

  return (
    <div className={layout.field}>
      <div className={layout.control}>
        <button
          type="button"
          className={classnames(
            formStyles.submitButton,
            adminStyles.revokeButton
          )}
          onClick={() => setConfirming(true)}
        >
          revoke invite
        </button>
      </div>

      {confirming && (
        <ConfirmModal
          heading="revoke invite?"
          confirmLabel={revoking ? "revoking…" : "revoke and notify"}
          error={error}
          busy={revoking}
          onConfirm={handleRevoke}
          onCancel={() => {
            setConfirming(false)
            setError(null)
          }}
        >
          this cancels the pending invitation, deletes the invited member, and
          emails them that the invitation is no longer valid. it cannot be
          undone.
        </ConfirmModal>
      )}
    </div>
  )
}

export default AdminRevokeInviteForm
