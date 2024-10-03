"use client"

import React, { useState } from "react"
import { useSearchParams } from "next/navigation"
import { ZodError } from "zod"
import { verifyEmailSchema } from "../../../lib/zod"
import VerifyEmailForm from "../../components/member/VerifyEmailForm"
import styles from "../../components/member/LoginForm.module.scss"

const VerifyEmail: React.FC = () => {
  const searchParams = useSearchParams()

  const [email, setEmail] = useState(searchParams.get("email") || "")
  const [gdprConsent, setGdprConsent] = useState(false)
  const [errors, setErrors] = useState<string[] | undefined>(undefined)
  const [emailSent, setEmailSent] = useState(false)
  const token = searchParams.get("token")

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const email = formData.get("email")

    let data
    let response
    try {
      data = verifyEmailSchema.parse({ email, gdprConsent, token })
      response = await fetch("/api/auth/verify-email-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
    } catch (error) {
      if (error instanceof ZodError) {
        setErrors(error.issues.map((i) => i.message))
      }
      return
    }

    if (!response.ok) {
      const result = await response.json()
      setErrors(result.errors)
      return
    }

    const result = await response.json()
    if (result.success) {
      setEmail(data.email)
      setEmailSent(true)
      setErrors(undefined)
    } else {
      setErrors(result.errors)
    }
  }

  if (emailSent) {
    return (
      <section>
        <h1>email sent</h1>
        <p className={styles.loginText}>
          we sent an email to {email} with a link to verify your email address.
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
        email={email}
        setEmail={setEmail}
        gdprConsent={gdprConsent}
        setGdprConsent={setGdprConsent}
        errors={errors}
        handleSubmit={handleSubmit}
      />
    </div>
  )
}

export default VerifyEmail
