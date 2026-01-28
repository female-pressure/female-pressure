import { useEffect, useState } from "react"
import { fromZodError } from "@/lib/validation"

import type FormError from "@/interfaces/FormError"

import { deleteKey } from "@/lib/object"
import FormFlash from "@/components/shared/FormFlash"
import InfoBubble from "@/components/shared/InfoBubble"
import InputError from "@/components/form/InputError"
import Password from "@/components/member/Password"
import SubmitButton from "@/components/form/SubmitButton"
import { useResettableActionState } from "@/hooks/action"
import classnames from "classnames"

import { changePassword } from "./actions"
import { initState } from "."

import styles from "@/components/form/Form.module.scss"

import { changePasswordSchema } from "@/lib/validation/schemas"

type PasswordField = keyof typeof changePasswordSchema.shape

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

  const isFormValid =
    changePasswordSchema.safeParse({
      currentPassword,
      newPassword,
      confirmPassword,
    }).success && Object.keys(errors).length === 0

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const fieldName = e.target.name as PasswordField

    const result = changePasswordSchema.safeParse({
      currentPassword,
      newPassword,
      confirmPassword,
    })

    if (!result.success) {
      const fieldErrors = fromZodError(result.error)

      if (fieldErrors[fieldName]) {
        setErrors((prev) => ({
          ...prev,
          [fieldName]: fieldErrors[fieldName],
        }))
      }

      return
    }

    setErrors((prev) => (prev[fieldName] ? deleteKey(prev, fieldName) : prev))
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
          <label className={styles.label}>current password</label>
          <InfoBubble>
            to change your password, first enter your current password.
          </InfoBubble>
        </div>
        <Password
          value={currentPassword}
          onChange={handleCurrentPasswordChange}
          error={!!errors?.currentPassword}
          placeholder="enter current password"
          name="currentPassword"
          autoComplete="off"
        />
        {errors?.currentPassword && (
          <InputError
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
          value={newPassword}
          onChange={handleNewPasswordChange}
          onBlur={handleBlur}
          error={!!errors?.newPassword}
          placeholder="enter new password"
          name="newPassword"
          autoComplete="new-password"
        />
        {errors?.newPassword && (
          <InputError error={errors.newPassword} style={{ marginBottom: 0 }} />
        )}

        <br />

        <div className={styles.labelGroup}>
          <label htmlFor="confirmPassword" className={styles.label}>
            confirm new password
          </label>
          <InfoBubble>
            re-enter your new password. it must match the password above.
          </InfoBubble>
        </div>
        <Password
          value={confirmPassword}
          onChange={handleConfirmPasswordChange}
          onBlur={handleBlur}
          error={!!errors?.confirmPassword}
          placeholder="confirm new password"
          name="confirmPassword"
          autoComplete="new-password"
        />
        {errors?.confirmPassword && (
          <InputError
            error={errors.confirmPassword}
            style={{ marginBottom: 0 }}
          />
        )}

        <SubmitButton
          value="change password"
          disabled={pending || !isFormValid}
          className={styles.accountSettings}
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
