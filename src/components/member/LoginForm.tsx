"use client"

import type { FormEvent } from "react"
import React, { useEffect, useId, useState } from "react"
import classnames from "classnames"
import FormError from "../form/FormError"
import { invalidAria } from "../form/InputError"
import SubmitButton from "../form/SubmitButton"
import Password from "./Password"
import Flash from "@/components/shared/Flash"
import { useFlash } from "@/hooks/useFlash"
import { goTo } from "@/lib/navigate"
import { internalServerError } from "@/lib/validation/errorMessages"

import styles from "../form/Form.module.scss"
import loginStyles from "./LoginForm.module.scss"

const MINIMUM_REQUIRED_PASSWORD_LENGTH = 8
const WRONG_CREDENTIALS =
  "username / password combo does not exist. please try again."
const PASSWORD_LENGTH_REDIRECT_TARGET = "/member/account-settings"

interface Props {
  redirectTo?: string
  acceptsUsername: boolean
  showLineBreak?: boolean
  disableAutofill?: boolean
  // instead of leaving the page
  onLoggedIn?: () => void
}

const LoginForm = (props: Props) => {
  // unique: the header's login form is on every page, the login page has another
  const id = useId()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string>()
  // faults, not a wrong login: a flash, not the form's error
  const { flash, clearFlash, showError } = useFlash()

  const title = props.acceptsUsername ? "email / username" : "email"
  const checkPasswordLength = email && /\S+@\S+\.\S+/.test(email)

  useEffect(() => {
    setError(undefined)
  }, [email, password])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    // the route always answers json, but the fetch can reject (no network) and
    // a proxy can answer with its own html error page; both have to be caught
    let response
    try {
      response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })
    } catch {
      showError(internalServerError)
      return
    }

    const data = (await response.json().catch(() => null)) as {
      redirectTo?: string
      error?: string
    } | null

    if (response.ok) {
      // e.g. to email verification
      if (data?.redirectTo) {
        goTo(data.redirectTo)
        return
      }

      if (
        checkPasswordLength &&
        password.length < MINIMUM_REQUIRED_PASSWORD_LENGTH
      ) {
        goTo(`${PASSWORD_LENGTH_REDIRECT_TARGET}?notice=password-too-short`)
        return
      }
      if (props.onLoggedIn) {
        props.onLoggedIn()
        return
      }
      goTo(props.redirectTo || "/")
    } else if (response.status === 401) {
      setError(WRONG_CREDENTIALS)
    } else if (response.status >= 500 || !data?.error) {
      showError(data?.error || internalServerError)
    } else {
      // e.g. too many attempts
      setError(data.error)
    }
  }

  return (
    <>
      <Flash flash={flash} onClear={clearFlash} />
      <form onSubmit={handleSubmit} className={styles.inputForm} noValidate>
        {/* a dummy field, to prevent browser autofill */}
        {props.disableAutofill && (
          <input
            type="text"
            name="fake_email"
            autoComplete="email"
            style={{ display: "none" }}
          />
        )}

        <div className={styles.fieldGroup}>
          <label htmlFor={`${id}-email`} className={styles.label}>
            {title}
          </label>
          <div className={error ? styles.errorMark : undefined}>
            <input
              id={`${id}-email`}
              name={props.disableAutofill ? "email_no_autofill" : "email"}
              required
              type={props.acceptsUsername ? "text" : "email"}
              value={email}
              onChange={(ev) => setEmail(ev.currentTarget.value)}
              className={classnames(
                styles.input,
                error ? styles.inputError : undefined,
                error ? loginStyles.errorText : undefined
              )}
              {...invalidAria(!!error, "login-error")}
              placeholder={title}
              autoComplete={
                props.disableAutofill
                  ? "off"
                  : props.acceptsUsername
                    ? "username"
                    : "email"
              }
            />
          </div>
        </div>

        <div className={styles.fieldGroup}>
          <label htmlFor={`${id}-password`} className={styles.label}>
            password
          </label>
          <Password
            id={`${id}-password`}
            value={password}
            error={!!error}
            errorId="login-error"
            onChange={(ev: React.ChangeEvent<HTMLInputElement>) =>
              setPassword(ev.currentTarget.value)
            }
            className={error ? loginStyles.errorText : undefined}
            placeholder="password"
          />

          {error && (
            <FormError
              id="login-error"
              errors={[error]}
              showLineBreak={props.showLineBreak}
            />
          )}
        </div>
        <SubmitButton value="log in" />
      </form>
    </>
  )
}

export default LoginForm
