"use client"

import type { Member } from "@/interfaces/models/members"

import React from "react"
import Link from "next/link"

import {
  updateEmail,
  changePassword,
  subscribeToMailingList,
  deleteAccount,
} from "./actions"

import InfoBubble from "../../components/member/InfoBubble"
import SubmitButton from "@/app/components/form/SubmitButton"
import PasswordDisplay from "@/app/components/member/PasswordDisplay"
import Password from "@/app/components/member/Password"

import styles from "@/app/components/form/Form.module.scss"

interface AccountSettingsFormProps {
  profile: Member
}

const initialState = { message: "" }

const AccountSettingsForm = ({ profile }: AccountSettingsFormProps) => {
  const [newPassword, setNewPassword] = React.useState("")
  const [confirmPassword, setConfirmPassword] = React.useState("")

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
      return { message: result.message ?? state.message }
    },
    initialState
  )

  return (
    <>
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
      <p style={{ marginBottom: "40px" }}>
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
          <div className={styles.labelGroup}>
            <label htmlFor="deleteAccount" className={styles.labelError}>
              delete account
            </label>
            <InfoBubble warning>
              if you wish to leave female:pressure, you can delete your account
              here. please note that this will also delete your profile on the
              website.
            </InfoBubble>
          </div>

          <SubmitButton
            value="delete account"
            className={styles.submitDelete}
            style={{ marginTop: 20 }}
          />
          {deleteAccountState?.message && <p>{deleteAccountState.message}</p>}
        </div>
      </form>
    </>
  )
}

export default AccountSettingsForm
