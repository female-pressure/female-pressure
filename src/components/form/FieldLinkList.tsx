import classnames from "classnames"

import { fieldLabel } from "@/lib/validation/fieldLabels"

import styles from "./Form.module.scss"

/**
 * for the notes that name blocked fields: the disabled save button beside them
 * cannot take a click to jump there itself
 */
const FieldLinkList = ({
  fields,
  onSelect,
  className,
}: {
  fields: string[]
  onSelect: (field: string) => void
  className?: string
}) => (
  <>
    {fields.map((field, index) => (
      <span key={field}>
        {index > 0 && ", "}
        <button
          type="button"
          className={classnames(styles.fieldLinkButton, className)}
          onClick={() => onSelect(field)}
        >
          {fieldLabel(field)}
        </button>
      </span>
    ))}
  </>
)

export default FieldLinkList
