"use client"

import { useState } from "react"
import classnames from "classnames"

import ConfirmModal from "@/components/shared/ConfirmModal"
import FormFlash from "@/components/shared/FormFlash"
import InfoBubble from "@/components/shared/InfoBubble"
import { logOutMemberAsAdmin } from "./adminAccountActions"

import formStyles from "@/components/form/Form.module.scss"
import layout from "./AdminAccountEditForm.module.scss"

interface Props {
  memberId: string
}

const AdminForceLogoutForm = ({ memberId }: Props) => {
  const [confirming, setConfirming] = useState(false)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState<string | null>(null)

  async function handleLogOut() {
    setPending(true)
    setError(null)

    const result = await logOutMemberAsAdmin(memberId)

    if (result.success) {
      const count = result.count ?? 0
      setDone(
        count === 0
          ? "this account had no active sessions"
          : count === 1
            ? "one session ended"
            : `${count} sessions ended`
      )
      setConfirming(false)
    } else {
      setError(result.error ?? "the sessions could not be ended")
    }

    setPending(false)
  }

  return (
    <div className={layout.field}>
      <div className={layout.control}>
        <div className={formStyles.labelGroup}>
          <label className={formStyles.label}>active sessions</label>
          <InfoBubble>
            for accounts whose owner can no longer act: someone who has died,
            lost their mailbox, or cannot be reached. the password is not
            changed: whoever knows it can log in again.
          </InfoBubble>
        </div>

        <button
          type="button"
          disabled={pending}
          className={classnames(formStyles.submitButton, formStyles.buttonOnly)}
          onClick={() => {
            setDone(null)
            setError(null)
            setConfirming(true)
          }}
        >
          end all sessions
        </button>

        <FormFlash success={done !== null} reset={() => setDone(null)}>
          {done ?? ""}
        </FormFlash>
      </div>

      {confirming && (
        <ConfirmModal
          heading="end all sessions?"
          confirmLabel={pending ? "ending…" : "end all sessions"}
          error={error}
          busy={pending}
          onConfirm={handleLogOut}
          onCancel={() => {
            setConfirming(false)
            setError(null)
          }}
        >
          this logs this member out on every device, including the one they may
          be using right now. their password stays valid, so they can log in
          again.
        </ConfirmModal>
      )}
    </div>
  )
}

export default AdminForceLogoutForm
