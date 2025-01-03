"use client"

import classnames from "classnames"
import React, { useState } from "react"
import { ZodError } from "zod"
import { verifyEmailSchema } from "../../../lib/zod"
import FormError from "../form/FormError"
import GdprCheckbox from "./GdprCheckbox"

import styles from "../form/Form.module.scss"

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
    <div>
      <form onSubmit={handleSubmit} className={styles.inputForm}>
        <label htmlFor="email" className={styles.label}>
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
            styles.input,
            errors ? styles.error : undefined
          )}
        />
        <GdprCheckbox
          checked={gdprConsent}
          onChange={handleGdprCheckboxChange}
          errorMessage={gdrpConsentError ? [] : undefined}
        />
        <input
          type="submit"
          className={styles.submitButton}
          value="send verification link"
        />

        {errors && <FormError errors={errors} />}
      </form>
    </div>
  )
}

export default VerifyEmailForm
