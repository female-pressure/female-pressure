"use client"

import { useState } from "react"
import classnames from "classnames"

import ConfirmModal from "@/components/shared/ConfirmModal"
import { resendInvite } from "./adminAccountActions"
import { redirectIfSessionEnded } from "@/lib/sessionEnded"
import { useLockRefusal } from "@/hooks/useLockRefusal"

import formStyles from "@/components/form/Form.module.scss"
import adminStyles from "../admin.module.scss"
import layout from "./AdminAccountEditForm.module.scss"

interface Props {
  memberId: string
  inviteValidity: string
}

const AdminResendInviteForm = ({ memberId, inviteValidity }: Props) => {
  const [confirming, setConfirming] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [sent, setSent] = useState(false)
  const refuseLock = useLockRefusal()

  async function handleResend() {
    setSending(true)
    setError(null)
    const result = await resendInvite(memberId)
    if (result.success) {
      setSent(true)
      setConfirming(false)
    } else if (result.lockLost && result.error) {
      // the dialog cannot lock again: close it, so the panel offers it
      setConfirming(false)
      refuseLock(result.error)
    } else if (!redirectIfSessionEnded(result.error)) {
      setError(result.error ?? "the invite could not be resent")
    }
    setSending(false)
  }

  return (
    <div className={layout.field}>
      <div className={layout.control}>
        <button
          type="button"
          className={classnames(
            formStyles.submitButton,
            adminStyles.resendButton
          )}
          disabled={sending || sent}
          onClick={() => setConfirming(true)}
        >
          {sent ? "invitation sent" : "resend invite"}
        </button>
      </div>

      {confirming && (
        <ConfirmModal
          heading="resend invite?"
          confirmLabel={sending ? "sending…" : "send a new link"}
          error={error}
          busy={sending}
          onConfirm={handleResend}
          onCancel={() => {
            setConfirming(false)
            setError(null)
          }}
        >
          this emails the invitee a new invitation link, valid for{" "}
          {inviteValidity}. the previous link stops working immediately.
        </ConfirmModal>
      )}
    </div>
  )
}

export default AdminResendInviteForm
