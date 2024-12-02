"use client"

import type { ApiError } from "@/interfaces/api"
import type { FormEvent } from "react"

import React from "react"
import { useContext, useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuthentication } from "@/context/authentication"
import { signIn } from "@/app/auth"
import Password from "./Password"

import styles from "./LoginForm.module.scss"

const LoginForm = (props: { redirectTo?: string }) => {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [error, setError] = useState<string | undefined>()
  const [password, setPassword] = useState("")
  const { authentication, dispatch } = useAuthentication()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    })

    if (response.ok) {
      const { result } = await response.json()
      window.location.href = props.redirectTo || result
    } else {
      setError(await response.json())
    }
  }

  return (
    <div className={styles.formWrapper}>
      <form onSubmit={handleSubmit} className={styles.inputForm}>
        <label htmlFor="email" className={styles.label}>
          email / username
        </label>
        <input
          name="email"
          required={true}
          type="text"
          value={email}
          onChange={(ev) => setEmail(ev.currentTarget.value)}
          className={`${error ? styles.input + " " + styles.inputError : styles.input}`}
          placeholder="email / username"
        />

        <label htmlFor="password" className={styles.label}>
          password
        </label>
        <Password
          value={password}
          error={!!error}
          onChange={(ev) => setPassword(ev.currentTarget.value)}
          className={error ? styles.inputError : undefined}
          placeholder="password"
        />

        <button type="submit" className={styles.submitButton}>
          log in
        </button>

        {error ? (
          <span className={styles.loginError}>
            username / password combo does not exist. please try again.
          </span>
        ) : null}

        <a href="/member/forgot-password" className={styles.forgotPassword}>
          forgot password?
        </a>

        <hr className={styles.sperator} />
        <div className={styles.joinNetwork}>
          <span>not a member yet? </span>
          <Link href="/member/join" className={styles.joinLink}>
            join the network
          </Link>
        </div>
      </form>
    </div>
  )
}

export default LoginForm
