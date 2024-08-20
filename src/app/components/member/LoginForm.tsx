"use client"

import React from "react"
import { useContext, useState, useEffect } from "react"
import type { FormEvent } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ApiError } from "@/interfaces/api"
import { SessionContext } from "@/lib/session"
import styles from "./LoginForm.module.scss"

const LoginForm: React.FC = () => {
  const router = useRouter()
  const [error, setError] = useState<string | undefined>()
  const { session, dispatch } = useContext(SessionContext)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const email = formData.get("email")
    const password = formData.get("password")

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    })

    if (response.ok) {
      const { user } = await response.json()
      const token = ""
      const authentication = { user, token }
      // setSession({ authentication })
      dispatch(user)
      setError(undefined)
    } else {
      setError(await response.json())
    }
  }

  return (
    <div className={styles.formWrapper}>
      <form onSubmit={handleSubmit} className={styles.loginForm}>
        <label htmlFor="email" className={styles.label}>
          email / username
        </label>
        <input
          name="email"
          required={true}
          type="email"
          className={`${error ? styles.input + " " + styles.inputError : styles.input}`}
          placeholder="email / username"
        />

        <label htmlFor="password" className={styles.label}>
          password
        </label>

        <input
          name="password"
          type="password"
          required={true}
          id="password"
          className={`${error ? styles.input + " " + styles.inputError : styles.input}`}
          placeholder="password"
        />

        <button type="submit" className={styles.loginButton}>
          log in
        </button>

        {error ? (
          <span className={styles.loginError}>
            username / password combo does not exist. please try again.
          </span>
        ) : null}

        <a href="/forgot-password" className={styles.forgotPassword}>
          forgot password?
        </a>

        <hr className={styles.sperator} />
        <div className={styles.joinNetwork}>
          <span>not a member yet? </span>
          <Link href="/join" className={styles.joinLink}>
            join the network
          </Link>
        </div>
      </form>
    </div>
  )
}

export default LoginForm
