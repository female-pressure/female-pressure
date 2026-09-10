"use client"

import type { Member } from "@/interfaces/Member"

import { startTransition, useEffect, useState } from "react"
import classnames from "classnames"

import { useResettableActionState } from "@/hooks/action"
import { updateAdminStatusAsAdmin } from "./adminAccountActions"
import CustomSelect from "@/components/form/CustomSelect"
import FormFlash from "@/components/shared/FormFlash"
import SubmitButton from "@/components/form/SubmitButton"

import formStyles from "@/components/form/Form.module.scss"
import layout from "./AdminAccountEditForm.module.scss"

interface Props {
  memberId: string
  adminStatus: string | null
  adminStatuses: string[]
  onSaved: (member: Member) => void
}

const NONE = "none"

const AdminStatusForm = ({
  memberId,
  adminStatus,
  adminStatuses,
  onSaved,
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
  const [state, action, pending, reset] = useResettableActionState(
    boundUpdate,
    {
      success: false,
      error: undefined,
    }
  )

  useEffect(() => startTransition(reset), [])

  useEffect(() => {
    if (state.success && state.member) {
      setSavedValue(value)
      onSaved(state.member)
    }
  }, [state.success, state.member])

  const changed = value !== savedValue

  return (
    <form action={action} noValidate>
      <div className={layout.field}>
        <div className={layout.control}>
          <label htmlFor="admin_status" className={formStyles.label}>
            admin status
          </label>
          <CustomSelect
            selected={value}
            onChange={(value) => setValue(value ?? NONE)}
            options={options}
            className={formStyles.input}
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
            errorMessage={state?.error}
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
