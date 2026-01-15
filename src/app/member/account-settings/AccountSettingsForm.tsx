"use client"

import type { Member } from "@/interfaces/models/members"

import React from "react"
import { useSearchParams } from "next/navigation"

import FlashMessage from "../../../components/shared/FlashMessage"

import DisplayNameForm from "./DisplayNameForm"
import EmailForm from "./EmailForm"
import PasswordChangeForm from "./PasswordChangeForm"
import MailingListForm from "./MailingListForm"
import DeleteAccountForm from "./DeleteAccountForm"

interface Props {
  profile: Member
}

const AccountSettingsForm = ({ profile }: Props) => {
  const { email = "", greeting_name = "" } = profile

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

      <DisplayNameForm profile={profile} />
      {email && (
        <EmailForm
          currentEmail={email}
          greetingName={greeting_name || "member"}
        />
      )}
      <PasswordChangeForm />
      <MailingListForm />
      <DeleteAccountForm />
    </>
  )
}

export default AccountSettingsForm
