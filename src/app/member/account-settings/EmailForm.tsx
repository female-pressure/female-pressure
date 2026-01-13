import type FormError from "../../../interfaces/FormError"

import classnames from "classnames"
import { useActionState, useEffect, useState } from "react"
import { deleteKey } from "../../../lib/object"
import { emailAddressValidator } from "../../../lib/validation/validators"

import InfoBubble from "../../../components/shared/InfoBubble"
import InputError from "../../../components/form/InputError"
import SubmitButton from "../../../components/form/SubmitButton"

import { requestEmailChange } from "./actions"

import styles from "../../../components/form/Form.module.scss"

interface Props {
  currentEmail: string
  greetingName: string
}

interface FormState {
  message?: string
  errors?: FormError
}

const initialState: FormState = { message: "" }

export default function EmailForm({ currentEmail, greetingName }: Props) {
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState<string | undefined>(undefined)
  const [errors, setErrors] = useState<FormError | undefined>()

  const [state, emailAction] = useActionState<FormState, FormData>(
    (state, formData) => requestEmailChange(state, formData),
    initialState
  )

  const handleEmailChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
    if (errors && errors.email) {
      setErrors(deleteKey(errors, "email"))
    }
    setMessage(undefined)
    setEmail(ev.currentTarget.value)
  }

  useEffect(() => {
    if (state.errors === undefined) {
      return
    }
    setErrors(state.errors)
  }, [state.errors])

  useEffect(() => {
    setMessage(state.message)
  }, [state.message])

  const handleEmailBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const value = e.target.value.trim()
    // Only validate if field has content (empty means user doesn't want to change)
    if (!value) {
      return
    }

    const result = emailAddressValidator.safeParse(value)
    if (!result.success) {
      setErrors({
        ...errors,
        email: [result.error.issues[0]?.message || "Invalid email"],
      })
    }
  }

  return (
    <form action={emailAction} className={styles.formWrapper} noValidate>
      <div className={styles.formGroup}>
        <div className={styles.labelGroup}>
          <label htmlFor="email" className={styles.label}>
            email
          </label>
          <InfoBubble>
            this is the primary email associated with your account.
          </InfoBubble>
        </div>
        <p style={{ fontWeight: "bold" }}>{currentEmail}</p>
        <div className={styles.labelGroup}>
          <label htmlFor="email" className={styles.label}>
            change email address
          </label>
          <InfoBubble>
            we will send a verification link to the new address.
            <br />
            <br />
            your primary email won’t be updated until you confirm by clicking
            the link in our email.
          </InfoBubble>
        </div>
        <input type="hidden" name="greeting-name" value={greetingName} />
        <input
          type="email"
          id="email"
          name="email"
          value={email}
          className={classnames(
            styles.input,
            errors?.email && styles.inputError
          )}
          placeholder="enter new email address"
          onChange={handleEmailChange}
          onBlur={handleEmailBlur}
          required
        />
        {errors?.email && <InputError error={errors.email} />}

        <SubmitButton
          value="send verification link"
          className={styles.accountSettings}
        />
        {message && <p>{message}</p>}
      </div>
    </form>
  )
}
