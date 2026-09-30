"use client"

import { startTransition, useEffect, useRef, useState } from "react"
import classnames from "classnames"

import {
  checkMemberExistsAsAdmin,
  deleteMemberAsAdmin,
} from "./adminAccountActions"
import AdminInfoBubble from "./AdminInfoBubble"
import { redirectIfSessionEnded } from "@/lib/sessionEnded"
import { useLockRefusal } from "@/hooks/useLockRefusal"

import styles from "@/components/form/Form.module.scss"
import layout from "./AdminAccountEditForm.module.scss"

interface Props {
  memberId: string
  onDeleted: () => void
}

const AdminDeleteMemberForm = ({ memberId, onDeleted }: Props) => {
  const [confirming, setConfirming] = useState(false)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const confirmRef = useRef<HTMLButtonElement>(null)
  const refuseLock = useLockRefusal()

  // the confirm step opens at the very bottom of the account form; bring it
  // fully into view so the warning and both buttons are visible on click
  useEffect(() => {
    if (confirming) {
      confirmRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      })
    }
  }, [confirming])

  function handleStartDelete() {
    setError(null)
    setPending(true)
    startTransition(async () => {
      const result = await checkMemberExistsAsAdmin(memberId)
      if (!result.exists) {
        setError(result.error)
        setPending(false)
        return
      }
      setPending(false)
      setConfirming(true)
    })
  }

  function handleDelete() {
    setPending(true)
    setError(null)
    startTransition(async () => {
      const result = await deleteMemberAsAdmin(memberId)
      if (result.success) {
        onDeleted()
      } else if (result.lockLost && result.error) {
        // the panel offers "lock again"
        setPending(false)
        setConfirming(false)
        refuseLock(result.error)
      } else if (!redirectIfSessionEnded(result.error)) {
        setError(result.error ?? "member could not be deleted")
        setPending(false)
        setConfirming(false)
      }
    })
  }

  return (
    <div className={layout.field}>
      <div className={layout.control}>
        <label className={classnames(styles.label, styles.error)}>
          delete member
        </label>
        {!confirming ? (
          <button
            type="button"
            disabled={pending}
            className={classnames(styles.submitButton, styles.warning)}
            style={{ marginTop: 0 }}
            onClick={handleStartDelete}
          >
            delete member
          </button>
        ) : (
          <>
            <label className={classnames(styles.label, styles.warningText)}>
              permanently delete this member and their profile? this can't be
              undone.
            </label>
            <button
              type="button"
              disabled={pending}
              className={classnames(
                styles.submitButton,
                styles.delete,
                styles.accountSettings
              )}
              onClick={handleDelete}
            >
              yes, delete this member
            </button>
            <button
              type="button"
              ref={confirmRef}
              disabled={pending}
              className={classnames(
                styles.submitButton,
                styles.accountSettings,
                styles.stacked
              )}
              onClick={() => setConfirming(false)}
            >
              no, keep member
            </button>
          </>
        )}
        {error && (
          <p className={classnames(styles.error, styles.multiLine)}>{error}</p>
        )}
      </div>

      <div className={classnames(layout.info, layout.infoError)}>
        <AdminInfoBubble />
        <div>
          deleting removes the member and their public profile from the site and
          ends their active sessions. this can't be undone.
        </div>
      </div>
    </div>
  )
}

export default AdminDeleteMemberForm
