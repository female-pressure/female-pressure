"use client"

import type { Member } from "@/interfaces/Member"

import React from "react"
import classnames from "classnames"
import { useSearchParams } from "next/navigation"

import FlashMessage from "@/components/shared/FlashMessage"
import FloatingMessage from "@/components/shared/FloatingMessage"

import DisplayNameForm from "./DisplayNameForm"
import EmailForm from "./EmailForm"
import PasswordChangeForm from "./PasswordChangeForm"
import LogOutOtherDevicesForm from "./LogOutOtherDevicesForm"
import MailingListForm from "./MailingListForm"
import DeleteAccountForm from "./DeleteAccountForm"

import { profileLockedMessage } from "@/lib/validation/errorMessages"

import styles from "@/components/form/Form.module.scss"

interface Props {
  profile: Member
  isLocked?: boolean
  slugChangeInterval: string
}

/*
 * While a superadmin holds the edit lock on this member, the content forms are
 * frozen; the server gates are the real guarantee. Password change and deletion
 * stay open on purpose: they are not edit coordination.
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
  const { email = "", greetingName = "" } = profile
  const isAdminOnly = profile.memberStatus === "admin_only"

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

      {isLocked && <FloatingMessage>{profileLockedMessage}</FloatingMessage>}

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
            greetingName={greetingName || "member"}
            isAdminOnly={isAdminOnly}
          />
        </Lockable>
      )}
      <PasswordChangeForm />
      <Lockable locked={isLocked}>
        <MailingListForm isAdminOnly={isAdminOnly} />
      </Lockable>
      <LogOutOtherDevicesForm />
      {(profile.memberSince || isAdminOnly) && (
        <div className={styles.formWrapper}>
          <div className={styles.formGroup}>
            <span className={styles.label}>
              {profile.memberSince ? "member since" : "invited"}
            </span>
            <p>{profile.memberSince ?? profile.created}</p>
          </div>
        </div>
      )}
      <DeleteAccountForm isAdminOnly={isAdminOnly} />
    </>
  )
}

export default AccountSettingsForm
