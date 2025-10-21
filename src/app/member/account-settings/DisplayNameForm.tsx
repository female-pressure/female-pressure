import type { Member } from "@/interfaces/models/members"

import { startTransition, useActionState, useState } from "react"
import classNames from "classnames"

import InfoBubble from "../../../components/shared/InfoBubble"
import SubmitButton from "../../../components/form/SubmitButton"
import ProfileUrlCopy from "@/components/shared/ProfileUrlCopy"

import { updateDisplayName } from "./actions"
import { slugPreview } from "./slugPreview"

import styles from "../../../components/form/Form.module.scss"

interface Props {
  profile: Member
}

const DisplayNameForm = ({ profile }: Props) => {
  const [displayName, setDisplayName] = useState<string>("")
  const [previewSlug, setPreviewSlug] = useState<string | null>(null)
  const [showDisplayNameConfirmation, setShowDisplayNameConfirmation] =
    useState(false)

  const [state, action] = useActionState(updateDisplayName, {
    error: undefined,
    errors: undefined,
    success: false,
  })

  const handlePreviewSlug = () => {
    startTransition(async () => {
      const preview = await slugPreview(displayName)
      setPreviewSlug(preview)
    })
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
            changing your display name will also update your profile link. click
            the preview button below to see your new profile url.
            <br />
            <br />
            please note that you can change your display name only once every 6
            months.
          </InfoBubble>
        </div>
        <input
          type="text"
          name="displayName"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          className={styles.input}
          placeholder="enter new display / artist name"
        />
        <button
          type="button"
          className={classNames(styles.submitButton, styles.accountSettings)}
          onClick={handlePreviewSlug}
        >
          preview new profile url
        </button>
        {previewSlug && (
          <p
            style={{
              marginTop: "0px",
              marginBottom: "20px",
              display: "flex",
              alignItems: "center",
            }}
          >
            femalepressure.net/p/{previewSlug}
          </p>
        )}
        {!showDisplayNameConfirmation ? (
          <>
            <button
              type="button"
              className={classNames(
                styles.submitButton,
                styles.warning,
                styles.noTopMargin
              )}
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
              please keep in mind that you can change your display name only
              once every 6 months!
            </label>
            <SubmitButton
              value="yes, change my display name"
              className={classNames(styles.warning, styles.noTopMargin)}
            />
            <button
              type="button"
              className={classNames(styles.submitButton, styles.noTopMargin)}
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
