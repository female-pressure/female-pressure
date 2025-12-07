"use client"

import React, { useState } from "react"
import Image from "next/image"
import classnames from "classnames"

import InputError from "@/components/form/InputError"
import { duplicateEntryError } from "@/lib/validation/errorMessages"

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
  onValidate?: (
    value: string,
    context?: { existingValues: string[] }
  ) => string | null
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
    const trimmedValue = value.trim()
    if (!trimmedValue) {
      return
    }

    if (values.includes(trimmedValue)) {
      const duplicateError =
        onValidate?.(trimmedValue, { existingValues: values }) ||
        duplicateEntryError
      setCurrentInputError(duplicateError)
      return
    }

    if (onValidate) {
      const error = onValidate(trimmedValue, { existingValues: values })
      if (error) {
        setCurrentInputError(error)
        return
      }
    }

    onChange([...values, trimmedValue])
    setCurrentInput("")
    setCurrentInputError(null)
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
    if (value.trim() === "") {
      handleRemove(index)
      return
    }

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
          {displayErrors[index] && <InputError error={displayErrors[index]} />}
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
              className={classnames(styles.addSymbolWrapper, {
                [styles.errorState]: currentInputError,
              })}
              onClick={() => handleAdd(currentInput)}
            >
              <Image src={addSymbol} alt="add" width={18} height={18} />
            </div>
          </div>
          {currentInputError && <InputError error={currentInputError} />}
        </div>
      )}
    </div>
  )
}

export default AddableField
