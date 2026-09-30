"use client"

import type { Member } from "@/interfaces/Member"

import { startTransition, useEffect, useState } from "react"
import classnames from "classnames"
import Link from "next/link"

import { useResettableActionState } from "@/hooks/action"
import { updateMemberSlugAsAdmin } from "./adminAccountActions"
import { redirectIfSessionEnded } from "@/lib/sessionEnded"
import { useLockRefusal } from "@/hooks/useLockRefusal"
import AdminInfoBubble from "./AdminInfoBubble"
import InfoBubble from "@/components/shared/InfoBubble"
import FormFlash from "@/components/shared/FormFlash"
import InputError, {
  fieldAria,
  invalidAria,
} from "@/components/form/InputError"
import SubmitButton from "@/components/form/SubmitButton"
import { slugSchema } from "@/lib/validation/schemas"

import formStyles from "@/components/form/Form.module.scss"
import layout from "./AdminAccountEditForm.module.scss"

const aria = fieldAria("slug")

interface Props {
  memberId: string
  slugRaw?: string | null
  slugCount?: number | null
  slugChangeInterval: string
  onSaved: (member: Member) => void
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
  onSaved,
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
  const refuseLock = useLockRefusal()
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

  // the session has ended: the login page says so. a lock refusal goes to the
  // page, which offers "lock again"
  useEffect(() => {
    if (state.lockLost && state.error) {
      refuseLock(state.error)
      return
    }
    redirectIfSessionEnded(state.error)
  }, [state.error])

  useEffect(() => {
    if (state.errors) {
      setErrors(state.errors)
    }
  }, [state.errors])

  useEffect(() => {
    if (state.success && state.member) {
      setErrors(undefined)
      setSavedSlugRaw(slugRawValue)
      setSavedSlugCount(slugCountValue)
      onSaved(state.member)
    }
  }, [state.success, state.member])

  // a display name change can move slug raw and slug count, so the fields follow
  // the member the panel holds. after this form's own save the props equal what
  // was typed, so nothing visibly changes.
  useEffect(() => {
    const raw = slugRaw ?? ""
    const count =
      slugCount === null || slugCount === undefined ? "" : slugCount.toString()
    setSlugRawValue(raw)
    setSavedSlugRaw(raw)
    setSlugCountValue(count)
    setSavedSlugCount(count)
  }, [slugRaw, slugCount])

  const changed =
    slugRawValue !== savedSlugRaw || slugCountValue !== savedSlugCount

  return (
    <form
      action={action}
      noValidate
      onSubmit={(event) => {
        const result = slugSchema.safeParse({
          slugRaw: slugRawValue,
          slugCnt: slugCountValue,
        })
        if (!result.success) {
          event.preventDefault()
          setErrors(result.error.flatten((i) => i.message).fieldErrors)
        }
      }}
    >
      <div className={layout.field}>
        <div className={layout.control}>
          <div className={formStyles.labelGroup}>
            <label htmlFor="slugRaw" className={formStyles.label}>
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
            id="slugRaw"
            name="slugRaw"
            type="text"
            placeholder="enter slug raw"
            value={slugRawValue}
            onChange={(event) => {
              setSlugRawValue(sanitizeSlugRaw(event.target.value))
              setErrors(undefined)
            }}
            className={classnames(
              formStyles.input,
              (errors?.slugRaw || errors?.slug) && formStyles.inputError
            )}
            {...invalidAria(
              !!(errors?.slugRaw || errors?.slug),
              errors?.slugRaw ? aria.id("slugRaw") : aria.id("slug")
            )}
          />
          {errors?.slugRaw && (
            <InputError id={aria.id("slugRaw")} error={errors.slugRaw[0]} />
          )}
        </div>
      </div>

      <div className={classnames(layout.field, formStyles.fieldGroup)}>
        <div className={layout.control}>
          <div className={formStyles.labelGroup}>
            <label htmlFor="slugCnt" className={formStyles.label}>
              slug count
            </label>
            <InfoBubble>
              when members share the same slug_raw, a number, slug_cnt, is
              appended to keep the slugs unique. allowed are only digits [0-9].
              leave the field empty or enter [null] if not needed.
            </InfoBubble>
          </div>
          <input
            id="slugCnt"
            name="slugCnt"
            type="text"
            placeholder="enter slug count [if applicable]"
            value={slugCountValue}
            onChange={(event) => {
              setSlugCountValue(sanitizeSlugCount(event.target.value))
              setErrors(undefined)
            }}
            className={classnames(
              formStyles.input,
              (errors?.slugCnt || errors?.slug) && formStyles.inputError
            )}
            {...invalidAria(
              !!(errors?.slugCnt || errors?.slug),
              errors?.slugCnt ? aria.id("slugCnt") : aria.id("slug")
            )}
          />
          {errors?.slugCnt && (
            <InputError id={aria.id("slugCnt")} error={errors.slugCnt[0]} />
          )}
          {errors?.slug && (
            <InputError id={aria.id("slug")} error={errors.slug} />
          )}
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
            errorMessage={state.lockLost ? undefined : state?.error}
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
