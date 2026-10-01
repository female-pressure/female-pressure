"use client"

import classnames from "classnames"
import React from "react"
import FormError from "../form/FormError"
import { invalidAria } from "../form/InputError"
import SubmitButton from "../form/SubmitButton"
import styles from "../form/Form.module.scss"

interface Props {
  oldLogin: string
  setOldLogin: (oldLogin: string) => void
  errors?: React.ReactNode[]
  handleSubmit: (ev: React.FormEvent<HTMLFormElement>) => void
}

const LegacyUsernameForm = (props: Props) => {
  const { oldLogin, setOldLogin, errors, handleSubmit } = props
  const inputStyle = classnames(
    styles.input,
    errors ? styles.inputError : undefined
  )
  return (
    <form onSubmit={handleSubmit} className={styles.inputForm} noValidate>
      <label htmlFor="oldLogin" className={styles.label}>
        username
      </label>
      <input
        id="oldLogin"
        name="old_Login"
        type="text"
        value={oldLogin}
        onChange={(ev) => setOldLogin(ev.target.value)}
        placeholder="username"
        required={true}
        className={inputStyle}
        {...invalidAria(!!errors, "legacy-username-error")}
      />

      {errors && <FormError id="legacy-username-error" errors={errors} />}

      <SubmitButton value="next" />
    </form>
  )
}

export default LegacyUsernameForm
