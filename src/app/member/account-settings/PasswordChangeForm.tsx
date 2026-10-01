import { useEffect, useState } from "react"

import type FormError from "@/interfaces/FormError"

import { deleteKey } from "@/lib/object"
import FormFlash from "@/components/shared/FormFlash"
import InfoBubble from "@/components/shared/InfoBubble"
import InputError, { fieldAria } from "@/components/form/InputError"
import Password from "@/components/member/Password"
import SubmitButton from "@/components/form/SubmitButton"
import { useResettableActionState } from "@/hooks/action"
import classnames from "classnames"

import { changePassword } from "./actions"
import { initState } from "."

import styles from "@/components/form/Form.module.scss"

const aria = fieldAria("password")

const PasswordChangeForm = () => {
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [errors, setErrors] = useState<FormError>({})
  const [state, formAction, pending, reset] = useResettableActionState(
    changePassword,
    initState()
  )

  useEffect(() => {
    setErrors(state.errors ?? {})
    if (state.success) {
      setCurrentPassword("")
      setNewPassword("")
      setConfirmPassword("")
    }
  }, [state])

  function handleCurrentPasswordChange(e: React.ChangeEvent<HTMLInputElement>) {
    setCurrentPassword(e.currentTarget.value)
    setErrors((prev) => deleteKey(prev, "currentPassword"))
  }

  function handleNewPasswordChange(e: React.ChangeEvent<HTMLInputElement>) {
    setNewPassword(e.currentTarget.value)
    setErrors((prev) => deleteKey(prev, "newPassword"))
  }

  function handleConfirmPasswordChange(e: React.ChangeEvent<HTMLInputElement>) {
    setConfirmPassword(e.currentTarget.value)
    setErrors((prev) => deleteKey(prev, "confirmPassword"))
  }

  return (
    <form
      action={formAction}
      className={classnames(styles.inputForm, styles.formWrapper)}
      noValidate
      autoComplete="off"
    >
      {/* Hidden dummy field to prevent browser autofill */}
      <input
        type="password"
        name="fakePassword"
        autoComplete="new-password"
        style={{ display: "none" }}
      />

      <div className={styles.formGroup}>
        <div className={styles.labelGroup}>
          <label htmlFor="currentPassword" className={styles.label}>
            current password
          </label>
          <InfoBubble>
            to change your password, first enter your current password.
          </InfoBubble>
        </div>
        <Password
          id="currentPassword"
          value={currentPassword}
          onChange={handleCurrentPasswordChange}
          error={!!errors?.currentPassword}
          errorId={aria.id("currentPassword")}
          placeholder="enter current password"
          name="currentPassword"
          autoComplete="off"
        />
        {errors?.currentPassword && (
          <InputError
            id={aria.id("currentPassword")}
            error={errors.currentPassword}
            style={{ marginBottom: 0 }}
          />
        )}

        <br />

        <div className={styles.labelGroup}>
          <label htmlFor="newPassword" className={styles.label}>
            new password
          </label>
          <InfoBubble>the minimum password length is 8 characters.</InfoBubble>
        </div>
        <Password
          id="newPassword"
          value={newPassword}
          onChange={handleNewPasswordChange}
          error={!!errors?.newPassword}
          errorId={aria.id("newPassword")}
          placeholder="enter new password"
          name="newPassword"
          autoComplete="new-password"
        />
        {errors?.newPassword && (
          <InputError
            id={aria.id("newPassword")}
            error={errors.newPassword}
            style={{ marginBottom: 0 }}
          />
        )}

        <br />

        <div className={styles.labelGroup}>
          <label htmlFor="confirmPassword" className={styles.label}>
            confirm new password
          </label>
        </div>
        <Password
          id="confirmPassword"
          value={confirmPassword}
          onChange={handleConfirmPasswordChange}
          error={!!errors?.confirmPassword}
          errorId={aria.id("confirmPassword")}
          placeholder="confirm new password"
          name="confirmPassword"
          autoComplete="new-password"
        />
        {errors?.confirmPassword && (
          <InputError
            id={aria.id("confirmPassword")}
            error={errors.confirmPassword}
            style={{ marginBottom: 0 }}
          />
        )}

        <SubmitButton
          value={pending ? "changing…" : "change password"}
          className={styles.accountSettings}
          disabled={pending}
        />
      </div>

      <FormFlash
        errorMessage={state.error}
        success={state.success}
        reset={reset}
      >
        password updated successfully
      </FormFlash>
    </form>
  )
}

export default PasswordChangeForm
