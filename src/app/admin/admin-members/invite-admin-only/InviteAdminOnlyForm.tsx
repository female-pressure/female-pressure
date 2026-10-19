"use client"

import { useEffect, useState } from "react"
import classnames from "classnames"

import { useResettableActionState } from "@/hooks/action"
import SubmitButton from "@/components/form/SubmitButton"
import InputError, { fieldAria } from "@/components/form/InputError"
import { inviteAdminOnlySchema } from "@/lib/validation/schemas"
import FormFlash from "@/components/shared/FormFlash"
import CustomSelect from "@/components/form/CustomSelect"
import { emailExistsCode } from "@/lib/validation/errorMessages"

import { inviteAdminOnly } from "./actions"
import type { InviteAdminOnlyState } from "./actions"

import styles from "@/components/form/Form.module.scss"

const aria = fieldAria("invite-admin")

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
    <form
      action={formAction}
      className={styles.formWrapper}
      noValidate
      onSubmit={(event) => {
        const result = inviteAdminOnlySchema.safeParse({
          email,
          firstName,
          lastName,
          adminStatus,
        })
        if (!result.success) {
          event.preventDefault()
          setErrors(
            Object.fromEntries(
              Object.entries(
                result.error.flatten((i) => i.message).fieldErrors
              ).flatMap(([field, messages]) =>
                messages?.length ? [[field, messages[0]]] : []
              )
            )
          )
        }
      }}
    >
      <FormFlash
        success={state.success}
        errorMessage={state.error}
        reset={reset}
      >
        the invitation email has been sent
      </FormFlash>

      <div className={styles.formGroup}>
        <label htmlFor="firstName" className={styles.label}>
          first name<span className={styles.asterisk}>*</span>
        </label>
        <input
          {...aria.props("firstName", errors?.firstName)}
          type="text"
          id="firstName"
          name="firstName"
          placeholder="enter first name"
          value={firstName}
          onChange={(e) => {
            setFirstName(e.target.value)
            clearError("firstName")
          }}
          className={classnames(
            styles.input,
            errors.firstName && styles.inputError
          )}
        />
        {errors.firstName && (
          <InputError id={aria.id("firstName")} error={errors.firstName} />
        )}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="lastName" className={styles.label}>
          last name<span className={styles.asterisk}>*</span>
        </label>
        <input
          {...aria.props("lastName", errors?.lastName)}
          type="text"
          id="lastName"
          name="lastName"
          placeholder="enter last name"
          value={lastName}
          onChange={(e) => {
            setLastName(e.target.value)
            clearError("lastName")
          }}
          className={classnames(
            styles.input,
            errors.lastName && styles.inputError
          )}
        />
        {errors.lastName && (
          <InputError id={aria.id("lastName")} error={errors.lastName} />
        )}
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
          {...aria.props("email", emailError)}
        />
        {emailError && <InputError id={aria.id("email")} error={emailError} />}
      </div>

      <div className={styles.formGroup}>
        <label id={aria.labelId("adminStatus")} className={styles.label}>
          admin status<span className={styles.asterisk}>*</span>
        </label>
        <CustomSelect
          placeholder="select admin status"
          error={!!errors.adminStatus}
          errorId={aria.id("adminStatus")}
          labelId={aria.labelId("adminStatus")}
          selected={adminStatus}
          onChange={(value) => {
            setAdminStatus(value)
            clearError("adminStatus")
          }}
          onOpen={() => clearError("adminStatus")}
          options={[
            { value: "approval", label: "approval" },
            { value: "admin", label: "admin" },
            { value: "superadmin", label: "superadmin" },
          ]}
          className={styles.input}
        />
        <input type="hidden" name="adminStatus" value={adminStatus ?? ""} />
        {errors.adminStatus && (
          <InputError id={aria.id("adminStatus")} error={errors.adminStatus} />
        )}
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
