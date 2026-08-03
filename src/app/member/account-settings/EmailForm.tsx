import type FormError from "@/interfaces/FormError"

import classnames from "classnames"
import { useEffect, useState, startTransition } from "react"
import { useResettableActionState } from "@/hooks/action"
import { deleteKey } from "@/lib/object"
import { emailAddressValidator } from "@/lib/validation/validators"

import FormFlash from "@/components/shared/FormFlash"
import InfoBubble from "@/components/shared/InfoBubble"
import InputError from "@/components/form/InputError"
import SubmitButton from "@/components/form/SubmitButton"

import { requestEmailChange } from "./actions"

import styles from "@/components/form/Form.module.scss"

interface Props {
  currentEmail: string
  greetingName: string
  isAdminOnly?: boolean
}

interface FormState {
  message?: string
  error?: string
  errors?: FormError
  success?: boolean
}

const initialState: FormState = {}

export default function EmailForm({
  currentEmail,
  greetingName,
  isAdminOnly,
}: Props) {
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState<string | undefined>(undefined)
  const [errors, setErrors] = useState<FormError | undefined>()

  const [state, emailAction, pending, reset] = useResettableActionState<
    FormState,
    FormData
  >(requestEmailChange, initialState)

  const handleEmailChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
    if (errors && errors.email) {
      setErrors(deleteKey(errors, "email"))
    }
    setMessage(undefined)
    setEmail(ev.currentTarget.value)
  }

  useEffect(() => startTransition(reset), [])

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
    if (!value) {
      return
    }

    const result = emailAddressValidator.safeParse(value)
    if (!result.success) {
      setErrors((prev) => ({
        ...prev,
        email: [result.error.issues[0]?.message || "invalid email"],
      }))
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
            {isAdminOnly
              ? "this is the email associated with your account."
              : "this is the primary email associated with your account."}
          </InfoBubble>
        </div>
        <p>{currentEmail}</p>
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
          value={pending ? "sending…" : "send verification link"}
          className={styles.accountSettings}
          disabled={pending}
        />

        <FormFlash
          errorMessage={state?.error}
          success={state.success}
          reset={reset}
        >
          {message ?? ""}
        </FormFlash>
      </div>
    </form>
  )
}
