import classnames from "classnames"

import { useActionState, useState } from "react"
import InfoBubble from "../../../components/shared/InfoBubble"
import SubmitButton from "../../../components/form/SubmitButton"
import CharacterCounter from "../../../components/form/CharacterCounter"
import { deleteAccount } from "./actions"

import styles from "../../../components/form/Form.module.scss"

import { initState } from "."

export default function DeleteAccountForm() {
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [leaveMotive, setLeaveMotive] = useState("")

  const [state, action] = useActionState(deleteAccount, initState())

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
              className={classnames(styles.submitButton, styles.warning)}
              style={{ marginTop: 0 }}
              onClick={() => setShowConfirmation(true)}
            >
              delete account
            </button>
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
            <label className={classnames(styles.label, styles.error)}>
              please tell us why you’re leaving so we can improve:
            </label>
            <textarea
              id="leaveMotive"
              name="leaveMotive"
              value={leaveMotive}
              onChange={(e) => setLeaveMotive(e.target.value)}
              maxLength={1500}
              style={{ height: "400px" }}
              className={classnames(styles.textarea, styles.leave)}
              placeholder="share your thoughts here [optional]..."
            />
            <CharacterCounter
              currentLength={leaveMotive.length}
              maxLength={1500}
              className={classnames(styles.delete)} // keep your custom delete style
            />
            <SubmitButton
              value="yes, delete my account"
              className={classnames(styles.delete, styles.accountSettings)}
            />
            <button
              type="button"
              className={classnames(
                styles.submitButton,
                styles.accountSettings
              )}
              style={{ marginTop: 10 }}
              onClick={() => setShowConfirmation(false)}
            >
              no, don't delete
            </button>
          </>
        )}
        {state?.error && <p>{state.error}</p>}
      </div>
    </form>
  )
}
