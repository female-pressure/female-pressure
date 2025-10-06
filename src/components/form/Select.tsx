import classnames from "classnames"
import styles from "./Select.module.scss"

interface Props {
  options: { value: string; label: string }[]
  selected: string | null
  onChange: (value: string) => void
  placeholder?: string
  className?: string
}

const Select = ({
  options,
  placeholder,
  selected,
  onChange,
  className,
}: Props) => {
  return (
    <select
      value={selected || placeholder}
      onChange={(e) => onChange(e.target.value)}
      className={classnames(styles.select, className)}
    >
      {options.map(({ value, label }) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </select>
  )
}

export default Select
