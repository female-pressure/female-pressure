"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import styles from "./LoginForm.module.scss"
import GdprCheckbox from "./GdprCheckbox"
import { FocusEvent } from "react"

interface Props {
  token: string
}

const ResetPasswordForm = (props: Props) => {
  const router = useRouter()
  const { token } = props
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState<string[] | undefined>(undefined)

  const handleBlur = (event: React.FocusEvent<HTMLInputElement, Element>) => {
    if (password.length < 8) {
      setErrors(["password must have a length of at least 8 characters."])
    }
  }

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value)
    if (event.target.value.length >= 8) {
      setErrors(undefined)
    }
  }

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
      router.push("/member/reset-password-success")
    } else {
      const result = await response.json()
      setErrors(result.errors)
    }
  }

  const isInputValid = password.length >= 8

  return (
    <div className={styles.formWrapper}>
      <form onSubmit={handleSubmit} className={styles.inputForm}>
        <input
          name="password"
          type="password"
          value={password}
          onChange={handleChange}
          placeholder="new password"
          required={true}
          className={styles.input}
          onBlur={handleBlur}
        />

        {errors && errors.length > 0 ? (
          <p className={styles.errorMessage}>{errors[0]}</p>
        ) : (
          ""
        )}

        <input
          type="submit"
          value="save new password"
          className={styles.submitButton}
          disabled={!isInputValid}
          title={
            isInputValid
              ? "update password"
              : "please make your sure, your new password is at least 8 characters in length"
          }
        />
      </form>
    </div>
  )
}

export default ResetPasswordForm
