"use client"

import type { Member } from "@/interfaces/models/members"
import type FormError from "@/interfaces/FormError"

import { startTransition, useEffect, useState } from "react"
import classnames from "classnames"
import Link from "next/link"

import { deleteKey } from "@/lib/object"
import { useResettableActionState } from "@/hooks/action"
import { displayNameValidator } from "@/lib/validation/validators"

import ProfileUrlCopy from "@/components/shared/ProfileUrlCopy"
import FormFlash from "@/components/shared/FormFlash"
import InputError from "@/components/form/InputError"
import SubmitButton from "@/components/form/SubmitButton"
import AdminInfoBubble from "./AdminInfoBubble"

import {
  previewSlugAsAdmin,
  updateDisplayNameAsAdmin,
} from "./adminAccountActions"

import styles from "@/components/form/Form.module.scss"
import layout from "./AdminAccountEditForm.module.scss"

interface Props {
  memberId: string
  member: Member
  slugChangeInterval: string
}

const AdminDisplayNameForm = ({
  memberId,
  member,
  slugChangeInterval,
}: Props) => {
  const isDeceased = member.year_deceased != null
  const isAdminOnly = member.member_status === "admin_only"
  const [displayName, setDisplayName] = useState(member.display_name)
  const [profileSlug, setProfileSlug] = useState(member.slug)
  const [inputDisplayName, setInputDisplayName] = useState("")
  const [previewSlug, setPreviewSlug] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [previewError, setPreviewError] = useState<string | null>(null)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [errors, setErrors] = useState<FormError | undefined>()

  const boundUpdate = updateDisplayNameAsAdmin.bind(
    null,
    memberId,
    inputDisplayName
  )
  const [state, action, pending, reset] = useResettableActionState(
    boundUpdate,
    {
      error: undefined,
      errors: undefined,
      success: false,
      profile: { displayName: member.display_name, slug: member.slug },
    }
  )

  useEffect(() => startTransition(reset), [])

  useEffect(() => {
    setErrors(state.errors)
    if (state.errors) {
      setShowConfirmation(false)
    }
  }, [state.errors])

  useEffect(() => {
    if (state.success && state.profile) {
      setDisplayName(state.profile.displayName)
      setProfileSlug(state.profile.slug)
      setInputDisplayName("")
      setPreviewSlug(null)
      setNotice(null)
      setPreviewError(null)
      setShowConfirmation(false)
    }
  }, [state.success, state.profile])

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    setInputDisplayName(event.target.value)
    setPreviewSlug(null)
    setNotice(null)
    setPreviewError(null)
    setShowConfirmation(false)
    if (errors?.displayName) {
      setErrors(deleteKey(errors, "displayName"))
    }
  }

  function handleBlur(event: React.FocusEvent<HTMLInputElement>) {
    const value = event.target.value.trim()
    if (!value) {
      return
    }
    const result = displayNameValidator.safeParse(value)
    if (!result.success) {
      setErrors({
        ...errors,
        displayName: [
          result.error.issues[0]?.message ?? "invalid display name",
        ],
      })
    }
  }

  async function handlePreview() {
    if (!inputDisplayName) {
      return
    }
    const result = await previewSlugAsAdmin(memberId, inputDisplayName)
    if (result.error) {
      setPreviewError(result.error)
      setPreviewSlug(null)
      setNotice(null)
      return
    }
    setPreviewSlug(result.slug)
    setNotice(result.notice)
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key !== "Enter") {
      return
    }
    event.preventDefault()
    event.stopPropagation()
    handlePreview()
  }

  async function handleChangeClick() {
    if (!inputDisplayName || inputDisplayName === displayName) {
      return
    }
    const result = await previewSlugAsAdmin(memberId, inputDisplayName)
    if (result.error) {
      setPreviewError(result.error)
      setShowConfirmation(false)
      return
    }
    if (result.displayNameError) {
      setErrors({ ...errors, displayName: [result.displayNameError] })
      setShowConfirmation(false)
      return
    }
    setNotice(result.notice)
    startTransition(reset)
    setShowConfirmation(true)
  }

  return (
    <form action={action} noValidate className={layout.stack}>
      <div className={layout.control}>
        <label className={styles.label}>display name</label>
        <div className={classnames(isDeceased && "deceased")}>
          <p className={styles.displayNameText}>{displayName}</p>
        </div>
        <ProfileUrlCopy slug={profileSlug} isAdminOnly={isAdminOnly} />
      </div>

      <div className={layout.field}>
        <div className={layout.control}>
          <label htmlFor="displayName" className={styles.label}>
            change display name
          </label>
          <input
            type="text"
            id="displayName"
            name="displayName"
            value={inputDisplayName}
            onChange={handleChange}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            className={classnames(
              styles.input,
              errors?.displayName && styles.inputError
            )}
            placeholder="enter new display name"
          />
          {errors?.displayName && <InputError error={errors.displayName} />}

          <button
            type="button"
            className={classnames(styles.submitButton, styles.accountSettings)}
            onClick={handlePreview}
          >
            preview new profile url
          </button>
          {previewSlug && (
            <p className={styles.slugPreview}>
              femalepressure.net/{isAdminOnly ? "admin/p" : "p"}/{previewSlug}
            </p>
          )}
          {notice && <p className={layout.slugPreviewNotice}>{notice}</p>}

          {showConfirmation ? (
            <>
              <label className={classnames(styles.label, styles.error)}>
                confirm change
              </label>
              <label className={classnames(styles.label, styles.warningText)}>
                please keep in mind that a member's profile url can be changed
                only once every {slugChangeInterval}.
              </label>
              <SubmitButton
                value="yes, change the display name"
                className={classnames(styles.warning, styles.noTopMargin)}
                disabled={pending || !!errors?.displayName}
              />
              <button
                type="button"
                className={classnames(
                  styles.submitButton,
                  styles.accountSettings
                )}
                onClick={() => {
                  setShowConfirmation(false)
                  setPreviewSlug(null)
                }}
              >
                no, don't change
              </button>
            </>
          ) : (
            <button
              type="button"
              className={classnames(
                styles.submitButton,
                styles.warning,
                styles.accountSettings
              )}
              onClick={handleChangeClick}
              disabled={!inputDisplayName || !!errors?.displayName}
            >
              change display name
            </button>
          )}

          <FormFlash
            errorMessage={state?.error ?? previewError ?? undefined}
            success={state.success}
            reset={() => {
              setPreviewError(null)
              startTransition(reset)
            }}
          >
            display name updated
          </FormFlash>
        </div>

        <aside className={classnames(layout.info, layout.infoError)}>
          <AdminInfoBubble />
          <div>
            if a display name change is blocked, this is the admin procedure:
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
            2. change the member's display name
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

export default AdminDisplayNameForm
