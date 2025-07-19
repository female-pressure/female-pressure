"use client"

import type { Member } from "@/interfaces/models/members"

import React, { useState, useEffect, useRef } from "react"

import Image from "next/image"
import { useFormState, useFormStatus } from "react-dom"
import { updateEmail, changePassword } from "./actions"

import InfoBubble from "../../components/member/InfoBubble"
import SubmitButton from "@/app/components/form/SubmitButton"

import styles from "../profile-settings/ProfileSettingsForm.module.scss"
import formStyles from "../../styles/form.module.scss"

interface AccountSettingsFormProps {
  profile: Member
}

const initialState = { message: "" }

const AccountSettingsForm = ({ profile }: AccountSettingsFormProps) => {
  const [emailState, emailAction] = useFormState(
    async (state: { message: string }, formData: FormData) => {
      const result = await updateEmail(formData)
      return { message: result.message }
    },
    initialState
  )
  const [passwordState, passwordAction] = useFormState(
    async (state: { message: string }, formData: FormData) => {
      const result = await changePassword(formData)
      return { message: result.message }
    },
    initialState
  )

  return (
    <>
      {/* Email Form */}
      <form action={emailAction}>
        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="email" className={styles.labelTop}>
              email
            </label>
            <InfoBubble>
              this is the email associated with your account. if you want to
              change it, please go to your account settings. <br />
              you can choose whether you want to disclose your email address to
              other members [default setting], or only to the admins [private],
              or whether to show it publicly in the contact section of your
              public profile.
            </InfoBubble>
          </div>
          <p style={{ fontWeight: "bold" }}>{profile.email}</p>
          <input
            type="email"
            id="email"
            name="email"
            defaultValue={profile.email ?? ""}
            className={formStyles.input}
            placeholder="enter new email address"
            required
          />
          <SubmitButton value="send verification link" />
          {emailState?.message && <p>{emailState.message}</p>}
        </div>
      </form>

      {/* Password Form */}
      <form action={passwordAction}>
        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="currentPassword" className={styles.labelTop}>
              current password
            </label>
          </div>
          <input
            type="password"
            id="currentPassword"
            name="currentPassword"
            className={formStyles.input}
            placeholder="enter current password"
            required
          />
        </div>
        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="newPassword" className={styles.labelTop}>
              new password
            </label>
          </div>
          <input
            type="password"
            id="newPassword"
            name="newPassword"
            className={formStyles.input}
            placeholder="enter new password"
            required
          />
        </div>
        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="confirmPassword" className={styles.labelTop}>
              confirm new password
            </label>
          </div>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            className={formStyles.input}
            placeholder="confirm new password"
            required
          />
        </div>
        <SubmitButton value="change password" />
        {passwordState?.message && <p>{passwordState.message}</p>}
      </form>
    </>
  )
}

export default AccountSettingsForm
