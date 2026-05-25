"use client"

import React, { useState } from "react"
import VerifyEmailForm from "@/components/member/VerifyEmailForm"
import FlowResult from "@/components/member/FlowResult"

interface Props {
  token: string
  suggestedEmail: string
  linkValidity: string
}

const ClientComponent = (props: Props) => {
  const { suggestedEmail, token, linkValidity } = props
  const [emailSentTo, setEmailSentTo] = useState<string | undefined>(undefined)

  if (emailSentTo) {
    return (
      <FlowResult title="email sent">
        we sent an email to <b>{emailSentTo}</b> with a link to verify your
        email address. the link will be valid for {linkValidity}.
        <br />
        <br />
        if it doesn’t arrive shortly, please check your spam or junk folder.
      </FlowResult>
    )
  }

  return (
    <div style={{ maxWidth: "400px" }}>
      <h1>verify email</h1>
      <p>
        we need to verify your email address first. please add an email
        associated with your account.
      </p>
      <p>
        we will send a verification link to your address. if it won’t arrive
        shortly, please check your spam or junk folder.
      </p>
      <VerifyEmailForm
        token={token}
        suggestedEmail={suggestedEmail}
        setEmailSentTo={setEmailSentTo}
      />
    </div>
  )
}

export default ClientComponent
