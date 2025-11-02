"use client"

import type { Member } from "@/interfaces/models/members"

import classnames from "classnames"
import React, { useActionState, useState } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"

import { updateEmail, subscribeToMailingList, deleteAccount } from "./actions"
import { verifyEmailOnlySchema } from "@/lib/zod"

import InfoBubble from "../../../components/shared/InfoBubble"
import SubmitButton from "../../../components/form/SubmitButton"
import CharacterCounter from "@/components/form/CharacterCounter"
import FlashMessage from "@/components/shared/FlashMessage"
import InputError from "@/components/form/InputError"

import DisplayNameForm from "./DisplayNameForm"
import PasswordChangeForm from "./PasswordChangeForm"

import styles from "../../../components/form/Form.module.scss"
import classNames from "classnames"

interface Props {
  profile: Member
}

const initialState = { message: "" }

const AccountSettingsForm = ({ profile }: Props) => {
  const [showDeleteAccountConfirmation, setShowDeleteAccountConfirmation] =
    React.useState(false)
  const [leaveMotive, setLeaveMotive] = React.useState("")
  const [errors, setErrors] = useState<{ [key: string]: string[] | undefined }>(
    {}
  )

  const searchParams = useSearchParams()
  const noticeType = searchParams.get("notice")

  const [emailState, emailAction] = useActionState(
    async (state: { message: string }, formData: FormData) => {
      const result = await updateEmail(formData)
      return { message: result.message ?? state.message }
    },
    initialState
  )

  const [mailingListState, mailingListAction] = React.useActionState(
    async (state: { message: string }, formData: FormData) => {
      const result = await subscribeToMailingList(formData)
      return { message: result.message ?? state.message }
    },
    initialState
  )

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

  const handleEmailChange = () => {
    if (errors && errors.email) {
      errors.email = undefined
      setErrors({ ...errors })
    }
  }

  const handleEmailBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { value } = e.target
    // Only validate if field has content (empty means user doesn't want to change)
    if (value.trim()) {
      const result = verifyEmailOnlySchema.shape.email.safeParse(value)
      if (!result.success) {
        setErrors({
          ...errors,
          email: [result.error.issues[0]?.message || "Invalid email"],
        })
      }
    }
  }

  const handleMailingListEmailChange = () => {
    if (errors && errors.mailingListEmail) {
      errors.mailingListEmail = undefined
      setErrors({ ...errors })
    }
  }

  const handleMailingListEmailBlur = (
    e: React.FocusEvent<HTMLInputElement>
  ) => {
    const { value } = e.target
    // Only validate if field has content (empty means user doesn't want to subscribe)
    if (value.trim()) {
      const result = verifyEmailOnlySchema.shape.email.safeParse(value)
      if (!result.success) {
        setErrors({
          ...errors,
          mailingListEmail: [
            result.error.issues[0]?.message || "Invalid email",
          ],
        })
      }
    }
  }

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

      {/* Email Form */}
      <form action={emailAction} className={styles.formWrapper} noValidate>
        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="email" className={styles.label}>
              email
            </label>
            <InfoBubble>
              this is the primary email associated with your account.
            </InfoBubble>
          </div>
          <p style={{ fontWeight: "bold" }}>{profile.email}</p>
          <div className={styles.labelGroup}>
            <label htmlFor="email" className={styles.label}>
              change email address
            </label>
            <InfoBubble>
              we will send a verification link to the new address.
              <br />
              <br />
              your primary email won’t be updated until you confirm by clicking
              the link in our email.
            </InfoBubble>
          </div>
          <input
            type="email"
            id="email"
            name="email"
            className={classnames(
              styles.input,
              errors.email && styles.inputError
            )}
            placeholder="enter new email address"
            onChange={handleEmailChange}
            onBlur={handleEmailBlur}
            required
          />
          {errors?.email && <InputError error={errors.email} />}

          <SubmitButton
            value="send verification link"
            className={styles.accountSettings}
          />
          {emailState?.message && <p>{emailState.message}</p>}
        </div>
      </form>

      <PasswordChangeForm />

      {/* Mailing List Form */}
      <form
        action={mailingListAction}
        className={styles.formWrapper}
        noValidate
      >
        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="mailingListEmail" className={styles.label}>
              mailing list
            </label>
            <InfoBubble>
              if you wish to subscribe to our mailing list, please enter your
              subscription address and click the button below.
              <br /> <br />
              within a few days, you'll receive a confirmation email, which you
              must approve to complete your subscription.
            </InfoBubble>
          </div>
          <input
            type="email"
            id="mailingListEmail"
            name="email"
            className={classnames(
              styles.input,
              errors.mailingListEmail && styles.inputError
            )}
            placeholder="subscription email address"
            onChange={handleMailingListEmailChange}
            onBlur={handleMailingListEmailBlur}
            required
          />
          {errors?.mailingListEmail && (
            <InputError error={errors.mailingListEmail} />
          )}

          <SubmitButton
            value="subscribe to our mailing list"
            className={styles.accountSettings}
          />
          {mailingListState?.message && <p>{mailingListState.message}</p>}
          <p className={styles.discordInvite}>
            female:pressure members are also welcome to join our{" "}
            <Link
              href="https://discord.gg/vUP6rxYUTH"
              target="_blank"
              rel="noopener noreferrer"
              className="clickLink"
            >
              discord community server
            </Link>
            .
          </p>
        </div>
      </form>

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
                className={classNames(styles.delete, styles.accountSettings)}
              />
              <button
                type="button"
                className={classNames(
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
