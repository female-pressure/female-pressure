"use client"

import React, { useEffect, useState } from "react"
import Image from "next/image"
import classnames from "classnames"

import InputError from "@/components/form/InputError"
import MaskedIcon from "@/components/shared/MaskedIcon"
import { duplicateEntryError } from "@/lib/validation/errorMessages"

import clearSymbol from "../../../public/symbols/xSymbol.svg"
import clearSymbolError from "../../../public/symbols/xSymbolError.svg"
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
  const [lastEditedIndex, setLastEditedIndex] = useState<number | null>(null)

  const runValidation = (
    value: string,
    context?: { currentValues?: string[]; skipIndex?: number }
  ) => {
    const trimmedValue = value.trim()
    if (!trimmedValue) {
      return null
    }

    const { currentValues = values, skipIndex } = context || {}
    const normalizedExisting = currentValues
      .filter((_, i) => i !== skipIndex)
      .map((existingValue) => existingValue.trim().toLowerCase())
      .filter(Boolean)
    const normalizedValue = trimmedValue.toLowerCase()

    if (normalizedExisting.includes(normalizedValue)) {
      return duplicateEntryError
    }

    if (!onValidate) {
      return null
    }

    return onValidate(trimmedValue, {
      existingValues: currentValues
        .filter((_, i) => i !== skipIndex)
        .map((existingValue) => existingValue.trim()),
    })
  }

  useEffect(() => {
    const nextErrors = values.map((value, index) => {
      const error = runValidation(value, {
        currentValues: values,
        skipIndex: index,
      })
      // Only show duplicate error on the last edited field
      if (
        error === duplicateEntryError &&
        lastEditedIndex !== null &&
        index !== lastEditedIndex
      ) {
        return null
      }
      return error
    })
    setLocalErrors(nextErrors)
  }, [values, onValidate, lastEditedIndex])

  const handleAdd = (value: string) => {
    const trimmedValue = value.trim()
    if (!trimmedValue) {
      return
    }

    const error = runValidation(trimmedValue)
    if (error) {
      setCurrentInputError(error)
      return
    }

    setLastEditedIndex(null)
    onChange([...values, trimmedValue])
    setCurrentInput("")
    setCurrentInputError(null)
  }

  const handleChange = (index: number, value: string) => {
    const newValues = [...values]
    newValues[index] = value
    setLastEditedIndex(index)
    onChange(newValues)
  }

  const handleFieldBlur = (index: number, value: string) => {
    if (value.trim() === "") {
      handleRemove(index)
      return
    }

    setLastEditedIndex(index)
  }

  const handleRemove = (index: number) => {
    const newValues = values.filter((_, i) => i !== index)
    setLastEditedIndex(null)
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

  // Merge errors: use parent fieldErrors if present for that index, otherwise use localErrors
  const displayErrors = values.map((_, index) => {
    const parentError = fieldErrors[index]
    const localError = localErrors[index]
    return parentError || localError || null
  })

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
            {displayErrors[index] ? (
              <Image
                src={clearSymbolError}
                alt="clear"
                width={18}
                height={18}
                onClick={() => handleRemove(index)}
                className={styles.inputIcon}
              />
            ) : (
              <MaskedIcon
                src={clearSymbol}
                alt="clear"
                width={18}
                height={18}
                onClick={() => handleRemove(index)}
                color="var(--fp-accent-text, #3bc0a3)"
                className={styles.inputIcon}
              />
            )}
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
