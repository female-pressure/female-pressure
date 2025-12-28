"use client"

import type { Member } from "@/interfaces/models/members"

import React from "react"
import { useSearchParams } from "next/navigation"
import classnames from "classnames"

import { deleteAccount } from "./actions"

import InfoBubble from "../../../components/shared/InfoBubble"
import SubmitButton from "../../../components/form/SubmitButton"
import CharacterCounter from "../../../components/form/CharacterCounter"
import FlashMessage from "../../../components/shared/FlashMessage"

import DisplayNameForm from "./DisplayNameForm"
import EmailForm from "./EmailForm"
import PasswordChangeForm from "./PasswordChangeForm"
import MailingListForm from "./MailingListForm"

import styles from "../../../components/form/Form.module.scss"

interface Props {
  profile: Member
}

const initialState = { message: "" }

const AccountSettingsForm = ({ profile }: Props) => {
  const { email = "", greeting_name = "" } = profile
  const [showDeleteAccountConfirmation, setShowDeleteAccountConfirmation] =
    React.useState(false)
  const [leaveMotive, setLeaveMotive] = React.useState("")

  const searchParams = useSearchParams()
  const noticeType = searchParams.get("notice")

  const [deleteAccountState, deleteAccountAction] = React.useActionState(
    async (state: { message: string }, formData: FormData) => {
      const motive = formData.get("leaveMotive") as string | null
      const result = await deleteAccount(motive ?? "")
      if (result.success) {
        setShowDeleteAccountConfirmation(false)
      }
      return { message: result.message ?? state.message }
    },
    initialState
  )

  return (
    <>
      {noticeType === "short_password" && (
        <FlashMessage isVisible={true} variant="notice">
          your password is too short.
          <br />
          please change it to a minimum length of 8 characters.
        </FlashMessage>
      )}

      <DisplayNameForm profile={profile} />

      {email && (
        <EmailForm
          currentEmail={email}
          greetingName={greeting_name || "member"}
        />
      )}

      <PasswordChangeForm />

      <MailingListForm />

      {/* Delete Account Form */}
      <form
        action={deleteAccountAction}
        className={styles.formWrapper}
        noValidate
      >
        <div className={styles.formGroup}>
          {!showDeleteAccountConfirmation ? (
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
                onClick={() => setShowDeleteAccountConfirmation(true)}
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
                onClick={() => setShowDeleteAccountConfirmation(false)}
              >
                no, don't delete
              </button>
            </>
          )}
          {deleteAccountState?.message && <p>{deleteAccountState.message}</p>}
        </div>
      </form>
    </>
  )
}

export default AccountSettingsForm
