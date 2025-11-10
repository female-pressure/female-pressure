import type { FormErrors } from "."

import classnames from "classnames"
import { useEffect, useState, startTransition } from "react"
import Link from "next/link"

import { useResettableActionState } from "../../../hooks/action"
import { subscribeToMailingListSchema } from "../../../lib/zod"

import FlashMessage from "../../../components/shared/FlashMessage"
import InputError from "../../../components/form/InputError"
import InfoBubble from "../../../components/shared/InfoBubble"
import SubmitButton from "../../../components/form/SubmitButton"
import { subscribeToMailingList } from "./actions"
import { initState } from "."

import styles from "../../../components/form/Form.module.scss"

const MailingListForm = () => {
  const [errors, setErrors] = useState<FormErrors | undefined>()
  const [state, formAction, pending, reset] = useResettableActionState(
    subscribeToMailingList,
    initState()
  )

  useEffect(() => {
    setErrors(state.errors)
  }, [state])

  const handleEmailChange = () => {
    if (!errors?.email) {
      return
    }
    setErrors({ email: undefined })
  }

  const handleEmailBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const value = e.target.value.trim()
    if (!value) {
      return
    }
    const result = subscribeToMailingListSchema.shape.email.safeParse(value)
    if (!result.success) {
      setErrors({
        email: [result.error.issues[0]?.message || "Invalid email"],
      })
    }
  }

  return (
    <form action={formAction} className={styles.formWrapper} noValidate>
      <div className={styles.formGroup}>
        <div className={styles.labelGroup}>
          <label htmlFor="mailingListEmail" className={styles.label}>
            mailing list
          </label>
          <InfoBubble>
            if you wish to subscribe to our mailing list, please enter your
            subscription address and click the button below.
            <br /> <br />
            within a few days, you'll receive a confirmation email, which you
            must approve to complete your subscription.
          </InfoBubble>
        </div>
        <input
          type="email"
          name="email"
          className={classnames(
            styles.input,
            errors?.email && styles.inputError
          )}
          placeholder="subscription email address"
          onChange={handleEmailChange}
          onBlur={handleEmailBlur}
          required
        />
        {errors?.email && <InputError error={errors.email} />}

        <SubmitButton
          value="subscribe to our mailing list"
          disabled={pending}
          className={styles.accountSettings}
        />
        <p className={styles.discordInvite}>
          female:pressure members are also welcome to join our{" "}
          <Link
            href="https://discord.gg/vUP6rxYUTH"
            target="_blank"
            rel="noopener noreferrer"
            className="clickLink"
          >
            discord community server
          </Link>
          .
        </p>
      </div>

      <FlashMessage
        isVisible={state.success}
        callback={() => startTransition(reset)}
      >
        subscription request sent to the admins.
      </FlashMessage>
    </form>
  )
}

export default MailingListForm
