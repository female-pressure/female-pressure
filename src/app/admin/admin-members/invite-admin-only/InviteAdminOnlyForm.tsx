"use client"

import { useEffect, useState } from "react"
import classnames from "classnames"

import { useResettableActionState } from "@/hooks/action"
import SubmitButton from "@/components/form/SubmitButton"
import InputError from "@/components/form/InputError"
import FormFlash from "@/components/shared/FormFlash"
import CustomSelect from "@/components/form/CustomSelect"
import { emailExistsCode } from "@/lib/validation/errorMessages"

import { inviteAdminOnly } from "./actions"
import type { InviteAdminOnlyState } from "./actions"

import styles from "@/components/form/Form.module.scss"

const InviteAdminOnlyForm = () => {
  const [state, formAction, pending, reset] = useResettableActionState(
    inviteAdminOnly,
    {} as InviteAdminOnlyState
  )
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [adminStatus, setAdminStatus] = useState<string | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (state.success) {
      setFirstName("")
      setLastName("")
      setEmail("")
      setAdminStatus(null)
      setErrors({})
    } else if (state.errors) {
      setErrors(state.errors)
    }
  }, [state])

  const clearError = (field: string) =>
    setErrors((prev) => {
      if (!prev[field]) {
        return prev
      }
      const next = { ...prev }
      delete next[field]
      return next
    })

  const emailError =
    errors.email === emailExistsCode
      ? "this email address is already registered"
      : errors.email

  return (
    <form action={formAction} className={styles.formWrapper}>
      <FormFlash
        success={state.success}
        errorMessage={state.error}
        reset={reset}
      >
        the invitation email has been sent
      </FormFlash>

      <div className={styles.formGroup}>
        <label htmlFor="first_name" className={styles.label}>
          first name<span className={styles.asterisk}>*</span>
        </label>
        <input
          type="text"
          id="first_name"
          name="first_name"
          placeholder="enter first name"
          value={firstName}
          onChange={(e) => {
            setFirstName(e.target.value)
            clearError("first_name")
          }}
          className={classnames(
            styles.input,
            errors.first_name && styles.inputError
          )}
        />
        {errors.first_name && <InputError error={errors.first_name} />}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="last_name" className={styles.label}>
          last name<span className={styles.asterisk}>*</span>
        </label>
        <input
          type="text"
          id="last_name"
          name="last_name"
          placeholder="enter last name"
          value={lastName}
          onChange={(e) => {
            setLastName(e.target.value)
            clearError("last_name")
          }}
          className={classnames(
            styles.input,
            errors.last_name && styles.inputError
          )}
        />
        {errors.last_name && <InputError error={errors.last_name} />}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="email" className={styles.label}>
          email<span className={styles.asterisk}>*</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="enter email address"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            clearError("email")
          }}
          className={classnames(styles.input, emailError && styles.inputError)}
        />
        {emailError && <InputError error={emailError} />}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="admin_status" className={styles.label}>
          admin status<span className={styles.asterisk}>*</span>
        </label>
        <CustomSelect
          placeholder="select admin status"
          error={!!errors.admin_status}
          selected={adminStatus}
          onChange={(value) => {
            setAdminStatus(value)
            clearError("admin_status")
          }}
          onOpen={() => clearError("admin_status")}
          options={[
            { value: "approval", label: "approval" },
            { value: "admin", label: "admin" },
            { value: "superadmin", label: "superadmin" },
          ]}
          className={styles.input}
        />
        <input type="hidden" name="admin_status" value={adminStatus ?? ""} />
        {errors.admin_status && <InputError error={errors.admin_status} />}
      </div>

      <SubmitButton
        value="send invitation"
        disabled={pending}
        className={styles.noTopMargin}
      />
    </form>
  )
}

export default InviteAdminOnlyForm
