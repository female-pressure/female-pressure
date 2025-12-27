import classnames from "classnames"
import { useActionState, useState } from "react"
import { emailAddressValidator } from "../../../lib/validation/validators"

import InfoBubble from "../../../components/shared/InfoBubble"
import InputError from "../../../components/form/InputError"
import SubmitButton from "../../../components/form/SubmitButton"

import { requestEmailChange } from "./actions"

import styles from "../../../components/form/Form.module.scss"

interface Props {
  email: string
  greetingName: string
}

const initialState = { message: "" }

export default function EmailForm({ email, greetingName }: Props) {
  const [errors, setErrors] = useState<{ [key: string]: string[] | undefined }>(
    {}
  )

  const [emailState, emailAction] = useActionState(
    async (state: { message: string }, formData: FormData) => {
      const result = await requestEmailChange(formData)
      return { message: result.message ?? state.message }
    },
    initialState
  )

  const handleEmailChange = () => {
    if (errors && errors.email) {
      errors.email = undefined
      setErrors({ ...errors })
    }
  }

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
        <p style={{ fontWeight: "bold" }}>{email}</p>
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
          className={classnames(
            styles.input,
            errors.email && styles.inputError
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
        {emailState?.message && <p>{emailState.message}</p>}
      </div>
    </form>
  )
}
