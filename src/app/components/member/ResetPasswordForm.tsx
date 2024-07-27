"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import styles from "./LoginForm.module.scss"

interface Props {
  token: string
}

const ResetPasswordForm = ({ token }: Props) => {
  const [password, setPassword] = useState<string>("")
  const [confirmPassword, setConfirmPassword] = useState<string>("")
  const router = useRouter()
  const [errors, setErrors] = useState<string[] | undefined>(undefined)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const password = formData.get("password")

    const response = await fetch("/api/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password, token }),
    })

    if (response.ok) {
      setErrors(undefined)
      router.push("/reset-password-success")
    } else {
      const result = await response.json()
      setErrors(result.errors)
    }
  }

  const isInputValid = password.length >= 8 && password === confirmPassword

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
        <input
          type="submit"
          value="update password"
          className={styles.loginButton}
          disabled={!isInputValid}
          title={
            isInputValid
              ? "update password"
              : "please make your sure, your new password is at least 8 characters long"
          }
        />
      </form>
    </div>
  )
}

export default ResetPasswordForm
