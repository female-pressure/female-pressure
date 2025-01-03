"use client"

import React, { useState } from "react"
import ForgotPasswordForm from "@/app/components/member/ForgotPasswordForm"
import FlowResult from "@/app/components/member/FlowResult"
import formStyles from "@/app/components/form/Form.module.scss"
import styles from "./ForgotPassword.module.scss"

const emailNotFoundErrors = [
  "sorry, it looks like this email does not exist in our database. Please try another.",
  "if you can't remember the email used for your account, please contact info@femalepressure.net for help.",
]

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState("")
  const [errors, setErrors] = useState<string[] | undefined>(undefined)
  const [success, setSuccess] = useState<boolean | undefined>(undefined)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const email = formData.get("email")

    if (!email) {
      setErrors(["email can not be empty"])
      return
    }

    const response = await fetch("/api/auth/reset-password-request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    })

    if (response.ok) {
      setSuccess(true)
      setEmail(email.toString())
    } else {
      if (response.status === 404) {
        setErrors(emailNotFoundErrors)
      } else {
        const result = await response.json()
        setErrors(result.errors)
      }
    }
  }

  return success === true ? (
    <FlowResult title="reset link sent" status="success">
      <p className={formStyles.loginText}>
        we sent an email to {email} with a link to reset your password. the link
        will be valid for 15 minutes.
      </p>
    </FlowResult>
  ) : (
    <div>
      <h1>forgot password?</h1>
      <p className={formStyles.loginText}>
        we will send a password reset link to your address.
      </p>
      <ForgotPasswordForm
        email={email}
        setEmail={setEmail}
        errors={errors}
        handleSubmit={handleSubmit}
      />
    </div>
  )
}

export default ForgotPassword
