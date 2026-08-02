import React from "react"
import styles from "./PrivacySelector.module.scss"

type PrivacyLevel = "private" | "members" | "public"

interface PrivacySelectorProps {
  value: PrivacyLevel
  onChange: (value: PrivacyLevel) => void
  disabled?: PrivacyLevel
  // deactivate the whole control (all three buttons), e.g. for admin_only
  // members in the admin members profile settings panel
  readOnly?: boolean
}

const PrivacySelector = ({
  disabled,
  value,
  onChange,
  readOnly = false,
}: PrivacySelectorProps) => {
  return (
    <div
      className={[styles.privacySelector, readOnly ? styles.readOnly : ""].join(
        " "
      )}
    >
      <button
        type="button"
        className={[
          styles.privacyButton,
          value === "private" ? styles.selected : "",
        ].join(" ")}
        onClick={() => onChange("private")}
        disabled={readOnly || disabled === "private"}
      >
        private
      </button>
      <button
        type="button"
        className={[
          styles.privacyButton,
          value === "members" ? styles.selected : "",
        ].join(" ")}
        onClick={() => onChange("members")}
        disabled={readOnly || disabled === "members"}
      >
        members
      </button>
      <button
        type="button"
        className={[
          styles.privacyButton,
          value === "public" ? styles.selected : "",
        ].join(" ")}
        onClick={() => onChange("public")}
        disabled={readOnly || disabled === "public"}
      >
        public
      </button>
    </div>
  )
}

export default PrivacySelector
