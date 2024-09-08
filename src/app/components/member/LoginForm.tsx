"use client"

import type { ApiError } from "@/interfaces/api"
import type { FormEvent } from "react"

import React from "react"
import { useContext, useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuthentication } from "@/context/authentication"
import styles from "./LoginForm.module.scss"

const LoginForm: React.FC = () => {
  const router = useRouter()
  const [error, setError] = useState<string | undefined>()
  const { authentication, dispatch } = useAuthentication()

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
      dispatch({ type: "LOGIN", authentication })
      setError(undefined)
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
