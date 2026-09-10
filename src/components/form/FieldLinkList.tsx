import classnames from "classnames"

import { fieldLabel } from "@/lib/validation/fieldLabels"

import styles from "./Form.module.scss"

/**
 * Field names as a comma-separated list of buttons that scroll to each field.
 * For the notes that name blocked fields: the save button beside them is
 * disabled and so cannot take a click to jump there itself.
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
