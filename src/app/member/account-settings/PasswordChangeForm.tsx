import type FormError from "@/interfaces/FormError"

import { useEffect, useState } from "react"

import { deleteKey } from "@/lib/object"
import FormFlash from "@/components/shared/FormFlash"
import InputError from "@/components/form/InputError"
import Password from "@/components/member/Password"
import SubmitButton from "@/components/form/SubmitButton"
import { useResettableActionState } from "@/hooks/action"

import { changePassword } from "./actions"
import { initState } from "."

import styles from "@/components/form/Form.module.scss"

const PasswordChangeForm = () => {
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [errors, setErrors] = useState<FormError | undefined>()
  const [state, formAction, pending, reset] = useResettableActionState(
    changePassword,
    initState()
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
    if (errors) {
      setErrors(deleteKey(errors, "currentPassword"))
    }
  }

  function handleNewPasswordChange(e: React.ChangeEvent<HTMLInputElement>) {
    setNewPassword(e.currentTarget.value)
    if (errors) {
      setErrors(deleteKey(errors, "newPassword"))
    }
  }

  function handleConfirmPasswordChange(e: React.ChangeEvent<HTMLInputElement>) {
    setConfirmPassword(e.currentTarget.value)
    if (errors) {
      setErrors(deleteKey(errors, "confirmPassword"))
    }
  }

  const isFormValid =
    currentPassword &&
    newPassword &&
    confirmPassword &&
    newPassword === confirmPassword &&
    newPassword.length >= 8 &&
    !pending

  useEffect(() => {
    let newErrors: FormError = { ...errors }

    if (
      newErrors?.confirmPassword?.[0] === "passwords do not match" &&
      newPassword === confirmPassword
    ) {
      newErrors = deleteKey(newErrors, "confirmPassword")
    }

    if (newPassword && confirmPassword && newPassword !== confirmPassword) {
      if (newErrors?.confirmPassword?.[0] !== "passwords do not match") {
        newErrors = {
          ...newErrors,
          confirmPassword: ["passwords do not match"],
        }
      }
    }

    if (newPassword && newPassword.length < 8) {
      if (
        newErrors?.newPassword?.[0] !==
        "new password must be at least 8 characters"
      ) {
        newErrors = {
          ...newErrors,
          newPassword: ["new password must be at least 8 characters"],
        }
      }
    } else {
      if (
        newErrors?.newPassword?.[0] ===
        "new password must be at least 8 characters"
      ) {
        newErrors = deleteKey(newErrors, "newPassword")
      }
    }

    setErrors(newErrors)
  }, [newPassword, confirmPassword])

  return (
    <form
      action={formAction}
      className={styles.inputForm}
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
        </div>
        <Password
          value={newPassword}
          onChange={handleNewPasswordChange}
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
        </div>
        <Password
          value={confirmPassword}
          onChange={handleConfirmPasswordChange}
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
