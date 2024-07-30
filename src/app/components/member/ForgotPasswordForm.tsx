"use client"

import React from "react"
import styles from "./LoginForm.module.scss"

interface Props {
  email: string
  setEmail: (email: string) => void
  errors?: string[]
  handleSubmit: (ev: React.FormEvent<HTMLFormElement>) => void
}

const ForgotPasswordForm = (props: Props) => {
  const { email, setEmail, errors, handleSubmit } = props
  const inputStyle = `${styles.input}${errors && errors.length > 0 ? " " + styles.inputError : ""}`
  return (
    <div className={styles.formWrapper}>
      <form onSubmit={handleSubmit} className={styles.loginForm}>
        <label htmlFor="email" className={styles.label}>
          email
        </label>
        <input
          name="email"
          type="email"
          value={email}
          onChange={(ev) => setEmail(ev.target.value)}
          placeholder="email"
          required={true}
          className={inputStyle}
        />
        <input
          type="submit"
          className={styles.loginButton}
          value="send reset link"
        />
        {errors && (
          <span className={styles.loginError}>
            {errors.map((error, i) => (
              <p key={i}>{error}</p>
            ))}
          </span>
        )}
      </form>
    </div>
  )
}

export default ForgotPasswordForm
