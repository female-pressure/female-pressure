"use client"

import type { ApiError } from "@/interfaces/api"
import type { FormEvent } from "react"

import classnames from "classnames"
import React from "react"
import { useContext, useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuthentication } from "@/context/authentication"
import { signIn } from "@/app/auth"
import FormError from "../form/FormError"
import Password from "./Password"

import styles from "../form/Form.module.scss"

const MINIMUM_REQUIRED_PASSWORD_LENGTH = 8
const PASSWORD_LENGTH_REDIRECT_TARGET = "/member/settings"

interface Props {
  redirectTo?: string
  acceptsUsername: boolean
}

const LoginForm = (props: Props) => {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [error, setError] = useState<string | undefined>()
  const [password, setPassword] = useState("")
  const { authentication, dispatch } = useAuthentication()
  const title = props.acceptsUsername ? "email / username" : "email"
  const checkPasswordLength = email && /\S+@\S+\.\S+/.test(email)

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
          ? PASSWORD_LENGTH_REDIRECT_TARGET
          : props.redirectTo || result
    } else {
      setError(await response.json())
    }
  }

  return (
    <form onSubmit={handleSubmit} className={styles.inputForm}>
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

      <button type="submit" className={styles.submitButton}>
        log in
      </button>

      {error && (
        <FormError
          errors={[
            "username / password combo does not exist. please try again.",
          ]}
        />
      )}
    </form>
  )
}

export default LoginForm
