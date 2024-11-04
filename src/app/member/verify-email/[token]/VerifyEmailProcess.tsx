"use client"

import React, { useState } from "react"
import VerifyEmailForm from "../../../components/member/VerifyEmailForm"
import styles from "../../../components/member/LoginForm.module.scss"

interface Props {
  token: string
  suggestedEmail: string
}

const ClientComponent = (props: Props) => {
  const { suggestedEmail, token } = props
  const [emailSentTo, setEmailSentTo] = useState<string | undefined>(undefined)

  if (emailSentTo) {
    return (
      <section>
        <h1>email sent</h1>
        <p className={styles.loginText}>
          we sent an email to {emailSentTo} with a link to verify your email
          address. the link will be valid for 60 minutes.
        </p>
      </section>
    )
  }

  return (
    <div>
      <h1>verify email</h1>
      <p className={styles.loginText}>
        we need to verify your email address first. please add an email
        associated with your account. we will send a verification link to your
        address.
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
