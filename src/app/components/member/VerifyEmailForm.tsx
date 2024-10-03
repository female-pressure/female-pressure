"use client"

import React from "react"
import GdprCheckbox from "./GdprCheckbox"
import formStyles from "./LoginForm.module.scss"

interface Props {
  email: string
  setEmail: (email: string) => void
  gdprConsent: boolean
  setGdprConsent: (gdprConsent: boolean) => void
  errors?: string[]
  handleSubmit: (ev: React.FormEvent<HTMLFormElement>) => void
}

const VerifyEmailForm = (props: Props) => {
  const { email, setEmail, gdprConsent, setGdprConsent, errors, handleSubmit } =
    props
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
        <GdprCheckbox checked={gdprConsent} onChange={setGdprConsent} />
        <input
          type="submit"
          className={formStyles.submitButton}
          value="send verification link"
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

export default VerifyEmailForm
