"use client"

import type { AdminMemberDetail } from "@/interfaces/AdminMemberDetail"

import { startTransition, useEffect, useState } from "react"
import classnames from "classnames"

import { useResettableActionState } from "@/hooks/action"
import { updateAdminStatusAsAdmin } from "./adminAccountActions"
import { useLockCheckWhenDirty, useLockRefusal } from "@/hooks/useLockRefusal"
import CustomSelect from "@/components/form/CustomSelect"
import { fieldAria } from "@/components/form/InputError"
import FormFlash from "@/components/shared/FormFlash"
import SubmitButton from "@/components/form/SubmitButton"

import formStyles from "@/components/form/Form.module.scss"
import layout from "./AdminAccountEditForm.module.scss"

const aria = fieldAria("admin-status")

interface Props {
  memberId: string
  adminStatus: string | null
  adminStatuses: string[]
  onSaved: (member: AdminMemberDetail) => void
  // the edit lock ran out: the select is not reached by the disabled fieldset
  disabled?: boolean
}

const NONE = "none"

const AdminStatusForm = ({
  memberId,
  adminStatus,
  adminStatuses,
  onSaved,
  disabled = false,
}: Props) => {
  const [value, setValue] = useState(adminStatus ?? NONE)
  const [savedValue, setSavedValue] = useState(adminStatus ?? NONE)

  const options = [
    { label: NONE, value: NONE },
    ...adminStatuses.map((status) => ({
      label: status.replace(/_/g, " "),
      value: status,
    })),
  ]

  const boundUpdate = updateAdminStatusAsAdmin.bind(
    null,
    memberId,
    value === NONE ? null : value
  )
  const refuseLock = useLockRefusal()
  const [state, action, pending, reset] = useResettableActionState(
    boundUpdate,
    {
      success: false,
      error: undefined,
    }
  )

  useEffect(() => startTransition(reset), [])

  // a lost session shows on the login page; a lock refusal goes to the page,
  // which offers "lock again"
  useEffect(() => {
    if (state.lockLost && state.error) {
      refuseLock(state.error)
    }
  }, [state.error])

  useEffect(() => {
    if (state.success && state.member) {
      setSavedValue(value)
      onSaved(state.member)
    }
  }, [state.success, state.member])

  const changed = value !== savedValue
  useLockCheckWhenDirty(changed)

  return (
    <form action={action} noValidate>
      <div className={layout.field}>
        <div className={layout.control}>
          <label id={aria.labelId("adminStatus")} className={formStyles.label}>
            admin status
          </label>
          <CustomSelect
            selected={value}
            onChange={(value) => setValue(value ?? NONE)}
            options={options}
            className={formStyles.input}
            disabled={disabled}
            labelId={aria.labelId("adminStatus")}
          />
        </div>
      </div>

      <div className={layout.field}>
        <div className={layout.control}>
          <SubmitButton
            value="change admin status"
            className={classnames(
              formStyles.submitButton,
              formStyles.accountSettings
            )}
            disabled={pending || !changed}
          />
          <FormFlash
            errorMessage={state.lockLost ? undefined : state?.error}
            success={state.success}
            reset={reset}
          >
            admin status updated
          </FormFlash>
        </div>
      </div>
    </form>
  )
}

export default AdminStatusForm
