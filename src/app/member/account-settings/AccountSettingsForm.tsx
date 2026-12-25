"use client"

import type { Member } from "@/interfaces/Member"

import React from "react"
import classnames from "classnames"
import { useRouter, useSearchParams } from "next/navigation"
import { useLockRecheck } from "@/hooks/useLockRecheck"
import { useRefreshWhenVisible } from "@/hooks/useRefreshWhenVisible"

import FlashMessage from "@/components/shared/FlashMessage"
import FloatingMessage from "@/components/shared/FloatingMessage"

import DisplayNameForm from "./DisplayNameForm"
import EmailForm from "./EmailForm"
import PasswordChangeForm from "./PasswordChangeForm"
import LogOutOtherDevicesForm from "./LogOutOtherDevicesForm"
import MailingListForm from "./MailingListForm"
import DeleteAccountForm from "./DeleteAccountForm"

import { displayNameLockedMessage } from "@/lib/validation/errorMessages"

import styles from "@/components/form/Form.module.scss"

interface Props {
  profile: Member
  isLocked?: boolean
  slugChangeInterval: string
}

/*
 * While a superadmin holds the edit lock on this member, the display name is
 * frozen; the server gate is the real guarantee. The other forms stay open on
 * purpose: admins cannot edit them, so there is nothing to coordinate.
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
  const router = useRouter()
  // the lock is read on page load: recheck on return to the tab
  useRefreshWhenVisible(() => {
    if (isLocked) {
      router.refresh()
    }
  })
  // no repeat: unlocking resets the other forms, which may hold input
  useLockRecheck(isLocked)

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
        <FloatingMessage>{displayNameLockedMessage}</FloatingMessage>
      )}

      <Lockable locked={isLocked}>
        <DisplayNameForm
          profile={profile}
          slugChangeInterval={slugChangeInterval}
        />
      </Lockable>
      {email && (
        <EmailForm
          currentEmail={email}
          greetingName={greetingName || "member"}
          isAdminOnly={isAdminOnly}
        />
      )}
      <PasswordChangeForm email={email} />
      <MailingListForm isAdminOnly={isAdminOnly} />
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
