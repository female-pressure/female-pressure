"use client"

import type { Member } from "@/interfaces/models/members"

import React from "react"
import Link from "next/link"
import Image from "next/image"

import {
  updateDisplayName,
  updateEmail,
  changePassword,
  subscribeToMailingList,
  deleteAccount,
} from "./actions"

import InfoBubble from "@/components/shared/InfoBubble"
import SubmitButton from "@/components/form/SubmitButton"
import Password from "@/components/member/Password"

import copySymbol from "../../../../public/symbols/copySymbol.svg"
import styles from "@/components/form/Form.module.scss"
import classnames from "classnames"

import { buildUrl } from "@/lib/app"

interface AccountSettingsFormProps {
  profile: Member
}

const initialState = { message: "" }
const MINIMUM_REQUIRED_PASSWORD_LENGTH = 8

const AccountSettingsForm = ({ profile }: AccountSettingsFormProps) => {
  const [previewSlug, setPreviewSlug] = React.useState<string | null>(null)
  const [currentPassword, setCurrentPassword] = React.useState("")
  const [newPassword, setNewPassword] = React.useState("")
  const [confirmPassword, setConfirmPassword] = React.useState("")
  const [showDisplayNameConfirmation, setShowDisplayNameConfirmation] =
    React.useState(false)
  const [showDeleteAccountConfirmation, setShowDeleteAccountConfirmation] =
    React.useState(false)
  const [leaveMotive, setLeaveMotive] = React.useState("")
  const [copied, setCopied] = React.useState(false)

  // temporary fake preview slug generator
  function fakePreviewSlug(displayName: string): string {
    return displayName
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "")
  }

  // handler for preview button
  const handlePreview = () => {
    const input = document.getElementById("displayName") as HTMLInputElement
    if (input && input.value.trim()) {
      const slug = fakePreviewSlug(input.value)
      setPreviewSlug(slug)
    } else {
      setPreviewSlug(null)
    }
  }

  const handleCopyUrl = () => {
    const url = buildUrl(`p/${profile.slug}`)
    void navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 200)
  }

  const [displayNameState, displayNameAction] = React.useActionState(
    async (state: { message: string }, formData: FormData) => {
      const result = await updateDisplayName(formData)
      if (result.success) {
        setShowDisplayNameConfirmation(false)
        setPreviewSlug(null)
      }
      return { message: result.message ?? state.message }
    },
    initialState
  )

  const [emailState, emailAction] = React.useActionState(
    async (state: { message: string }, formData: FormData) => {
      const result = await updateEmail(formData)
      return { message: result.message ?? state.message }
    },
    initialState
  )

  const [passwordState, passwordAction] = React.useActionState(
    async (state: { message: string }, formData: FormData) => {
      const newPassword = formData.get("newPassword") as string
      const confirmPassword = formData.get("confirmPassword") as string
      const currentPassword = formData.get("currentPassword") as string

      if (!currentPassword) {
        return { message: "please enter your current password." }
      }
      if (newPassword.length < MINIMUM_REQUIRED_PASSWORD_LENGTH) {
        return {
          message: `your new password must be at least ${MINIMUM_REQUIRED_PASSWORD_LENGTH} characters long.`,
        }
      }
      if (newPassword !== confirmPassword) {
        return { message: "new password and confirmation do not match." }
      }

      const result = await changePassword(formData)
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

  return (
    <>
      {/* Display Name Form */}
      <form
        action={displayNameAction}
        className={styles.formWrapper}
        noValidate
      >
        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="display_name" className={styles.label}>
              display / artist name
            </label>
            <InfoBubble>
              these are your current display name and your profile url.
            </InfoBubble>
          </div>
          <div>
            <p style={{ marginBottom: "10px", fontWeight: "bold" }}>
              {profile.display_name}
            </p>
            <p
              style={{
                fontWeight: "bold",
                display: "flex",
                alignItems: "center",
                marginTop: "0px",
              }}
            >
              <Image
                src={copySymbol}
                alt="copy"
                width={16}
                height={16}
                style={{ cursor: "pointer" }}
                onClick={handleCopyUrl}
                className={`${styles.copyIcon} ${copied ? styles.iconCopied : ""}`}
              />
              <Link
                href={`/p/${profile.slug}`}
                className="clickLink"
                style={{ marginLeft: "5px" }}
                title={`femalepressure.net/p/${profile.slug}`}
              >
                femalepressure.net/p/{profile.slug}
              </Link>
            </p>
          </div>
          <div className={styles.labelGroup}>
            <label htmlFor="displayName" className={styles.label}>
              change display / artist name
            </label>
            <InfoBubble>
              changing your display name will also update your profile link.
              click the preview button below to see your new profile url.
              <br />
              <br />
              please note that you can change your display name only once every
              6 months.
            </InfoBubble>
          </div>
          <input
            type="text"
            id="displayName"
            name="displayName"
            className={styles.input}
            placeholder="enter new display / artist name"
          />
          <button
            type="button"
            className={styles.submitButton}
            style={{ marginTop: 20, marginBottom: 10 }}
            onClick={handlePreview}
          >
            preview new profile url
          </button>
          {previewSlug && (
            <p
              style={{
                marginTop: "0px",
                marginBottom: "15px",
                display: "flex",
                alignItems: "center",
              }}
            >
              femalepressure.net/p/{previewSlug}
            </p>
          )}
          {!showDisplayNameConfirmation ? (
            <>
              <button
                type="button"
                className={`${styles.submitButton} ${styles.submitDelete}`}
                style={{ marginTop: 10 }}
                onClick={() => setShowDisplayNameConfirmation(true)}
              >
                change display / artist name
              </button>
            </>
          ) : (
            <>
              <label
                className={styles.labelError}
                style={{ marginBottom: "10px" }}
              >
                confirm change
              </label>
              <label
                className={styles.labelError}
                style={{ marginBottom: "20px" }}
              >
                please keep in mind that you can change your display name only
                once every 6 months!
              </label>
              <SubmitButton
                value="yes, change my display name"
                className={styles.submitDelete}
                style={{ marginTop: 0, flex: 1 }}
              />
              <button
                type="button"
                className={styles.submitButton}
                style={{ marginTop: 0, flex: 1 }}
                onClick={() => {
                  setShowDisplayNameConfirmation(false)
                  setPreviewSlug(null)
                }}
              >
                no, don't change
              </button>
            </>
          )}
          {displayNameState?.message && <p>{displayNameState.message}</p>}
        </div>
      </form>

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
            className={styles.input}
            placeholder="enter new email address"
            required
          />

          <SubmitButton
            value="send verification link"
            style={{ marginTop: 20 }}
          />
          {emailState?.message && <p>{emailState.message}</p>}
        </div>
      </form>

      {/* Password Change Form */}
      <form action={passwordAction} className={styles.formWrapper} noValidate>
        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="currentPassword" className={styles.label}>
              current password
            </label>
            <InfoBubble>
              for your security, please enter your current password before
              creating a new one.
            </InfoBubble>
          </div>
          <Password
            value={currentPassword}
            error={!!passwordState?.message}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="enter current password"
            name="currentPassword"
          />
          {passwordState?.message && (
            <p className={styles.labelError} style={{ marginTop: "5px" }}>
              {passwordState.message}
            </p>
          )}

          <br />

          <div className={styles.labelGroup}>
            <label htmlFor="newPassword" className={styles.label}>
              new password
            </label>
            <InfoBubble>
              your new password must be at least 8 characters long.
            </InfoBubble>
          </div>
          <Password
            value={newPassword}
            error={!!passwordState?.message}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="enter new password"
            name="newPassword"
          />

          <br />

          <div className={styles.labelGroup}>
            <label htmlFor="confirmPassword" className={styles.label}>
              confirm new password
            </label>
          </div>
          <Password
            value={confirmPassword}
            error={!!passwordState?.message}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="confirm new password"
            name="confirmPassword"
          />

          <SubmitButton value="change password" style={{ marginTop: 20 }} />
          {passwordState?.message && <p>{passwordState.message}</p>}
        </div>
      </form>

      {/* Mailing List Form */}
      <form
        action={mailingListAction}
        className={styles.formWrapper}
        noValidate
      >
        <div className={styles.formGroup} style={{ marginBottom: "20px" }}>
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
            className={styles.input}
            placeholder="subscription email address"
            required
          />

          <SubmitButton
            value="subscribe to our mailing list"
            style={{ marginTop: 20 }}
          />
          {mailingListState?.message && <p>{mailingListState.message}</p>}
          <p style={{ marginBottom: "40px", maxWidth: "400px" }}>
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
                <label htmlFor="deleteAccount" className={styles.labelError}>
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
                className={`${styles.submitButton} ${styles.submitDelete}`}
                style={{ marginTop: 10 }}
                onClick={() => setShowDeleteAccountConfirmation(true)}
              >
                delete account
              </button>
            </>
          ) : (
            <>
              <label
                className={styles.labelError}
                style={{ marginBottom: "10px" }}
              >
                confirm deletion
              </label>
              <label
                className={styles.labelError}
                style={{ marginBottom: "10px" }}
              >
                are you sure that you want to delete your account? this will
                also permanently delete your profile on the website.
                <br /> <br />
                if you’d like, please tell us why you’re leaving so we can
                improve.
              </label>
              <textarea
                id="leaveMotive"
                name="leaveMotive"
                value={leaveMotive}
                onChange={(e) => setLeaveMotive(e.target.value)}
                maxLength={1500}
                style={{ height: "400px" }}
                className={classnames(styles.textarea, styles.delete)}
                placeholder="share your thoughts here [optional]..."
              />
              <div
                aria-live="polite"
                style={{ marginBottom: "-8px" }}
                className={classnames(
                  styles.characterCounter,
                  styles.delete,
                  leaveMotive.length === 1500 &&
                    styles.characterCounterLimitReached
                )}
              >
                {leaveMotive.length}/1500
              </div>
              <SubmitButton
                value="yes, delete my account"
                className={styles.submitDelete}
                style={{ marginTop: "10px", flex: 1 }}
              />
              <button
                type="button"
                className={styles.submitButton}
                style={{ marginTop: 0, flex: 1 }}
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
