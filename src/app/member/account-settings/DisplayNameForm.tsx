import type { Member } from "@/interfaces/models/members"

import { startTransition, useActionState, useState, useEffect } from "react"
import classNames from "classnames"

import InfoBubble from "../../../components/shared/InfoBubble"
import SubmitButton from "../../../components/form/SubmitButton"
import ProfileUrlCopy from "../../../components/shared/ProfileUrlCopy"
import InputError from "../../../components/form/InputError"

import { updateDisplayName } from "./actions"
import { slugPreview } from "./slugPreview"
import { fieldValidators } from "../../../lib/zod"

import styles from "../../../components/form/Form.module.scss"

interface Props {
  profile: Member
}

const DisplayNameForm = ({ profile }: Props) => {
  const [displayName, setDisplayName] = useState<string>("")
  const [previewSlug, setPreviewSlug] = useState<string | null>(null)
  const [showDisplayNameConfirmation, setShowDisplayNameConfirmation] =
    useState(false)
  const [errors, setErrors] = useState<{ [key: string]: string[] | undefined }>(
    {}
  )

  const [state, action] = useActionState(updateDisplayName, {
    error: undefined,
    errors: undefined,
    success: false,
  })

  // Sync server-side errors with local errors state
  useEffect(() => {
    if (state.errors) {
      setErrors(state.errors as { [key: string]: string[] | undefined })
    }
  }, [state.errors])

  const handlePreviewSlug = () => {
    startTransition(async () => {
      const preview = await slugPreview(profile.member_id, displayName)
      setPreviewSlug(preview)
    })
  }

  const handleDisplayNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDisplayName(e.target.value)
    if (errors && errors.displayName) {
      errors.displayName = undefined
      setErrors({ ...errors })
    }
  }

  const handleDisplayNameBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { value } = e.target
    // Only validate if field has content (empty means user doesn't want to change)
    if (value.trim()) {
      const result = fieldValidators.displayName.safeParse(value)
      if (!result.success) {
        setErrors({
          ...errors,
          displayName: [
            result.error.issues[0]?.message || "Invalid display name",
          ],
        })
      }
    }
  }

  return (
    <form action={action} className={styles.formWrapper} noValidate>
      <div className={styles.formGroup}>
        <div className={styles.labelGroup}>
          <label htmlFor="display_name" className={styles.label}>
            display / artist name
          </label>
          <InfoBubble>
            these are your current display name and your profile url.
          </InfoBubble>
        </div>
        <div>
          <p className={styles.displayNameText}>{profile.display_name}</p>
          <ProfileUrlCopy slug={profile.slug} />
        </div>
        <div className={styles.labelGroup}>
          <label htmlFor="displayName" className={styles.label}>
            change display / artist name
          </label>
          <InfoBubble>
            changing your display name may also update your profile url. click
            below to preview it. the maximum length of a display / artist name
            is 50 characters.
            <br />
            <br />
            you can update your profile url only once every 6 months.
          </InfoBubble>
        </div>
        <input
          type="text"
          name="displayName"
          value={displayName}
          onChange={handleDisplayNameChange}
          onBlur={handleDisplayNameBlur}
          className={classNames(
            styles.input,
            errors.displayName && styles.inputError
          )}
          placeholder="enter new display / artist name"
        />
        {errors?.displayName && <InputError error={errors.displayName} />}
        <button
          type="button"
          className={classNames(styles.submitButton, styles.accountSettings)}
          onClick={handlePreviewSlug}
        >
          preview new profile url
        </button>
        {previewSlug && (
          <p className={styles.slugPreview}>
            femalepressure.net/p/{previewSlug}
          </p>
        )}
        {!showDisplayNameConfirmation ? (
          <>
            <button
              type="button"
              className={classNames(styles.submitButton, styles.warning)}
              style={{ marginTop: 10 }}
              onClick={() => setShowDisplayNameConfirmation(true)}
            >
              change display / artist name
            </button>
          </>
        ) : (
          <>
            <label className={classNames(styles.label, styles.error)}>
              confirm change
            </label>
            <label className={classNames(styles.label, styles.warningText)}>
              please keep in mind that you can change your profile url only once
              every 6 months!
            </label>
            <SubmitButton
              value="yes, change my display name"
              className={classNames(styles.warning, styles.noTopMargin)}
            />
            <button
              type="button"
              className={classNames(
                styles.submitButton,
                styles.accountSettings
              )}
              onClick={() => {
                setShowDisplayNameConfirmation(false)
                setPreviewSlug(null)
              }}
            >
              no, don't change
            </button>
          </>
        )}
        {state?.error && <p>{state.error}</p>}
      </div>
    </form>
  )
}

export default DisplayNameForm
