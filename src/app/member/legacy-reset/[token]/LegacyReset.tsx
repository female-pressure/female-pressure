"use client"

import React, { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import {
  accountLinkInvalidError,
  internalServerError,
  tooManyAttemptsError,
} from "@/lib/validation/errorMessages"
import FlowNode from "@/components/member/FlowNode"
import FlowResult from "@/components/member/FlowResult"
import AccountUsername from "@/components/member/AccountUsername"
import GdprCheckbox from "@/components/member/GdprCheckbox"
import LegacyUsernameForm from "@/components/member/LegacyUsernameForm"
import Password from "@/components/member/Password"
import InputError, { fieldAria } from "@/components/form/InputError"
import SubmitButton from "@/components/form/SubmitButton"
import UserNotFoundError from "@/app/member/forgot-password/UserNotFoundError"

import styles from "@/components/form/Form.module.scss"

const aria = fieldAria("legacy-reset")

const usernameMissingError = "please enter your old username."
const emailInsteadError =
  "this looks like an email address. the old website never used email addresses as usernames."
const consentError = "please confirm that you consent with our privacy notice"
const passwordError = "password must be at least 8 characters long"

interface StepErrors {
  gdprConsent?: string
  password?: string
  form?: string
}

async function send(body: object) {
  try {
    const response = await fetch("/api/auth/legacy-reset", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
    // a proxy's error page isn't json
    const result = await response.json().catch(() => null)
    return { ok: response.ok, result }
  } catch {
    return { ok: false, result: null }
  }
}

const notFound = [<UserNotFoundError key="not-found" mode="username" />]

// step 1 the old username, step 2 consent and new password; the server checks
// the username again in step 2
const LegacyReset = ({
  token,
  address,
}: {
  token: string
  address: string
}) => {
  const router = useRouter()
  const [step, setStep] = useState<1 | 2>(1)
  const [linkInvalid, setLinkInvalid] = useState(false)
  const [oldLogin, setOldLogin] = useState("")
  const [usernameErrors, setUsernameErrors] = useState<React.ReactNode[]>()
  const [gdprConsent, setGdprConsent] = useState(false)
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState<StepErrors>({})

  useEffect(() => setUsernameErrors(undefined), [oldLogin])

  async function checkUsername(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!oldLogin.trim()) {
      setUsernameErrors([usernameMissingError])
      return
    }
    if (oldLogin.includes("@")) {
      setUsernameErrors([emailInsteadError])
      return
    }
    const { ok, result } = await send({ token, oldLogin })
    if (ok && result?.nextStep === "password") {
      setStep(2)
      return
    }
    switch (result?.errors?.[0]) {
      case "invalid-token":
        setLinkInvalid(true)
        return
      case "username-not-found":
        setUsernameErrors(notFound)
        return
      case "too-many-requests":
        setUsernameErrors([tooManyAttemptsError])
        return
      default:
        setUsernameErrors([internalServerError])
    }
  }

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found: StepErrors = {}
    if (!gdprConsent) {
      found.gdprConsent = consentError
    }
    if (password.length < 8) {
      found.password = passwordError
    }
    setErrors(found)
    if (found.gdprConsent || found.password) {
      return
    }
    const { ok, result } = await send({
      token,
      oldLogin,
      gdprConsent,
      password,
    })
    if (ok && result?.nextState === "success") {
      router.push("/member/reset-password-success")
      return
    }
    switch (result?.errors?.[0]) {
      case "invalid-token":
        setLinkInvalid(true)
        return
      case "username-not-found":
        setStep(1)
        setUsernameErrors(notFound)
        return
      case "gdpr-consent-missing":
        setErrors({ gdprConsent: consentError })
        return
      case "password-too-short":
        setErrors({ password: passwordError })
        return
      case "too-many-requests":
        setErrors({ form: tooManyAttemptsError })
        return
      default:
        setErrors({ form: internalServerError })
    }
  }

  if (linkInvalid) {
    return (
      <FlowResult status="error" title="link invalid">
        {accountLinkInvalidError}
      </FlowResult>
    )
  }

  if (step === 1) {
    return (
      <FlowNode title="reset password">
        <p>please enter your username from the old website first:</p>
        <LegacyUsernameForm
          oldLogin={oldLogin}
          setOldLogin={setOldLogin}
          errors={usernameErrors}
          handleSubmit={checkUsername}
        />
      </FlowNode>
    )
  }

  return (
    <FlowNode title="reset password">
      <p>
        please agree to the privacy notice and choose a new password. from now
        on, you log in with {address}.
      </p>
      <form onSubmit={save} className={styles.inputForm} noValidate>
        <AccountUsername email={address} />
        <div className={styles.fieldGroup}>
          <GdprCheckbox
            checked={gdprConsent}
            onChange={(checked) => {
              setGdprConsent(checked)
              if (checked) {
                setErrors((prev) => ({ ...prev, gdprConsent: undefined }))
              }
            }}
            errorMessage={errors.gdprConsent ? [] : undefined}
            errorId={aria.id("gdprConsent")}
          />
          {errors.gdprConsent && (
            <InputError
              id={aria.id("gdprConsent")}
              error={errors.gdprConsent}
            />
          )}
        </div>
        <div className={styles.fieldGroup}>
          <label htmlFor="password" className={styles.label}>
            new password
          </label>
          <Password
            id="password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value)
              if (event.target.value.length >= 8) {
                setErrors((prev) => ({ ...prev, password: undefined }))
              }
            }}
            placeholder="new password"
            autoComplete="new-password"
            error={!!errors.password}
            errorId={aria.id("password")}
          />
          {errors.password && (
            <InputError id={aria.id("password")} error={errors.password} />
          )}
        </div>
        {errors.form && <InputError error={errors.form} />}
        <SubmitButton value="save" />
      </form>
    </FlowNode>
  )
}

export default LegacyReset
