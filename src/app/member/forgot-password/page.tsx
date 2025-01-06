"use client"

import type { ZodError } from "zod"

import React, { useState } from "react"
import { fromZodError } from "../../../lib/validation"
import { passwordForgotSchema } from "../../../lib/zod"
import ForgotPasswordForm from "../../components/member/ForgotPasswordForm"
import FlowResult from "../../components/member/FlowResult"
import formStyles from "../../components/form/Form.module.scss"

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
    try {
      const { email } = passwordForgotSchema.parse({
        email: formData.get("email"),
      })
    } catch (e: unknown) {
      const error = fromZodError(e as ZodError)
      setErrors(error.email)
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
      we sent an email to {email} with a link to reset your password. the link
      will be valid for 15 minutes.
    </FlowResult>
  ) : (
    <div>
      <h1>forgot password?</h1>
      <p>we will send a password reset link to your address.</p>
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
