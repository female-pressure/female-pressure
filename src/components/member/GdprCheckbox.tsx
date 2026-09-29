import React from "react"
import Link from "next/link"
import styles from "../form/Form.module.scss"

interface GdprCheckboxProps {
  checked: boolean
  errorMessage?: string[] | undefined
  onChange: (checked: boolean) => void
  // the id of the message under the checkbox, see fieldAria
  errorId?: string
}

const GdprCheckbox: React.FC<GdprCheckboxProps> = ({
  checked,
  errorMessage,
  onChange,
  errorId,
}) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.checked)
  }

  return (
    <div className={styles.checkBoxWrapper}>
      <input
        type="checkbox"
        id="gdprAgreement"
        name="gdprAgreement"
        checked={checked}
        onChange={handleChange}
        className={errorMessage === undefined ? undefined : styles.error}
        aria-invalid={errorMessage !== undefined || undefined}
        aria-describedby={errorMessage !== undefined ? errorId : undefined}
      />
      <label htmlFor="gdprAgreement" className={styles.labelRight}>
        i agree that female:pressure may process and store my personal data as
        described in the{" "}
        <Link className="clickLink" href="/privacy">
          privacy notice
        </Link>
      </label>
    </div>
  )
}

export default GdprCheckbox
