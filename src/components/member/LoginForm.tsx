"use client"

import type { FormEvent } from "react"
import React, { useEffect, useId, useState } from "react"
import classnames from "classnames"
import FormError from "../form/FormError"
import { invalidAria } from "../form/InputError"
import SubmitButton from "../form/SubmitButton"
import Password from "./Password"
import { goTo } from "@/lib/navigate"
import { internalServerError } from "@/lib/validation/errorMessages"

import styles from "../form/Form.module.scss"
import loginStyles from "./LoginForm.module.scss"

const MINIMUM_REQUIRED_PASSWORD_LENGTH = 8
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

  const title = props.acceptsUsername ? "email / username" : "email"
  const checkPasswordLength = email && /\S+@\S+\.\S+/.test(email)

  useEffect(() => {
    setError(undefined)
  }, [email, password])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    // the route answers json on every branch, including its own 500, but the
    // fetch can still reject outright (no network) and a proxy can answer with
    // an html error page of its own. parsing either of those used to reject
    // with nothing to catch it, and the form simply did nothing.
    let response
    try {
      response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })
    } catch {
      setError(internalServerError)
      return
    }

    const data = (await response.json().catch(() => null)) as {
      redirectTo?: string
      error?: string
    } | null

    if (response.ok) {
      // Check if we need to redirect for email verification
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
    } else {
      setError(data?.error || internalServerError)
    }
  }

  return (
    <form onSubmit={handleSubmit} className={styles.inputForm} noValidate>
      {/* Dummy field to prevent browser autofill */}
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
            errors={[
              "username / password combo does not exist. please try again.",
            ]}
            showLineBreak={props.showLineBreak}
          />
        )}
      </div>
      <SubmitButton value="log in" />
    </form>
  )
}

export default LoginForm
