"use client"

import type { FormEvent } from "react"
import React, { useEffect, useState } from "react"
import classnames from "classnames"
import FormError from "../form/FormError"
import SubmitButton from "../form/SubmitButton"
import Password from "./Password"

import styles from "../form/Form.module.scss"
import loginStyles from "./LoginForm.module.scss"

const MINIMUM_REQUIRED_PASSWORD_LENGTH = 8
const PASSWORD_LENGTH_REDIRECT_TARGET = "/member/account-settings"

interface Props {
  redirectTo?: string
  acceptsUsername: boolean
  showLineBreak?: boolean
  disableAutofill?: boolean
}

const LoginForm = (props: Props) => {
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

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    })

    const data = await response.json()

    if (response.ok) {
      // Check if we need to redirect for email verification
      if (data.redirectTo) {
        window.location.href = data.redirectTo
        return
      }

      // Successful login - redirect to appropriate page
      window.location.href =
        checkPasswordLength &&
        password.length < MINIMUM_REQUIRED_PASSWORD_LENGTH
          ? `${PASSWORD_LENGTH_REDIRECT_TARGET}?notice=password-too-short`
          : props.redirectTo || "/"
    } else {
      setError(data.error || "Login failed")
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
        <label htmlFor="email" className={styles.label}>
          {title}
        </label>
        <input
          id="email"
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
        <label htmlFor="password" className={styles.label}>
          password
        </label>
        <Password
          value={password}
          error={!!error}
          onChange={(ev: React.ChangeEvent<HTMLInputElement>) =>
            setPassword(ev.currentTarget.value)
          }
          className={error ? loginStyles.errorText : undefined}
          placeholder="password"
        />

        {error && (
          <FormError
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
