import type { Member } from "@/interfaces/models/members"

import { startTransition, useActionState, useState } from "react"
import Image from "next/image"
import Link from "next/link"

import { buildUrl } from "../../../lib/app"

import InfoBubble from "../../../components/shared/InfoBubble"
import SubmitButton from "../../../components/form/SubmitButton"

import { updateDisplayName } from "./actions"
import { slugPreview } from "./slugPreview"

import styles from "../../../components/form/Form.module.scss"
import copySymbol from "../../../../public/symbols/copySymbol.svg"

interface Props {
  profile: Member
}

const DisplayNameForm = ({ profile }: Props) => {
  const [displayName, setDisplayName] = useState<string>("")
  const [previewSlug, setPreviewSlug] = useState<string | null>(null)
  const [showDisplayNameConfirmation, setShowDisplayNameConfirmation] =
    useState(false)
  const [copied, setCopied] = useState(false)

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

  const handleCopyUrl = () => {
    const url = buildUrl(`p/${profile.slug}`)
    navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 200)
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
          <p style={{ marginBottom: "10px", fontWeight: "bold" }}>
            {profile.display_name}
          </p>
          <p
            style={{
              fontWeight: "bold",
              display: "flex",
              alignItems: "center",
              marginTop: "0px",
            }}
          >
            <Image
              src={copySymbol}
              alt="copy"
              width={16}
              height={16}
              style={{ cursor: "pointer" }}
              onClick={handleCopyUrl}
              className={`${styles.copyIcon} ${copied ? styles.iconCopied : ""}`}
            />
            <Link
              href={`/p/${profile.slug}`}
              className="clickLink"
              style={{ marginLeft: "5px" }}
              title={`femalepressure.net/p/${profile.slug}`}
            >
              femalepressure.net/p/{profile.slug}
            </Link>
          </p>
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
          className={styles.submitButton}
          style={{ marginTop: 20, marginBottom: 10 }}
          onClick={handlePreviewSlug}
        >
          preview new profile url
        </button>
        {previewSlug && (
          <p
            style={{
              marginTop: "0px",
              marginBottom: "15px",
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
              className={`${styles.submitButton} ${styles.submitDelete}`}
              style={{ marginTop: 10 }}
              onClick={() => setShowDisplayNameConfirmation(true)}
            >
              change display / artist name
            </button>
          </>
        ) : (
          <>
            <label
              className={styles.labelError}
              style={{ marginBottom: "10px" }}
            >
              confirm change
            </label>
            <label
              className={styles.labelError}
              style={{ marginBottom: "20px" }}
            >
              please keep in mind that you can change your display name only
              once every 6 months!
            </label>
            <SubmitButton
              value="yes, change my display name"
              className={styles.submitDelete}
              style={{ marginTop: 0, flex: 1 }}
            />
            <button
              type="button"
              className={styles.submitButton}
              style={{ marginTop: 0, flex: 1 }}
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
