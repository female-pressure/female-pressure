import classnames from "classnames"
import { startTransition, useEffect, useState } from "react"
import { signOut } from "@/lib/auth-client"

import { setGlobalFlashMessage } from "@/lib/flash"
import { useResettableActionState } from "@/hooks/action"
import InfoBubble from "@/components/shared/InfoBubble"
import SubmitButton from "@/components/form/SubmitButton"
import CharacterCounter from "@/components/form/CharacterCounter"
import FormError from "@/components/form/FormError"
import { leaveMotiveMaxLength } from "@/lib/validation/schemas"
import { deleteAccount } from "./actions"

import styles from "@/components/form/Form.module.scss"

import { initState } from "."

interface Props {
  isAdminOnly?: boolean
}

export default function DeleteAccountForm({ isAdminOnly = false }: Props) {
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [leaveMotive, setLeaveMotive] = useState("")
  const [state, action, pending, reset] = useResettableActionState(
    deleteAccount,
    initState()
  )

  function handleShowConfirmationButtonClick() {
    setShowConfirmation(true)
    startTransition(reset)
  }

  async function destroySession() {
    await signOut()
    window.location.href = "/"
  }

  useEffect(() => {
    if (state.error) {
      setShowConfirmation(false)
    }
    if (state.success) {
      // since the session is destroyed and the user redirected to the homepage
      // after their account has been deleted, the flash message is passed
      // through a cookie, set here and read in the homepage
      destroySession()
      setGlobalFlashMessage("your account has been deleted")
    }
  }, [JSON.stringify(state)])

  useEffect(() => startTransition(reset), [])

  return (
    <form action={action} className={styles.formWrapper} noValidate>
      <div className={styles.formGroup}>
        {!showConfirmation ? (
          <>
            <div className={styles.labelGroup}>
              <label
                htmlFor="deleteAccount"
                className={classnames(styles.label, styles.error)}
              >
                delete account
              </label>
              <InfoBubble warning>
                we’d be sorry to see you go. if you wish to leave
                female:pressure, you can delete your account here. please note
                that this will also permanently remove your profile from the
                website.
              </InfoBubble>
            </div>

            <button
              type="button"
              disabled={pending}
              className={classnames(styles.submitButton, styles.warning)}
              style={{ marginTop: 0 }}
              onClick={handleShowConfirmationButtonClick}
            >
              delete account
            </button>

            {state?.error && <FormError errors={[state.error]} />}
          </>
        ) : (
          <>
            <div className={styles.labelGroup}>
              <label className={classnames(styles.label, styles.error)}>
                confirm deletion
              </label>
              <InfoBubble warning>
                we’d be sorry to see you go. if you wish to leave
                female:pressure, you can delete your account here. please note
                that this will also permanently remove your profile from the
                website.
              </InfoBubble>
            </div>
            <label className={classnames(styles.label, styles.warningText)}>
              are you sure that you want to delete your account? this will
              permanently delete your profile from the website.
            </label>
            {!isAdminOnly && (
              <>
                <label className={classnames(styles.label, styles.error)}>
                  please tell us why you’re leaving so we can improve:
                </label>
                <textarea
                  id="leaveMotive"
                  name="leaveMotive"
                  value={leaveMotive}
                  onChange={(e) => setLeaveMotive(e.target.value)}
                  maxLength={leaveMotiveMaxLength}
                  style={{ height: "400px" }}
                  className={classnames(styles.textarea, styles.leave)}
                  placeholder="share your thoughts here [optional]…"
                />
                <CharacterCounter
                  currentLength={leaveMotive.length}
                  maxLength={leaveMotiveMaxLength}
                  className={classnames(styles.delete)} // keep your custom delete style
                />
              </>
            )}
            <SubmitButton
              value="yes, delete my account"
              className={classnames(styles.delete, styles.accountSettings)}
              disabled={pending}
            />
            <button
              type="button"
              disabled={pending}
              className={classnames(
                styles.submitButton,
                styles.accountSettings,
                styles.stacked
              )}
              onClick={() => setShowConfirmation(false)}
            >
              no, don't delete
            </button>
          </>
        )}
      </div>
    </form>
  )
}
