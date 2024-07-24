"use client"

import React, { useState } from "react"
import styles from "@/app/components/member/LoginForm.module.scss"

const emailNotFoundErrors = [
  "sorry, it looks like this email does not exist in our database. Please try another.",
  "if you can't remember the email used for your account, please contact info@femalepressure.net for help.",
]

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState("")
  const [errors, setErrors] = useState<string[] | undefined>(undefined)
  const [success, setSuccess] = useState<boolean | undefined>(undefined)
  const inputStyle = `${styles.input}${success === false ? " " + styles.inputError : ""}`

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const email = formData.get("email")

    const response = await fetch("/api/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    })

    if (response.ok) {
      setSuccess(true)
    } else {
      if (response.status === 404) {
        setErrors(emailNotFoundErrors)
      } else {
        const result = await response.json()
        setErrors(result.errors)
      }
    }
  }

  return success === true ? (
    <section>
      <h1>reset link sent</h1>
      <p>we sent an email to {email} with a link to reset your password.</p>
    </section>
  ) : (
    <div>
      <h1>forgot password?</h1>
      <p>we will send a password reset link to your address.</p>
      <div className={styles.formWrapper}>
        <form onSubmit={handleSubmit} className={styles.loginForm}>
          <label htmlFor="email" className={styles.label}>
            email
          </label>
          <input
            name="email"
            value={email}
            onChange={(ev) => setEmail(ev.target.value)}
            required={true}
            type="email"
            className={inputStyle}
            placeholder="email"
          />
          <input type="submit" className={styles.loginButton} />
          {errors && (
            <span className={styles.loginError}>
              {errors.map((error, i) => (
                <p key={i}>{error}</p>
              ))}
            </span>
          )}
        </form>
      </div>
    </div>
  )
}

export default ForgotPassword
