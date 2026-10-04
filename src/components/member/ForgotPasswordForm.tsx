"use client"

import classnames from "classnames"
import React from "react"
import FormError from "../form/FormError"
import { invalidAria } from "../form/InputError"
import SubmitButton from "../form/SubmitButton"
import styles from "../form/Form.module.scss"

interface Props {
  email: string
  setEmail: (email: string) => void
  errors?: React.ReactNode[]
  handleSubmit: (ev: React.FormEvent<HTMLFormElement>) => void
}

const ForgotPasswordForm = (props: Props) => {
  const { email, setEmail, errors, handleSubmit } = props
  const inputStyle = classnames(
    styles.input,
    errors ? styles.inputError : undefined
  )
  return (
    <form onSubmit={handleSubmit} className={styles.inputForm} noValidate>
      <div className={styles.fieldGroup}>
        <label htmlFor="email" className={styles.label}>
          email
        </label>
        <div className={errors ? styles.errorMark : undefined}>
          <input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(ev) => setEmail(ev.target.value)}
            placeholder="email"
            required={true}
            className={inputStyle}
            {...invalidAria(!!errors, "forgot-password-error")}
          />
        </div>
      </div>

      {errors && <FormError id="forgot-password-error" errors={errors} />}

      <SubmitButton value="send reset link" />
    </form>
  )
}

export default ForgotPasswordForm
