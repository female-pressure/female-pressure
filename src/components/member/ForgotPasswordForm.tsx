"use client"

import classnames from "classnames"
import React from "react"
import FormError from "../form/FormError"
import SubmitButton from "../form/SubmitButton"
import styles from "../form/Form.module.scss"

interface Props {
  email: string
  setEmail: (email: string) => void
  errors?: React.ReactNode[] // updated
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
        <input
          name="email"
          type="email"
          value={email}
          onChange={(ev) => setEmail(ev.target.value)}
          placeholder="email"
          required={true}
          className={inputStyle}
        />
      </div>

      {errors && <FormError errors={errors} />}

      <SubmitButton value="send reset link" />
    </form>
  )
}

export default ForgotPasswordForm
