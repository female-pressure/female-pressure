import React from "react"
import styles from "./PrivacySelector.module.scss"

type PrivacyLevel = "private" | "members" | "public"

interface PrivacySelectorProps {
  value: PrivacyLevel
  onChange: (value: PrivacyLevel) => void
  disabled?: PrivacyLevel
}

const PrivacySelector = ({
  disabled,
  value,
  onChange,
}: PrivacySelectorProps) => {
  return (
    <div className={styles.privacySelector}>
      <button
        type="button"
        className={[
          styles.privacyButton,
          value === "private" ? styles.selected : "",
        ].join(" ")}
        onClick={() => onChange("private")}
        disabled={disabled === "private"}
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
        disabled={disabled === "members"}
      >
        members only
      </button>
      <button
        type="button"
        className={[
          styles.privacyButton,
          value === "public" ? styles.selected : "",
        ].join(" ")}
        onClick={() => onChange("public")}
        disabled={disabled === "public"}
      >
        public
      </button>
    </div>
  )
}

export default PrivacySelector
