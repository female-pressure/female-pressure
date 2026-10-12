import type FormError from "@/interfaces/FormError"
import type { Member } from "@/interfaces/Member"

import { startTransition, useState, useEffect } from "react"
import classNames from "classnames"

import { deleteKey } from "@/lib/object"
import { isAlias } from "@/lib/validation/duplicates"
import { displayNameIsAliasError } from "@/lib/validation/errorMessages"
import InfoBubble from "@/components/shared/InfoBubble"
import SubmitButton from "@/components/form/SubmitButton"
import ProfileUrlCopy from "@/components/shared/ProfileUrlCopy"
import FormFlash from "@/components/shared/FormFlash"
import InputError, { fieldAria } from "@/components/form/InputError"
import { useResettableActionState } from "@/hooks/action"

import { updateDisplayName } from "./actions"
import { slugPreview } from "@/lib/actions/slugPreview"
import {
  displayNameMaxLength,
  displayNameValidator,
} from "@/lib/validation/validators"

import styles from "@/components/form/Form.module.scss"

const aria = fieldAria("display-name")

interface Props {
  profile: Member
  slugChangeInterval: string
}

const DisplayNameForm = ({ profile, slugChangeInterval }: Props) => {
  const isAdminOnly = profile.memberStatus === "admin_only"
  const [displayName, setDisplayName] = useState(profile.displayName)
  const [profileSlug, setProfileSlug] = useState(profile.slug)
  const [inputDisplayName, setInputDisplayName] = useState("")
  const [previewSlug, setPreviewSlug] = useState<string | null>(null)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [errors, setErrors] = useState<FormError | undefined>()
  const [previewError, setPreviewError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  const [state, action, pending, reset] = useResettableActionState(
    updateDisplayName,
    {
      error: undefined,
      errors: undefined,
      success: false,
      profile: { displayName: profile.displayName, slug: profile.slug },
    }
  )

  useEffect(() => {
    setProfileSlug(profile.slug)
    setDisplayName(profile.displayName)
    setInputDisplayName("")
    setPreviewSlug(null)
    setShowConfirmation(false)
    setErrors(undefined)
    startTransition(reset)
  }, [profile.slug, profile.displayName])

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

    const result = await slugPreview(inputDisplayName)
    if (result.error) {
      setPreviewError(result.error)
      return
    }
    if (result.displayNameError) {
      setErrors({ ...errors, displayName: [result.displayNameError] })
      return
    }
    setNotice(result.notice)

    startTransition(reset)
    setShowConfirmation(true)
  }

  function handlePreviewSlug() {
    if (!inputDisplayName) {
      return
    }

    startTransition(async () => {
      const result = await slugPreview(inputDisplayName)
      if (result.error) {
        setPreviewError(result.error)
        setPreviewSlug(null)
        setNotice(null)
        return
      }
      if (result.displayNameError) {
        setErrors({ ...errors, displayName: [result.displayNameError] })
      }
      setPreviewSlug(result.slug)
      setNotice(result.notice)
    })
  }

  function handleDisplayNameChange(ev: React.ChangeEvent<HTMLInputElement>) {
    setInputDisplayName(ev.target.value)
    setShowConfirmation(false)
    setPreviewSlug("")
    setPreviewError(null)
    if (errors && errors.displayName) {
      setErrors(deleteKey(errors, "displayName"))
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
        displayName: [
          result.error.issues[0]?.message || "invalid display name",
        ],
      })
    }
    if (result.data && isAlias(result.data, profile.aliases)) {
      setErrors({
        ...errors,
        displayName: [displayNameIsAliasError],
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
          <label htmlFor="displayName" className={styles.label}>
            {isAdminOnly
              ? "change display name"
              : "change display / artist name"}
          </label>
          <InfoBubble>
            changing your display name may also update your profile url. click
            below to preview it. the maximum length of a{" "}
            {isAdminOnly ? "display name" : "display / artist name"} is{" "}
            {displayNameMaxLength} characters.
            <br />
            <br />
            you can update your profile url only once every {slugChangeInterval}
            .
          </InfoBubble>
        </div>
        <input
          {...aria.props("displayName", errors?.displayName)}
          id="displayName"
          type="text"
          name="displayName"
          value={inputDisplayName}
          onChange={handleDisplayNameChange}
          onBlur={handleDisplayNameBlur}
          onKeyDown={handleDisplayNameKeyEvent}
          className={classNames(
            styles.input,
            errors?.displayName && styles.inputError
          )}
          placeholder={
            isAdminOnly
              ? "enter new display name"
              : "enter new display / artist name"
          }
          autoComplete="off"
        />
        {errors?.displayName && (
          <InputError id={aria.id("displayName")} error={errors.displayName} />
        )}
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
              disabled={pending || !!errors?.displayName}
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
              styles.accountSettings
            )}
            onClick={handleDisplayNameButtonClick}
            disabled={!!errors?.displayName}
          >
            {isAdminOnly
              ? "change display name"
              : "change display / artist name"}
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
          {`${isAdminOnly ? "display name" : "display / artist name"} updated`}
        </FormFlash>
      </div>
    </form>
  )
}

export default DisplayNameForm
