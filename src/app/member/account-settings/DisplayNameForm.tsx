import type FormError from "@/interfaces/FormError"
import type { Member } from "@/interfaces/models/members"

import { startTransition, useState, useEffect } from "react"
import classNames from "classnames"

import { deleteKey } from "@/lib/object"
import InfoBubble from "@/components/shared/InfoBubble"
import SubmitButton from "@/components/form/SubmitButton"
import ProfileUrlCopy from "@/components/shared/ProfileUrlCopy"
import FormFlash from "@/components/shared/FormFlash"
import InputError from "@/components/form/InputError"
import { useResettableActionState } from "@/hooks/action"

import { updateDisplayName } from "./actions"
import { slugPreview } from "@/lib/actions/slugPreview"
import { displayNameValidator } from "@/lib/validation/validators"

import styles from "@/components/form/Form.module.scss"

interface Props {
  profile: Member
  slugChangeInterval: string
}

const DisplayNameForm = ({ profile, slugChangeInterval }: Props) => {
  const isAdminOnly = profile.member_status === "admin_only"
  const [displayName, setDisplayName] = useState(profile.display_name)
  const [profileSlug, setProfileSlug] = useState(profile.slug)
  const [inputDisplayName, setInputDisplayName] = useState("")
  const [previewSlug, setPreviewSlug] = useState<string | null>(null)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [errors, setErrors] = useState<FormError | undefined>()
  const [notice, setNotice] = useState<string | null>(null)

  const [state, action, pending, reset] = useResettableActionState(
    updateDisplayName,
    {
      error: undefined,
      errors: undefined,
      success: false,
      profile: { displayName: profile.display_name, slug: profile.slug },
    }
  )

  useEffect(() => {
    setProfileSlug(profile.slug)
    setDisplayName(profile.display_name)
    setInputDisplayName("")
    setPreviewSlug(null)
    setShowConfirmation(false)
    setErrors(undefined)
    startTransition(reset)
  }, [profile.slug, profile.display_name])

  useEffect(() => {
    setErrors(state.errors)
    if (state.errors) {
      setShowConfirmation(false)
    }
  }, [state.errors])

  useEffect(() => {
    setShowConfirmation(false)
    if (state.success) {
      setInputDisplayName("")
    }
  }, [state.success])

  useEffect(() => {
    if (
      !state.success ||
      !state.profile ||
      !state.profile.slug ||
      !state.profile.displayName
    ) {
      return
    }
    setDisplayName(state.profile.displayName)
    setProfileSlug(state.profile.slug)
  }, [state.success, state.profile])

  async function handleDisplayNameButtonClick() {
    if (!inputDisplayName || inputDisplayName === displayName) {
      return
    }

    const [, error, notice] = await slugPreview(
      profile.member_id,
      inputDisplayName
    )
    if (error) {
      setErrors(error)
      return
    }
    setNotice(notice)

    startTransition(reset)
    setShowConfirmation(true)
  }

  function handlePreviewSlug() {
    if (!inputDisplayName) {
      return
    }

    startTransition(async () => {
      const [slug, , notice] = await slugPreview(
        profile.member_id,
        inputDisplayName
      )
      setPreviewSlug(slug)
      setNotice(notice)
    })
  }

  function handleDisplayNameChange(ev: React.ChangeEvent<HTMLInputElement>) {
    setInputDisplayName(ev.target.value)
    setShowConfirmation(false)
    setPreviewSlug("")
    if (errors && errors.display_name) {
      setErrors(deleteKey(errors, "display_name"))
    }
  }

  function handleDisplayNameKeyEvent(
    ev: React.KeyboardEvent<HTMLInputElement>
  ) {
    if (ev.key !== "Enter") {
      return
    }
    ev.preventDefault()
    ev.stopPropagation()
    handlePreviewSlug()
  }

  function handleDisplayNameBlur(ev: React.FocusEvent<HTMLInputElement>) {
    const value = ev.target.value.trim()
    if (!value) {
      return
    }

    const result = displayNameValidator.safeParse(value)
    if (!result.success) {
      setErrors({
        ...errors,
        display_name: [
          result.error.issues[0]?.message || "invalid display name",
        ],
      })
    }
    if (
      profile.aliases &&
      result.data &&
      profile.aliases.includes(result.data)
    ) {
      setErrors({
        ...errors,
        display_name: ["this display name is already in your alias list"],
      })
    }
  }

  return (
    <form action={action} className={styles.formWrapper} noValidate>
      <div className={styles.formGroup}>
        <div className={styles.labelGroup}>
          <label className={styles.label}>
            {isAdminOnly ? "display name" : "display / artist name"}
          </label>
          <InfoBubble>
            these are your current display name and your profile url.
          </InfoBubble>
        </div>
        <div>
          <p className={styles.displayNameText}>{displayName}</p>
          <ProfileUrlCopy slug={profileSlug} isAdminOnly={isAdminOnly} />
        </div>
        <div className={styles.labelGroup}>
          <label htmlFor="display_name" className={styles.label}>
            {isAdminOnly
              ? "change display name"
              : "change display / artist name"}
          </label>
          <InfoBubble>
            changing your display name may also update your profile url. click
            below to preview it. the maximum length of a{" "}
            {isAdminOnly ? "display name" : "display / artist name"}
            is 50 characters.
            <br />
            <br />
            you can update your profile url only once every {slugChangeInterval}
            .
          </InfoBubble>
        </div>
        <input
          type="text"
          name="display_name"
          value={inputDisplayName}
          onChange={handleDisplayNameChange}
          onBlur={handleDisplayNameBlur}
          onKeyDown={handleDisplayNameKeyEvent}
          className={classNames(
            styles.input,
            errors?.display_name && styles.inputError
          )}
          placeholder={
            isAdminOnly
              ? "enter new display name"
              : "enter new display / artist name"
          }
        />
        {errors?.display_name && <InputError error={errors.display_name} />}
        <button
          type="button"
          className={classNames(styles.submitButton, styles.accountSettings)}
          onClick={handlePreviewSlug}
        >
          preview new profile url
        </button>
        {previewSlug && (
          <p className={styles.slugPreview}>
            femalepressure.net/{isAdminOnly ? "admin/p" : "p"}/{previewSlug}
          </p>
        )}
        {notice && <div style={{ marginBottom: "20px" }}>{notice}</div>}
        {showConfirmation ? (
          <>
            <label className={classNames(styles.label, styles.error)}>
              confirm change
            </label>
            <label className={classNames(styles.label, styles.warningText)}>
              please keep in mind that you can change your profile url only once
              every {slugChangeInterval}!
            </label>
            <SubmitButton
              value="yes, change my display name"
              className={classNames(styles.warning, styles.noTopMargin)}
              disabled={pending || !!errors?.display_name}
            />
            <button
              type="button"
              className={classNames(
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
            className={classNames(
              styles.submitButton,
              styles.warning,
              styles.stacked
            )}
            onClick={handleDisplayNameButtonClick}
            disabled={!!errors?.display_name}
          >
            {isAdminOnly
              ? "change display name"
              : "change display / artist name"}
          </button>
        )}
        <FormFlash
          errorMessage={state?.error}
          success={state.success}
          reset={reset}
        >
          {`${isAdminOnly ? "display name" : "display / artist name"} updated`}
        </FormFlash>
      </div>
    </form>
  )
}

export default DisplayNameForm
