import { useEffect, useState, startTransition } from "react"

import FlashMessage from "../../../components/shared/FlashMessage"
import InputError from "../../../components/form/InputError"
import Password from "../../../components/member/Password"
import SubmitButton from "../../../components/form/SubmitButton"
import { useResettableActionState } from "@/hooks/action"

import { changePassword } from "./actions"

import styles from "../../../components/form/Form.module.scss"

type FormErrors = { [key: string]: string[] | undefined }

const PasswordChangeForm = () => {
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [errors, setErrors] = useState<FormErrors | undefined>()
  const [state, formAction, pending, reset] = useResettableActionState(
    changePassword,
    {
      error: undefined,
      errors: undefined,
      success: false,
    }
  )

  useEffect(() => {
    setErrors(state.errors)
    if (state.success) {
      setCurrentPassword("")
      setNewPassword("")
      setConfirmPassword("")
    }
  }, [state])

  function handleCurrentPasswordChange(e: React.ChangeEvent<HTMLInputElement>) {
    setCurrentPassword(e.currentTarget.value)
    setErrors({ ...errors, currentPassword: undefined })
  }

  function handleNewPasswordChange(e: React.ChangeEvent<HTMLInputElement>) {
    setNewPassword(e.currentTarget.value)
    setErrors({ ...errors, newPassword: undefined })
  }

  function handleConfirmPasswordChange(e: React.ChangeEvent<HTMLInputElement>) {
    setConfirmPassword(e.currentTarget.value)
    setErrors({ ...errors, confirmPassword: undefined })
  }

  return (
    <form action={formAction} className={styles.inputForm} noValidate>
      <div className={styles.formGroup}>
        <div className={styles.labelGroup}>
          <label className={styles.label}>current password</label>
        </div>
        <Password
          value={currentPassword}
          onChange={handleCurrentPasswordChange}
          error={!!errors?.currentPassword}
          placeholder="enter current password"
          name="currentPassword"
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
        </div>
        <Password
          value={newPassword}
          onChange={handleNewPasswordChange}
          error={!!errors?.newPassword}
          placeholder="enter new password"
          name="newPassword"
        />
        {errors?.newPassword && (
          <InputError error={errors.newPassword} style={{ marginBottom: 0 }} />
        )}

        <br />

        <div className={styles.labelGroup}>
          <label htmlFor="confirmPassword" className={styles.label}>
            confirm new password
          </label>
        </div>
        <Password
          value={confirmPassword}
          onChange={handleConfirmPasswordChange}
          error={!!errors?.confirmPassword}
          placeholder="confirm new password"
          name="confirmPassword"
        />
        {errors?.confirmPassword && (
          <InputError
            error={errors.confirmPassword}
            style={{ marginBottom: 0 }}
          />
        )}

        <SubmitButton
          value="change password"
          disabled={pending}
          style={{ marginTop: 20 }}
          className={styles.submitButton}
        />
      </div>

      <FlashMessage
        isVisible={state.success}
        callback={() => startTransition(reset)}
      >
        password updated successfully
      </FlashMessage>
    </form>
  )
}

export default PasswordChangeForm
