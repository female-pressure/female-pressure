"use client"

import React, { useState } from "react"
import styles from "../../components/member/LoginForm.module.scss"

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState("")
  const [success, setSuccess] = useState<boolean | undefined>()
  const inputStyle = `${styles.input}${success === false ? " " + styles.inputError : ""}`

  const handleSubmit = (ev: React.FormEvent) => {}

  return success === undefined ? (
    <div>
      <h1>reset link sent</h1>
      <p>we sent an email to {email} with a link to reset your password.</p>
    </div>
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
          {success === false && (
            <span className={styles.loginError}>
              <p>
                sorry, it looks like this email does not exist in our database.
                Please try another.
              </p>
              <p>
                if you can&apos;t remember the email used for your account,
                please contact info@femalepressure.net for help.
              </p>
            </span>
          )}
        </form>
      </div>
    </div>
  )
}

export default ForgotPassword
