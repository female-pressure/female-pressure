"use client"

import type { FormEvent } from "react"

import classnames from "classnames"
import React from "react"
import { useEffect, useState } from "react"
import FormError from "../form/FormError"
import SubmitButton from "../form/SubmitButton"
import Password from "./Password"

import styles from "../form/Form.module.scss"

const MINIMUM_REQUIRED_PASSWORD_LENGTH = 8
const PASSWORD_LENGTH_REDIRECT_TARGET = "/member/account-settings"

interface Props {
  redirectTo?: string
  acceptsUsername: boolean
  showLineBreak?: boolean
}

const LoginForm = (props: Props) => {
  const [email, setEmail] = useState("")
  const [error, setError] = useState<string>()
  const [password, setPassword] = useState("")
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

    if (response.ok) {
      const { result } = await response.json()
      window.location.href =
        checkPasswordLength &&
        password.length < MINIMUM_REQUIRED_PASSWORD_LENGTH
          ? `${PASSWORD_LENGTH_REDIRECT_TARGET}?notice=password-too-short`
          : props.redirectTo || result.endsWith("/login")
            ? "/"
            : result
    } else {
      setError(await response.json())
    }
  }

  return (
    <form onSubmit={handleSubmit} className={styles.inputForm} noValidate>
      <div className={styles.fieldGroup}>
        <label htmlFor="email" className={styles.label}>
          {title}
        </label>
        <input
          name="email"
          required={true}
          type={props.acceptsUsername ? "text" : "email"}
          value={email}
          onChange={(ev) => setEmail(ev.currentTarget.value)}
          className={classnames(
            styles.input,
            error ? styles.inputError : undefined
          )}
          placeholder={title}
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
          className={error ? styles.inputError : undefined}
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
