"use client"

import classnames from "classnames"
import React, { useState } from "react"
import Image from "next/image"
import clearSymbol from "../../../public/symbols/xSymbol.svg"
import addSymbol from "../../../public/symbols/addSymbol.svg"
import styles from "./AddableField.module.scss"
import formStyles from "./Form.module.scss"

interface AddableFieldProps {
  values: string[]
  onChange: (values: string[]) => void
  placeholder: string
  maxFields?: number
  hasError?: boolean
  onValidate?: (value: string) => string | null
  fieldErrors?: (string | null)[]
}

const AddableField = ({
  values = [],
  onChange,
  placeholder,
  maxFields = 3,
  hasError,
  onValidate,
  fieldErrors = [],
}: AddableFieldProps) => {
  const [currentInput, setCurrentInput] = useState("")
  const [localErrors, setLocalErrors] = useState<(string | null)[]>([])
  const [currentInputError, setCurrentInputError] = useState<string | null>(
    null
  )

  const handleAdd = (value: string) => {
    if (value.trim() && !values.includes(value.trim())) {
      // Validate before adding
      if (onValidate) {
        const error = onValidate(value.trim())
        if (error) {
          setCurrentInputError(error)
          return // Don't add if validation fails
        }
      }
      onChange([...values, value.trim()])
      setCurrentInput("")
      setCurrentInputError(null)
    }
  }

  const handleChange = (index: number, value: string) => {
    const newValues = [...values]
    newValues[index] = value
    onChange(newValues)
    // Clear error when typing
    if (localErrors[index]) {
      const newErrors = [...localErrors]
      newErrors[index] = null
      setLocalErrors(newErrors)
    }
  }

  const handleFieldBlur = (index: number, value: string) => {
    if (onValidate) {
      const error = onValidate(value)
      if (error) {
        const newErrors = [...localErrors]
        newErrors[index] = error
        setLocalErrors(newErrors)
      }
    }
  }

  const handleRemove = (index: number) => {
    const newValues = values.filter((_, i) => i !== index)
    onChange(newValues)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault()
      handleAdd(currentInput)
    }
  }

  const handleBlur = () => {
    if (currentInput.trim()) {
      handleAdd(currentInput)
    }
  }

  const canAddMore = values.length < maxFields

  const displayErrors = fieldErrors.length > 0 ? fieldErrors : localErrors

  return (
    <div className={styles.addableField}>
      {values.map((value, index) => (
        <div key={index}>
          <div className={styles.addableInputGroup}>
            <input
              type="text"
              value={value}
              onChange={(e) => handleChange(index, e.target.value)}
              onBlur={(e) => handleFieldBlur(index, e.target.value)}
              placeholder={placeholder}
              className={classnames(
                formStyles.input,
                styles.inputWithIcon,
                (hasError || displayErrors[index]) && formStyles.inputError
              )}
            />
            <Image
              src={clearSymbol}
              alt="clear"
              width={18}
              height={18}
              onClick={() => handleRemove(index)}
              className={styles.inputIcon}
            />
          </div>
          {displayErrors[index] && (
            <p style={{ color: "#f82e65", fontSize: "14px", marginTop: "5px" }}>
              {displayErrors[index]}
            </p>
          )}
        </div>
      ))}
      {canAddMore && (
        <div>
          <div className={styles.addableInputGroup}>
            <input
              type="text"
              value={currentInput}
              onChange={(e) => {
                setCurrentInput(e.target.value)
                // Clear error when typing
                if (currentInputError) {
                  setCurrentInputError(null)
                }
              }}
              placeholder={`${placeholder}`}
              onKeyDown={handleKeyDown}
              onBlur={handleBlur}
              className={classnames(
                formStyles.input,
                styles.inputWithIcon,
                currentInputError && formStyles.inputError
              )}
            />
            <div
              className={styles.addSymbolWrapper}
              onClick={() => handleAdd(currentInput)}
            >
              <Image src={addSymbol} alt="add" width={18} height={18} />
            </div>
          </div>
          {currentInputError && (
            <p style={{ color: "#f82e65", fontSize: "14px", marginTop: "5px" }}>
              {currentInputError}
            </p>
          )}
        </div>
      )}
    </div>
  )
}

export default AddableField
