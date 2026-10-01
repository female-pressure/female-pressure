"use client"

import classnames from "classnames"
import React, { useState } from "react"
import { ZodError } from "zod"
import { verifyEmailSchema } from "@/lib/validation/schemas"
import { fromZodError } from "@/lib/validation"
import { internalServerError } from "@/lib/validation/errorMessages"
import InputError, { fieldAria } from "../form/InputError"
import GdprCheckbox from "./GdprCheckbox"

import styles from "../form/Form.module.scss"

const aria = fieldAria("verify")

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

    let data
    let response
    try {
      data = verifyEmailSchema.parse({
        email,
        gdprConsent,
        token,
      })
      response = await fetch("/api/auth/verify-email-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
    } catch (error) {
      if (error instanceof ZodError) {
        const formError = fromZodError(error)
        if (formError.gdprConsent && formError.gdprConsent.length > 0) {
          setGdprConsentError(formError.gdprConsent.join("; "))
        }
        if (formError.email && formError.email.length > 0) {
          setEmailError(formError.email.join("; "))
        }
      }
      return
    }

    // errors arrive as a list, except from the zod branch, which sends the
    // field map. neither is guaranteed when the route throws, so the body is
    // parsed defensively and flattened to messages before anything is shown.
    const messagesFrom = (body: unknown): string[] => {
      const errors = (body as { errors?: unknown } | null)?.errors
      if (Array.isArray(errors)) {
        return errors.filter(
          (entry): entry is string => typeof entry === "string"
        )
      }
      if (errors && typeof errors === "object") {
        return Object.values(errors)
          .flat()
          .filter((entry): entry is string => typeof entry === "string")
      }
      return []
    }

    const result = await response.json().catch(() => null)

    if (!response.ok) {
      const messages = messagesFrom(result)
      setEmailError(messages.length ? messages.join("; ") : internalServerError)
      return
    }

    if (result?.success) {
      setEmailSentTo(data.email)
    } else {
      const messages = messagesFrom(result)
      setEmailError(messages.length ? messages.join("; ") : internalServerError)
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
      <form onSubmit={handleSubmit} className={styles.inputForm} noValidate>
        <div className={styles.fieldGroup}>
          <label htmlFor="email" className={styles.label}>
            email*
          </label>
          <input
            id="email"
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
            {...aria.props("email", emailError)}
          />

          {emailError && (
            <InputError id={aria.id("email")} error={emailError} />
          )}
        </div>
        <div className={styles.fieldGroup}>
          <GdprCheckbox
            checked={gdprConsent}
            onChange={handleGdprCheckboxChange}
            errorMessage={gdprConsentError ? [] : undefined}
            errorId={aria.id("gdprConsent")}
          />

          {gdprConsentError && (
            <InputError id={aria.id("gdprConsent")} error={gdprConsentError} />
          )}
        </div>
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
