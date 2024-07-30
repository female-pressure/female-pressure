import React from 'react';
import Link from 'next/link'
import styles from './GdprCheckbox.module.scss';
import "../../globals.scss" 
import "../../styles/form.module.scss"

interface GdprCheckboxProps {
  checked: boolean;
  errorMessage?: string[] | undefined; 
  onChange: (checked: boolean) => void;
}

const GdprCheckbox: React.FC<GdprCheckboxProps> = ({ checked, errorMessage, onChange}) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.checked);
  };

  return (
    <div className="checkBox">
            <input
              type="checkbox"
              id="gdprAgreement"
              name="gdprAgreement"
              checked={checked}
              onChange={handleChange}
              className={styles.customCheckbox}
            />
            <p className={styles.labelRight}>
              i agree that my personal data is processed and stored as laid out
              in the{" "}
              <Link href="/gdpr">
                <strong>GDPR privacy notice</strong>
              </Link>
            </p>
            {errorMessage && (
            <p className={styles.error}>{errorMessage}</p>
            )}
          </div>
  );
};

export default GdprCheckbox;
