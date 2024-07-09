"use client"

import React, { FormEvent, useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ApiError } from "@/interfaces/api"
import { useSession } from "@/lib/session"
import styles from "./LoginForm.module.scss"

interface ForgotPasswordProps {
  onBackToLogin: () => void
  onPasswordSent: () => void
}

const ForgotPassword: React.FC<ForgotPasswordProps> = ({
  onBackToLogin,
  onPasswordSent,
}) => {
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [error, setError] = useState<string | undefined>()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    //TODO Add backend logic
    setError("error")
    onPasswordSent()
  }

  return (
    <div className={styles.formWrapper}>
      <h1>forgot password?</h1>
      <p>we will send a password reset link to your address.</p>
      <form onSubmit={handleSubmit} className={styles.loginForm}>
        <label htmlFor="email" className={styles.label}>
          email
        </label>
        <input
          name="email"
          required={true}
          type="email"
          className={`${error ? styles.input + " " + styles.inputError : styles.input}`} //TODO update when we have error response
          placeholder="email / username"
        />

        <button type="submit" className={styles.loginButton}>
          send reset link
        </button>

        {error ? (
          <span className={styles.loginError}>
            <p>
              sorry, it looks like this email does not exist in our database.
              please try another.
            </p>
            <p>
              if you can't remember the email used for your account, please
              contact info@femalepressure.net for help.
            </p>
          </span>
        ) : null}

        <hr className={styles.sperator} />
        <span onClick={onBackToLogin} className={styles.joinNetwork}>
          back to login
        </span>
      </form>
    </div>
  )
}

export default ForgotPassword
