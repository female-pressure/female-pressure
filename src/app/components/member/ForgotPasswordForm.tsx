"use client"

import React from "react"
import formStyles from "./LoginForm.module.scss"

interface Props {
  email: string
  setEmail: (email: string) => void
  errors?: string[]
  handleSubmit: (ev: React.FormEvent<HTMLFormElement>) => void
}

const ForgotPasswordForm = (props: Props) => {
  const { email, setEmail, errors, handleSubmit } = props
  const inputStyle = `${formStyles.input}${errors && errors.length > 0 ? " " + formStyles.inputError : ""}`
  return (
    <div className={formStyles.formWrapper}>
      <form onSubmit={handleSubmit} className={formStyles.inputForm}>
        <label htmlFor="email" className={formStyles.label}>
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
          className={formStyles.submitButton}
          value="send reset link"
        />
        {errors && (
          <span className={formStyles.loginError}>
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
