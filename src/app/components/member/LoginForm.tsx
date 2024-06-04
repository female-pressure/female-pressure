"use client"

import React, { FormEvent, useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ApiError } from "@/interfaces/api"
import { useSession } from "@/lib/session"
import styles from "./LoginForm.module.scss"

const LoginForm = () => {
  const router = useRouter()
  const [error, setError] = useState<string | undefined>()
  const [errorPlaceholder, setErrorPlaceholder] = useState<boolean>() //TODO remove this when error response is working
  const [session, setSession] = useSession()

  //TODO remove this when error response is working
  const handleKeyDown = (event: KeyboardEvent) => {
    event.preventDefault
    if (event.metaKey && event.shiftKey) {
      if (event.key === "e") {
        setErrorPlaceholder((errorPlaceholder) => !errorPlaceholder)
        console.log("errorPlaceholder", errorPlaceholder)
      }
    }
  }

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [])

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
      const authentication = { user, token, authenticated: true }
      setSession({ authentication })
      setError(undefined)
    } else {
      setError(await response.json())
      console.log("Login error error log", error)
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
          className={`${errorPlaceholder ? styles.input + " " + styles.inputError : styles.input}`}
          placeholder="email / username"
        />

        <label htmlFor="password" className={styles.label}>
          password
        </label>

        <input
          type="password"
          required={true}
          id="password"
          className={`${errorPlaceholder ? styles.input + " " + styles.inputError : styles.input}`}
          placeholder="password"
        />

        <button type="submit" className={styles.loginButton}>
          log in
        </button>

        {errorPlaceholder ? (
          <span className={styles.loginError}>
            username / password combo does not exist. please try again.
          </span>
        ) : null}

        <Link href="/forgot-password" className={styles.forgotPassword}>
          forgot password?
        </Link>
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
