"use client"

import classnames from "classnames"
import React, { useState } from "react"
import { ZodError } from "zod"
import { verifyEmailSchema } from "../../../lib/zod"
import { fromZodError } from "../../../lib/validation"
import InputError from "../form/InputError"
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
  const [gdprConsentError, setGdprConsentError] = useState<string | undefined>()
  const [emailError, setEmailError] = useState<string | undefined>()

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!gdprConsent) {
      setGdprConsentError(
        "please confirm that you consent with our GDPR privacy notice."
      )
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
        const formError = fromZodError(error)
        if (formError.gdprConsent?.length > 0) {
          setGdprConsentError(formError.gdprConsentError.join("; "))
        }
        if (formError.email?.length > 0) {
          setEmailError(formError.email.join("; "))
        }
      }
      return
    }

    if (!response.ok) {
      const result = await response.json()
      setEmailError(result.errors.join("; "))
      return
    }

    const result = await response.json()
    if (result.success) {
      setEmailSentTo(data.email)
    } else {
      setEmailError(result.errors.join("; "))
    }
  }

  const handleGdprCheckboxChange = (value: boolean) => {
    setGdprConsent(value)
    if (value) {
      setGdprConsentError(undefined)
    }
  }

  const handleEmailChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
    setEmailError(undefined)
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
            emailError ? styles.inputError : undefined
          )}
        />

        {emailError && <InputError error={emailError} />}

        <GdprCheckbox
          checked={gdprConsent}
          onChange={handleGdprCheckboxChange}
          errorMessage={gdprConsentError ? [] : undefined}
        />

        {gdprConsentError && <InputError error={gdprConsentError} />}

        <input
          type="submit"
          className={styles.submitButton}
          value="send verification link"
        />
      </form>
    </div>
  )
}

export default VerifyEmailForm
