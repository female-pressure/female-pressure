import classnames from "classnames"
import React from "react"
import Link from "next/link"
import "../../globals.scss"
import styles from "../../styles/form.module.scss"

interface GdprCheckboxProps {
  checked: boolean
  errorMessage?: string[] | undefined
  onChange: (checked: boolean) => void
}

const GdprCheckbox: React.FC<GdprCheckboxProps> = ({
  checked,
  errorMessage,
  onChange,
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
      />
      <label htmlFor="gdprAgreement" className={styles.labelRight}>
        i agree that my personal data is processed and stored as laid out in the{" "}
        <Link href="/gdpr">
          <strong>GDPR privacy notice</strong>
        </Link>
      </label>
    </div>
  )
}

export default GdprCheckbox
