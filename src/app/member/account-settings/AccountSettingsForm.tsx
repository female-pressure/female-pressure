"use client"

import type { Member } from "@/interfaces/models/members"

import React from "react"
import Link from "next/link"
import Image from "next/image"

import { buildUrl } from "@/lib/app"

import {
  updateDisplayName,
  updateEmail,
  changePassword,
  subscribeToMailingList,
  deleteAccount,
} from "./actions"

import InfoBubble from "../../components/member/InfoBubble"
import SubmitButton from "@/app/components/form/SubmitButton"
import PasswordDisplay from "@/app/components/member/PasswordDisplay"
import Password from "@/app/components/member/Password"

import copySymbol from "../../../../public/symbols/copySymbol.svg"

import styles from "@/app/components/form/Form.module.scss"

interface AccountSettingsFormProps {
  profile: Member
}

const initialState = { message: "" }

const AccountSettingsForm = ({ profile }: AccountSettingsFormProps) => {
  const [newPassword, setNewPassword] = React.useState("")
  const [confirmPassword, setConfirmPassword] = React.useState("")
  const [showDisplayNameConfirmation, setShowDisplayNameConfirmation] =
    React.useState(false)
  const [showDeleteAccountConfirmation, setShowDeleteAccountConfirmation] =
    React.useState(false)

  const [displayNameState, displayNameAction] = React.useActionState(
    async (state: { message: string }, formData: FormData) => {
      const result = await updateDisplayName(formData)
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
    async (state: { message: string }) => {
      const result = await deleteAccount()
      // Reset confirmation state after successful submission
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
        <div className={styles.labelGroup}>
          <label htmlFor="display_name" className={styles.label}>
            display / artist name
          </label>
          <InfoBubble>
            this is your primary listing name. please be aware that changing
            your display name will also change your profile link. you can change
            your display name only every 6 months!
          </InfoBubble>
        </div>
        <div>
          <p style={{ marginBottom: "10px", fontWeight: "bold" }}>
            {profile.display_name}
          </p>
        </div>
        <div className={styles.labelGroup}>
          <label htmlFor="displayName" className={styles.label}>
            change display / artist name
          </label>
          <InfoBubble>
            you can enter a new display name here. click on the preview button
            below to see what your new profile link would look like.
          </InfoBubble>
        </div>
        <input
          type="text"
          id="displayName"
          name="displayName"
          defaultValue={profile.display_name ?? ""}
          className={styles.input}
          placeholder="enter new display / artist name"
        />
        <SubmitButton
          value="preview new profile url"
          style={{ marginTop: 10 }}
        />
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
            onClick={() => {
              const url = buildUrl(`p/${profile.slug}`)
              navigator.clipboard.writeText(url)
            }}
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
        <div className={styles.formGroup}>
          {!showDisplayNameConfirmation ? (
            <>
              <div className={styles.labelGroup}>
                <InfoBubble warning>
                  please keep in mind that you can change your display name only
                  every 6 months!
                </InfoBubble>
              </div>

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
                every 6 months!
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
                onClick={() => setShowDisplayNameConfirmation(false)}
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
        <div className={styles.labelGroup}>
          <label htmlFor="email" className={styles.label}>
            email
          </label>
          <InfoBubble>
            this is the email associated with your account. if you want to
            change it, please go to your account settings. <br />
            you can choose whether you want to disclose your email address to
            other members [default setting], or only to the admins [private], or
            whether to show it publicly in the contact section of your public
            profile.
          </InfoBubble>
        </div>
        <p style={{ fontWeight: "bold" }}>{profile.email}</p>
        <div className={styles.labelGroup}>
          <label htmlFor="email" className={styles.label}>
            change email address
          </label>
          <InfoBubble>
            you can enter a new address here. we will send a verification link
            to the new address.
          </InfoBubble>
        </div>
        <input
          type="email"
          id="email"
          name="email"
          defaultValue={profile.email ?? ""}
          className={styles.input}
          placeholder="enter new email address"
          required
        />

        <SubmitButton
          value="send verification link"
          style={{ marginTop: 20 }}
        />
        {emailState?.message && <p>{emailState.message}</p>}
      </form>

      {/* Current Password Display */}
      <div className={styles.formWrapper} style={{ marginBottom: "20px" }}>
        <div className={styles.labelGroup}>
          <label className={styles.label}>current password</label>
        </div>
        <PasswordDisplay value="••••••••" />
      </div>

      {/* Password Change Form */}
      <form action={passwordAction} className={styles.inputForm} noValidate>
        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="newPassword" className={styles.label}>
              new password
            </label>
          </div>
          <Password
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            error={false}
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
            onChange={(e) => setConfirmPassword(e.target.value)}
            error={false}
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
              if you have not yet subscribed our mailing list you can initiate
              your subscription here. an admin will get a notification and
              subscribe you.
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
        </div>
      </form>
      <p style={{ marginBottom: "40px", maxWidth: "400px" }}>
        members are welcome to join our{" "}
        <Link
          href="https:/placeholder"
          target="_blank"
          rel="noopener noreferrer"
          className="clickLink"
        >
          discord community server
        </Link>
        .
      </p>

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
                  if you wish to leave female:pressure, you can delete your
                  account here. please note that this will also delete your
                  profile on the website.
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
                style={{ marginBottom: "20px" }}
              >
                are you sure that you want to delete your account? this will
                also delete your profile on the website.
              </label>
              <SubmitButton
                value="yes, delete my account"
                className={styles.submitDelete}
                style={{ marginTop: 0, flex: 1 }}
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
