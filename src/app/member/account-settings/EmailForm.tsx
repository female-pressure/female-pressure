import type FormError from "@/interfaces/FormError"

import classnames from "classnames"
import { useEffect, useState, startTransition } from "react"
import { useResettableActionState } from "@/hooks/action"
import { deleteKey } from "@/lib/object"
import { emailAddressValidator } from "@/lib/validation/validators"

import FormFlash from "@/components/shared/FormFlash"
import InfoBubble from "@/components/shared/InfoBubble"
import InputError, { fieldAria } from "@/components/form/InputError"
import SubmitButton from "@/components/form/SubmitButton"

import { requestEmailChange } from "./actions"

import styles from "@/components/form/Form.module.scss"

const aria = fieldAria("email")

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
  // set only when the address was saved without verification, i.e. the member
  // changed nothing but the capitalisation. carries the newly stored spelling.
  emailUpdated?: string
}

const initialState: FormState = {}

export default function EmailForm({
  currentEmail,
  greetingName,
  isAdminOnly,
}: Props) {
  const [email, setEmail] = useState("")
  const [displayedEmail, setDisplayedEmail] = useState(currentEmail)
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
    setDisplayedEmail(currentEmail)
  }, [currentEmail])

  useEffect(() => {
    if (state.errors === undefined) {
      return
    }
    setErrors(state.errors)
  }, [state.errors])

  useEffect(() => {
    setMessage(state.message)
  }, [state.message])

  // a spelling change is stored immediately, so the address shown above the
  // field is stale as soon as the action returns. swap it in and clear the
  // input, the way DisplayNameForm does after a rename.
  useEffect(() => {
    if (!state.success || !state.emailUpdated) {
      return
    }
    setDisplayedEmail(state.emailUpdated)
    setEmail("")
  }, [state.success, state.emailUpdated])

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

  // the same address spelled differently is saved straight away: it is the same
  // mailbox and it is already verified. the button and the info bubble have to
  // say so, otherwise both promise an email that will never arrive.
  const enteredEmail = email.trim()
  const isSpellingChange =
    enteredEmail !== "" &&
    enteredEmail !== displayedEmail &&
    enteredEmail.toLowerCase() === displayedEmail.toLowerCase()
  const [idleLabel, pendingLabel] = isSpellingChange
    ? ["save new spelling", "saving…"]
    : ["send verification link", "sending…"]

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
        <p>{displayedEmail}</p>
        <div className={styles.labelGroup}>
          <label htmlFor="email" className={styles.label}>
            change email address
          </label>
          <InfoBubble>
            {isSpellingChange ? (
              <>
                this is the same address, only spelled differently. we will save
                it right away, no verification needed.
              </>
            ) : (
              <>
                we will send a verification link to a new address.
                <br />
                <br />
                it won’t become your primary email until you confirm by clicking
                the link in our email.
              </>
            )}
          </InfoBubble>
        </div>
        <input type="hidden" name="greeting-name" value={greetingName} />
        <input
          {...aria.props("email", errors?.email)}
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
        {errors?.email && (
          <InputError id={aria.id("email")} error={errors.email} />
        )}

        <SubmitButton
          value={pending ? pendingLabel : idleLabel}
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
