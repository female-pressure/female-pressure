"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"

import SubmitButton from "../form/SubmitButton"
import AccountUsername from "./AccountUsername"
import Password from "./Password"

import styles from "../form/Form.module.scss"
import { internalServerError } from "@/lib/validation/errorMessages"

interface Props {
  token: string
  email: string
}

const ResetPasswordForm = (props: Props) => {
  const router = useRouter()
  const { token, email } = props
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState<string[] | undefined>(undefined)

  const handleBlur = () => {
    if (password.length < 8) {
      setErrors(["password must be at least 8 characters long"])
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
      // parsed defensively: a route that throws answers with something not json
      const result = (await response.json().catch(() => null)) as {
        errors?: string[]
      } | null
      setErrors(result?.errors ?? [internalServerError])
    }
  }

  const isInputValid = password.length >= 8

  return (
    <div>
      <form onSubmit={handleSubmit} className={styles.inputForm} noValidate>
        <AccountUsername email={email} />
        <label htmlFor="password" className={styles.label}>
          password
        </label>
        <Password
          id="password"
          value={password}
          onChange={handleChange}
          placeholder="new password"
          error={!!errors}
          errorId="reset-password-error"
          autoComplete="new-password"
          onBlur={handleBlur}
          className={errors ? styles.inputError : undefined}
        />

        {errors && (
          <p id="reset-password-error" className={styles.errorMessage}>
            {errors[0]}
          </p>
        )}

        <SubmitButton
          value="save new password"
          disabled={false}
          title={
            isInputValid
              ? "update password"
              : "please make sure your new password is at least 8 characters long."
          }
        />
      </form>
    </div>
  )
}

export default ResetPasswordForm
