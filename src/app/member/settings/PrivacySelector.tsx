import React from "react"
import styles from "./PrivacySelector.module.scss"

type PrivacyLevel = "private" | "members" | "public"

interface PrivacySelectorProps {
  value: PrivacyLevel
  onChange: (value: PrivacyLevel) => void
  name: string
}

const PrivacySelector = ({ value, onChange, name }: PrivacySelectorProps) => {
  return (
    <div className={styles.privacySelector}>
      <button
        type="button"
        className={[
          styles.privacyButton,
          value === "private" ? styles.selected : "",
        ].join(" ")}
        onClick={() => onChange("private")}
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
      >
        public
      </button>
    </div>
  )
}

export default PrivacySelector
