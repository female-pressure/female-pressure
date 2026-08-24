"use client"

import type { Member } from "@/interfaces/models/members"

import React from "react"
import classnames from "classnames"
import { useSearchParams } from "next/navigation"

import FlashMessage from "../../../components/shared/FlashMessage"

import DisplayNameForm from "./DisplayNameForm"
import EmailForm from "./EmailForm"
import PasswordChangeForm from "./PasswordChangeForm"
import MailingListForm from "./MailingListForm"
import DeleteAccountForm from "./DeleteAccountForm"

import styles from "@/components/form/Form.module.scss"
import flashStyles from "@/components/shared/FlashMessage.module.scss"

interface Props {
  profile: Member
  isLocked?: boolean
  slugChangeInterval: string
}

/*
 * while a superadmin holds the edit lock on this member, the content-editing
 * forms are frozen on arrival (the matching server gates are the real
 * guarantee). password change and account deletion are intentionally left
 * editable: account security and account exit are not edit-coordination.
 */
const Lockable = ({
  locked,
  children,
}: {
  locked: boolean
  children: React.ReactNode
}) => (
  <fieldset
    disabled={locked}
    className={classnames(
      styles.formFieldset,
      locked && styles.formFieldsetLocked
    )}
  >
    {children}
  </fieldset>
)

const AccountSettingsForm = ({
  profile,
  isLocked = false,
  slugChangeInterval,
}: Props) => {
  const { email = "", greeting_name = "" } = profile
  const isAdminOnly = profile.member_status === "admin_only"

  const notice = useSearchParams().get("notice")

  return (
    <>
      {notice === "password-too-short" && (
        <FlashMessage isVisible={true} variant="notice">
          your password is too short.
          <br />
          please change it to a minimum length of 8 characters.
        </FlashMessage>
      )}

      {isLocked && (
        <div
          className={classnames(
            flashStyles.flashMessage,
            flashStyles.warningFlashMessage
          )}
        >
          <span className={flashStyles.message}>
            an admin is currently updating your profile. editing is paused for a
            few minutes [please check back shortly].
          </span>
        </div>
      )}

      <Lockable locked={isLocked}>
        <DisplayNameForm
          profile={profile}
          slugChangeInterval={slugChangeInterval}
        />
      </Lockable>
      {email && (
        <Lockable locked={isLocked}>
          <EmailForm
            currentEmail={email}
            greetingName={greeting_name || "member"}
            isAdminOnly={isAdminOnly}
          />
        </Lockable>
      )}
      <PasswordChangeForm />
      <Lockable locked={isLocked}>
        <MailingListForm isAdminOnly={isAdminOnly} />
      </Lockable>
      <DeleteAccountForm isAdminOnly={isAdminOnly} />
    </>
  )
}

export default AccountSettingsForm
