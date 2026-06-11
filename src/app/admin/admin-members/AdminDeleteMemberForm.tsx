"use client"

import { startTransition, useState } from "react"
import classnames from "classnames"

import { deleteMemberAsAdmin } from "./adminAccountActions"
import AdminInfoBubble from "./AdminInfoBubble"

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

  function handleDelete() {
    setPending(true)
    setError(null)
    startTransition(async () => {
      const result = await deleteMemberAsAdmin(memberId)
      if (result.success) {
        onDeleted()
      } else {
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
            onClick={() => setConfirming(true)}
          >
            delete member
          </button>
        ) : (
          <>
            <label className={classnames(styles.label, styles.warningText)}>
              permanently delete this member and their profile? this can&apos;t
              be undone.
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
              disabled={pending}
              className={classnames(
                styles.submitButton,
                styles.accountSettings
              )}
              style={{ marginTop: 10 }}
              onClick={() => setConfirming(false)}
            >
              no, keep member
            </button>
          </>
        )}
        {error && <p className={styles.error}>{error}</p>}
      </div>

      <div className={classnames(layout.info, layout.infoError)}>
        <AdminInfoBubble variant="error" />
        <div>
          deleting removes the member and their public profile from the site and
          ends their active sessions. this can&apos;t be undone.
        </div>
      </div>
    </div>
  )
}

export default AdminDeleteMemberForm
