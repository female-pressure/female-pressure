"use client"

import React, { useState } from "react"
import styles from "@/app/components/member/LoginForm.module.scss"

const ResetPasswordForm: React.FC = () => {
  const [password, setPassword] = useState<string>("")
  const [confirmPassword, setConfirmPassword] = useState<string>("")
  const [errors, setErrors] = useState<string[] | undefined>(undefined)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const password = formData.get("password")

    const response = await fetch("/api/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    })

    if (response.ok) {
      setErrors(undefined)
    } else {
      const result = await response.json()
      setErrors(result.errors)
    }
  }

  return (
    <div className={styles.formWrapper}>
      <form onSubmit={handleSubmit} className={styles.loginForm}>
        <input
          name="password"
          type="password"
          value={password}
          onChange={(ev) => setPassword(ev.target.value)}
          placeholder="new password"
          required={true}
          className={styles.input}
        />
        <input
          name="confirm-password"
          type="password"
          value={confirmPassword}
          onChange={(ev) => setConfirmPassword(ev.target.value)}
          placeholder="confirm new password"
          required={true}
          className={styles.input}
        />
        <input type="submit" className={styles.loginButton} />
      </form>
    </div>
  )
}

export default ResetPasswordForm
