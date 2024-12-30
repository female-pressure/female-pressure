"use client"

import classnames from "classnames"
import React, { FocusEvent, useState } from "react"
import { useRouter } from "next/navigation"

import SubmitButton from "../form/SubmitButton"
import GdprCheckbox from "./GdprCheckbox"

import styles from "../form/Form.module.scss"

interface Props {
  token: string
}

const ResetPasswordForm = (props: Props) => {
  const router = useRouter()
  const { token } = props
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState<string[] | undefined>(undefined)

  const handleBlur = (event: FocusEvent<HTMLInputElement, Element>) => {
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
    <div>
      <form onSubmit={handleSubmit} className={styles.inputForm}>
        <input
          name="password"
          type="password"
          value={password}
          onChange={handleChange}
          placeholder="new password"
          required={true}
          className={classnames(
            styles.input,
            isInputValid ? undefined : styles.inputError
          )}
          onBlur={handleBlur}
        />

        {errors && <p className={styles.errorMessage}>{errors[0]}</p>}

        <SubmitButton
          value="save new password"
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
