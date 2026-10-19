"use client"

import classnames from "classnames"
import { useEffect, useState } from "react"

import CustomSelect from "@/components/form/CustomSelect"
import formStyles from "@/components/form/Form.module.scss"
import { invalidAria } from "@/components/form/InputError"
import styles from "./PresetOrCustomField.module.scss"

const CUSTOM_VALUE = "__custom__"

type Option = { value: string; label: string }

interface Props {
  value: string | null
  onChange: (value: string | null) => void
  options: Option[]
  placeholder?: string
  customPlaceholder?: string
  customLabel?: string
  size?: "narrow" | "wide"
  error?: boolean
  errorId?: string
  labelId?: string
  ariaLabel?: string
}

// keeps the field a controlled vocabulary but allows a one-off free-text value;
// the chosen string is stored as-is
const PresetOrCustomField = ({
  value,
  onChange,
  options,
  placeholder,
  customPlaceholder = "type a custom value",
  customLabel = "+ custom…",
  size = "wide",
  error = false,
  errorId,
  labelId,
  ariaLabel,
}: Props) => {
  const isPreset =
    value != null && options.some((option) => option.value === value)
  const valueIsCustom = value != null && value !== "" && !isPreset
  const [manualCustom, setManualCustom] = useState(false)

  // leave custom mode when the value is cleared or set to a preset from outside
  useEffect(() => {
    if (value == null || isPreset) {
      setManualCustom(false)
    }
  }, [value, isPreset])

  const showCustom = manualCustom || valueIsCustom
  const selectOptions = [
    ...options,
    { value: CUSTOM_VALUE, label: customLabel },
  ]

  const handleSelect = (next: string | null) => {
    if (next === CUSTOM_VALUE) {
      setManualCustom(true)
      onChange("")
      return
    }
    setManualCustom(false)
    onChange(next)
  }

  if (showCustom) {
    return (
      <div className={styles.customStack}>
        <input
          type="text"
          value={value ?? ""}
          onChange={(event) => onChange(event.target.value)}
          placeholder={customPlaceholder}
          className={classnames(
            formStyles.input,
            size === "wide" ? styles.inputWide : styles.inputNarrow,
            { [formStyles.inputError]: error }
          )}
          {...invalidAria(error, errorId)}
          aria-labelledby={labelId}
          aria-label={labelId ? undefined : ariaLabel}
        />
        <button
          type="button"
          className={styles.backButton}
          onClick={() => {
            setManualCustom(false)
            onChange(null)
          }}
        >
          choose from list
        </button>
      </div>
    )
  }

  return (
    <div className={size === "wide" ? styles.selectWide : styles.selectNarrow}>
      <CustomSelect
        options={selectOptions}
        selected={isPreset ? value : null}
        onChange={handleSelect}
        placeholder={placeholder}
        error={error}
        errorId={errorId}
        labelId={labelId}
        ariaLabel={ariaLabel}
      />
    </div>
  )
}

export default PresetOrCustomField
