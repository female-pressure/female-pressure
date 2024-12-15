"use client"

import classnames from "classnames"
import React, { useState } from "react"
import { ZodError } from "zod"
import { verifyEmailSchema } from "../../../lib/zod"
import GdprCheckbox from "./GdprCheckbox"

import styles from "./LoginWrapper.module.scss"
import formStyles from "./LoginForm.module.scss"

interface Props {
  token: string
  suggestedEmail: string
  setEmailSentTo: (value: string) => void
}

const VerifyEmailForm = (props: Props) => {
  const { setEmailSentTo, suggestedEmail, token } = props
  const [email, setEmail] = useState(suggestedEmail)
  const [gdprConsent, setGdprConsent] = useState(false)
  const [gdrpConsentError, setGdprConsentError] = useState(false)
  const [errors, setErrors] = useState<string[] | undefined>(undefined)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!gdprConsent) {
      setGdprConsentError(true)
      setErrors(["please accept the gdpr"])
      return
    }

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
      setEmailSentTo(data.email)
    } else {
      setErrors(result.errors)
    }
  }

  const handleGdprCheckboxChange = (value: boolean) => {
    setGdprConsent(value)
    setGdprConsentError(!value)
    setErrors(undefined)
  }

  const handleEmailChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(ev.currentTarget.value)
  }

  return (
    <div className={styles.formWrapper}>
      <form onSubmit={handleSubmit} className={formStyles.inputForm}>
        <label htmlFor="email" className={formStyles.label}>
          email
        </label>
        <input
          name="email"
          type="email"
          value={email}
          onChange={handleEmailChange}
          placeholder="email"
          required={true}
          className={classnames(
            formStyles.input,
            errors ? formStyles.error : undefined
          )}
        />
        <GdprCheckbox
          checked={gdprConsent}
          onChange={handleGdprCheckboxChange}
          errorMessage={gdrpConsentError ? [] : undefined}
        />
        <input
          type="submit"
          className={formStyles.submitButton}
          value="send verification link"
        />
        {errors && (
          <span className={formStyles.loginError}>
            {errors.map((error, i) => (
              <p key={i}>{error}</p>
            ))}
          </span>
        )}
      </form>
    </div>
  )
}

export default VerifyEmailForm
