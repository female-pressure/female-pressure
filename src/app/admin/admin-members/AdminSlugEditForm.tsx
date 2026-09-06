"use client"

import { startTransition, useEffect, useState } from "react"
import classnames from "classnames"
import Link from "next/link"

import { useResettableActionState } from "@/hooks/action"
import { updateMemberSlugAsAdmin } from "./adminAccountActions"
import AdminInfoBubble from "./AdminInfoBubble"
import InfoBubble from "@/components/shared/InfoBubble"
import FormFlash from "@/components/shared/FormFlash"
import InputError from "@/components/form/InputError"
import SubmitButton from "@/components/form/SubmitButton"

import formStyles from "@/components/form/Form.module.scss"
import layout from "./AdminAccountEditForm.module.scss"

interface Props {
  memberId: string
  slugRaw?: string | null
  slugCount?: number | null
  slugChangeInterval: string
}

const sanitizeSlugRaw = (value: string) => value.replace(/[^a-z0-9-]/g, "")

const sanitizeSlugCount = (value: string) => {
  const normalized = value.toLowerCase()
  return "null".startsWith(normalized)
    ? normalized
    : normalized.replace(/\D/g, "")
}

const AdminSlugEditForm = ({
  memberId,
  slugRaw,
  slugCount,
  slugChangeInterval,
}: Props) => {
  const [slugRawValue, setSlugRawValue] = useState(slugRaw ?? "")
  const [slugCountValue, setSlugCountValue] = useState(
    slugCount === null || slugCount === undefined ? "" : slugCount.toString()
  )
  const [savedSlugRaw, setSavedSlugRaw] = useState(slugRaw ?? "")
  const [savedSlugCount, setSavedSlugCount] = useState(
    slugCount === null || slugCount === undefined ? "" : slugCount.toString()
  )

  const boundUpdate = updateMemberSlugAsAdmin.bind(
    null,
    memberId,
    slugRawValue,
    slugCountValue
  )
  const [state, action, pending, reset] = useResettableActionState(
    boundUpdate,
    {
      success: false,
      error: undefined,
      errors: undefined,
    }
  )

  // hold errors in local state so the flash's auto-reset (which clears the
  // whole action state) doesn't also wipe the inline messages and red borders.
  // they're set when the action returns them and cleared only when the admin
  // edits a field or reloads (remount); a successful change clears them too.
  const [errors, setErrors] = useState<typeof state.errors>(state.errors)

  useEffect(() => startTransition(reset), [])

  useEffect(() => {
    if (state.errors) {
      setErrors(state.errors)
    }
  }, [state.errors])

  useEffect(() => {
    if (state.success) {
      setErrors(undefined)
      setSavedSlugRaw(slugRawValue)
      setSavedSlugCount(slugCountValue)
    }
  }, [state.success])

  const changed =
    slugRawValue !== savedSlugRaw || slugCountValue !== savedSlugCount

  return (
    <form action={action} noValidate>
      <div className={layout.field}>
        <div className={layout.control}>
          <div className={formStyles.labelGroup}>
            <label htmlFor="slug_raw" className={formStyles.label}>
              slug raw
            </label>
            <InfoBubble>
              the slug is built from slug raw and slug count. slug_raw is
              generated from the display name. edit it here if needed. allowed
              are lowercase letters [a-z], digits [0-9], dashes [-]. no leading,
              trailing, or consecutive dashes.
            </InfoBubble>
          </div>
          <input
            id="slug_raw"
            name="slug_raw"
            type="text"
            placeholder="enter slug raw"
            value={slugRawValue}
            onChange={(event) => {
              setSlugRawValue(sanitizeSlugRaw(event.target.value))
              setErrors(undefined)
            }}
            className={classnames(
              formStyles.input,
              (errors?.slug_raw || errors?.slug) && formStyles.inputError
            )}
          />
          {errors?.slug_raw && <InputError error={errors.slug_raw} />}
        </div>
      </div>

      <div className={classnames(layout.field, formStyles.fieldGroup)}>
        <div className={layout.control}>
          <div className={formStyles.labelGroup}>
            <label htmlFor="slug_count" className={formStyles.label}>
              slug count
            </label>
            <InfoBubble>
              when members share the same slug_raw, a number, slug_cnt, is
              appended to keep the slugs unique. allowed are only digits [0-9].
              leave the field empty or enter [null] if not needed.
            </InfoBubble>
          </div>
          <input
            id="slug_count"
            name="slug_cnt"
            type="text"
            placeholder="enter slug count [if applicable]"
            value={slugCountValue}
            onChange={(event) => {
              setSlugCountValue(sanitizeSlugCount(event.target.value))
              setErrors(undefined)
            }}
            className={classnames(
              formStyles.input,
              (errors?.slug_cnt || errors?.slug) && formStyles.inputError
            )}
          />
          {errors?.slug_cnt && <InputError error={errors.slug_cnt} />}
          {errors?.slug && <InputError error={errors.slug} />}
        </div>
      </div>

      <div className={layout.field}>
        <div className={layout.control}>
          <SubmitButton
            value="change slug"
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
            slug updated
          </FormFlash>
        </div>

        <aside className={classnames(layout.info, layout.infoError)}>
          <AdminInfoBubble />
          <div>
            if a slug update is blocked, this is the admin procedure:
            <br />
            1. set the slug waiting period in{" "}
            <Link
              href="/admin/edit-catalogs/maximums"
              target="_blank"
              rel="noreferrer"
              className="errorLink"
            >
              maximums
            </Link>{" "}
            to 1 sec
            <br />
            2. change the slug
            <br />
            3. set the interval in{" "}
            <Link
              href="/admin/edit-catalogs/maximums"
              target="_blank"
              rel="noreferrer"
              className="errorLink"
            >
              maximums
            </Link>{" "}
            back to {slugChangeInterval} [don't skip this!]
          </div>
        </aside>
      </div>
    </form>
  )
}

export default AdminSlugEditForm
