"use client"

import { useState } from "react"
import classnames from "classnames"

import ConfirmModal from "@/components/shared/ConfirmModal"
import FormFlash from "@/components/shared/FormFlash"
import InfoBubble from "@/components/shared/InfoBubble"
import { logOutMemberAsAdmin } from "./adminAccountActions"
import { redirectIfSessionEnded } from "@/lib/sessionEnded"
import { useLockRefusal } from "@/hooks/useLockRefusal"

import formStyles from "@/components/form/Form.module.scss"
import layout from "./AdminAccountEditForm.module.scss"
import styles from "./AdminForceLogoutForm.module.scss"

interface Props {
  memberId: string
  email: string | null
  emailTobe: string | null
}

const AdminForceLogoutForm = ({ memberId, email, emailTobe }: Props) => {
  const [confirming, setConfirming] = useState(false)
  const [pending, setPending] = useState(false)
  const [notify, setNotify] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState<string | null>(null)
  const refuseLock = useLockRefusal()

  // same rule as the admin profile form: a member who never verified has their
  // address in email_tobe only, and those are often still the only way to reach
  // the legacy membership
  const isUnverifiedEmail = !email && !!emailTobe
  const address = isUnverifiedEmail ? emailTobe : email

  async function handleLogOut() {
    setPending(true)
    setError(null)

    const result = await logOutMemberAsAdmin(memberId, notify)

    if (!result.success) {
      if (redirectIfSessionEnded(result.error)) {
        return
      }
      // the dialog cannot lock again: close it, so the panel offers it
      if (result.lockLost && result.error) {
        setConfirming(false)
        setPending(false)
        refuseLock(result.error)
        return
      }
      setError(result.error ?? "the sessions could not be ended")
      setPending(false)
      return
    }

    // ending your own sessions: leave the admin area with a full page load,
    // synchronously, before react can re-render this route. the session cookie
    // is left as it is, /api/auth/get-session clears an invalid one on the next
    // page anyway
    if (result.self) {
      window.location.href = "/member/login"
      return
    }

    const count = result.count ?? 0
    const ended =
      count === 0
        ? "this account had no active sessions"
        : count === 1
          ? "one session ended"
          : `${count} sessions ended`

    setDone(
      result.notifiedAt
        ? `${ended}, email sent to ${result.notifiedAt}`
        : notify
          ? `${ended}, no email address stored`
          : ended
    )
    setConfirming(false)
    setPending(false)
  }

  return (
    <div>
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
            className={classnames(
              formStyles.submitButton,
              formStyles.buttonOnly
            )}
            onClick={() => {
              setDone(null)
              setError(null)
              setConfirming(true)
            }}
          >
            end all sessions
          </button>
        </div>

        {address ? (
          <label
            className={classnames(
              layout.info,
              formStyles.checkBoxWrapper,
              styles.notifyRow
            )}
          >
            <input
              type="checkbox"
              checked={notify}
              disabled={pending}
              onChange={(event) => setNotify(event.currentTarget.checked)}
            />
            <span>
              email {address}
              {isUnverifiedEmail && " [unverified]"}
            </span>
          </label>
        ) : (
          <p className={classnames(layout.info, styles.notifyRow)}>
            no email address stored
          </p>
        )}
      </div>

      <FormFlash success={done !== null} reset={() => setDone(null)}>
        {done ?? ""}
      </FormFlash>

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
